import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PaypalUpdateOrderRequestSchema,
  PaypalUpdateOrderResponseSchema,
  ServiceErrorSchema,
} from '../components'

export const paypalHandler = new Hono().post(
  '/paypal/updateOrder',
  describeRoute({
    tags: ['Utility'],
    summary: 'Updates the order for PayPal Express Checkout',
    description:
      'Updates the order for PayPal Express Checkout. This can be used to update the PayPal lightbox with an updated amount and delivery methods based on the delivery address.',
    operationId: 'post-paypal-updateOrder',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PaypalUpdateOrderResponseSchema)),
            examples: {
              'advanced-with-delivery': {
                $ref: '#/components/examples/post-paypal-updateOrder-advanced-with-delivery-200',
              },
              'advanced-without-delivery': {
                $ref: '#/components/examples/post-paypal-updateOrder-advanced-without-delivery-200',
              },
              'sessions-with-delivery': {
                $ref: '#/components/examples/post-paypal-updateOrder-sessions-with-delivery-200',
              },
              'sessions-without-delivery': {
                $ref: '#/components/examples/post-paypal-updateOrder-sessions-without-delivery-200',
              },
            },
          },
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-403' } },
          },
        },
      },
      '422': {
        description: 'Unprocessable Entity - a request validation error.',
        headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-422' } },
          },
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
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PaypalUpdateOrderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
