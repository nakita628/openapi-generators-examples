import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UserCreateRequestSchema, UserCreateResponseSchema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(UserCreateResponseSchema)),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Create user',
    tags: ['plaid'],
  }),
  validator('json', Schema.toStandardSchemaV1(UserCreateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
