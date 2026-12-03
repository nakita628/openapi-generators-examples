import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ connector_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector/:connector_id',
    sValidator('param', type({ connector_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'include_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id',
    sValidator('param', type({ connector_id: TypesIdSchema })),
    sValidator(
      'json',
      type({
        'description?': 'string',
        'index_name?': TypesIndexNameSchema,
        'is_native?': 'boolean',
        'language?': 'string',
        'name?': 'string',
        'service_type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_connector/:connector_id',
    sValidator('param', type({ connector_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'delete_sync_jobs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hard?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector',
    sValidator(
      'query',
      type({
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'index_name?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIndexNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIndexNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'connector_name?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'service_type?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'include_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector',
    sValidator(
      'json',
      type({
        'description?': 'string',
        'index_name?': TypesIndexNameSchema,
        'is_native?': 'boolean',
        'language?': 'string',
        'name?': 'string',
        'service_type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_connector',
    sValidator(
      'json',
      type({
        'description?': 'string',
        'index_name?': TypesIndexNameSchema,
        'is_native?': 'boolean',
        'language?': 'string',
        'name?': 'string',
        'service_type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_cancel',
    sValidator('param', type({ connector_sync_job_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_check_in',
    sValidator('param', type({ connector_sync_job_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_claim',
    sValidator('param', type({ connector_sync_job_id: TypesIdSchema })),
    sValidator(
      'json',
      type({
        'sync_cursor?': type({}).describe(
          'The cursor object from the last incremental sync job.\nThis should reference the `sync_cursor` field in the connector state for which the job runs.',
        ),
        worker_hostname: type('string').describe(
          'The host name of the current system that will run the job.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector/_sync_job/:connector_sync_job_id',
    sValidator('param', type({ connector_sync_job_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_connector/_sync_job/:connector_sync_job_id',
    sValidator('param', type({ connector_sync_job_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_error',
    sValidator('param', type({ connector_sync_job_id: TypesIdSchema })),
    sValidator(
      'json',
      type({ error: type('string').describe('The error for the connector sync job error field.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector/_sync_job',
    sValidator(
      'query',
      type({
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'status?': ConnectorTypesSyncStatusSchema,
        'connector_id?': TypesIdSchema,
        'job_type?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            ConnectorTypesSyncJobTypeSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ConnectorTypesSyncJobTypeSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_connector/_sync_job',
    sValidator(
      'json',
      type({
        id: TypesIdSchema.describe('The id of the associated connector'),
        'job_type?': ConnectorTypesSyncJobTypeSchema,
        'trigger_method?': ConnectorTypesSyncJobTriggerMethodSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_stats',
    sValidator('param', type({ connector_sync_job_id: TypesIdSchema })),
    sValidator(
      'json',
      type({
        deleted_document_count: type('number').describe(
          'The number of documents the sync job deleted.',
        ),
        indexed_document_count: type('number').describe(
          'The number of documents the sync job indexed.',
        ),
        indexed_document_volume: type('number').describe(
          'The total size of the data (in MiB) the sync job indexed.',
        ),
        'last_seen?': TypesDurationSchema.describe(
          'The timestamp to use in the `last_seen` property for the connector sync job.',
        ),
        'metadata?': TypesMetadataSchema.describe('The connector-specific metadata.'),
        'total_document_count?': type('number').describe(
          'The total number of documents in the target index after the sync job finished.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_filtering/_activate',
    sValidator('param', type({ connector_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_api_key_id',
    sValidator('param', type({ connector_id: TypesIdSchema })),
    sValidator('json', type({ 'api_key_id?': 'string', 'api_key_secret_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_configuration',
    sValidator('param', type({ connector_id: TypesIdSchema })),
    sValidator(
      'json',
      type({
        'configuration?': ConnectorTypesConnectorConfigurationSchema,
        'values?': type({ '[string]': type({}) }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_error',
    sValidator('param', type({ connector_id: TypesIdSchema })),
    sValidator('json', type({ error: type('string').or(SpecUtilsNullValueSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_features',
    sValidator('param', type({ connector_id: TypesIdSchema })),
    sValidator('json', type({ features: ConnectorTypesConnectorFeaturesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_filtering',
    sValidator('param', type({ connector_id: TypesIdSchema })),
    sValidator(
      'json',
      type({
        'filtering?': type(ConnectorTypesFilteringConfigSchema).array(),
        'rules?': type(ConnectorTypesFilteringRuleSchema).array(),
        'advanced_snippet?': ConnectorTypesFilteringAdvancedSnippetSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_filtering/_validation',
    sValidator('param', type({ connector_id: TypesIdSchema })),
    sValidator('json', type({ validation: ConnectorTypesFilteringRulesValidationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_index_name',
    sValidator('param', type({ connector_id: TypesIdSchema })),
    sValidator(
      'json',
      type({ index_name: type(TypesIndexNameSchema).or(SpecUtilsNullValueSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_name',
    sValidator('param', type({ connector_id: TypesIdSchema })),
    sValidator('json', type({ 'name?': 'string', 'description?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_native',
    sValidator('param', type({ connector_id: TypesIdSchema })),
    sValidator('json', type({ is_native: 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_pipeline',
    sValidator('param', type({ connector_id: TypesIdSchema })),
    sValidator('json', type({ pipeline: ConnectorTypesIngestPipelineParamsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_scheduling',
    sValidator('param', type({ connector_id: TypesIdSchema })),
    sValidator('json', type({ scheduling: ConnectorTypesSchedulingConfigurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_service_type',
    sValidator('param', type({ connector_id: TypesIdSchema })),
    sValidator('json', type({ service_type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_status',
    sValidator('param', type({ connector_id: TypesIdSchema })),
    sValidator('json', type({ status: ConnectorTypesConnectorStatusSchema })),
    (c) => { throw new Error('Not implemented') },
  )
