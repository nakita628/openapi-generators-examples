import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorNotFoundSchema,
  ServiceInstancesCollectionSchema,
  ServiceInventoriesCollectionSchema,
  ServiceOfferingNodesCollectionSchema,
  ServiceOfferingsCollectionSchema,
  ServicePlansCollectionSchema,
  SourceSchema,
  SourcesCollectionSchema,
  TasksCollectionSchema,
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

export const sourcesHandler = new Hono()
  .get(
    '/sources',
    describeRoute({
      description: 'Returns an array of Source objects',
      operationId: 'listSources',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SourcesCollectionSchema)) },
          },
          description: 'Sources collection',
        },
      },
      summary: 'List Sources',
      tags: ['Source'],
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
    '/sources/:id',
    describeRoute({
      description: 'Returns a Source object',
      operationId: 'showSource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SourceSchema)) } },
          description: 'Source info',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Not found',
        },
      },
      summary: 'Show an existing Source',
      tags: ['Source'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^\\d+$' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/:id/incremental_refresh',
    describeRoute({
      description: 'Incremental Refresh a source object',
      operationId: 'incrementalRefreshSource',
      responses: {
        '204': { description: 'Updated, no content' },
        '400': { description: 'Bad request' },
        '404': { description: 'Not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Incremental Refresh an existing Source',
      tags: ['Source'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^\\d+$' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/:id/refresh',
    describeRoute({
      description: 'Refresh a source object',
      operationId: 'refreshSource',
      responses: {
        '204': { description: 'Updated, no content' },
        '400': { description: 'Bad request' },
        '404': { description: 'Not found' },
        '429': { description: 'Too many requests' },
      },
      summary: ' Refresh an existing Source',
      tags: ['Source'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^\\d+$' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/:id/service_instances',
    describeRoute({
      description: 'Returns an array of ServiceInstance objects',
      operationId: 'listSourceServiceInstances',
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
      summary: 'List ServiceInstances for Source',
      tags: ['Source'],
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
    '/sources/:id/service_inventories',
    describeRoute({
      description: 'Returns an array of ServiceInventory objects',
      operationId: 'listSourceServiceInventories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceInventoriesCollectionSchema)),
            },
          },
          description: 'ServiceInventories collection',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Not found',
        },
      },
      summary: 'List ServiceInventories for Source',
      tags: ['Source'],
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
    '/sources/:id/service_offering_nodes',
    describeRoute({
      description: 'Returns an array of ServiceOfferingNode objects',
      operationId: 'listSourceServiceOfferingNodes',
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
      summary: 'List ServiceOfferingNodes for Source',
      tags: ['Source'],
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
    '/sources/:id/service_offerings',
    describeRoute({
      description: 'Returns an array of ServiceOffering objects',
      operationId: 'listSourceServiceOfferings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceOfferingsCollectionSchema)),
            },
          },
          description: 'ServiceOfferings collection',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Not found',
        },
      },
      summary: 'List ServiceOfferings for Source',
      tags: ['Source'],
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
    '/sources/:id/service_plans',
    describeRoute({
      description: 'Returns an array of ServicePlan objects',
      operationId: 'listSourceServicePlans',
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
      summary: 'List ServicePlans for Source',
      tags: ['Source'],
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
    '/sources/:id/tasks',
    describeRoute({
      description: 'Returns an array of Task objects',
      operationId: 'listSourceTasks',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TasksCollectionSchema)) },
          },
          description: 'Tasks collection',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Not found',
        },
      },
      summary: 'List Tasks for Source',
      tags: ['Source'],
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
