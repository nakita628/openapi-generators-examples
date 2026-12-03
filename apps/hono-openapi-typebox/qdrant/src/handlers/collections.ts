import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(ShardKeysResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateShardingKeySchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DropShardingKeySchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(CollectionsResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(CollectionInfoSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateCollectionSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateCollectionSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ChangeAliasesOperationSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(UpdateResultSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ordering: Type.Optional(WriteOrderingSchema),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateFieldIndexSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(CollectionExistenceSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(UpdateResultSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ collection_name: Type.String(), field_name: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ordering: Type.Optional(WriteOrderingSchema),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(UpdateResultSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ collection_name: Type.String(), vector_name: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ordering: Type.Optional(WriteOrderingSchema),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(VectorNameConfigSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(UpdateResultSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ collection_name: Type.String(), vector_name: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ordering: Type.Optional(WriteOrderingSchema),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(CollectionClusterInfoSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ClusterOperationsSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(OptimizationsResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          with: Type.Optional(Type.String()),
          completed_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '16' }),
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
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(CollectionsAliasesResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Boolean()),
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
                toStandardSchemaV1(
                  Type.Object({
                    time: Type.Optional(
                      Type.Number({ description: 'Time spent to process this request' }),
                    ),
                    status: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          priority: Type.Optional(SnapshotPrioritySchema),
          checksum: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('form', toStandardSchemaV1(Type.Object({ snapshot: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Boolean()),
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
                toStandardSchemaV1(
                  Type.Object({
                    time: Type.Optional(
                      Type.Number({ description: 'Time spent to process this request' }),
                    ),
                    status: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SnapshotRecoverSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Array(SnapshotDescriptionSchema)),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(SnapshotDescriptionSchema),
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
                toStandardSchemaV1(
                  Type.Object({
                    time: Type.Optional(
                      Type.Number({ description: 'Time spent to process this request' }),
                    ),
                    status: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ collection_name: Type.String(), snapshot_name: Type.String() }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Boolean()),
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
                toStandardSchemaV1(
                  Type.Object({
                    time: Type.Optional(
                      Type.Number({ description: 'Time spent to process this request' }),
                    ),
                    status: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ collection_name: Type.String(), snapshot_name: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_name: Type.String(),
          shard_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Boolean()),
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
                toStandardSchemaV1(
                  Type.Object({
                    time: Type.Optional(
                      Type.Number({ description: 'Time spent to process this request' }),
                    ),
                    status: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_name: Type.String(),
          shard_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          priority: Type.Optional(SnapshotPrioritySchema),
          checksum: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('form', toStandardSchemaV1(Type.Object({ snapshot: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Boolean()),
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
                toStandardSchemaV1(
                  Type.Object({
                    time: Type.Optional(
                      Type.Number({ description: 'Time spent to process this request' }),
                    ),
                    status: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_name: Type.String(),
          shard_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ShardSnapshotRecoverSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Array(SnapshotDescriptionSchema)),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_name: Type.String(),
          shard_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(SnapshotDescriptionSchema),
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
                toStandardSchemaV1(
                  Type.Object({
                    time: Type.Optional(
                      Type.Number({ description: 'Time spent to process this request' }),
                    ),
                    status: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_name: Type.String(),
          shard_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_name: Type.String(),
          shard_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          snapshot_name: Type.String(),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Boolean()),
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
                toStandardSchemaV1(
                  Type.Object({
                    time: Type.Optional(
                      Type.Number({ description: 'Time spent to process this request' }),
                    ),
                    status: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_name: Type.String(),
          shard_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          snapshot_name: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(RecordSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_name: Type.String(),
          id: Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String({ format: 'uuid', examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
            ],
            { description: 'Type, used for specifying point ID in user interface' },
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          consistency: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                ReadConsistencyTypeSchema,
              ],
              {
                description:
                  'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
              },
            ),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(UpdateResultSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ordering: Type.Optional(WriteOrderingSchema),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PointInsertOperationsSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Array(RecordSchema)),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          consistency: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                ReadConsistencyTypeSchema,
              ],
              {
                description:
                  'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
              },
            ),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PointRequestSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(UpdateResultSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ordering: Type.Optional(WriteOrderingSchema),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PointsSelectorSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(UpdateResultSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ordering: Type.Optional(WriteOrderingSchema),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateVectorsSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(UpdateResultSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ordering: Type.Optional(WriteOrderingSchema),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DeleteVectorsSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(UpdateResultSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ordering: Type.Optional(WriteOrderingSchema),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SetPayloadSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(UpdateResultSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ordering: Type.Optional(WriteOrderingSchema),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SetPayloadSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(UpdateResultSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ordering: Type.Optional(WriteOrderingSchema),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DeletePayloadSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(UpdateResultSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ordering: Type.Optional(WriteOrderingSchema),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PointsSelectorSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Array(UpdateResultSchema)),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ordering: Type.Optional(WriteOrderingSchema),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateOperationsSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(ScrollResultSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          consistency: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                ReadConsistencyTypeSchema,
              ],
              {
                description:
                  'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
              },
            ),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ScrollRequestSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(CountResultSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          consistency: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                ReadConsistencyTypeSchema,
              ],
              {
                description:
                  'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
              },
            ),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CountRequestSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(FacetResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          consistency: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                ReadConsistencyTypeSchema,
              ],
              {
                description:
                  'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
              },
            ),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FacetRequestSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(QueryResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          consistency: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                ReadConsistencyTypeSchema,
              ],
              {
                description:
                  'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
              },
            ),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(QueryRequestSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Array(QueryResponseSchema)),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          consistency: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                ReadConsistencyTypeSchema,
              ],
              {
                description:
                  'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
              },
            ),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(QueryRequestBatchSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(GroupsResultSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          consistency: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                ReadConsistencyTypeSchema,
              ],
              {
                description:
                  'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
              },
            ),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(QueryGroupsRequestSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(SearchMatrixPairsResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          consistency: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                ReadConsistencyTypeSchema,
              ],
              {
                description:
                  'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
              },
            ),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SearchMatrixRequestSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(SearchMatrixOffsetsResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          consistency: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                ReadConsistencyTypeSchema,
              ],
              {
                description:
                  'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
              },
            ),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SearchMatrixRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
