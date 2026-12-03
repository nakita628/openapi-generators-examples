import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DefaultErrorResponseEntitySchema,
  ListMandatesResponseSchema,
  MandateSchema,
  MandateUpdateSchema,
} from '../components'

export const mandatesHandler = new Hono()
  .get(
    '/mandates',
    describeRoute({
      tags: ['Direct debit mandates'],
      summary: 'Get a list of mandates',
      description:
        'Returns a list of all [direct debit mandates](https://docs.adyen.com/business-accounts/accept-direct-debits-uk) created for a business account.',
      operationId: 'get-mandates',
      responses: {
        '200': {
          description: 'OK - The request has succeeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListMandatesResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceAccountId: Schema.optionalKey(Schema.String),
          paymentInstrumentId: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mandates/:mandateId',
    describeRoute({
      tags: ['Direct debit mandates'],
      summary: 'Get a specific mandate',
      description:
        'Returns the details of the specified [direct debit mandate](https://docs.adyen.com/business-accounts/accept-direct-debits-uk).',
      operationId: 'get-mandates-mandateId',
      responses: {
        '200': {
          description: 'OK - The request has succeeded',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MandateSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'The mandate was not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mandates/:mandateId',
    describeRoute({
      tags: ['Direct debit mandates'],
      summary: 'Amend a mandate',
      description:
        'Amend the specified [direct debit mandate](https://docs.adyen.com/business-accounts/accept-direct-debits-uk).',
      operationId: 'patch-mandates-mandateId',
      responses: {
        '202': { description: 'Accepted - The request has been accepted' },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'The mandate was not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(MandateUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mandates/:mandateId/cancel',
    describeRoute({
      tags: ['Direct debit mandates'],
      summary: 'Cancel a mandate',
      description:
        'Cancel a specified [direct debit mandate](https://docs.adyen.com/business-accounts/accept-direct-debits-uk).',
      operationId: 'post-mandates-mandateId-cancel',
      responses: {
        '202': { description: 'Accepted - The request has been accepted' },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'The mandate was not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
