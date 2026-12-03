import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  Type.Object({ billing_entities: Type.Array(BillingEntityObjectSchema) }),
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
                toStandardSchemaV1(Type.Object({ billing_entity: BillingEntityObjectSchema })),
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
    validator('json', toStandardSchemaV1(BillingEntityCreateInputSchema)),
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
                toStandardSchemaV1(
                  Type.Object({ billing_entity: BillingEntityObjectExtendedSchema }),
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
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['acme_corp'] }) })),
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
                toStandardSchemaV1(
                  Type.Object({ billing_entity: BillingEntityObjectExtendedSchema }),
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
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['acme_corp'] }) })),
    ),
    validator('json', toStandardSchemaV1(BillingEntityUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
