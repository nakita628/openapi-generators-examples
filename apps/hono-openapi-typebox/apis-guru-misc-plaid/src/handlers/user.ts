import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UserCreateRequestSchema, UserCreateResponseSchema } from '../components'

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

export const userHandler = new Hono().post(
  '/user/create',
  describeRoute({
    description:
      "This endpoint should be called for each of your end users before they begin a Plaid income flow. This provides you a single token to access all income data associated with the user. You should only create one per end user.\n\nIf you call the endpoint multiple times with the same `client_user_id`, the first creation call will succeed and the rest will fail with an error message indicating that the user has been created for the given `client_user_id`.\n\nEnsure that you store the `user_token` along with your user's identifier in your database, as it is not possible to retrieve a previously created `user_token`.",
    externalDocs: { url: '/api/products/income/#usercreate' },
    operationId: 'userCreate',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'example-1': {
                value: {
                  request_id: 'Aim3b',
                  user_id: 'wz666MBjYWTp2PDzzggYhM6oWWmBb',
                  user_token: 'user-sandbox-b0e2c4ee-a763-4df5-bfe9-46a46bce993d',
                },
              },
            },
            schema: resolver(toStandardSchemaV1(UserCreateResponseSchema)),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Create user',
    tags: ['plaid'],
  }),
  validator('json', toStandardSchemaV1(UserCreateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
