import { t, type UnwrapSchema } from 'elysia'
import {
  SpecUtilsNullValueSchema,
  TypesDurationSchema,
  TypesIdSchema,
  TypesIndexNameSchema,
  TypesMetadataSchema,
  TypesResultSchema,
  ConnectorTypesConnectorSchema,
  ConnectorTypesConnectorConfigurationSchema,
  ConnectorTypesConnectorFeaturesSchema,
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
} from '../../components/schemas'

export const ConnectorModel = {
  connectorCheckInParams: t.Object({ connector_id: t.String() }),
  connectorCheckInResponse200: t.Object({ result: TypesResultSchema }),
  connectorGetParams: t.Object({ connector_id: t.String() }),
  connectorGetQuery: t.Object({ include_deleted: t.Optional(t.Boolean({ default: false })) }),
  connectorPutParams: t.Object({ connector_id: t.String() }),
  connectorPutBody: t.Object({
    description: t.Optional(t.String()),
    index_name: t.Optional(TypesIndexNameSchema),
    is_native: t.Optional(t.Boolean()),
    language: t.Optional(t.String()),
    name: t.Optional(t.String()),
    service_type: t.Optional(t.String()),
  }),
  connectorPutResponse200: t.Object({ result: TypesResultSchema, id: TypesIdSchema }),
  connectorDeleteParams: t.Object({ connector_id: t.String() }),
  connectorDeleteQuery: t.Object({
    delete_sync_jobs: t.Optional(t.Boolean({ default: false })),
    hard: t.Optional(t.Boolean({ default: false })),
  }),
  connectorListQuery: t.Object({
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    index_name: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    connector_name: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    service_type: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    include_deleted: t.Optional(t.Boolean({ default: false })),
    query: t.Optional(t.String()),
  }),
  connectorListResponse200: t.Object({
    count: t.Number(),
    results: t.Array(ConnectorTypesConnectorSchema),
  }),
  connectorPut1Body: t.Object({
    description: t.Optional(t.String()),
    index_name: t.Optional(TypesIndexNameSchema),
    is_native: t.Optional(t.Boolean()),
    language: t.Optional(t.String()),
    name: t.Optional(t.String()),
    service_type: t.Optional(t.String()),
  }),
  connectorPut1Response200: t.Object({ result: TypesResultSchema, id: TypesIdSchema }),
  connectorPostBody: t.Object({
    description: t.Optional(t.String()),
    index_name: t.Optional(TypesIndexNameSchema),
    is_native: t.Optional(t.Boolean()),
    language: t.Optional(t.String()),
    name: t.Optional(t.String()),
    service_type: t.Optional(t.String()),
  }),
  connectorPostResponse200: t.Object({ result: TypesResultSchema, id: TypesIdSchema }),
  connectorSyncJobCancelParams: t.Object({ connector_sync_job_id: t.String() }),
  connectorSyncJobCancelResponse200: t.Object({ result: TypesResultSchema }),
  connectorSyncJobCheckInParams: t.Object({ connector_sync_job_id: t.String() }),
  connectorSyncJobCheckInResponse200: t.Object({}),
  connectorSyncJobClaimParams: t.Object({ connector_sync_job_id: t.String() }),
  connectorSyncJobClaimBody: t.Object({
    sync_cursor: t.Optional(
      t.Object(
        {},
        {
          description:
            'The cursor object from the last incremental sync job.\nThis should reference the `sync_cursor` field in the connector state for which the job runs.',
        },
      ),
    ),
    worker_hostname: t.String({
      description: 'The host name of the current system that will run the job.',
    }),
  }),
  connectorSyncJobClaimResponse200: t.Object({}),
  connectorSyncJobGetParams: t.Object({ connector_sync_job_id: t.String() }),
  connectorSyncJobDeleteParams: t.Object({ connector_sync_job_id: t.String() }),
  connectorSyncJobErrorParams: t.Object({ connector_sync_job_id: t.String() }),
  connectorSyncJobErrorBody: t.Object({
    error: t.String({ description: 'The error for the connector sync job error field.' }),
  }),
  connectorSyncJobErrorResponse200: t.Object({}),
  connectorSyncJobListQuery: t.Object({
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    status: t.Optional(
      t.UnionEnum(
        ['canceling', 'canceled', 'completed', 'error', 'in_progress', 'pending', 'suspended'],
        { default: undefined },
      ),
    ),
    connector_id: t.Optional(t.String()),
    job_type: t.Optional(
      t.Union([
        t.UnionEnum(['full', 'incremental', 'access_control'], { default: undefined }),
        t.Array(t.UnionEnum(['full', 'incremental', 'access_control'], { default: undefined })),
      ]),
    ),
  }),
  connectorSyncJobListResponse200: t.Object({
    count: t.Number(),
    results: t.Array(ConnectorTypesConnectorSyncJobSchema),
  }),
  connectorSyncJobPostBody: t.Object({
    id: TypesIdSchema,
    job_type: t.Optional(ConnectorTypesSyncJobTypeSchema),
    trigger_method: t.Optional(ConnectorTypesSyncJobTriggerMethodSchema),
  }),
  connectorSyncJobPostResponse200: t.Object({ id: TypesIdSchema }),
  connectorSyncJobUpdateStatsParams: t.Object({ connector_sync_job_id: t.String() }),
  connectorSyncJobUpdateStatsBody: t.Object({
    deleted_document_count: t.Number({
      description: 'The number of documents the sync job deleted.',
    }),
    indexed_document_count: t.Number({
      description: 'The number of documents the sync job indexed.',
    }),
    indexed_document_volume: t.Number({
      description: 'The total size of the data (in MiB) the sync job indexed.',
    }),
    last_seen: t.Optional(TypesDurationSchema),
    metadata: t.Optional(TypesMetadataSchema),
    total_document_count: t.Optional(
      t.Number({
        description:
          'The total number of documents in the target index after the sync job finished.',
      }),
    ),
  }),
  connectorSyncJobUpdateStatsResponse200: t.Object({}),
  connectorUpdateActiveFilteringParams: t.Object({ connector_id: t.String() }),
  connectorUpdateActiveFilteringResponse200: t.Object({ result: TypesResultSchema }),
  connectorUpdateApiKeyIdParams: t.Object({ connector_id: t.String() }),
  connectorUpdateApiKeyIdBody: t.Object({
    api_key_id: t.Optional(t.String()),
    api_key_secret_id: t.Optional(t.String()),
  }),
  connectorUpdateApiKeyIdResponse200: t.Object({ result: TypesResultSchema }),
  connectorUpdateConfigurationParams: t.Object({ connector_id: t.String() }),
  connectorUpdateConfigurationBody: t.Object({
    configuration: t.Optional(ConnectorTypesConnectorConfigurationSchema),
    values: t.Optional(t.Record(t.String(), t.Object({}))),
  }),
  connectorUpdateConfigurationResponse200: t.Object({ result: TypesResultSchema }),
  connectorUpdateErrorParams: t.Object({ connector_id: t.String() }),
  connectorUpdateErrorBody: t.Object({ error: t.Union([t.String(), SpecUtilsNullValueSchema]) }),
  connectorUpdateErrorResponse200: t.Object({ result: TypesResultSchema }),
  connectorUpdateFeaturesParams: t.Object({ connector_id: t.String() }),
  connectorUpdateFeaturesBody: t.Object({ features: ConnectorTypesConnectorFeaturesSchema }),
  connectorUpdateFeaturesResponse200: t.Object({ result: TypesResultSchema }),
  connectorUpdateFilteringParams: t.Object({ connector_id: t.String() }),
  connectorUpdateFilteringBody: t.Object({
    filtering: t.Optional(t.Array(ConnectorTypesFilteringConfigSchema)),
    rules: t.Optional(t.Array(ConnectorTypesFilteringRuleSchema)),
    advanced_snippet: t.Optional(ConnectorTypesFilteringAdvancedSnippetSchema),
  }),
  connectorUpdateFilteringResponse200: t.Object({ result: TypesResultSchema }),
  connectorUpdateFilteringValidationParams: t.Object({ connector_id: t.String() }),
  connectorUpdateFilteringValidationBody: t.Object({
    validation: ConnectorTypesFilteringRulesValidationSchema,
  }),
  connectorUpdateFilteringValidationResponse200: t.Object({ result: TypesResultSchema }),
  connectorUpdateIndexNameParams: t.Object({ connector_id: t.String() }),
  connectorUpdateIndexNameBody: t.Object({
    index_name: t.Union([TypesIndexNameSchema, SpecUtilsNullValueSchema]),
  }),
  connectorUpdateIndexNameResponse200: t.Object({ result: TypesResultSchema }),
  connectorUpdateNameParams: t.Object({ connector_id: t.String() }),
  connectorUpdateNameBody: t.Object({
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
  }),
  connectorUpdateNameResponse200: t.Object({ result: TypesResultSchema }),
  connectorUpdateNativeParams: t.Object({ connector_id: t.String() }),
  connectorUpdateNativeBody: t.Object({ is_native: t.Boolean() }),
  connectorUpdateNativeResponse200: t.Object({ result: TypesResultSchema }),
  connectorUpdatePipelineParams: t.Object({ connector_id: t.String() }),
  connectorUpdatePipelineBody: t.Object({ pipeline: ConnectorTypesIngestPipelineParamsSchema }),
  connectorUpdatePipelineResponse200: t.Object({ result: TypesResultSchema }),
  connectorUpdateSchedulingParams: t.Object({ connector_id: t.String() }),
  connectorUpdateSchedulingBody: t.Object({
    scheduling: ConnectorTypesSchedulingConfigurationSchema,
  }),
  connectorUpdateSchedulingResponse200: t.Object({ result: TypesResultSchema }),
  connectorUpdateServiceTypeParams: t.Object({ connector_id: t.String() }),
  connectorUpdateServiceTypeBody: t.Object({ service_type: t.String() }),
  connectorUpdateServiceTypeResponse200: t.Object({ result: TypesResultSchema }),
  connectorUpdateStatusParams: t.Object({ connector_id: t.String() }),
  connectorUpdateStatusBody: t.Object({ status: ConnectorTypesConnectorStatusSchema }),
  connectorUpdateStatusResponse200: t.Object({ result: TypesResultSchema }),
} as const

export type ConnectorModel = {
  [k in keyof typeof ConnectorModel]: UnwrapSchema<(typeof ConnectorModel)[k]>
}
