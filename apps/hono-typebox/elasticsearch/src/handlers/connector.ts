import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesNamesSchema,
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
    tbValidator('param', Type.Object({ connector_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector/:connector_id',
    tbValidator('param', Type.Object({ connector_id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        include_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id',
    tbValidator('param', Type.Object({ connector_id: TypesIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(Type.String()),
        index_name: Type.Optional(TypesIndexNameSchema),
        is_native: Type.Optional(Type.Boolean()),
        language: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        service_type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_connector/:connector_id',
    tbValidator('param', Type.Object({ connector_id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        delete_sync_jobs: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hard: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '100',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        index_name: Type.Optional(TypesIndicesSchema),
        connector_name: Type.Optional(TypesNamesSchema),
        service_type: Type.Optional(TypesNamesSchema),
        include_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        query: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector',
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(Type.String()),
        index_name: Type.Optional(TypesIndexNameSchema),
        is_native: Type.Optional(Type.Boolean()),
        language: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        service_type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_connector',
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(Type.String()),
        index_name: Type.Optional(TypesIndexNameSchema),
        is_native: Type.Optional(Type.Boolean()),
        language: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        service_type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_cancel',
    tbValidator('param', Type.Object({ connector_sync_job_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_check_in',
    tbValidator('param', Type.Object({ connector_sync_job_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_claim',
    tbValidator('param', Type.Object({ connector_sync_job_id: TypesIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        sync_cursor: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'The cursor object from the last incremental sync job.\nThis should reference the `sync_cursor` field in the connector state for which the job runs.',
            },
          ),
        ),
        worker_hostname: Type.String({
          description: 'The host name of the current system that will run the job.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector/_sync_job/:connector_sync_job_id',
    tbValidator('param', Type.Object({ connector_sync_job_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_connector/_sync_job/:connector_sync_job_id',
    tbValidator('param', Type.Object({ connector_sync_job_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_error',
    tbValidator('param', Type.Object({ connector_sync_job_id: TypesIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        error: Type.String({ description: 'The error for the connector sync job error field.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector/_sync_job',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '100',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(ConnectorTypesSyncStatusSchema),
        connector_id: Type.Optional(TypesIdSchema),
        job_type: Type.Optional(
          Type.Union([
            ConnectorTypesSyncJobTypeSchema,
            Type.Array(ConnectorTypesSyncJobTypeSchema),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_connector/_sync_job',
    tbValidator(
      'json',
      Type.Object({
        id: TypesIdSchema,
        job_type: Type.Optional(ConnectorTypesSyncJobTypeSchema),
        trigger_method: Type.Optional(ConnectorTypesSyncJobTriggerMethodSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_stats',
    tbValidator('param', Type.Object({ connector_sync_job_id: TypesIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        deleted_document_count: Type.Number({
          description: 'The number of documents the sync job deleted.',
        }),
        indexed_document_count: Type.Number({
          description: 'The number of documents the sync job indexed.',
        }),
        indexed_document_volume: Type.Number({
          description: 'The total size of the data (in MiB) the sync job indexed.',
        }),
        last_seen: Type.Optional(TypesDurationSchema),
        metadata: Type.Optional(TypesMetadataSchema),
        total_document_count: Type.Optional(
          Type.Number({
            description:
              'The total number of documents in the target index after the sync job finished.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_filtering/_activate',
    tbValidator('param', Type.Object({ connector_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_api_key_id',
    tbValidator('param', Type.Object({ connector_id: TypesIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        api_key_id: Type.Optional(Type.String()),
        api_key_secret_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_configuration',
    tbValidator('param', Type.Object({ connector_id: TypesIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        configuration: Type.Optional(ConnectorTypesConnectorConfigurationSchema),
        values: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_error',
    tbValidator('param', Type.Object({ connector_id: TypesIdSchema })),
    tbValidator(
      'json',
      Type.Object({ error: Type.Union([Type.String(), SpecUtilsNullValueSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_features',
    tbValidator('param', Type.Object({ connector_id: TypesIdSchema })),
    tbValidator('json', Type.Object({ features: ConnectorTypesConnectorFeaturesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_filtering',
    tbValidator('param', Type.Object({ connector_id: TypesIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        filtering: Type.Optional(Type.Array(ConnectorTypesFilteringConfigSchema)),
        rules: Type.Optional(Type.Array(ConnectorTypesFilteringRuleSchema)),
        advanced_snippet: Type.Optional(ConnectorTypesFilteringAdvancedSnippetSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_filtering/_validation',
    tbValidator('param', Type.Object({ connector_id: TypesIdSchema })),
    tbValidator('json', Type.Object({ validation: ConnectorTypesFilteringRulesValidationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_index_name',
    tbValidator('param', Type.Object({ connector_id: TypesIdSchema })),
    tbValidator(
      'json',
      Type.Object({ index_name: Type.Union([TypesIndexNameSchema, SpecUtilsNullValueSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_name',
    tbValidator('param', Type.Object({ connector_id: TypesIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_native',
    tbValidator('param', Type.Object({ connector_id: TypesIdSchema })),
    tbValidator('json', Type.Object({ is_native: Type.Boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_pipeline',
    tbValidator('param', Type.Object({ connector_id: TypesIdSchema })),
    tbValidator('json', Type.Object({ pipeline: ConnectorTypesIngestPipelineParamsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_scheduling',
    tbValidator('param', Type.Object({ connector_id: TypesIdSchema })),
    tbValidator('json', Type.Object({ scheduling: ConnectorTypesSchedulingConfigurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_service_type',
    tbValidator('param', Type.Object({ connector_id: TypesIdSchema })),
    tbValidator('json', Type.Object({ service_type: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_status',
    tbValidator('param', Type.Object({ connector_id: TypesIdSchema })),
    tbValidator('json', Type.Object({ status: ConnectorTypesConnectorStatusSchema })),
    (c) => { throw new Error('Not implemented') },
  )
