import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  OAuthClientSchema,
  PolicySchema,
} from '../../components/schemas'
import { OauthclientsInfoModel } from './model'

export const oauthclientsInfo = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    OAuthClient: OAuthClientSchema,
    Policy: PolicySchema,
  })
  .post('/oauthClients.info', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthclientsInfoModel.oauthClientsInfoBody,
    response: {
      200: OauthclientsInfoModel.oauthClientsInfoResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: OauthclientsInfoModel.oauthClientsInfoResponse429,
    },
    detail: {
      tags: ['OAuthClients'],
      summary: 'Retrieve an OAuth client',
      description:
        'To retrieve information about an OAuth client you must pass either an `id` or a `clientId`.',
      operationId: 'oauthClientsInfo',
    },
  })
