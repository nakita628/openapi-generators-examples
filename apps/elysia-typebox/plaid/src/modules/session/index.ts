import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  LinkTokenCreateRequestRedirectUriSchema,
  NewUserIDSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  RequestIDSchema,
  SessionTokenCreateRequestSchema,
  SessionTokenCreateRequestUserSchema,
  SessionTokenCreateResponseSchema,
  SessionTokenCreateResponseLinkSchema,
  UserIdSchema,
} from '../../components/schemas'
import { SessionModel } from './model'

export const session = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    LinkTokenCreateRequestRedirectUri: LinkTokenCreateRequestRedirectUriSchema,
    NewUserID: NewUserIDSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    RequestID: RequestIDSchema,
    SessionTokenCreateRequest: SessionTokenCreateRequestSchema,
    SessionTokenCreateRequestUser: SessionTokenCreateRequestUserSchema,
    SessionTokenCreateResponse: SessionTokenCreateResponseSchema,
    SessionTokenCreateResponseLink: SessionTokenCreateResponseLinkSchema,
    UserId: UserIdSchema,
  })
  .post('/session/token/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SessionTokenCreateRequest',
    response: { 200: 'SessionTokenCreateResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Create a Link token for Layer',
      description:
        '`/session/token/create` is used to create a Link token for Layer. The returned Link token is used as a parameter when initializing the Link SDK. For more details, see the [Link flow overview](https://plaid.com/docs/link/#link-flow-overview).',
      operationId: 'sessionTokenCreate',
    },
  })
