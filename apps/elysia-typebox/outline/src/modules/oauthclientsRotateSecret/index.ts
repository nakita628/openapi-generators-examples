import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  OAuthClientSchema,
  PolicySchema,
} from '../../components/schemas'
import { OauthclientsRotateSecretModel } from './model'

export const oauthclientsRotateSecret = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    OAuthClient: OAuthClientSchema,
    Policy: PolicySchema,
  })
  .post('/oauthClients.rotate_secret', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthclientsRotateSecretModel.oauthClientsRotateSecretBody,
    response: {
      200: OauthclientsRotateSecretModel.oauthClientsRotateSecretResponse200,
      401: 'Error',
      403: 'Error',
      429: OauthclientsRotateSecretModel.oauthClientsRotateSecretResponse429,
    },
    detail: {
      tags: ['OAuthClients'],
      summary: 'Rotate the secret for an OAuth client',
      description:
        'Generate a new client secret for an OAuth client. The old secret will be invalidated immediately, so ensure your application is updated to use the new secret.',
      operationId: 'oauthClientsRotateSecret',
    },
  })
