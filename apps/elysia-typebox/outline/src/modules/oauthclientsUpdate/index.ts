import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  OAuthClientSchema,
  PolicySchema,
} from '../../components/schemas'
import { OauthclientsUpdateModel } from './model'

export const oauthclientsUpdate = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    OAuthClient: OAuthClientSchema,
    Policy: PolicySchema,
  })
  .post('/oauthClients.update', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthclientsUpdateModel.oauthClientsUpdateBody,
    response: {
      200: OauthclientsUpdateModel.oauthClientsUpdateResponse200,
      401: 'Error',
      403: 'Error',
      429: OauthclientsUpdateModel.oauthClientsUpdateResponse429,
    },
    detail: {
      tags: ['OAuthClients'],
      summary: 'Update an OAuth client',
      description:
        "Update an existing OAuth client's properties such as name, description, redirect URIs, or published status.",
      operationId: 'oauthClientsUpdate',
    },
  })
