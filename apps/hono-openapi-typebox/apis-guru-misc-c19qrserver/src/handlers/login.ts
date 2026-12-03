import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { LoginResponseSchema, UnauthorizedResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const loginHandler = new Hono().post(
  '/login',
  describeRoute({
    description: 'Submit your email and password to get an API token',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(LoginResponseSchema)) },
        },
        description: 'Success',
      },
      '401': UnauthorizedResponse,
    },
    security: [],
    summary: 'Log in to get an API token',
    tags: ['Authentication'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        email: Type.Optional(Type.String({ examples: ['aijaz@example.org'] })),
        password: Type.Optional(Type.String({ examples: ['hunter2'] })),
        source: Type.Optional(
          Type.Union([Type.Literal('iOS'), Type.Literal('android'), Type.Literal('web')]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
