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

export const checkCodeHandler = new Hono().post(
  '/checkCode',
  describeRoute({
    description:
      "Checks the user's emailed code is valid. \nIf this returns success=true, you can safely assume the user you are interacting with is the owner of that email address.\n",
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'Invalid Code': { value: { message: 'Given code is not valid', success: false } },
              Success: { value: { message: 'email successfully verified', success: true } },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  message: Type.Optional(Type.String()),
                  success: Type.Optional(Type.Boolean()),
                }),
              ),
            ),
          },
        },
        description:
          'If success is true, the user has given the correct code. If not the code is incorrect. \\\nCheck the message for more information\n',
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
        description: '#### Invalid API key\n',
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  message: Type.Optional(
                    Type.String({ default: 'Number of tries exceeded, please request a new code' }),
                  ),
                  success: Type.Optional(Type.Boolean({ default: false })),
                }),
              ),
            ),
          },
        },
        description:
          '#### Tries for this email exceeded. \nTo prevent abuse and brute forcing, we limit the number of checkCode requests for each email address to 20. \\\nThis means if more than 20 requests are made you will have to send another code to your user, this will reset the limit.\n',
      },
    },
    summary: 'Check verification code',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        code: Type.Optional(Type.String({ default: '123456' })),
        email: Type.Optional(Type.String({ default: 'test@test.com' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
