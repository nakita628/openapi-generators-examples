import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BillingEntityObjectSchema,
  BillingEntityCreateInputSchema,
  BillingEntityObjectExtendedSchema,
  BillingEntityUpdateInputSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
} from '../components'

export const billingEntitiesHandler = new Hono()
  .get(
    '/billing_entities',
    describeRoute({
      tags: ['billing_entities'],
      summary: 'List all billing entities',
      description: 'This endpoint returns a list of all billing entities in the organization',
      operationId: 'listBillingEntities',
      responses: {
        '200': {
          description: 'List of billing entities',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ billing_entities: Schema.Array(BillingEntityObjectSchema) }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing_entities',
    describeRoute({
      tags: ['billing_entities'],
      summary: 'Create a billing entity',
      description: 'This endpoint is used to create a new billing entity',
      operationId: 'createBillingEntity',
      responses: {
        '200': {
          description: 'Billing entity created',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ billing_entity: BillingEntityObjectSchema }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(BillingEntityCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing_entities/:code',
    describeRoute({
      tags: ['billing_entities'],
      summary: 'Retrieve a billing entity',
      description: 'This endpoint returns a specific billing entity by its code',
      operationId: 'getBillingEntity',
      responses: {
        '200': {
          description: 'Billing entity details',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ billing_entity: BillingEntityObjectExtendedSchema }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['acme_corp'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billing_entities/:code',
    describeRoute({
      tags: ['billing_entities'],
      summary: 'Update a billing entity',
      description: 'This endpoint is used to update an existing billing entity',
      operationId: 'updateBillingEntity',
      responses: {
        '200': {
          description: 'Billing entity updated',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ billing_entity: BillingEntityObjectExtendedSchema }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['acme_corp'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BillingEntityUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
