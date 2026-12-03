import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  OAuthClientSchema,
  PaginationSchema,
  PolicySchema,
} from '../../components/schemas'
import { OauthclientsListModel } from './model'

export const oauthclientsList = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    OAuthClient: OAuthClientSchema,
    Pagination: PaginationSchema,
    Policy: PolicySchema,
  })
  .post('/oauthClients.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Pagination',
    response: {
      200: OauthclientsListModel.oauthClientsListResponse200,
      401: 'Error',
      403: 'Error',
      429: OauthclientsListModel.oauthClientsListResponse429,
    },
    detail: {
      tags: ['OAuthClients'],
      summary: 'List accessible OAuth clients',
      description:
        'List all OAuth clients that the authenticated user has access to. This includes both clients created by the user and published clients available to the workspace.',
      operationId: 'oauthClientsList',
    },
  })
