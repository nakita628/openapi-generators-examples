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

export const forgotUsernameHandler = new Hono().put(
  '/forgot-username',
  describeRoute({
    description: '',
    operationId: 'Forgot Username',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  data: [],
                  http_code: 200,
                  response_code: 'SUCCESS',
                  response_msg: 'An email notification has been sent.',
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Forgot Username',
    tags: ['Forgot Account'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object(
        {
          country: Type.Optional(
            Type.String({
              description:
                'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
            }),
          ),
          email: Type.Optional(
            Type.String({
              description: 'Your email. This is required if phone_number is not present.',
            }),
          ),
          phone_number: Type.Optional(
            Type.Number({
              description: 'Your phone number. This is required if email is not present.',
            }),
          ),
        },
        { examples: [{ country: 'US', phone_number: '3108147982' }] },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
