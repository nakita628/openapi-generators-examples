import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  JWKPublicKeySchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  RequestIDSchema,
  WebhookVerificationKeyGetRequestSchema,
  WebhookVerificationKeyGetResponseSchema,
} from '../../components/schemas'
import { WebhookVerificationKeyModel } from './model'

export const webhookVerificationKey = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    JWKPublicKey: JWKPublicKeySchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    RequestID: RequestIDSchema,
    WebhookVerificationKeyGetRequest: WebhookVerificationKeyGetRequestSchema,
    WebhookVerificationKeyGetResponse: WebhookVerificationKeyGetResponseSchema,
  })
  .post('/webhook_verification_key/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookVerificationKeyGetRequest',
    response: { 200: 'WebhookVerificationKeyGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Get webhook verification key',
      description:
        'Plaid signs all outgoing webhooks and provides JSON Web Tokens (JWTs) so that you can verify the authenticity of any incoming webhooks to your application. A message signature is included in the `Plaid-Verification` header.\n\nThe `/webhook_verification_key/get` endpoint provides a JSON Web Key (JWK) that can be used to verify a JWT.',
      operationId: 'webhookVerificationKeyGet',
    },
  })
