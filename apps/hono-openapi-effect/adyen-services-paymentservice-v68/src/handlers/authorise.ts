import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PaymentRequestSchema, PaymentResultSchema, ServiceErrorSchema } from '../components'

export const authoriseHandler = new Hono().post(
  '/authorise',
  describeRoute({
    tags: ['Payments'],
    summary: 'Create an authorisation',
    description:
      "Creates a payment with a unique reference (`pspReference`) and attempts to obtain an authorisation hold. For cards, this amount can be captured or cancelled later. Non-card payment methods typically don't support this and will automatically capture as part of the authorisation.\n\n> This endpoint is [inactive](https://docs.adyen.com/online-payments/upgrade-your-integration#checkout-api-lifecycle) and is no longer supported for new integrations.\n> * If you are building a new integration, use the Checkout API [`/payments`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments) endpoint instead.\n> * If you have an existing integration using this endpoint, reach out to your Adyen contact and [migrate to the Checkout API](https://docs.adyen.com/online-payments/upgrade-your-integration/migrate-to-checkout-api).\n\n>The Checkout API enables your [online payments](https://docs.adyen.com/online-payments) integration to accept all supported payment methods, use the latest features, and access more benefits.",
    operationId: 'post-authorise',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(PaymentResultSchema)) },
        },
      },
      '400': {
        description: 'Bad Request - a problem reading or understanding the request.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-400' } },
          },
        },
      },
      '401': {
        description: 'Unauthorized - authentication required.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-401' } },
          },
        },
      },
      '403': {
        description: 'Forbidden - insufficient permissions to process the request.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
      },
      '422': {
        description: 'Unprocessable Entity - a request validation error.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
      },
      '500': {
        description: 'Internal Server Error - the server could not process the request.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-500' } },
          },
        },
      },
    },
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
  }),
  validator('json', Schema.toStandardSchemaV1(PaymentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
