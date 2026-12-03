import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesIndexNameSchema,
  TypesNameSchema,
  SpecUtilsNullValueSchema,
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
  ConnectorTypesSyncJobTypeSchema,
  ConnectorTypesSyncJobTriggerMethodSchema,
} from '../components'

export const connectorHandler = new Hono()
  .put(
    '/_connector/:connector_id/_check_in',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector/:connector_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ connector_sync_job_id: TypesIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_check_in',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ connector_sync_job_id: TypesIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_claim',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ connector_sync_job_id: TypesIdSchema })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ connector_sync_job_id: TypesIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_connector/_sync_job/:connector_sync_job_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ connector_sync_job_id: TypesIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_error',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ connector_sync_job_id: TypesIdSchema })),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ connector_sync_job_id: TypesIdSchema })),
    ),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_api_key_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ error: Schema.Union([Schema.String, SpecUtilsNullValueSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_features',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ features: ConnectorTypesConnectorFeaturesSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_filtering',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ validation: ConnectorTypesFilteringRulesValidationSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_index_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ is_native: Schema.Boolean }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_pipeline',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pipeline: ConnectorTypesIngestPipelineParamsSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_scheduling',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ scheduling: ConnectorTypesSchedulingConfigurationSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_service_type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ service_type: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ status: ConnectorTypesConnectorStatusSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
