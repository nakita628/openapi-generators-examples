import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorResponseSchema,
  CollectionsResponseSchema,
  CollectionInfoSchema,
  PointRequestSchema,
  RecordSchema,
  UpdateResultSchema,
  ScrollRequestSchema,
  ScrollResultSchema,
  CreateCollectionSchema,
  UpdateCollectionSchema,
  ChangeAliasesOperationSchema,
  CreateFieldIndexSchema,
  PointsSelectorSchema,
  PointInsertOperationsSchema,
  SetPayloadSchema,
  DeletePayloadSchema,
  SnapshotDescriptionSchema,
  CountRequestSchema,
  CountResultSchema,
  CollectionClusterInfoSchema,
  ClusterOperationsSchema,
  CreateShardingKeySchema,
  DropShardingKeySchema,
  SnapshotRecoverSchema,
  SnapshotPrioritySchema,
  CollectionsAliasesResponseSchema,
  WriteOrderingSchema,
  ReadConsistencyTypeSchema,
  UpdateVectorsSchema,
  DeleteVectorsSchema,
  GroupsResultSchema,
  UpdateOperationsSchema,
  ShardSnapshotRecoverSchema,
  CollectionExistenceSchema,
  QueryRequestSchema,
  QueryRequestBatchSchema,
  QueryResponseSchema,
  QueryGroupsRequestSchema,
  SearchMatrixRequestSchema,
  SearchMatrixOffsetsResponseSchema,
  SearchMatrixPairsResponseSchema,
  FacetRequestSchema,
  FacetResponseSchema,
  UsageSchema,
  ShardKeysResponseSchema,
  OptimizationsResponseSchema,
  VectorNameConfigSchema,
} from '../components'

