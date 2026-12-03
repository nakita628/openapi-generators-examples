import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TypesIdSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesVersionStringSchema,
  GlobalReindexSourceSchema,
  TransformGetNodeStatsTransformNodeFullStatsSchema,
  MlTypesTransformAuthorizationSchema,
  TransformTypesDestinationSchema,
  TransformTypesLatestSchema,
  TransformTypesPivotSchema,
  TransformTypesRetentionPolicyContainerSchema,
  TransformTypesSettingsSchema,
  TransformTypesSourceSchema,
  TransformTypesSyncContainerSchema,
  TransformGetTransformStatsTransformStatsSchema,
  TransformGetTransform200Response,
  TransformPreviewTransform200Response,
} from '../components'

export const transformHandler = new Hono()
  .get(
    '/_transform/:transform_id',
    describeRoute({
      tags: ['transform'],
      summary: 'Get transforms',
      description:
        'Get configuration information for transforms.\n\n## Required authorization\n\n* Cluster privileges: `monitor_transform`\n',
      operationId: 'transform-get-transform',
      responses: { '200': TransformGetTransform200Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transform_id: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          from: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          exclude_generated: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_transform/:transform_id',
    describeRoute({
      tags: ['transform'],
      summary: 'Create a transform',
      description:
        'Creates a transform.\n\nA transform copies data from source indices, transforms it, and persists it into an entity-centric destination index. You can also think of the destination index as a two-dimensional tabular data structure (known as\na data frame). The ID for each document in the data frame is generated from a hash of the entity, so there is a\nunique row per entity.\n\nYou must choose either the latest or pivot method for your transform; you cannot use both in a single transform. If\nyou choose to use the pivot method for your transform, the entities are defined by the set of `group_by` fields in\nthe pivot object. If you choose to use the latest method, the entities are defined by the `unique_key` field values\nin the latest object.\n\nYou must have `create_index`, `index`, and `read` privileges on the destination index and `read` and\n`view_index_metadata` privileges on the source indices. When Elasticsearch security features are enabled, the\ntransform remembers which roles the user that created it had at the time of creation and uses those same roles. If\nthose roles do not have the required privileges on the source and destination indices, the transform fails when it\nattempts unauthorized operations.\n\nNOTE: You must use Kibana or this API to create a transform. Do not add a transform directly into any\n`.transform-internal*` indices using the Elasticsearch index API. If Elasticsearch security features are enabled, do\nnot give users any privileges on `.transform-internal*` indices. If you used transforms prior to 7.5, also do not\ngive users any privileges on `.data-frame-internal*` indices.\n\n## Required authorization\n\n* Index privileges: `create_index`,`read`,`index`,`view_index_metadata`\n* Cluster privileges: `manage_transform`\n',
      operationId: 'transform-put-transform',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
              examples: {
                PutTransformResponseExample1: {
                  description: 'A successful response when creating a transform.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transform_id: TypesIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          defer_validation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dest: TransformTypesDestinationSchema.annotate({
            description: 'The destination for the transform.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free text description of the transform.' }),
          ),
          frequency: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The interval between checks for changes in the source indices when the transform is running continuously. Also\ndetermines the retry interval in the event of transient failures while the transform is searching or indexing.\nThe minimum value is `1s` and the maximum is `1h`.',
          }),
          latest: Schema.optionalKey(
            TransformTypesLatestSchema.annotate({
              description:
                'The latest method transforms the data by finding the latest document for each unique key.',
            }),
          ),
          _meta: Schema.optionalKey(
            TypesMetadataSchema.annotate({ description: 'Defines optional transform metadata.' }),
          ),
          pivot: Schema.optionalKey(
            TransformTypesPivotSchema.annotate({
              description:
                'The pivot method transforms the data by aggregating and grouping it. These objects define the group by fields\nand the aggregation to reduce the data.',
            }),
          ),
          retention_policy: Schema.optionalKey(
            TransformTypesRetentionPolicyContainerSchema.annotate({
              description:
                'Defines a retention policy for the transform. Data that meets the defined criteria is deleted from the\ndestination index.',
            }),
          ),
          settings: Schema.optionalKey(
            TransformTypesSettingsSchema.annotate({
              description: 'Defines optional transform settings.',
            }),
          ),
          source: TransformTypesSourceSchema.annotate({
            description: 'The source of the data for the transform.',
          }),
          sync: Schema.optionalKey(
            TransformTypesSyncContainerSchema.annotate({
              description: 'Defines the properties transforms require to run continuously.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_transform/:transform_id',
    describeRoute({
      tags: ['transform'],
      summary: 'Delete a transform',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_transform`\n',
      operationId: 'transform-delete-transform',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
              examples: {
                DeleteTransformResponseExample1: {
                  description: 'A successful response when the transform is deleted.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transform_id: TypesIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          delete_dest_index: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_transform/_node_stats',
    describeRoute({
      tags: ['transform'],
      summary: 'Get node stats',
      description:
        'Get per-node information about transform usage.\n\n## Required authorization\n\n* Cluster privileges: `manage_transform`\n',
      operationId: 'transform-get-node-stats',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TransformGetNodeStatsTransformNodeFullStatsSchema),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_transform',
    describeRoute({
      tags: ['transform'],
      summary: 'Get transforms',
      description:
        'Get configuration information for transforms.\n\n## Required authorization\n\n* Cluster privileges: `monitor_transform`\n',
      operationId: 'transform-get-transform-1',
      responses: { '200': TransformGetTransform200Response },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          from: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          exclude_generated: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_transform/:transform_id/_stats',
    describeRoute({
      tags: ['transform'],
      summary: 'Get transform stats',
      description:
        'Get usage information for transforms.\n\n## Required authorization\n\n* Index privileges: `read`,`view_index_metadata`\n* Cluster privileges: `monitor_transform`\n',
      operationId: 'transform-get-transform-stats',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number,
                    transforms: Schema.Array(TransformGetTransformStatsTransformStatsSchema),
                  }),
                ),
              ),
              examples: {
                GetTransformStatsResponseExample1: {
                  description:
                    'A successful response that contains usage information for a transform.',
                  value:
                    '{\n  "count": 1,\n  "transforms": [\n    {\n      "id": "ecommerce-customer-transform",\n      "state": "started",\n      "node": {\n        "id": "cpTIGMsVQ8Gqwqlxxxxxxx",\n        "name": "my.home",\n        "ephemeral_id": "5-L21nFsQxxxxxxxxxx-xx",\n        "transport_address": "127.0.0.1:9300",\n        "attributes": {}\n      },\n      "stats": {\n        "pages_processed": 78,\n        "documents_processed": 6027,\n        "documents_indexed": 68,\n        "documents_deleted": 22,\n        "delete_time_in_ms": 214,\n        "trigger_count": 168,\n        "index_time_in_ms": 412,\n        "index_total": 20,\n        "index_failures": 0,\n        "search_time_in_ms": 353,\n        "search_total": 78,\n        "search_failures": 0,\n        "processing_time_in_ms": 8,\n        "processing_total": 78,\n        "exponential_avg_checkpoint_duration_ms": 97.30637923893185,\n        "exponential_avg_documents_indexed": 2.2064915040974062,\n        "exponential_avg_documents_processed": 179.89419945785045\n      },\n      "checkpointing": {\n        "last": {\n          "checkpoint": 20,\n          "timestamp_millis": 1585344558220,\n          "time_upper_bound_millis": 1585344498220\n        },\n        "changes_last_detected_at": 1585344558219\n      },\n      "health": {\n        "status": "green"\n      }\n    }\n  ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transform_id: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          basic: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          from: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_transform/:transform_id/_preview',
    describeRoute({
      tags: ['transform'],
      summary: 'Preview a transform',
      description:
        'Generates a preview of the results that you will get when you create a transform with the same configuration.\n\nIt returns a maximum of 100 results. The calculations are based on all the current data in the source index. It also\ngenerates a list of mappings and settings for the destination index. These values are determined based on the field\ntypes of the source index and the transform aggregations.\n\n## Required authorization\n\n* Index privileges: `read`,`view_index_metadata`\n* Cluster privileges: `manage_transform`\n',
      operationId: 'transform-preview-transform',
      responses: { '200': TransformPreviewTransform200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transform_id: TypesIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dest: Schema.optionalKey(
            TransformTypesDestinationSchema.annotate({
              description: 'The destination for the transform.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free text description of the transform.' }),
          ),
          frequency: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          }),
          pivot: Schema.optionalKey(
            TransformTypesPivotSchema.annotate({
              description:
                'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            }),
          ),
          source: Schema.optionalKey(
            TransformTypesSourceSchema.annotate({
              description: 'The source of the data for the transform.',
            }),
          ),
          settings: Schema.optionalKey(
            TransformTypesSettingsSchema.annotate({
              description: 'Defines optional transform settings.',
            }),
          ),
          sync: Schema.optionalKey(
            TransformTypesSyncContainerSchema.annotate({
              description: 'Defines the properties transforms require to run continuously.',
            }),
          ),
          retention_policy: Schema.optionalKey(
            TransformTypesRetentionPolicyContainerSchema.annotate({
              description:
                'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            }),
          ),
          latest: Schema.optionalKey(
            TransformTypesLatestSchema.annotate({
              description:
                'The latest method transforms the data by finding the latest document for\neach unique key.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_preview',
    describeRoute({
      tags: ['transform'],
      summary: 'Preview a transform',
      description:
        'Generates a preview of the results that you will get when you create a transform with the same configuration.\n\nIt returns a maximum of 100 results. The calculations are based on all the current data in the source index. It also\ngenerates a list of mappings and settings for the destination index. These values are determined based on the field\ntypes of the source index and the transform aggregations.\n\n## Required authorization\n\n* Index privileges: `read`,`view_index_metadata`\n* Cluster privileges: `manage_transform`\n',
      operationId: 'transform-preview-transform-1',
      responses: { '200': TransformPreviewTransform200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transform_id: TypesIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dest: Schema.optionalKey(
            TransformTypesDestinationSchema.annotate({
              description: 'The destination for the transform.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free text description of the transform.' }),
          ),
          frequency: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          }),
          pivot: Schema.optionalKey(
            TransformTypesPivotSchema.annotate({
              description:
                'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            }),
          ),
          source: Schema.optionalKey(
            TransformTypesSourceSchema.annotate({
              description: 'The source of the data for the transform.',
            }),
          ),
          settings: Schema.optionalKey(
            TransformTypesSettingsSchema.annotate({
              description: 'Defines optional transform settings.',
            }),
          ),
          sync: Schema.optionalKey(
            TransformTypesSyncContainerSchema.annotate({
              description: 'Defines the properties transforms require to run continuously.',
            }),
          ),
          retention_policy: Schema.optionalKey(
            TransformTypesRetentionPolicyContainerSchema.annotate({
              description:
                'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            }),
          ),
          latest: Schema.optionalKey(
            TransformTypesLatestSchema.annotate({
              description:
                'The latest method transforms the data by finding the latest document for\neach unique key.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_transform/_preview',
    describeRoute({
      tags: ['transform'],
      summary: 'Preview a transform',
      description:
        'Generates a preview of the results that you will get when you create a transform with the same configuration.\n\nIt returns a maximum of 100 results. The calculations are based on all the current data in the source index. It also\ngenerates a list of mappings and settings for the destination index. These values are determined based on the field\ntypes of the source index and the transform aggregations.\n\n## Required authorization\n\n* Index privileges: `read`,`view_index_metadata`\n* Cluster privileges: `manage_transform`\n',
      operationId: 'transform-preview-transform-2',
      responses: { '200': TransformPreviewTransform200Response },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dest: Schema.optionalKey(
            TransformTypesDestinationSchema.annotate({
              description: 'The destination for the transform.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free text description of the transform.' }),
          ),
          frequency: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          }),
          pivot: Schema.optionalKey(
            TransformTypesPivotSchema.annotate({
              description:
                'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            }),
          ),
          source: Schema.optionalKey(
            TransformTypesSourceSchema.annotate({
              description: 'The source of the data for the transform.',
            }),
          ),
          settings: Schema.optionalKey(
            TransformTypesSettingsSchema.annotate({
              description: 'Defines optional transform settings.',
            }),
          ),
          sync: Schema.optionalKey(
            TransformTypesSyncContainerSchema.annotate({
              description: 'Defines the properties transforms require to run continuously.',
            }),
          ),
          retention_policy: Schema.optionalKey(
            TransformTypesRetentionPolicyContainerSchema.annotate({
              description:
                'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            }),
          ),
          latest: Schema.optionalKey(
            TransformTypesLatestSchema.annotate({
              description:
                'The latest method transforms the data by finding the latest document for\neach unique key.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/_preview',
    describeRoute({
      tags: ['transform'],
      summary: 'Preview a transform',
      description:
        'Generates a preview of the results that you will get when you create a transform with the same configuration.\n\nIt returns a maximum of 100 results. The calculations are based on all the current data in the source index. It also\ngenerates a list of mappings and settings for the destination index. These values are determined based on the field\ntypes of the source index and the transform aggregations.\n\n## Required authorization\n\n* Index privileges: `read`,`view_index_metadata`\n* Cluster privileges: `manage_transform`\n',
      operationId: 'transform-preview-transform-3',
      responses: { '200': TransformPreviewTransform200Response },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dest: Schema.optionalKey(
            TransformTypesDestinationSchema.annotate({
              description: 'The destination for the transform.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free text description of the transform.' }),
          ),
          frequency: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          }),
          pivot: Schema.optionalKey(
            TransformTypesPivotSchema.annotate({
              description:
                'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            }),
          ),
          source: Schema.optionalKey(
            TransformTypesSourceSchema.annotate({
              description: 'The source of the data for the transform.',
            }),
          ),
          settings: Schema.optionalKey(
            TransformTypesSettingsSchema.annotate({
              description: 'Defines optional transform settings.',
            }),
          ),
          sync: Schema.optionalKey(
            TransformTypesSyncContainerSchema.annotate({
              description: 'Defines the properties transforms require to run continuously.',
            }),
          ),
          retention_policy: Schema.optionalKey(
            TransformTypesRetentionPolicyContainerSchema.annotate({
              description:
                'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            }),
          ),
          latest: Schema.optionalKey(
            TransformTypesLatestSchema.annotate({
              description:
                'The latest method transforms the data by finding the latest document for\neach unique key.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_reset',
    describeRoute({
      tags: ['transform'],
      summary: 'Reset a transform',
      description:
        'Before you can reset it, you must stop it; alternatively, use the `force` query parameter.\nIf the destination index was created by the transform, it is deleted.\n\n## Required authorization\n\n* Cluster privileges: `manage_transform`\n',
      operationId: 'transform-reset-transform',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
              examples: {
                ResetTransformResponseExample1: {
                  description: 'A successful response when the transform is reset.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transform_id: TypesIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_schedule_now',
    describeRoute({
      tags: ['transform'],
      summary: 'Schedule a transform to start now',
      description:
        'Instantly run a transform to process data.\nIf you run this API, the transform will process the new data instantly,\nwithout waiting for the configured frequency interval. After the API is called,\nthe transform will be processed again at `now + frequency` unless the API\nis called again in the meantime.\n\n## Required authorization\n\n* Cluster privileges: `manage_transform`\n',
      operationId: 'transform-schedule-now-transform',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
              examples: {
                ScheduleNowTransformResponseExample1: {
                  description: 'A successful response when the transform is scheduled to run now.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transform_id: TypesIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
          defer: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/set_upgrade_mode',
    describeRoute({
      tags: ['transform'],
      summary: 'Set upgrade_mode for transform indices',
      description:
        'Sets a cluster wide upgrade_mode setting that prepares transform\nindices for an upgrade.\nWhen upgrading your cluster, in some circumstances you must restart your\nnodes and reindex your transform indices. In those circumstances,\nthere must be no transforms running. You can close the transforms,\ndo the upgrade, then open all the transforms again. Alternatively,\nyou can use this API to temporarily halt tasks associated with the transforms\nand prevent new transforms from opening. You can also use this API\nduring upgrades that do not require you to reindex your transform\nindices, though stopping transforms is not a requirement in that case.\nYou can see the current value for the upgrade_mode setting by using the get\ntransform info API.\n\n## Required authorization\n\n* Cluster privileges: `manage_transform`\n',
      operationId: 'transform-set-upgrade-mode',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_start',
    describeRoute({
      tags: ['transform'],
      summary: 'Start a transform',
      description:
        'When you start a transform, it creates the destination index if it does not already exist. The `number_of_shards` is\nset to `1` and the `auto_expand_replicas` is set to `0-1`. If it is a pivot transform, it deduces the mapping\ndefinitions for the destination index from the source indices and the transform aggregations. If fields in the\ndestination index are derived from scripts (as in the case of `scripted_metric` or `bucket_script` aggregations),\nthe transform uses dynamic mappings unless an index template exists. If it is a latest transform, it does not deduce\nmapping definitions; it uses dynamic mappings. To use explicit mappings, create the destination index before you\nstart the transform. Alternatively, you can create an index template, though it does not affect the deduced mappings\nin a pivot transform.\n\nWhen the transform starts, a series of validations occur to ensure its success. If you deferred validation when you\ncreated the transform, they occur when you start the transform—​with the exception of privilege checks. When\nElasticsearch security features are enabled, the transform remembers which roles the user that created it had at the\ntime of creation and uses those same roles. If those roles do not have the required privileges on the source and\ndestination indices, the transform fails when it attempts unauthorized operations.\n\n## Required authorization\n\n* Index privileges: `read`,`view_index_metadata`\n* Cluster privileges: `manage_transform`\n',
      operationId: 'transform-start-transform',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
              examples: {
                StartTransformResponseExample1: {
                  description: 'A successful response when a transform starts.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transform_id: TypesIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
          from: Schema.optionalKey(Schema.String),
          initial_delay: Schema.optionalKey(TypesDurationSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_stop',
    describeRoute({
      tags: ['transform'],
      summary: 'Stop transforms',
      description:
        'Stops one or more transforms.\n\n## Required authorization\n\n* Cluster privileges: `manage_transform`\n',
      operationId: 'transform-stop-transform',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
              examples: {
                StopTransformResponseExample1: {
                  description: 'A successful response when a transform stops.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transform_id: TypesNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          force: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
          wait_for_checkpoint: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          wait_for_completion: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_update',
    describeRoute({
      tags: ['transform'],
      summary: 'Update a transform',
      description:
        'Updates certain properties of a transform.\n\nAll updated properties except `description` do not take effect until after the transform starts the next checkpoint,\nthus there is data consistency in each checkpoint. To use this API, you must have `read` and `view_index_metadata`\nprivileges for the source indices. You must also have `index` and `read` privileges for the destination index. When\nElasticsearch security features are enabled, the transform remembers which roles the user who updated it had at the\ntime of update and runs with those privileges.\n\n## Required authorization\n\n* Index privileges: `read`,`index`,`view_index_metadata`\n* Cluster privileges: `manage_transform`\n',
      operationId: 'transform-update-transform',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    authorization: Schema.optionalKey(MlTypesTransformAuthorizationSchema),
                    create_time: Schema.Number,
                    description: Schema.optionalKey(Schema.String),
                    dest: TransformTypesDestinationSchema,
                    frequency: Schema.optionalKey(TypesDurationSchema),
                    id: TypesIdSchema,
                    latest: Schema.optionalKey(TransformTypesLatestSchema),
                    pivot: Schema.optionalKey(TransformTypesPivotSchema),
                    retention_policy: Schema.optionalKey(
                      TransformTypesRetentionPolicyContainerSchema,
                    ),
                    settings: TransformTypesSettingsSchema,
                    source: GlobalReindexSourceSchema,
                    sync: Schema.optionalKey(TransformTypesSyncContainerSchema),
                    version: TypesVersionStringSchema,
                    _meta: Schema.optionalKey(TypesMetadataSchema),
                  }),
                ),
              ),
              examples: {
                UpdateTransformResponseExample1: {
                  description: 'A successful response when creating a transform.',
                  value:
                    '{\n  "id": "simple-kibana-ecomm-pivot",\n  "authorization": {\n    "roles": [\n      "superuser"\n    ]\n  },\n  "version": "10.0.0",\n  "create_time": 1712951576767,\n  "source": {\n    "index": [\n      "kibana_sample_data_ecommerce"\n    ],\n    "query": {\n      "term": {\n        "geoip.continent_name": {\n          "value": "Asia"\n        }\n      }\n    }\n  },\n  "dest": {\n    "index": "kibana_sample_data_ecommerce_transform_v2",\n    "pipeline": "add_timestamp_pipeline"\n  },\n  "frequency": "15m",\n  "sync": {\n    "time": {\n      "field": "order_date",\n      "delay": "120s"\n    }\n  },\n  "pivot": {\n    "group_by": {\n      "customer_id": {\n        "terms": {\n          "field": "customer_id",\n          "missing_bucket": true\n        }\n      }\n    },\n    "aggregations": {\n      "max_price": {\n        "max": {\n          "field": "taxful_total_price"\n        }\n      }\n    }\n  },\n  "description": "Maximum priced ecommerce data by customer_id in Asia",\n  "settings": {},\n  "retention_policy": {\n    "time": {\n      "field": "order_date",\n      "max_age": "30d"\n    }\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transform_id: TypesIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          defer_validation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dest: Schema.optionalKey(
            TransformTypesDestinationSchema.annotate({
              description: 'The destination for the transform.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free text description of the transform.' }),
          ),
          frequency: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          }),
          _meta: Schema.optionalKey(
            TypesMetadataSchema.annotate({ description: 'Defines optional transform metadata.' }),
          ),
          source: Schema.optionalKey(
            TransformTypesSourceSchema.annotate({
              description: 'The source of the data for the transform.',
            }),
          ),
          settings: Schema.optionalKey(
            TransformTypesSettingsSchema.annotate({
              description: 'Defines optional transform settings.',
            }),
          ),
          sync: Schema.optionalKey(
            TransformTypesSyncContainerSchema.annotate({
              description: 'Defines the properties transforms require to run continuously.',
            }),
          ),
          retention_policy: Schema.optionalKey(
            Schema.Union([
              TransformTypesRetentionPolicyContainerSchema,
              Schema.NullOr(Schema.String),
            ]).annotate({
              description:
                'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/_upgrade',
    describeRoute({
      tags: ['transform'],
      summary: 'Upgrade all transforms',
      description:
        'Transforms are compatible across minor versions and between supported major versions.\nHowever, over time, the format of transform configuration information may change.\nThis API identifies transforms that have a legacy configuration format and upgrades them to the latest version.\nIt also cleans up the internal data structures that store the transform state and checkpoints.\nThe upgrade does not affect the source and destination indices.\nThe upgrade also does not affect the roles that transforms use when Elasticsearch security features are enabled; the role used to read source data and write to the destination index remains unchanged.\n\nIf a transform upgrade step fails, the upgrade stops and an error is returned about the underlying issue.\nResolve the issue then re-run the process again.\nA summary is returned when the upgrade is finished.\n\nTo ensure continuous transforms remain running during a major version upgrade of the cluster – for example, from 7.16 to 8.0 – it is recommended to upgrade transforms before upgrading the cluster.\nYou may want to perform a recent cluster backup prior to the upgrade.\n\n## Required authorization\n\n* Cluster privileges: `manage_transform`\n',
      operationId: 'transform-upgrade-transforms',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    needs_update: Schema.Number.annotate({
                      description: 'The number of transforms that need to be upgraded.',
                    }),
                    no_action: Schema.Number.annotate({
                      description: 'The number of transforms that don’t require upgrading.',
                    }),
                    updated: Schema.Number.annotate({
                      description: 'The number of transforms that have been upgraded.',
                    }),
                  }),
                ),
              ),
              examples: {
                UpgradeTransformResponseExample1: {
                  description:
                    'A successful response contains a summary when all transforms are upgraded.',
                  value: '{\n  "needs_update": 0,\n  "updated": 2,\n  "no_action": 1\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dry_run: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
