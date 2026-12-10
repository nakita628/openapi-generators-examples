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
      tags: ['ServiceOffering'],
      summary: 'List ServiceOfferings',
      operationId: 'listServiceOfferings',
      description: 'Returns an array of ServiceOffering objects',
      responses: {
        '200': {
          description: 'ServiceOfferings collection',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceOfferingsCollectionSchema)),
            },
          },
        },
      },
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
      tags: ['ServiceOffering'],
      summary: 'Show an existing ServiceOffering',
      operationId: 'showServiceOffering',
      description: 'Returns a ServiceOffering object',
      responses: {
        '200': {
          description: 'ServiceOffering info',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceOfferingSchema)) },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^\\d+$' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_offerings/:id/applied_inventories_tags',
    describeRoute({
      tags: ['ServiceOffering'],
      summary: 'Invokes computing of ServiceInventories tags for given ServiceOffering',
      operationId: 'appliedInventoriesTagsForServiceOffering',
      description: 'Returns an array of inventories tags',
      responses: {
        '200': {
          description: 'Returns an array of inventories tags for the computing result',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(TagSchema))) },
          },
        },
        '400': { description: 'BadRequest' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^\\d+$' }) }))),
    validator('json', toStandardSchemaV1(AppliedInventoriesParametersServicePlanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_offerings/:id/order',
    describeRoute({
      tags: ['ServiceOffering'],
      summary: 'Order an existing ServiceOffering',
      operationId: 'orderServiceOffering',
      description: 'Returns a Task id',
      responses: {
        '200': {
          description: 'Returns a task ID for the order',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ task_id: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
        '400': { description: 'BadRequest' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^\\d+$' }) }))),
    validator('json', toStandardSchemaV1(OrderParametersServiceOfferingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_offerings/:id/service_instances',
    describeRoute({
      tags: ['ServiceOffering'],
      summary: 'List ServiceInstances for ServiceOffering',
      operationId: 'listServiceOfferingServiceInstances',
      description: 'Returns an array of ServiceInstance objects',
      responses: {
        '200': {
          description: 'ServiceInstances collection',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceInstancesCollectionSchema)),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
        },
      },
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
      tags: ['ServiceOffering'],
      summary: 'List ServiceOfferingNodes for ServiceOffering',
      operationId: 'listServiceOfferingServiceOfferingNodes',
      description: 'Returns an array of ServiceOfferingNode objects',
      responses: {
        '200': {
          description: 'ServiceOfferingNodes collection',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceOfferingNodesCollectionSchema)),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
        },
      },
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
      tags: ['ServiceOffering'],
      summary: 'List ServicePlans for ServiceOffering',
      operationId: 'listServiceOfferingServicePlans',
      description: 'Returns an array of ServicePlan objects',
      responses: {
        '200': {
          description: 'ServicePlans collection',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServicePlansCollectionSchema)),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
        },
      },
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
