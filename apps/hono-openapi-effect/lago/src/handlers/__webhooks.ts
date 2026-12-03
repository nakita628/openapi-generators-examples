import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    description:
                      'The RSA public key used to verify webhook signatures. The key is PEM encoded, then Base64 encoded with line breaks.',
                    jsonSchemaExamples: [
                      'LS0tLS1CRUdJTiBQVUJMSUMgS0VZLS0tLS0KTUlJQklqQU5CZ2txaGtpRzl3\nMEJBUUVGQUFPQ0FROEFNSUlCQ2dLQ0FRRUFyRVBKd3hlZUJwSmRGSXFyRTBO\nMQpnTWxUamNaaTRSeGlwN2FsZ0RqQ3B1M2VlUDU5clZ4TUxmb3ZxVnNndENn\naWZYWGp0WmpFc3NnZVJRejh4TW9MCks1YWY5YjhjTjJlaTNMVlRPMDdxaFRF\nYjBjakM3NmhON1NabnF1aTVvS3haNGVOVml4MTZCWXNLb3pyamd2eWEKWDB2\ncUtNNDlGNzM3dloyTld5M1luS2w3cXNTaGs5NGM5bVlFM1creUNMMERSUFQ5\nZ1AxYlliQ1FHc0hZdVV3TgpIQjVxdlM3OFhhUFY5d1doUGNsNzBYSWlreXhR\nL3BiZGtpOEhoRUhtRTAxVnJwSFhNQW1zNzBXQkQyT0toVTJICm1rdGZaZVpJ\nVmROeU5MUXNacGx3TmphUjZOdWxrdUFyOUZnRStWWXVmL01jUEZYZ1ViRUFt\nMkM3emU4Ulp1eUkKb1FJREFRQUIKLS0tLS1FTkQgUFVCTElDIEtFWS0tLS0t\nCg==\n',
                    ],
                  }),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookPublicKeySchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
