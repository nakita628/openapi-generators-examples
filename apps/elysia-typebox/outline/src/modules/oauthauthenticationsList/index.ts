import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  OAuthAuthenticationSchema,
  PaginationSchema,
  PolicySchema,
} from '../../components/schemas'
import { OauthauthenticationsListModel } from './model'

export const oauthauthenticationsList = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    OAuthAuthentication: OAuthAuthenticationSchema,
    Pagination: PaginationSchema,
    Policy: PolicySchema,
  })
  .post('/oauthAuthentications.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Pagination',
    response: {
      200: OauthauthenticationsListModel.oauthAuthenticationsListResponse200,
      401: 'Error',
      403: 'Error',
      429: OauthauthenticationsListModel.oauthAuthenticationsListResponse429,
    },
    detail: {
      tags: ['OAuthAuthentications'],
      summary: 'List accessible OAuth authentications',
      description:
        'List all OAuth authentications for the current user. These represent the third-party applications that the user has authorized to access their account.',
      operationId: 'oauthAuthenticationsList',
    },
  })
