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

export const sendpasswordHandler = new Hono().post(
  '/sendpassword',
  describeRoute({
    description: 'Send a forgotten_password_token by email to recover password',
    operationId: 'auth.sendpassword',
    responses: {
      '200': { description: 'Successful Operation' },
      '422': { description: 'Email does not exists' },
    },
    security: [{}],
    summary: 'Password recover by email',
    tags: ['hidden'],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ email: Type.String({ format: 'email' }) }))),
  (c) => { throw new Error('Not implemented') },
)