export const collectionsHandler = new Hono()
  .get(
    '/collections/:collection_name/shards',
    describeRoute({
      tags: ['Distributed'],
      summary: 'List shard keys',
      operationId: 'list_shard_keys',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(ShardKeysResponseSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection_name/shards',
    describeRoute({
      tags: ['Distributed'],
      summary: 'Create shard key',
      operationId: 'create_shard_key',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(v.boolean()),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', CreateShardingKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/shards/delete',
    describeRoute({
      tags: ['Distributed'],
      summary: 'Delete shard key',
      operationId: 'delete_shard_key',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(v.boolean()),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', DropShardingKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections',
    describeRoute({
      tags: ['Collections'],
      summary: 'List collections',
      description: 'Get list name of all existing collections',
      operationId: 'get_collections',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(CollectionsResponseSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_name',
    describeRoute({
      tags: ['Collections'],
      summary: 'Collection info',
      description: 'Get detailed information about specified existing collection',
      operationId: 'get_collection',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(CollectionInfoSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection_name',
    describeRoute({
      tags: ['Collections'],
      summary: 'Create collection',
      description: 'Create new collection with given parameters',
      operationId: 'create_collection',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(v.boolean()),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', CreateCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_name',
    describeRoute({
      tags: ['Collections'],
      summary: 'Delete collection',
      description: 'Drop collection and all associated data',
      operationId: 'delete_collection',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(v.boolean()),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/collections/:collection_name',
    describeRoute({
      tags: ['Collections'],
      summary: 'Update collection parameters',
      description: 'Update parameters of the existing collection',
      operationId: 'update_collection',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(v.boolean()),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', UpdateCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/aliases',
    describeRoute({
      tags: ['Aliases'],
      summary: 'Update aliases of the collections',
      operationId: 'update_aliases',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(v.boolean()),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', ChangeAliasesOperationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection_name/index',
    describeRoute({
      tags: ['Indexes'],
      summary: 'Create index for field in collection',
      description: 'Create index for field in collection',
      operationId: 'create_field_index',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(UpdateResultSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          ordering: WriteOrderingSchema,
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', CreateFieldIndexSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_name/exists',
    describeRoute({
      tags: ['Collections'],
      summary: 'Check the existence of a collection',
      description: 'Returns "true" if the given collection name exists, and "false" otherwise',
      operationId: 'collection_exists',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(CollectionExistenceSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_name/index/:field_name',
    describeRoute({
      tags: ['Indexes'],
      summary: 'Delete index for field in collection',
      description: 'Delete field index for collection',
      operationId: 'delete_field_index',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(UpdateResultSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string(), field_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          ordering: WriteOrderingSchema,
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection_name/vectors/:vector_name',
    describeRoute({
      tags: ['Collections'],
      summary: 'Create named vector',
      description: 'Create a new named vector on an existing collection',
      operationId: 'create_vector_name',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(UpdateResultSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string(), vector_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          ordering: WriteOrderingSchema,
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', VectorNameConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_name/vectors/:vector_name',
    describeRoute({
      tags: ['Collections'],
      summary: 'Delete named vector',
      description: 'Delete a named vector from a collection',
      operationId: 'delete_vector_name',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(UpdateResultSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string(), vector_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          ordering: WriteOrderingSchema,
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_name/cluster',
    describeRoute({
      tags: ['Distributed'],
      summary: 'Collection cluster info',
      description: 'Get cluster information for a collection',
      operationId: 'collection_cluster_info',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(CollectionClusterInfoSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/cluster',
    describeRoute({
      tags: ['Distributed'],
      summary: 'Update collection cluster setup',
      operationId: 'update_collection_cluster',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(v.boolean()),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', ClusterOperationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_name/optimizations',
    describeRoute({
      tags: ['Collections'],
      summary: 'Get optimization progress',
      description: 'Get progress of ongoing and completed optimizations for a collection',
      operationId: 'get_optimizations',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(OptimizationsResponseSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.object({
        with: v.optional(v.string()),
        completed_limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '16',
          ),
          v.metadata({ default: 16 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_name/aliases',
    describeRoute({
      tags: ['Aliases'],
      summary: 'List aliases for collection',
      description: 'Get list of all aliases for a collection',
      operationId: 'get_collection_aliases',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(CollectionsAliasesResponseSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/snapshots/upload',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Recover from an uploaded snapshot',
      description:
        'Recover local collection data from an uploaded snapshot. This will overwrite any data, stored on this node, for the collection. If collection does not exist - it will be created.',
      operationId: 'recover_from_uploaded_snapshot',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    time: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                    status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                    result: v.boolean(),
                  }),
                ),
              ),
            },
          },
        },
        '202': {
          description: 'operation is accepted',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    time: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                    ),
                    status: v.string(),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          priority: SnapshotPrioritySchema,
          checksum: v.string(),
        }),
      ),
    ),
    validator('form', v.partial(v.object({ snapshot: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection_name/snapshots/recover',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Recover from a snapshot',
      description:
        'Recover local collection data from a snapshot. This will overwrite any data, stored on this node, for the collection. If collection does not exist - it will be created.',
      operationId: 'recover_from_snapshot',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    time: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                    status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                    result: v.boolean(),
                  }),
                ),
              ),
            },
          },
        },
        '202': {
          description: 'operation is accepted',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    time: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                    ),
                    status: v.string(),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', SnapshotRecoverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_name/snapshots',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'List collection snapshots',
      description: 'Get list of snapshots for a collection',
      operationId: 'list_snapshots',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(v.array(SnapshotDescriptionSchema)),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/snapshots',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Create collection snapshot',
      description: 'Create new snapshot for a collection',
      operationId: 'create_snapshot',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    time: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                    status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                    result: SnapshotDescriptionSchema,
                  }),
                ),
              ),
            },
          },
        },
        '202': {
          description: 'operation is accepted',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    time: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                    ),
                    status: v.string(),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_name/snapshots/:snapshot_name',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Download collection snapshot',
      description: 'Download specified snapshot from a collection as a file',
      operationId: 'get_snapshot',
      responses: {
        '200': {
          description: 'Snapshot file',
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string(), snapshot_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_name/snapshots/:snapshot_name',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Delete collection snapshot',
      description: 'Delete snapshot for a collection',
      operationId: 'delete_snapshot',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    time: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                    status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                    result: v.boolean(),
                  }),
                ),
              ),
            },
          },
        },
        '202': {
          description: 'operation is accepted',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    time: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                    ),
                    status: v.string(),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string(), snapshot_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_name/shards/:shard_id/snapshot',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Download shard snapshot',
      description: 'Stream the current state of a shard as a snapshot file',
      operationId: 'stream_shard_snapshot',
      responses: {
        '200': {
          description: 'Snapshot file',
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        collection_name: v.string(),
        shard_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/shards/:shard_id/snapshots/upload',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Recover shard from an uploaded snapshot',
      description:
        'Recover shard of a local collection from an uploaded snapshot. This will overwrite any data, stored on this node, for the collection shard.',
      operationId: 'recover_shard_from_uploaded_snapshot',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    time: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                    status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                    result: v.boolean(),
                  }),
                ),
              ),
            },
          },
        },
        '202': {
          description: 'operation is accepted',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    time: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                    ),
                    status: v.string(),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        collection_name: v.string(),
        shard_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          priority: SnapshotPrioritySchema,
          checksum: v.string(),
        }),
      ),
    ),
    validator('form', v.partial(v.object({ snapshot: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection_name/shards/:shard_id/snapshots/recover',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Recover from a snapshot',
      description:
        'Recover shard of a local collection data from a snapshot. This will overwrite any data, stored in this shard, for the collection.',
      operationId: 'recover_shard_from_snapshot',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    time: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                    status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                    result: v.boolean(),
                  }),
                ),
              ),
            },
          },
        },
        '202': {
          description: 'operation is accepted',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    time: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                    ),
                    status: v.string(),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        collection_name: v.string(),
        shard_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', ShardSnapshotRecoverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_name/shards/:shard_id/snapshots',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'List shards snapshots for a collection',
      description: 'Get list of snapshots for a shard of a collection',
      operationId: 'list_shard_snapshots',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(v.array(SnapshotDescriptionSchema)),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        collection_name: v.string(),
        shard_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/shards/:shard_id/snapshots',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Create shard snapshot',
      description: 'Create new snapshot of a shard for a collection',
      operationId: 'create_shard_snapshot',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    time: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                    status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                    result: SnapshotDescriptionSchema,
                  }),
                ),
              ),
            },
          },
        },
        '202': {
          description: 'operation is accepted',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    time: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                    ),
                    status: v.string(),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        collection_name: v.string(),
        shard_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_name/shards/:shard_id/snapshots/:snapshot_name',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Download collection snapshot',
      description: 'Download specified snapshot of a shard from a collection as a file',
      operationId: 'get_shard_snapshot',
      responses: {
        '200': {
          description: 'Snapshot file',
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        collection_name: v.string(),
        shard_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        snapshot_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_name/shards/:shard_id/snapshots/:snapshot_name',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Delete shard snapshot',
      description: 'Delete snapshot of a shard for a collection',
      operationId: 'delete_shard_snapshot',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    time: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                    status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                    result: v.boolean(),
                  }),
                ),
              ),
            },
          },
        },
        '202': {
          description: 'operation is accepted',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    time: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                    ),
                    status: v.string(),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        collection_name: v.string(),
        shard_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        snapshot_name: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_name/points/:id',
    describeRoute({
      tags: ['Points'],
      summary: 'Get point',
      description: 'Retrieve full information of single point by id',
      operationId: 'get_point',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(RecordSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        collection_name: v.string(),
        id: v.pipe(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(0n),
                v.maxValue(18446744073709551615n),
                v.minValue(0n),
              ),
              v.metadata({ examples: [42] }),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
            ),
          ]),
          v.description('Type, used for specifying point ID in user interface'),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          consistency: v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              ReadConsistencyTypeSchema,
            ]),
            v.description(
              'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
            ),
          ),
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection_name/points',
    describeRoute({
      tags: ['Points'],
      summary: 'Upsert points',
      description:
        'Perform insert + updates on points. If point with given ID already exists - it will be overwritten.',
      operationId: 'upsert_points',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(UpdateResultSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          ordering: WriteOrderingSchema,
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', PointInsertOperationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/points',
    describeRoute({
      tags: ['Points'],
      summary: 'Get points',
      description: 'Retrieve multiple points by specified IDs',
      operationId: 'get_points',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(v.array(RecordSchema)),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          consistency: v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              ReadConsistencyTypeSchema,
            ]),
            v.description(
              'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
            ),
          ),
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', PointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/points/delete',
    describeRoute({
      tags: ['Points'],
      summary: 'Delete points',
      description: 'Delete points',
      operationId: 'delete_points',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(UpdateResultSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          ordering: WriteOrderingSchema,
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', PointsSelectorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection_name/points/vectors',
    describeRoute({
      tags: ['Points'],
      summary: 'Update vectors',
      description: 'Update specified named vectors on points, keep unspecified vectors intact.',
      operationId: 'update_vectors',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(UpdateResultSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          ordering: WriteOrderingSchema,
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', UpdateVectorsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/points/vectors/delete',
    describeRoute({
      tags: ['Points'],
      summary: 'Delete vectors',
      description: 'Delete named vectors from the given points.',
      operationId: 'delete_vectors',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(UpdateResultSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          ordering: WriteOrderingSchema,
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', DeleteVectorsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection_name/points/payload',
    describeRoute({
      tags: ['Points'],
      summary: 'Overwrite payload',
      description: 'Replace full payload of points with new one',
      operationId: 'overwrite_payload',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(UpdateResultSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          ordering: WriteOrderingSchema,
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', SetPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/points/payload',
    describeRoute({
      tags: ['Points'],
      summary: 'Set payload',
      description: 'Set payload values for points',
      operationId: 'set_payload',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(UpdateResultSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          ordering: WriteOrderingSchema,
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', SetPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/points/payload/delete',
    describeRoute({
      tags: ['Points'],
      summary: 'Delete payload',
      description: 'Delete specified key payload for points',
      operationId: 'delete_payload',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(UpdateResultSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          ordering: WriteOrderingSchema,
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', DeletePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/points/payload/clear',
    describeRoute({
      tags: ['Points'],
      summary: 'Clear payload',
      description: 'Remove all payload for specified points',
      operationId: 'clear_payload',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(UpdateResultSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          ordering: WriteOrderingSchema,
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', PointsSelectorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/points/batch',
    describeRoute({
      tags: ['Points'],
      summary: 'Batch update points',
      description: 'Apply a series of update operations for points, vectors and payloads',
      operationId: 'batch_update',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(v.array(UpdateResultSchema)),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          wait: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          ordering: WriteOrderingSchema,
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', UpdateOperationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/points/scroll',
    describeRoute({
      tags: ['Points'],
      summary: 'Scroll points',
      description:
        'Scroll request - paginate over all points which matches given filtering condition',
      operationId: 'scroll_points',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(ScrollResultSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          consistency: v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              ReadConsistencyTypeSchema,
            ]),
            v.description(
              'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
            ),
          ),
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', ScrollRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/points/count',
    describeRoute({
      tags: ['Points'],
      summary: 'Count points',
      description: 'Count points which matches given filtering condition',
      operationId: 'count_points',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(CountResultSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          consistency: v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              ReadConsistencyTypeSchema,
            ]),
            v.description(
              'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
            ),
          ),
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', CountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/facet',
    describeRoute({
      tags: ['Points'],
      summary: 'Facet a payload key with a given filter.',
      description:
        'Count points that satisfy the given filter for each unique value of a payload key.',
      operationId: 'facet',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(FacetResponseSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          consistency: v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              ReadConsistencyTypeSchema,
            ]),
            v.description(
              'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
            ),
          ),
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', FacetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/points/query',
    describeRoute({
      tags: ['Search'],
      summary: 'Query points',
      description:
        'Universally query points. This endpoint covers all capabilities of search, recommend, discover, filters. But also enables hybrid and multi-stage queries.',
      operationId: 'query_points',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(QueryResponseSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          consistency: v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              ReadConsistencyTypeSchema,
            ]),
            v.description(
              'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
            ),
          ),
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', QueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/points/query/batch',
    describeRoute({
      tags: ['Search'],
      summary: 'Query points in batch',
      description:
        'Universally query points in batch. This endpoint covers all capabilities of search, recommend, discover, filters. But also enables hybrid and multi-stage queries.',
      operationId: 'query_batch_points',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(v.array(QueryResponseSchema)),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          consistency: v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              ReadConsistencyTypeSchema,
            ]),
            v.description(
              'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
            ),
          ),
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', QueryRequestBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/points/query/groups',
    describeRoute({
      tags: ['Search'],
      summary: 'Query points, grouped by a given payload field',
      description: 'Universally query points, grouped by a given payload field',
      operationId: 'query_points_groups',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(GroupsResultSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          consistency: v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              ReadConsistencyTypeSchema,
            ]),
            v.description(
              'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
            ),
          ),
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', QueryGroupsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/points/search/matrix/pairs',
    describeRoute({
      tags: ['Search'],
      summary: 'Search points matrix distance pairs',
      description: 'Compute distance matrix for sampled points with a pair based output format',
      operationId: 'search_matrix_pairs',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(SearchMatrixPairsResponseSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          consistency: v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              ReadConsistencyTypeSchema,
            ]),
            v.description(
              'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
            ),
          ),
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', SearchMatrixRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_name/points/search/matrix/offsets',
    describeRoute({
      tags: ['Search'],
      summary: 'Search points matrix distance offsets',
      description: 'Compute distance matrix for sampled points with an offset based output format',
      operationId: 'search_matrix_offsets',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                  time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Time spent to process this request'),
                      v.metadata({ examples: [0.002] }),
                    ),
                  ),
                  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                  result: v.optional(SearchMatrixOffsetsResponseSchema),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collection_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          consistency: v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              ReadConsistencyTypeSchema,
            ]),
            v.description(
              'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
            ),
          ),
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        }),
      ),
    ),
    validator('json', SearchMatrixRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
