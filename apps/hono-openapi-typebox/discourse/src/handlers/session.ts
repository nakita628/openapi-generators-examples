import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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

export const sessionHandler = new Hono().post(
  '/session/forgot_password.json',
  describeRoute({
    summary: 'Send password reset email',
    tags: ['Users'],
    operationId: 'sendPasswordResetEmail',
    responses: {
      '200': {
        description: 'success response',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { success: Type.String(), user_found: Type.Boolean() },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'json',
    toStandardSchemaV1(Type.Object({ login: Type.String() }, { additionalProperties: false })),
  ),
  (c) => { throw new Error('Not implemented') },
)
