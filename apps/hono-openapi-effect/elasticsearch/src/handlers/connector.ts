import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TypesIdSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesIndexNameSchema,
  TypesNameSchema,
  SpecUtilsNullValueSchema,
  TypesResultSchema,
  ConnectorTypesConnectorSchema,
  ConnectorTypesConnectorConfigurationSchema,
  ConnectorTypesConnectorFeaturesSchema,
  ConnectorTypesFilteringConfigSchema,
  ConnectorTypesFilteringAdvancedSnippetSchema,
  ConnectorTypesFilteringRuleSchema,
  ConnectorTypesFilteringRulesValidationSchema,
  ConnectorTypesSyncStatusSchema,
  ConnectorTypesIngestPipelineParamsSchema,
  ConnectorTypesSchedulingConfigurationSchema,
  ConnectorTypesConnectorStatusSchema,
  ConnectorTypesConnectorSyncJobSchema,
  ConnectorTypesSyncJobTypeSchema,
  ConnectorTypesSyncJobTriggerMethodSchema,
  ConnectorPut200Response,
} from '../components'

export const connectorHandler = new Hono()
  .put(
    '/_connector/:connector_id/_check_in',
    describeRoute({
      tags: ['connector'],
      summary: 'Check in a connector',
      description:
        'Update the `last_seen` field in the connector and set it to the current timestamp.',
      operationId: 'connector-check-in',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })),
              ),
              examples: {
                ConnectorCheckInResponseExample1: { value: '{\n    "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector/:connector_id',
    describeRoute({
      tags: ['connector'],
      summary: 'Get a connector',
      description: 'Get the details about a connector.',
      operationId: 'connector-get',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorTypesConnectorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_deleted: Schema.String.check(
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
    '/_connector/:connector_id',
    describeRoute({
      tags: ['connector'],
      summary: 'Create or update a connector',
      operationId: 'connector-put',
      responses: { '200': ConnectorPut200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          index_name: Schema.optionalKey(TypesIndexNameSchema),
          is_native: Schema.optionalKey(Schema.Boolean),
          language: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          service_type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_connector/:connector_id',
    describeRoute({
      tags: ['connector'],
      summary: 'Delete a connector',
      description:
        'Removes a connector and associated sync jobs.\nThis is a destructive action that is not recoverable.\nNOTE: This action doesn’t delete any API keys, ingest pipelines, or data indices associated with the connector.\nThese need to be removed manually.',
      operationId: 'connector-delete',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
              examples: {
                ConnectorDeleteResponseExample1: { value: '{\n    "acknowledged": true\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delete_sync_jobs: Schema.String.check(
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
          hard: Schema.String.check(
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
    '/_connector',
    describeRoute({
      tags: ['connector'],
      summary: 'Get all connectors',
      description: 'Get information about all connectors.',
      operationId: 'connector-list',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number,
                    results: Schema.Array(ConnectorTypesConnectorSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          index_name: Schema.optionalKey(
            Schema.Union([
              TypesIndexNameSchema,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(TypesIndexNameSchema)),
              ),
            ]),
          ),
          connector_name: Schema.optionalKey(
            Schema.Union([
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
          ),
          service_type: Schema.optionalKey(
            Schema.Union([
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
          ),
          include_deleted: Schema.String.check(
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
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector',
    describeRoute({
      tags: ['connector'],
      summary: 'Create or update a connector',
      operationId: 'connector-put-1',
      responses: { '200': ConnectorPut200Response },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          index_name: Schema.optionalKey(TypesIndexNameSchema),
          is_native: Schema.optionalKey(Schema.Boolean),
          language: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          service_type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_connector',
    describeRoute({
      tags: ['connector'],
      summary: 'Create a connector',
      description:
        'Connectors are Elasticsearch integrations that bring content from third-party data sources, which can be deployed on Elastic Cloud or hosted on your own infrastructure.\nElastic managed connectors (Native connectors) are a managed service on Elastic Cloud.\nSelf-managed connectors (Connector clients) are self-managed on your infrastructure.',
      operationId: 'connector-post',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: TypesResultSchema, id: TypesIdSchema }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          index_name: Schema.optionalKey(TypesIndexNameSchema),
          is_native: Schema.optionalKey(Schema.Boolean),
          language: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          service_type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_cancel',
    describeRoute({
      tags: ['connector'],
      summary: 'Cancel a connector sync job',
      description:
        'Cancel a connector sync job, which sets the status to cancelling and updates `cancellation_requested_at` to the current time.\nThe connector service is then responsible for setting the status of connector sync jobs to cancelled.',
      operationId: 'connector-sync-job-cancel',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ connector_sync_job_id: TypesIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_check_in',
    describeRoute({
      tags: ['connector'],
      summary: 'Check in a connector sync job',
      description:
        'Check in a connector sync job and set the `last_seen` field to the current time before updating it in the internal index.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
      operationId: 'connector-sync-job-check-in',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ connector_sync_job_id: TypesIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_claim',
    describeRoute({
      tags: ['connector'],
      summary: 'Claim a connector sync job',
      description:
        'This action updates the job status to `in_progress` and sets the `last_seen` and `started_at` timestamps to the current time.\nAdditionally, it can set the `sync_cursor` property for the sync job.\n\nThis API is not intended for direct connector management by users.\nIt supports the implementation of services that utilize the connector protocol to communicate with Elasticsearch.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
      operationId: 'connector-sync-job-claim',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ connector_sync_job_id: TypesIdSchema })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sync_cursor: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'The cursor object from the last incremental sync job.\nThis should reference the `sync_cursor` field in the connector state for which the job runs.',
            }),
          ),
          worker_hostname: Schema.String.annotate({
            description: 'The host name of the current system that will run the job.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector/_sync_job/:connector_sync_job_id',
    describeRoute({
      tags: ['connector'],
      summary: 'Get a connector sync job',
      operationId: 'connector-sync-job-get',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorTypesConnectorSyncJobSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ connector_sync_job_id: TypesIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_connector/_sync_job/:connector_sync_job_id',
    describeRoute({
      tags: ['connector'],
      summary: 'Delete a connector sync job',
      description:
        'Remove a connector sync job and its associated data.\nThis is a destructive action that is not recoverable.',
      operationId: 'connector-sync-job-delete',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
              examples: {
                SyncJobDeleteResponseExample1: { value: '{\n  "acknowledged": true\n}' },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ connector_sync_job_id: TypesIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_error',
    describeRoute({
      tags: ['connector'],
      summary: 'Set a connector sync job error',
      description:
        'Set the `error` field for a connector sync job and set its `status` to `error`.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
      operationId: 'connector-sync-job-error',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ connector_sync_job_id: TypesIdSchema })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          error: Schema.String.annotate({
            description: 'The error for the connector sync job error field.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector/_sync_job',
    describeRoute({
      tags: ['connector'],
      summary: 'Get all connector sync jobs',
      description:
        'Get information about all stored connector sync jobs listed by their creation date in ascending order.',
      operationId: 'connector-sync-job-list',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number,
                    results: Schema.Array(ConnectorTypesConnectorSyncJobSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          status: Schema.optionalKey(ConnectorTypesSyncStatusSchema),
          connector_id: Schema.optionalKey(TypesIdSchema),
          job_type: Schema.optionalKey(
            Schema.Union([
              ConnectorTypesSyncJobTypeSchema,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(ConnectorTypesSyncJobTypeSchema)),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_connector/_sync_job',
    describeRoute({
      tags: ['connector'],
      summary: 'Create a connector sync job',
      description:
        'Create a connector sync job document in the internal index and initialize its counters and timestamps with default values.',
      operationId: 'connector-sync-job-post',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema.annotate({ description: 'The id of the associated connector' }),
          job_type: Schema.optionalKey(ConnectorTypesSyncJobTypeSchema),
          trigger_method: Schema.optionalKey(ConnectorTypesSyncJobTriggerMethodSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_stats',
    describeRoute({
      tags: ['connector'],
      summary: 'Set the connector sync job stats',
      description:
        'Stats include: `deleted_document_count`, `indexed_document_count`, `indexed_document_volume`, and `total_document_count`.\nYou can also update `last_seen`.\nThis API is mainly used by the connector service for updating sync job information.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
      operationId: 'connector-sync-job-update-stats',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ connector_sync_job_id: TypesIdSchema })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deleted_document_count: Schema.Number.annotate({
            description: 'The number of documents the sync job deleted.',
          }),
          indexed_document_count: Schema.Number.annotate({
            description: 'The number of documents the sync job indexed.',
          }),
          indexed_document_volume: Schema.Number.annotate({
            description: 'The total size of the data (in MiB) the sync job indexed.',
          }),
          last_seen: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'The timestamp to use in the `last_seen` property for the connector sync job.',
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({ description: 'The connector-specific metadata.' }),
          ),
          total_document_count: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The total number of documents in the target index after the sync job finished.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_filtering/_activate',
    describeRoute({
      tags: ['connector'],
      summary: 'Activate the connector draft filter',
      description: 'Activates the valid draft filtering for a connector.',
      operationId: 'connector-update-active-filtering',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_api_key_id',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector API key ID',
      description:
        'Update the `api_key_id` and `api_key_secret_id` fields of a connector.\nYou can specify the ID of the API key used for authorization and the ID of the connector secret where the API key is stored.\nThe connector secret ID is required only for Elastic managed (native) connectors.\nSelf-managed connectors (connector clients) do not use this field.',
      operationId: 'connector-update-api-key-id',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })),
              ),
              examples: {
                ConnectorUpdateAPIKeyIDResponseExample1: { value: '{\n  "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key_id: Schema.optionalKey(Schema.String),
          api_key_secret_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_configuration',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector configuration',
      description: 'Update the configuration field in the connector document.',
      operationId: 'connector-update-configuration',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })),
              ),
              examples: {
                ConnectorUpdateConfigurationResponseExample1: {
                  value: '{\n  "result": "updated"\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configuration: Schema.optionalKey(ConnectorTypesConnectorConfigurationSchema),
          values: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_error',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector error field',
      description:
        'Set the error field for the connector.\nIf the error provided in the request body is non-null, the connector’s status is updated to error.\nOtherwise, if the error is reset to null, the connector status is updated to connected.',
      operationId: 'connector-update-error',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })),
              ),
              examples: {
                ConnectorUpdateErrorResponseExample1: { value: '{\n  "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ error: Schema.Union([Schema.String, SpecUtilsNullValueSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_features',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector features',
      description:
        'Update the connector features in the connector document.\nThis API can be used to control the following aspects of a connector:\n\n* document-level security\n* incremental syncs\n* advanced sync rules\n* basic sync rules\n\nNormally, the running connector service automatically manages these features.\nHowever, you can use this API to override the default behavior.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
      operationId: 'connector-update-features',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })),
              ),
              examples: {
                ConnectorUpdateFeaturesResponseExample1: { value: '{\n  "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ features: ConnectorTypesConnectorFeaturesSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_filtering',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector filtering',
      description:
        'Update the draft filtering configuration of a connector and marks the draft validation state as edited.\nThe filtering draft is activated once validated by the running Elastic connector service.\nThe filtering property is used to configure sync rules (both basic and advanced) for a connector.',
      operationId: 'connector-update-filtering',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })),
              ),
              examples: {
                ConnectorUpdateFilteringResponseExample1: { value: '{\n  "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filtering: Schema.optionalKey(Schema.Array(ConnectorTypesFilteringConfigSchema)),
          rules: Schema.optionalKey(Schema.Array(ConnectorTypesFilteringRuleSchema)),
          advanced_snippet: Schema.optionalKey(ConnectorTypesFilteringAdvancedSnippetSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_filtering/_validation',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector draft filtering validation',
      description: 'Update the draft filtering validation info for a connector.',
      operationId: 'connector-update-filtering-validation',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ validation: ConnectorTypesFilteringRulesValidationSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_index_name',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector index name',
      description:
        'Update the `index_name` field of a connector, specifying the index where the data ingested by the connector is stored.',
      operationId: 'connector-update-index-name',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })),
              ),
              examples: {
                ConnectorUpdateIndexNameResponseExample1: { value: '{\n  "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index_name: Schema.Union([TypesIndexNameSchema, SpecUtilsNullValueSchema]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_name',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector name and description',
      operationId: 'connector-update-name',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })),
              ),
              examples: {
                ConnectorUpdateNameResponseExample1: { value: '{\n  "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_native',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector is_native flag',
      operationId: 'connector-update-native',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ is_native: Schema.Boolean }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_pipeline',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector pipeline',
      description:
        'When you create a new connector, the configuration of an ingest pipeline is populated with default settings.',
      operationId: 'connector-update-pipeline',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })),
              ),
              examples: {
                ConnectorUpdatePipelineResponseExample1: { value: '{\n  "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pipeline: ConnectorTypesIngestPipelineParamsSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_scheduling',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector scheduling',
      operationId: 'connector-update-scheduling',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })),
              ),
              examples: {
                ConnectorUpdateSchedulingResponseExample1: { value: '{\n  "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ scheduling: ConnectorTypesSchedulingConfigurationSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_service_type',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector service type',
      operationId: 'connector-update-service-type',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })),
              ),
              examples: {
                ConnectorUpdateServiceTypeResponseExample1: {
                  value: '{\n  "result": "updated"\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ service_type: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_status',
    describeRoute({
      tags: ['connector'],
      summary: 'Update the connector status',
      operationId: 'connector-update-status',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })),
              ),
              examples: {
                ConnectorUpdateStatusResponseExample1: { value: '{\n  "result": "updated"\n}' },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ status: ConnectorTypesConnectorStatusSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
