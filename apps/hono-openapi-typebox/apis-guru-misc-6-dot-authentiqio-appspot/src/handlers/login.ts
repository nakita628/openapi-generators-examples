import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, ErrorResponseResponse } from '../components'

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
    description:
      'push sign-in request\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
    operationId: 'push_login_request',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({ status: Type.Optional(Type.String({ description: 'sent' })) }),
              ),
            ),
          },
        },
        description: 'Successful response',
      },
      '401': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description:
          'Unauthorized for this callback audience `aud-error` or JWT should be self-signed `auth-error`',
      },
      default: ErrorResponseResponse,
    },
    tags: ['login', 'post'],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ callback: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
