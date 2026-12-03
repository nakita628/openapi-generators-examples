import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { WebhookPublicKeySchema, UnauthorizedResponse } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks/public_key',
    describeRoute({
      tags: ['webhooks'],
      summary: 'Retrieve webhook public key',
      description:
        '**Deprecated.** Use `GET /webhooks/json_public_key` instead. This endpoint is used to retrieve the public key used to verify the webhook signature.',
      deprecated: true,
      operationId: 'fetchPublicKey',
      responses: {
        '200': {
          description: 'Public key',
          content: {
            'text/plain': {
              schema: resolver(
                type('string').describe(
                  'The RSA public key used to verify webhook signatures. The key is PEM encoded, then Base64 encoded with line breaks.',
                ),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/json_public_key',
    describeRoute({
      tags: ['webhooks'],
      summary: 'Retrieve webhook public key (JSON)',
      description:
        'This endpoint is used to retrieve the public key used to verify the webhook signature, wrapped in a JSON object. Prefer this endpoint over the deprecated `GET /webhooks/public_key`.',
      operationId: 'fetchJsonPublicKey',
      responses: {
        '200': {
          description: 'Public key',
          content: { 'application/json': { schema: resolver(WebhookPublicKeySchema) } },
        },
        '401': UnauthorizedResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
