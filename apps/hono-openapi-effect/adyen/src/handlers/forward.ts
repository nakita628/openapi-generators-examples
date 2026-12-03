import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CheckoutForwardRequestSchema, CheckoutForwardResponseSchema } from '../components'

export const forwardHandler = new Hono().post(
  '/forward',
  describeRoute({
    tags: ['Recurring'],
    summary: 'Forward stored payment details',
    description:
      'Forwards the payment details you stored with Adyen to a third-party that you specify and returns the response from the third-party. Supports forwarding stored card details or [network tokens](https://docs.adyen.com/online-payments/network-tokenization). For more information, see [Forward stored payment details](https://docs.adyen.com/online-payments/tokenization/forward-payment-details).',
    operationId: 'post-forward',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CheckoutForwardResponseSchema)),
            examples: {
              'forward-card': { $ref: '#/components/examples/post-forward-forward-card-200' },
            },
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
  validator('json', Schema.toStandardSchemaV1(CheckoutForwardRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
