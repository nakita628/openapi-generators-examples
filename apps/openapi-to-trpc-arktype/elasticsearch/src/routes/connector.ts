import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConnectorTypesConnectorConfigurationSchema,
  ConnectorTypesConnectorFeaturesSchema,
  ConnectorTypesConnectorSchema,
  ConnectorTypesConnectorStatusSchema,
  ConnectorTypesConnectorSyncJobSchema,
  ConnectorTypesFilteringAdvancedSnippetSchema,
  ConnectorTypesFilteringConfigSchema,
  ConnectorTypesFilteringRuleSchema,
  ConnectorTypesFilteringRulesValidationSchema,
  ConnectorTypesIngestPipelineParamsSchema,
  ConnectorTypesSchedulingConfigurationSchema,
  ConnectorTypesSyncJobTriggerMethodSchema,
  ConnectorTypesSyncJobTypeSchema,
  ConnectorTypesSyncStatusSchema,
  SpecUtilsNullValueSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesIdSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesMetadataSchema,
  TypesNamesSchema,
  TypesResultSchema,
} from '../components'

const t = initTRPC.create()

export const connectorRouter = t.router({
  putConnectorConnectorIdCheckIn: t.procedure
    .input(type({ connector_id: TypesIdSchema }))
    .output(type({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectorId: t.procedure
    .input(type({ connector_id: TypesIdSchema, 'include_deleted?': 'boolean' }))
    .output(ConnectorTypesConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorId: t.procedure
    .input(
      type({
        connector_id: TypesIdSchema,
        'description?': 'string',
        'index_name?': TypesIndexNameSchema,
        'is_native?': 'boolean',
        'language?': 'string',
        'name?': 'string',
        'service_type?': 'string',
      }),
    )
    .output(type({ result: TypesResultSchema, id: TypesIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectorConnectorId: t.procedure
    .input(
      type({ connector_id: TypesIdSchema, 'delete_sync_jobs?': 'boolean', 'hard?': 'boolean' }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnector: t.procedure
    .input(
      type({
        'from?': 'number',
        'size?': 'number',
        'index_name?': TypesIndicesSchema,
        'connector_name?': TypesNamesSchema,
        'service_type?': TypesNamesSchema,
        'include_deleted?': 'boolean',
        'query?': 'string',
      }),
    )
    .output(type({ count: 'number', results: type(ConnectorTypesConnectorSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnector: t.procedure
    .input(
      type({
        'description?': 'string',
        'index_name?': TypesIndexNameSchema,
        'is_native?': 'boolean',
        'language?': 'string',
        'name?': 'string',
        'service_type?': 'string',
      }),
    )
    .output(type({ result: TypesResultSchema, id: TypesIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnector: t.procedure
    .input(
      type({
        'description?': 'string',
        'index_name?': TypesIndexNameSchema,
        'is_native?': 'boolean',
        'language?': 'string',
        'name?': 'string',
        'service_type?': 'string',
      }),
    )
    .output(type({ result: TypesResultSchema, id: TypesIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdCancel: t.procedure
    .input(type({ connector_sync_job_id: TypesIdSchema }))
    .output(type({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdCheckIn: t.procedure
    .input(type({ connector_sync_job_id: TypesIdSchema }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdClaim: t.procedure
    .input(
      type({
        connector_sync_job_id: TypesIdSchema,
        'sync_cursor?': type({}).describe(
          'The cursor object from the last incremental sync job.\nThis should reference the `sync_cursor` field in the connector state for which the job runs.',
        ),
        worker_hostname: type('string').describe(
          'The host name of the current system that will run the job.',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorSyncJobConnectorSyncJobId: t.procedure
    .input(type({ connector_sync_job_id: TypesIdSchema }))
    .output(ConnectorTypesConnectorSyncJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectorSyncJobConnectorSyncJobId: t.procedure
    .input(type({ connector_sync_job_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdError: t.procedure
    .input(
      type({
        connector_sync_job_id: TypesIdSchema,
        error: type('string').describe('The error for the connector sync job error field.'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorSyncJob: t.procedure
    .input(
      type({
        'from?': 'number',
        'size?': 'number',
        'status?': ConnectorTypesSyncStatusSchema,
        'connector_id?': TypesIdSchema,
        'job_type?': type(ConnectorTypesSyncJobTypeSchema).or(
          type(ConnectorTypesSyncJobTypeSchema).array(),
        ),
      }),
    )
    .output(type({ count: 'number', results: type(ConnectorTypesConnectorSyncJobSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectorSyncJob: t.procedure
    .input(
      type({
        id: TypesIdSchema.describe('The id of the associated connector'),
        'job_type?': ConnectorTypesSyncJobTypeSchema,
        'trigger_method?': ConnectorTypesSyncJobTriggerMethodSchema,
      }),
    )
    .output(type({ id: TypesIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdStats: t.procedure
    .input(
      type({
        connector_sync_job_id: TypesIdSchema,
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdFilteringActivate: t.procedure
    .input(type({ connector_id: TypesIdSchema }))
    .output(type({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdApiKeyId: t.procedure
    .input(
      type({
        connector_id: TypesIdSchema,
        'api_key_id?': 'string',
        'api_key_secret_id?': 'string',
      }),
    )
    .output(type({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdConfiguration: t.procedure
    .input(
      type({
        connector_id: TypesIdSchema,
        'configuration?': ConnectorTypesConnectorConfigurationSchema,
        'values?': type({ '[string]': type({}) }),
      }),
    )
    .output(type({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdError: t.procedure
    .input(
      type({ connector_id: TypesIdSchema, error: type('string').or(SpecUtilsNullValueSchema) }),
    )
    .output(type({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdFeatures: t.procedure
    .input(type({ connector_id: TypesIdSchema, features: ConnectorTypesConnectorFeaturesSchema }))
    .output(type({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdFiltering: t.procedure
    .input(
      type({
        connector_id: TypesIdSchema,
        'filtering?': type(ConnectorTypesFilteringConfigSchema).array(),
        'rules?': type(ConnectorTypesFilteringRuleSchema).array(),
        'advanced_snippet?': ConnectorTypesFilteringAdvancedSnippetSchema,
      }),
    )
    .output(type({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdFilteringValidation: t.procedure
    .input(
      type({
        connector_id: TypesIdSchema,
        validation: ConnectorTypesFilteringRulesValidationSchema,
      }),
    )
    .output(type({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdIndexName: t.procedure
    .input(
      type({
        connector_id: TypesIdSchema,
        index_name: type(TypesIndexNameSchema).or(SpecUtilsNullValueSchema),
      }),
    )
    .output(type({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdName: t.procedure
    .input(type({ connector_id: TypesIdSchema, 'name?': 'string', 'description?': 'string' }))
    .output(type({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdNative: t.procedure
    .input(type({ connector_id: TypesIdSchema, is_native: 'boolean' }))
    .output(type({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdPipeline: t.procedure
    .input(
      type({ connector_id: TypesIdSchema, pipeline: ConnectorTypesIngestPipelineParamsSchema }),
    )
    .output(type({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdScheduling: t.procedure
    .input(
      type({
        connector_id: TypesIdSchema,
        scheduling: ConnectorTypesSchedulingConfigurationSchema,
      }),
    )
    .output(type({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdServiceType: t.procedure
    .input(type({ connector_id: TypesIdSchema, service_type: 'string' }))
    .output(type({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdStatus: t.procedure
    .input(type({ connector_id: TypesIdSchema, status: ConnectorTypesConnectorStatusSchema }))
    .output(type({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
