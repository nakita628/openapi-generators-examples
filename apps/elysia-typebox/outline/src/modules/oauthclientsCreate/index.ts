import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  OAuthClientSchema,
  PolicySchema,
} from '../../components/schemas'
import { OauthclientsCreateModel } from './model'

export const oauthclientsCreate = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    OAuthClient: OAuthClientSchema,
    Policy: PolicySchema,
  })
  .post('/oauthClients.create', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthclientsCreateModel.oauthClientsCreateBody,
    response: {
      200: OauthclientsCreateModel.oauthClientsCreateResponse200,
      401: 'Error',
      403: 'Error',
      429: OauthclientsCreateModel.oauthClientsCreateResponse429,
    },
    detail: {
      tags: ['OAuthClients'],
      summary: 'Create an OAuth client',
      description:
        'Create a new OAuth client application that can be used to authenticate users and access the API on their behalf.',
      operationId: 'oauthClientsCreate',
    },
  })
