import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UnauthorizedResponseResponse } from '../components'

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

export const logoutHandler = new Hono().post(
  '/logout',
  describeRoute({
    summary: 'Logs out a user.',
    tags: ['auth'],
    security: [{ APIKeyAuth: [], UserAuth: [] }],
    responses: {
      '204': { description: 'No content returned on successful logout.' },
      '401': UnauthorizedResponseResponse,
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        scope: Type.Optional(
          Type.Union([Type.Literal('global'), Type.Literal('local'), Type.Literal('others')]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
