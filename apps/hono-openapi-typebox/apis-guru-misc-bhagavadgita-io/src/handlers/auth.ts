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

export const authHandler = new Hono().post(
  '/auth/oauth/token',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value:
                  '{\n  access_token: "cN31b7gClnImuQg8OeMGsUWYGsA0we"\n  token_type: "Bearer"\n  scope: "email"\n}',
              },
            },
          },
        },
        description: 'Success: Everything worked as expected.',
      },
      '400': {
        description: 'Bad Request: The request was unacceptable due to wrong parameter(s).',
      },
      '401': { description: 'Unauthorized: Invalid access_token used.' },
      '402': { description: 'Request Failed.' },
      '500': { description: 'Server Error: Something went wrong on our end.' },
    },
    summary: 'Send client credentials and get an access token.',
    tags: ['auth'],
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        client_id: Type.String({ description: "Your app's client_id. Get from API dashboard." }),
        client_secret: Type.String({
          description: "Your app's client_secret. Get from API dashboard.",
        }),
        grant_type: Type.Optional(
          Type.String({ description: 'Grant Type.', default: 'client_credentials' }),
        ),
        scope: Type.Optional(
          Type.String({
            description: 'The resources that you would like to access.',
            default: 'verse chapter',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
