import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ connector_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector/:connector_id',
    sValidator('param', v.object({ connector_id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        include_deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id',
    sValidator('param', v.object({ connector_id: TypesIdSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.string(),
          index_name: TypesIndexNameSchema,
          is_native: v.boolean(),
          language: v.string(),
          name: v.string(),
          service_type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_connector/:connector_id',
    sValidator('param', v.object({ connector_id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        delete_sync_jobs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        hard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector',
    sValidator(
      'query',
      v.object({
        from: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        index_name: v.optional(
          v.union([
            TypesIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesIndexNameSchema),
            ),
          ]),
        ),
        connector_name: v.optional(
          v.union([
            TypesNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesNameSchema),
            ),
          ]),
        ),
        service_type: v.optional(
          v.union([
            TypesNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesNameSchema),
            ),
          ]),
        ),
        include_deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        query: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector',
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.string(),
          index_name: TypesIndexNameSchema,
          is_native: v.boolean(),
          language: v.string(),
          name: v.string(),
          service_type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_connector',
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.string(),
          index_name: TypesIndexNameSchema,
          is_native: v.boolean(),
          language: v.string(),
          name: v.string(),
          service_type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_cancel',
    sValidator('param', v.object({ connector_sync_job_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_check_in',
    sValidator('param', v.object({ connector_sync_job_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_claim',
    sValidator('param', v.object({ connector_sync_job_id: TypesIdSchema })),
    sValidator(
      'json',
      v.object({
        sync_cursor: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'The cursor object from the last incremental sync job.\nThis should reference the `sync_cursor` field in the connector state for which the job runs.',
            ),
          ),
        ),
        worker_hostname: v.pipe(
          v.string(),
          v.description('The host name of the current system that will run the job.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector/_sync_job/:connector_sync_job_id',
    sValidator('param', v.object({ connector_sync_job_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_connector/_sync_job/:connector_sync_job_id',
    sValidator('param', v.object({ connector_sync_job_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_error',
    sValidator('param', v.object({ connector_sync_job_id: TypesIdSchema })),
    sValidator(
      'json',
      v.object({
        error: v.pipe(
          v.string(),
          v.description('The error for the connector sync job error field.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_connector/_sync_job',
    sValidator(
      'query',
      v.object({
        from: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        status: v.optional(ConnectorTypesSyncStatusSchema),
        connector_id: v.optional(TypesIdSchema),
        job_type: v.optional(
          v.union([
            ConnectorTypesSyncJobTypeSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ConnectorTypesSyncJobTypeSchema),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_connector/_sync_job',
    sValidator(
      'json',
      v.object({
        id: v.pipe(TypesIdSchema, v.description('The id of the associated connector')),
        job_type: v.optional(ConnectorTypesSyncJobTypeSchema),
        trigger_method: v.optional(ConnectorTypesSyncJobTriggerMethodSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_stats',
    sValidator('param', v.object({ connector_sync_job_id: TypesIdSchema })),
    sValidator(
      'json',
      v.object({
        deleted_document_count: v.pipe(
          v.number(),
          v.description('The number of documents the sync job deleted.'),
        ),
        indexed_document_count: v.pipe(
          v.number(),
          v.description('The number of documents the sync job indexed.'),
        ),
        indexed_document_volume: v.pipe(
          v.number(),
          v.description('The total size of the data (in MiB) the sync job indexed.'),
        ),
        last_seen: v.optional(
          v.pipe(
            TypesDurationSchema,
            v.description(
              'The timestamp to use in the `last_seen` property for the connector sync job.',
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(TypesMetadataSchema, v.description('The connector-specific metadata.')),
        ),
        total_document_count: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The total number of documents in the target index after the sync job finished.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_filtering/_activate',
    sValidator('param', v.object({ connector_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_api_key_id',
    sValidator('param', v.object({ connector_id: TypesIdSchema })),
    sValidator(
      'json',
      v.partial(v.object({ api_key_id: v.string(), api_key_secret_id: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_configuration',
    sValidator('param', v.object({ connector_id: TypesIdSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          configuration: ConnectorTypesConnectorConfigurationSchema,
          values: v.record(v.string(), v.object({})),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_error',
    sValidator('param', v.object({ connector_id: TypesIdSchema })),
    sValidator('json', v.object({ error: v.union([v.string(), SpecUtilsNullValueSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_features',
    sValidator('param', v.object({ connector_id: TypesIdSchema })),
    sValidator('json', v.object({ features: ConnectorTypesConnectorFeaturesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_filtering',
    sValidator('param', v.object({ connector_id: TypesIdSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          filtering: v.array(ConnectorTypesFilteringConfigSchema),
          rules: v.array(ConnectorTypesFilteringRuleSchema),
          advanced_snippet: ConnectorTypesFilteringAdvancedSnippetSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_filtering/_validation',
    sValidator('param', v.object({ connector_id: TypesIdSchema })),
    sValidator('json', v.object({ validation: ConnectorTypesFilteringRulesValidationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_index_name',
    sValidator('param', v.object({ connector_id: TypesIdSchema })),
    sValidator(
      'json',
      v.object({ index_name: v.union([TypesIndexNameSchema, SpecUtilsNullValueSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_name',
    sValidator('param', v.object({ connector_id: TypesIdSchema })),
    sValidator('json', v.partial(v.object({ name: v.string(), description: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_native',
    sValidator('param', v.object({ connector_id: TypesIdSchema })),
    sValidator('json', v.object({ is_native: v.boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_pipeline',
    sValidator('param', v.object({ connector_id: TypesIdSchema })),
    sValidator('json', v.object({ pipeline: ConnectorTypesIngestPipelineParamsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_scheduling',
    sValidator('param', v.object({ connector_id: TypesIdSchema })),
    sValidator('json', v.object({ scheduling: ConnectorTypesSchedulingConfigurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_service_type',
    sValidator('param', v.object({ connector_id: TypesIdSchema })),
    sValidator('json', v.object({ service_type: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_connector/:connector_id/_status',
    sValidator('param', v.object({ connector_id: TypesIdSchema })),
    sValidator('json', v.object({ status: ConnectorTypesConnectorStatusSchema })),
    (c) => { throw new Error('Not implemented') },
  )
