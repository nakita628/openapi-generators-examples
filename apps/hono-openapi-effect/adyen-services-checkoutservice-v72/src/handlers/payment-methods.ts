import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BalanceCheckRequestSchema,
  BalanceCheckResponseSchema,
  PaymentMethodsRequestSchema,
  PaymentMethodsResponseSchema,
  ServiceErrorSchema,
} from '../components'

export const paymentMethodsHandler = new Hono()
  .post(
    '/paymentMethods',
    describeRoute({
      tags: ['Payments'],
      summary: 'Get a list of available payment methods',
      description:
        'Retrieves the list of available payment methods for the transaction, based on the transaction information like amount, country, and currency.',
      operationId: 'post-paymentMethods',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentMethodsResponseSchema)),
              examples: {
                basic: { $ref: '#/components/examples/post-paymentMethods-basic-200' },
                filtered: { $ref: '#/components/examples/post-paymentMethods-filtered-200' },
                'include-stored': {
                  $ref: '#/components/examples/post-paymentMethods-include-stored-200',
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
    validator('json', Schema.toStandardSchemaV1(PaymentMethodsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentMethods/balance',
    describeRoute({
      tags: ['Orders'],
      summary: 'Get the balance of a gift card',
      description:
        "Retrieves the balance remaining on a shopper's gift card. To check a gift card's balance, make a POST `/paymentMethods/balance` call and include the gift card's details inside a `paymentMethod` object.",
      operationId: 'post-paymentMethods-balance',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BalanceCheckResponseSchema)),
              examples: {
                basic: { $ref: '#/components/examples/post-paymentMethods-balance-basic-200' },
                'not-enough': {
                  $ref: '#/components/examples/post-paymentMethods-balance-not-enough-200',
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
    validator('json', Schema.toStandardSchemaV1(BalanceCheckRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
