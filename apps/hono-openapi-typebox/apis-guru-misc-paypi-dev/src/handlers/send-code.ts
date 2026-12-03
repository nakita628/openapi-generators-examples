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

export const sendCodeHandler = new Hono().post(
  '/sendCode',
  describeRoute({
    description:
      "This request send's a code to the given email address, which should be returned to check it is correct.",
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  message: Type.Optional(Type.Boolean()),
                  success: Type.Optional(Type.Boolean({ default: true })),
                }),
              ),
            ),
          },
        },
        description: 'Success - Email sent',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  message: Type.Optional(Type.Boolean()),
                  success: Type.Optional(Type.Boolean({ default: false })),
                }),
              ),
            ),
          },
        },
        description: 'Invalid or incorrectly formatted email given',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  message: Type.Optional(
                    Type.String({ default: 'Authorization header value invalid' }),
                  ),
                  success: Type.Optional(Type.Boolean({ default: false })),
                }),
              ),
            ),
          },
        },
        description: 'Invalid API key',
      },
    },
    summary: 'Send verification code',
  }),
  validator('json', toStandardSchemaV1(Type.Object({ email: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
