import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  RequestIDSchema,
  UserCreateRequestSchema,
  UserCreateResponseSchema,
  UserIdSchema,
  UserTokenSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    RequestID: RequestIDSchema,
    UserCreateRequest: UserCreateRequestSchema,
    UserCreateResponse: UserCreateResponseSchema,
    UserId: UserIdSchema,
    UserToken: UserTokenSchema,
  })
  .post('/user/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserCreateRequest',
    response: { 200: 'UserCreateResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Create user',
      description:
        "This endpoint should be called for each of your end users before they begin a Plaid income flow. This provides you a single token to access all income data associated with the user. You should only create one per end user.\n\nIf you call the endpoint multiple times with the same `client_user_id`, the first creation call will succeed and the rest will fail with an error message indicating that the user has been created for the given `client_user_id`.\n\nEnsure that you store the `user_token` along with your user's identifier in your database, as it is not possible to retrieve a previously created `user_token`.",
      operationId: 'userCreate',
    },
  })
