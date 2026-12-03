import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AppliedInventoriesParametersServicePlanSchema,
  ErrorNotFoundSchema,
  OrderParametersServiceOfferingSchema,
  ServiceInstancesCollectionSchema,
  ServiceOfferingSchema,
  ServiceOfferingNodesCollectionSchema,
  ServiceOfferingsCollectionSchema,
  ServicePlansCollectionSchema,
  TagSchema,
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

export const serviceOfferingsHandler = new Hono()
  .get(
    '/service_offerings',
    describeRoute({
      description: 'Returns an array of ServiceOffering objects',
      operationId: 'listServiceOfferings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceOfferingsCollectionSchema)),
            },
          },
          description: 'ServiceOfferings collection',
        },
      },
      summary: 'List ServiceOfferings',
      tags: ['ServiceOffering'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          filter: Type.Optional(Type.Object({})),
          sort_by: Type.Optional(Type.Object({})),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_offerings/:id',
    describeRoute({
      description: 'Returns a ServiceOffering object',
      operationId: 'showServiceOffering',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceOfferingSchema)) },
          },
          description: 'ServiceOffering info',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Not found',
        },
      },
      summary: 'Show an existing ServiceOffering',
      tags: ['ServiceOffering'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^\\d+$' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_offerings/:id/applied_inventories_tags',
    describeRoute({
      description: 'Returns an array of inventories tags',
      operationId: 'appliedInventoriesTagsForServiceOffering',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(TagSchema))) },
          },
          description: 'Returns an array of inventories tags for the computing result',
        },
        '400': { description: 'BadRequest' },
      },
      summary: 'Invokes computing of ServiceInventories tags for given ServiceOffering',
      tags: ['ServiceOffering'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^\\d+$' }) }))),
    validator('json', toStandardSchemaV1(AppliedInventoriesParametersServicePlanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_offerings/:id/order',
    describeRoute({
      description: 'Returns a Task id',
      operationId: 'orderServiceOffering',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ task_id: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Returns a task ID for the order',
        },
        '400': { description: 'BadRequest' },
      },
      summary: 'Order an existing ServiceOffering',
      tags: ['ServiceOffering'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^\\d+$' }) }))),
    validator('json', toStandardSchemaV1(OrderParametersServiceOfferingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_offerings/:id/service_instances',
    describeRoute({
      description: 'Returns an array of ServiceInstance objects',
      operationId: 'listServiceOfferingServiceInstances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceInstancesCollectionSchema)),
            },
          },
          description: 'ServiceInstances collection',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Not found',
        },
      },
      summary: 'List ServiceInstances for ServiceOffering',
      tags: ['ServiceOffering'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^\\d+$' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          filter: Type.Optional(Type.Object({})),
          sort_by: Type.Optional(Type.Object({})),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_offerings/:id/service_offering_nodes',
    describeRoute({
      description: 'Returns an array of ServiceOfferingNode objects',
      operationId: 'listServiceOfferingServiceOfferingNodes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceOfferingNodesCollectionSchema)),
            },
          },
          description: 'ServiceOfferingNodes collection',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Not found',
        },
      },
      summary: 'List ServiceOfferingNodes for ServiceOffering',
      tags: ['ServiceOffering'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^\\d+$' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          filter: Type.Optional(Type.Object({})),
          sort_by: Type.Optional(Type.Object({})),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_offerings/:id/service_plans',
    describeRoute({
      description: 'Returns an array of ServicePlan objects',
      operationId: 'listServiceOfferingServicePlans',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServicePlansCollectionSchema)),
            },
          },
          description: 'ServicePlans collection',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Not found',
        },
      },
      summary: 'List ServicePlans for ServiceOffering',
      tags: ['ServiceOffering'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^\\d+$' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          filter: Type.Optional(Type.Object({})),
          sort_by: Type.Optional(Type.Object({})),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
