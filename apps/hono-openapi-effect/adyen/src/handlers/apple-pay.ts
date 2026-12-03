import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ApplePaySessionRequestSchema, ApplePaySessionResponseSchema } from '../components'

export const applePayHandler = new Hono().post(
  '/applePay/sessions',
  describeRoute({
    tags: ['Utility'],
    summary: 'Get an Apple Pay session',
    description:
      "You need to use this endpoint if you have an API-only integration with Apple Pay which uses Adyen's Apple Pay certificate.\n\nThe endpoint returns the Apple Pay session data which you need to complete the [Apple Pay session validation](https://docs.adyen.com/payment-methods/apple-pay/api-only?tab=adyen-certificate-validation_1#complete-apple-pay-session-validation).",
    operationId: 'post-applePay-sessions',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplePaySessionResponseSchema)),
            examples: { basic: { $ref: '#/components/examples/post-applePay-sessions-basic-200' } },
          },
        },
      },
    },
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ApplePaySessionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
