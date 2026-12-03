import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ connector_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector/:connector_id',
    sValidator('param', z.object({ connector_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({ include_deleted: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id',
    sValidator('param', z.object({ connector_id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        description: z.string().exactOptional(),
        index_name: TypesIndexNameSchema.exactOptional(),
        is_native: z.boolean().exactOptional(),
        language: z.string().exactOptional(),
        name: z.string().exactOptional(),
        service_type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_connector/:connector_id',
    sValidator('param', z.object({ connector_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        delete_sync_jobs: z.stringbool().default(false).exactOptional(),
        hard: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector',
    sValidator(
      'query',
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        index_name: z
          .union([
            TypesIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesIndexNameSchema),
            ),
          ])
          .exactOptional(),
        connector_name: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        service_type: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        include_deleted: z.stringbool().default(false).exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector',
    sValidator(
      'json',
      z.object({
        description: z.string().exactOptional(),
        index_name: TypesIndexNameSchema.exactOptional(),
        is_native: z.boolean().exactOptional(),
        language: z.string().exactOptional(),
        name: z.string().exactOptional(),
        service_type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_connector',
    sValidator(
      'json',
      z.object({
        description: z.string().exactOptional(),
        index_name: TypesIndexNameSchema.exactOptional(),
        is_native: z.boolean().exactOptional(),
        language: z.string().exactOptional(),
        name: z.string().exactOptional(),
        service_type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_cancel',
    sValidator('param', z.object({ connector_sync_job_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_check_in',
    sValidator('param', z.object({ connector_sync_job_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_claim',
    sValidator('param', z.object({ connector_sync_job_id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        sync_cursor: z
          .object({})
          .meta({
            description:
              'The cursor object from the last incremental sync job.\nThis should reference the `sync_cursor` field in the connector state for which the job runs.',
          })
          .exactOptional(),
        worker_hostname: z
          .string()
          .meta({ description: 'The host name of the current system that will run the job.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector/_sync_job/:connector_sync_job_id',
    sValidator('param', z.object({ connector_sync_job_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_connector/_sync_job/:connector_sync_job_id',
    sValidator('param', z.object({ connector_sync_job_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_error',
    sValidator('param', z.object({ connector_sync_job_id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        error: z
          .string()
          .meta({ description: 'The error for the connector sync job error field.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector/_sync_job',
    sValidator(
      'query',
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        status: ConnectorTypesSyncStatusSchema.exactOptional(),
        connector_id: TypesIdSchema.exactOptional(),
        job_type: z
          .union([
            ConnectorTypesSyncJobTypeSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ConnectorTypesSyncJobTypeSchema),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_connector/_sync_job',
    sValidator(
      'json',
      z.object({
        id: TypesIdSchema.meta({ description: 'The id of the associated connector' }),
        job_type: ConnectorTypesSyncJobTypeSchema.exactOptional(),
        trigger_method: ConnectorTypesSyncJobTriggerMethodSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_stats',
    sValidator('param', z.object({ connector_sync_job_id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        deleted_document_count: z
          .number()
          .meta({ description: 'The number of documents the sync job deleted.' }),
        indexed_document_count: z
          .number()
          .meta({ description: 'The number of documents the sync job indexed.' }),
        indexed_document_volume: z
          .number()
          .meta({ description: 'The total size of the data (in MiB) the sync job indexed.' }),
        last_seen: TypesDurationSchema.meta({
          description:
            'The timestamp to use in the `last_seen` property for the connector sync job.',
        }).exactOptional(),
        metadata: TypesMetadataSchema.meta({
          description: 'The connector-specific metadata.',
        }).exactOptional(),
        total_document_count: z
          .number()
          .meta({
            description:
              'The total number of documents in the target index after the sync job finished.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_filtering/_activate',
    sValidator('param', z.object({ connector_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_api_key_id',
    sValidator('param', z.object({ connector_id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        api_key_id: z.string().exactOptional(),
        api_key_secret_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_configuration',
    sValidator('param', z.object({ connector_id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        configuration: ConnectorTypesConnectorConfigurationSchema.exactOptional(),
        values: z.record(z.string(), z.object({})).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_error',
    sValidator('param', z.object({ connector_id: TypesIdSchema })),
    sValidator('json', z.object({ error: z.xor([z.string(), SpecUtilsNullValueSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_features',
    sValidator('param', z.object({ connector_id: TypesIdSchema })),
    sValidator('json', z.object({ features: ConnectorTypesConnectorFeaturesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_filtering',
    sValidator('param', z.object({ connector_id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        filtering: z.array(ConnectorTypesFilteringConfigSchema).exactOptional(),
        rules: z.array(ConnectorTypesFilteringRuleSchema).exactOptional(),
        advanced_snippet: ConnectorTypesFilteringAdvancedSnippetSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_filtering/_validation',
    sValidator('param', z.object({ connector_id: TypesIdSchema })),
    sValidator('json', z.object({ validation: ConnectorTypesFilteringRulesValidationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_index_name',
    sValidator('param', z.object({ connector_id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({ index_name: z.xor([TypesIndexNameSchema, SpecUtilsNullValueSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_name',
    sValidator('param', z.object({ connector_id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({ name: z.string().exactOptional(), description: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_native',
    sValidator('param', z.object({ connector_id: TypesIdSchema })),
    sValidator('json', z.object({ is_native: z.boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_pipeline',
    sValidator('param', z.object({ connector_id: TypesIdSchema })),
    sValidator('json', z.object({ pipeline: ConnectorTypesIngestPipelineParamsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_scheduling',
    sValidator('param', z.object({ connector_id: TypesIdSchema })),
    sValidator('json', z.object({ scheduling: ConnectorTypesSchedulingConfigurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_service_type',
    sValidator('param', z.object({ connector_id: TypesIdSchema })),
    sValidator('json', z.object({ service_type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_status',
    sValidator('param', z.object({ connector_id: TypesIdSchema })),
    sValidator('json', z.object({ status: ConnectorTypesConnectorStatusSchema })),
    (c) => { throw new Error('Not implemented') },
  )
