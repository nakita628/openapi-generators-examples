import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PaymentLinkRequestSchema,
  PaymentLinkResponseSchema,
  ServiceErrorSchema,
  UpdatePaymentLinkRequestSchema,
} from '../components'

export const paymentLinksHandler = new Hono()
  .post(
    '/paymentLinks',
    describeRoute({
      tags: ['Payment links'],
      summary: 'Create a payment link',
      description:
        'Creates a payment link to a [Pay by Link](https://docs.adyen.com/unified-commerce/pay-by-link/) page where the shopper can pay. The list of payment methods presented to the shopper depends on the `currency` and `country` parameters sent in the request.\n\nFor more information, refer to [Pay by Link documentation](https://docs.adyen.com/online-payments/pay-by-link#create-payment-links-through-api).',
      operationId: 'post-paymentLinks',
      responses: {
        '201': {
          description: 'Created - the request has succeeded.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentLinkResponseSchema)),
              examples: { basic: { $ref: '#/components/examples/post-paymentLinks-basic-201' } },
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
    validator('json', Schema.toStandardSchemaV1(PaymentLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentLinks/:linkId',
    describeRoute({
      tags: ['Payment links'],
      summary: 'Get a payment link',
      description: 'Retrieves the payment link details using the payment link `id`.',
      operationId: 'get-paymentLinks-linkId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentLinkResponseSchema)),
              examples: {
                basic: { $ref: '#/components/examples/get-paymentLinks-linkId-basic-200' },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ linkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/paymentLinks/:linkId',
    describeRoute({
      tags: ['Payment links'],
      summary: 'Update the status of a payment link',
      description:
        'Updates the status of a payment link. Use this endpoint to [force the expiry of a payment link](https://docs.adyen.com/online-payments/pay-by-link#update-payment-link-status).',
      operationId: 'patch-paymentLinks-linkId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentLinkResponseSchema)),
              examples: {
                basic: { $ref: '#/components/examples/patch-paymentLinks-linkId-basic-200' },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ linkId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdatePaymentLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
