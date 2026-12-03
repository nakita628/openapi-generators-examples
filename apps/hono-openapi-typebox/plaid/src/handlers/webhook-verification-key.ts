import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WebhookVerificationKeyGetRequestSchema,
  WebhookVerificationKeyGetResponseSchema,
  PlaidErrorSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const webhookVerificationKeyHandler = new Hono().post(
  '/webhook_verification_key/get',
  describeRoute({
    tags: ['plaid'],
    summary: 'Get webhook verification key',
    externalDocs: { url: '/api/webhooks/webhook-verification/#get-webhook-verification-key' },
    operationId: 'webhookVerificationKeyGet',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WebhookVerificationKeyGetResponseSchema)),
            examples: {
              'example-1': {
                value: {
                  key: {
                    alg: 'ES256',
                    created_at: 1560466150,
                    crv: 'P-256',
                    expired_at: null,
                    kid: 'bfbd5111-8e33-4643-8ced-b2e642a72f3c',
                    kty: 'EC',
                    use: 'sig',
                    x: 'hKXLGIjWvCBv-cP5euCTxl8g9GLG9zHo_3pO5NN1DwQ',
                    y: 'shhexqPB7YffGn6fR6h2UhTSuCtPmfzQJ6ENVIoO4Ys',
                  },
                  request_id: 'RZ6Omi1bzzwDaLo',
                },
              },
            },
          },
        },
      },
      default: {
        description: 'Error response',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) } },
      },
    },
    description:
      'Plaid signs all outgoing webhooks and provides JSON Web Tokens (JWTs) so that you can verify the authenticity of any incoming webhooks to your application. A message signature is included in the `Plaid-Verification` header.\n\nThe `/webhook_verification_key/get` endpoint provides a JSON Web Key (JWK) that can be used to verify a JWT.',
  }),
  validator('json', toStandardSchemaV1(WebhookVerificationKeyGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
