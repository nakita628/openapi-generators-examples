import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
      'User login by email and password. Used only on Sinao API. CloudAccounting API needs a different API key',
    operationId: 'auth.login',
    responses: {
      '200': { description: 'Successful Operation' },
      '401': { description: 'Invalid password' },
      '404': { description: 'Email address not found' },
      '422': { description: 'No password defined' },
    },
    summary: 'Login',
    tags: ['Authentication'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ email: Type.String({ format: 'email' }), password: Type.String() }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
