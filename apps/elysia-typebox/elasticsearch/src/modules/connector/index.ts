import { Elysia } from 'elysia'
import {
  SpecUtilsNullValueSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDateTimeSchema,
  TypesDurationSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesFieldSchema,
  TypesIdSchema,
  TypesIndexNameSchema,
  TypesMetadataSchema,
  TypesResultSchema,
  TypesScalarValueSchema,
  TypesUnitMillisSchema,
  ConnectorTypesConnectorSchema,
  ConnectorTypesConnectorConfigPropertiesSchema,
  ConnectorTypesConnectorConfigurationSchema,
  ConnectorTypesConnectorCustomSchedulingSchema,
  ConnectorTypesConnectorFeaturesSchema,
  ConnectorTypesConnectorFieldTypeSchema,
  ConnectorTypesConnectorSchedulingSchema,
  ConnectorTypesConnectorStatusSchema,
  ConnectorTypesConnectorSyncJobSchema,
  ConnectorTypesCustomSchedulingSchema,
  ConnectorTypesCustomSchedulingConfigurationOverridesSchema,
  ConnectorTypesDependencySchema,
  ConnectorTypesDisplayTypeSchema,
  ConnectorTypesFeatureEnabledSchema,
  ConnectorTypesFilteringAdvancedSnippetSchema,
  ConnectorTypesFilteringConfigSchema,
  ConnectorTypesFilteringPolicySchema,
  ConnectorTypesFilteringRuleSchema,
  ConnectorTypesFilteringRuleRuleSchema,
  ConnectorTypesFilteringRulesSchema,
  ConnectorTypesFilteringRulesValidationSchema,
  ConnectorTypesFilteringValidationSchema,
  ConnectorTypesFilteringValidationStateSchema,
  ConnectorTypesGreaterThanValidationSchema,
  ConnectorTypesIncludedInValidationSchema,
  ConnectorTypesIngestPipelineParamsSchema,
  ConnectorTypesLessThanValidationSchema,
  ConnectorTypesListTypeValidationSchema,
  ConnectorTypesRegexValidationSchema,
  ConnectorTypesSchedulingConfigurationSchema,
  ConnectorTypesSelectOptionSchema,
  ConnectorTypesSyncJobConnectorReferenceSchema,
  ConnectorTypesSyncJobTriggerMethodSchema,
  ConnectorTypesSyncJobTypeSchema,
  ConnectorTypesSyncRulesFeatureSchema,
  ConnectorTypesSyncStatusSchema,
  ConnectorTypesValidationSchema,
} from '../../components/schemas'
import { ConnectorModel } from './model'

export const connector = new Elysia()
  .model({
    SpecUtilsNullValue: SpecUtilsNullValueSchema,
    TypesAcknowledgedResponseBase: TypesAcknowledgedResponseBaseSchema,
    TypesDateTime: TypesDateTimeSchema,
    TypesDuration: TypesDurationSchema,
    TypesEpochTimeUnitMillis: TypesEpochTimeUnitMillisSchema,
    TypesField: TypesFieldSchema,
    TypesId: TypesIdSchema,
    TypesIndexName: TypesIndexNameSchema,
    TypesMetadata: TypesMetadataSchema,
    TypesResult: TypesResultSchema,
    TypesScalarValue: TypesScalarValueSchema,
    TypesUnitMillis: TypesUnitMillisSchema,
    ConnectorTypesConnector: ConnectorTypesConnectorSchema,
    ConnectorTypesConnectorConfigProperties: ConnectorTypesConnectorConfigPropertiesSchema,
    ConnectorTypesConnectorConfiguration: ConnectorTypesConnectorConfigurationSchema,
    ConnectorTypesConnectorCustomScheduling: ConnectorTypesConnectorCustomSchedulingSchema,
    ConnectorTypesConnectorFeatures: ConnectorTypesConnectorFeaturesSchema,
    ConnectorTypesConnectorFieldType: ConnectorTypesConnectorFieldTypeSchema,
    ConnectorTypesConnectorScheduling: ConnectorTypesConnectorSchedulingSchema,
    ConnectorTypesConnectorStatus: ConnectorTypesConnectorStatusSchema,
    ConnectorTypesConnectorSyncJob: ConnectorTypesConnectorSyncJobSchema,
    ConnectorTypesCustomScheduling: ConnectorTypesCustomSchedulingSchema,
    ConnectorTypesCustomSchedulingConfigurationOverrides:
      ConnectorTypesCustomSchedulingConfigurationOverridesSchema,
    ConnectorTypesDependency: ConnectorTypesDependencySchema,
    ConnectorTypesDisplayType: ConnectorTypesDisplayTypeSchema,
    ConnectorTypesFeatureEnabled: ConnectorTypesFeatureEnabledSchema,
    ConnectorTypesFilteringAdvancedSnippet: ConnectorTypesFilteringAdvancedSnippetSchema,
    ConnectorTypesFilteringConfig: ConnectorTypesFilteringConfigSchema,
    ConnectorTypesFilteringPolicy: ConnectorTypesFilteringPolicySchema,
    ConnectorTypesFilteringRule: ConnectorTypesFilteringRuleSchema,
    ConnectorTypesFilteringRuleRule: ConnectorTypesFilteringRuleRuleSchema,
    ConnectorTypesFilteringRules: ConnectorTypesFilteringRulesSchema,
    ConnectorTypesFilteringRulesValidation: ConnectorTypesFilteringRulesValidationSchema,
    ConnectorTypesFilteringValidation: ConnectorTypesFilteringValidationSchema,
    ConnectorTypesFilteringValidationState: ConnectorTypesFilteringValidationStateSchema,
    ConnectorTypesGreaterThanValidation: ConnectorTypesGreaterThanValidationSchema,
    ConnectorTypesIncludedInValidation: ConnectorTypesIncludedInValidationSchema,
    ConnectorTypesIngestPipelineParams: ConnectorTypesIngestPipelineParamsSchema,
    ConnectorTypesLessThanValidation: ConnectorTypesLessThanValidationSchema,
    ConnectorTypesListTypeValidation: ConnectorTypesListTypeValidationSchema,
    ConnectorTypesRegexValidation: ConnectorTypesRegexValidationSchema,
    ConnectorTypesSchedulingConfiguration: ConnectorTypesSchedulingConfigurationSchema,
    ConnectorTypesSelectOption: ConnectorTypesSelectOptionSchema,
    ConnectorTypesSyncJobConnectorReference: ConnectorTypesSyncJobConnectorReferenceSchema,
    ConnectorTypesSyncJobTriggerMethod: ConnectorTypesSyncJobTriggerMethodSchema,
    ConnectorTypesSyncJobType: ConnectorTypesSyncJobTypeSchema,
    ConnectorTypesSyncRulesFeature: ConnectorTypesSyncRulesFeatureSchema,
    ConnectorTypesSyncStatus: ConnectorTypesSyncStatusSchema,
    ConnectorTypesValidation: ConnectorTypesValidationSchema,
  })
  .put('/_connector/:connector_id/_check_in', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorCheckInParams,
    response: { 200: ConnectorModel.connectorCheckInResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Check in a connector',
      description:
        'Update the `last_seen` field in the connector and set it to the current timestamp.',
      operationId: 'connector-check-in',
    },
  })
  .get('/_connector/:connector_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorGetParams,
    query: ConnectorModel.connectorGetQuery,
    response: { 200: 'ConnectorTypesConnector' },
    detail: {
      tags: ['connector'],
      summary: 'Get a connector',
      description: 'Get the details about a connector.',
      operationId: 'connector-get',
    },
  })
  .put('/_connector/:connector_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorPutParams,
    body: ConnectorModel.connectorPutBody,
    response: { 200: ConnectorModel.connectorPutResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Create or update a connector',
      operationId: 'connector-put',
    },
  })
  .delete('/_connector/:connector_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorDeleteParams,
    query: ConnectorModel.connectorDeleteQuery,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['connector'],
      summary: 'Delete a connector',
      description:
        'Removes a connector and associated sync jobs.\nThis is a destructive action that is not recoverable.\nNOTE: This action doesn’t delete any API keys, ingest pipelines, or data indices associated with the connector.\nThese need to be removed manually.',
      operationId: 'connector-delete',
    },
  })
  .get('/_connector', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConnectorModel.connectorListQuery,
    response: { 200: ConnectorModel.connectorListResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Get all connectors',
      description: 'Get information about all connectors.',
      operationId: 'connector-list',
    },
  })
  .put('/_connector', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConnectorModel.connectorPut1Body,
    response: { 200: ConnectorModel.connectorPut1Response200 },
    detail: {
      tags: ['connector'],
      summary: 'Create or update a connector',
      operationId: 'connector-put-1',
    },
  })
  .post('/_connector', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConnectorModel.connectorPostBody,
    response: { 200: ConnectorModel.connectorPostResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Create a connector',
      description:
        'Connectors are Elasticsearch integrations that bring content from third-party data sources, which can be deployed on Elastic Cloud or hosted on your own infrastructure.\nElastic managed connectors (Native connectors) are a managed service on Elastic Cloud.\nSelf-managed connectors (Connector clients) are self-managed on your infrastructure.',
      operationId: 'connector-post',
    },
  })
  .put('/_connector/_sync_job/:connector_sync_job_id/_cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorSyncJobCancelParams,
    response: { 200: ConnectorModel.connectorSyncJobCancelResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Cancel a connector sync job',
      description:
        'Cancel a connector sync job, which sets the status to cancelling and updates `cancellation_requested_at` to the current time.\nThe connector service is then responsible for setting the status of connector sync jobs to cancelled.',
      operationId: 'connector-sync-job-cancel',
    },
  })
  .put('/_connector/_sync_job/:connector_sync_job_id/_check_in', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorSyncJobCheckInParams,
    response: { 200: ConnectorModel.connectorSyncJobCheckInResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Check in a connector sync job',
      description:
        'Check in a connector sync job and set the `last_seen` field to the current time before updating it in the internal index.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
      operationId: 'connector-sync-job-check-in',
    },
  })
  .put('/_connector/_sync_job/:connector_sync_job_id/_claim', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorSyncJobClaimParams,
    body: ConnectorModel.connectorSyncJobClaimBody,
    response: { 200: ConnectorModel.connectorSyncJobClaimResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Claim a connector sync job',
      description:
        'This action updates the job status to `in_progress` and sets the `last_seen` and `started_at` timestamps to the current time.\nAdditionally, it can set the `sync_cursor` property for the sync job.\n\nThis API is not intended for direct connector management by users.\nIt supports the implementation of services that utilize the connector protocol to communicate with Elasticsearch.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
      operationId: 'connector-sync-job-claim',
    },
  })
  .get('/_connector/_sync_job/:connector_sync_job_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorSyncJobGetParams,
    response: { 200: 'ConnectorTypesConnectorSyncJob' },
    detail: {
      tags: ['connector'],
      summary: 'Get a connector sync job',
      operationId: 'connector-sync-job-get',
    },
  })
  .delete('/_connector/_sync_job/:connector_sync_job_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorSyncJobDeleteParams,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['connector'],
      summary: 'Delete a connector sync job',
      description:
        'Remove a connector sync job and its associated data.\nThis is a destructive action that is not recoverable.',
      operationId: 'connector-sync-job-delete',
    },
  })
  .put('/_connector/_sync_job/:connector_sync_job_id/_error', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorSyncJobErrorParams,
    body: ConnectorModel.connectorSyncJobErrorBody,
    response: { 200: ConnectorModel.connectorSyncJobErrorResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Set a connector sync job error',
      description:
        'Set the `error` field for a connector sync job and set its `status` to `error`.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
      operationId: 'connector-sync-job-error',
    },
  })
  .get('/_connector/_sync_job', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConnectorModel.connectorSyncJobListQuery,
    response: { 200: ConnectorModel.connectorSyncJobListResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Get all connector sync jobs',
      description:
        'Get information about all stored connector sync jobs listed by their creation date in ascending order.',
      operationId: 'connector-sync-job-list',
    },
  })
  .post('/_connector/_sync_job', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConnectorModel.connectorSyncJobPostBody,
    response: { 200: ConnectorModel.connectorSyncJobPostResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Create a connector sync job',
      description:
        'Create a connector sync job document in the internal index and initialize its counters and timestamps with default values.',
      operationId: 'connector-sync-job-post',
    },
  })
  .put('/_connector/_sync_job/:connector_sync_job_id/_stats', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorSyncJobUpdateStatsParams,
    body: ConnectorModel.connectorSyncJobUpdateStatsBody,
    response: { 200: ConnectorModel.connectorSyncJobUpdateStatsResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Set the connector sync job stats',
      description:
        'Stats include: `deleted_document_count`, `indexed_document_count`, `indexed_document_volume`, and `total_document_count`.\nYou can also update `last_seen`.\nThis API is mainly used by the connector service for updating sync job information.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
      operationId: 'connector-sync-job-update-stats',
    },
  })
  .put('/_connector/:connector_id/_filtering/_activate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorUpdateActiveFilteringParams,
    response: { 200: ConnectorModel.connectorUpdateActiveFilteringResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Activate the connector draft filter',
      description: 'Activates the valid draft filtering for a connector.',
      operationId: 'connector-update-active-filtering',
    },
  })
  .put('/_connector/:connector_id/_api_key_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorUpdateApiKeyIdParams,
    body: ConnectorModel.connectorUpdateApiKeyIdBody,
    response: { 200: ConnectorModel.connectorUpdateApiKeyIdResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Update the connector API key ID',
      description:
        'Update the `api_key_id` and `api_key_secret_id` fields of a connector.\nYou can specify the ID of the API key used for authorization and the ID of the connector secret where the API key is stored.\nThe connector secret ID is required only for Elastic managed (native) connectors.\nSelf-managed connectors (connector clients) do not use this field.',
      operationId: 'connector-update-api-key-id',
    },
  })
  .put('/_connector/:connector_id/_configuration', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorUpdateConfigurationParams,
    body: ConnectorModel.connectorUpdateConfigurationBody,
    response: { 200: ConnectorModel.connectorUpdateConfigurationResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Update the connector configuration',
      description: 'Update the configuration field in the connector document.',
      operationId: 'connector-update-configuration',
    },
  })
  .put('/_connector/:connector_id/_error', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorUpdateErrorParams,
    body: ConnectorModel.connectorUpdateErrorBody,
    response: { 200: ConnectorModel.connectorUpdateErrorResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Update the connector error field',
      description:
        'Set the error field for the connector.\nIf the error provided in the request body is non-null, the connector’s status is updated to error.\nOtherwise, if the error is reset to null, the connector status is updated to connected.',
      operationId: 'connector-update-error',
    },
  })
  .put('/_connector/:connector_id/_features', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorUpdateFeaturesParams,
    body: ConnectorModel.connectorUpdateFeaturesBody,
    response: { 200: ConnectorModel.connectorUpdateFeaturesResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Update the connector features',
      description:
        'Update the connector features in the connector document.\nThis API can be used to control the following aspects of a connector:\n\n* document-level security\n* incremental syncs\n* advanced sync rules\n* basic sync rules\n\nNormally, the running connector service automatically manages these features.\nHowever, you can use this API to override the default behavior.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
      operationId: 'connector-update-features',
    },
  })
  .put('/_connector/:connector_id/_filtering', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorUpdateFilteringParams,
    body: ConnectorModel.connectorUpdateFilteringBody,
    response: { 200: ConnectorModel.connectorUpdateFilteringResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Update the connector filtering',
      description:
        'Update the draft filtering configuration of a connector and marks the draft validation state as edited.\nThe filtering draft is activated once validated by the running Elastic connector service.\nThe filtering property is used to configure sync rules (both basic and advanced) for a connector.',
      operationId: 'connector-update-filtering',
    },
  })
  .put('/_connector/:connector_id/_filtering/_validation', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorUpdateFilteringValidationParams,
    body: ConnectorModel.connectorUpdateFilteringValidationBody,
    response: { 200: ConnectorModel.connectorUpdateFilteringValidationResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Update the connector draft filtering validation',
      description: 'Update the draft filtering validation info for a connector.',
      operationId: 'connector-update-filtering-validation',
    },
  })
  .put('/_connector/:connector_id/_index_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorUpdateIndexNameParams,
    body: ConnectorModel.connectorUpdateIndexNameBody,
    response: { 200: ConnectorModel.connectorUpdateIndexNameResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Update the connector index name',
      description:
        'Update the `index_name` field of a connector, specifying the index where the data ingested by the connector is stored.',
      operationId: 'connector-update-index-name',
    },
  })
  .put('/_connector/:connector_id/_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorUpdateNameParams,
    body: ConnectorModel.connectorUpdateNameBody,
    response: { 200: ConnectorModel.connectorUpdateNameResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Update the connector name and description',
      operationId: 'connector-update-name',
    },
  })
  .put('/_connector/:connector_id/_native', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorUpdateNativeParams,
    body: ConnectorModel.connectorUpdateNativeBody,
    response: { 200: ConnectorModel.connectorUpdateNativeResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Update the connector is_native flag',
      operationId: 'connector-update-native',
    },
  })
  .put('/_connector/:connector_id/_pipeline', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorUpdatePipelineParams,
    body: ConnectorModel.connectorUpdatePipelineBody,
    response: { 200: ConnectorModel.connectorUpdatePipelineResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Update the connector pipeline',
      description:
        'When you create a new connector, the configuration of an ingest pipeline is populated with default settings.',
      operationId: 'connector-update-pipeline',
    },
  })
  .put('/_connector/:connector_id/_scheduling', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorUpdateSchedulingParams,
    body: ConnectorModel.connectorUpdateSchedulingBody,
    response: { 200: ConnectorModel.connectorUpdateSchedulingResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Update the connector scheduling',
      operationId: 'connector-update-scheduling',
    },
  })
  .put('/_connector/:connector_id/_service_type', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorUpdateServiceTypeParams,
    body: ConnectorModel.connectorUpdateServiceTypeBody,
    response: { 200: ConnectorModel.connectorUpdateServiceTypeResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Update the connector service type',
      operationId: 'connector-update-service-type',
    },
  })
  .put('/_connector/:connector_id/_status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorModel.connectorUpdateStatusParams,
    body: ConnectorModel.connectorUpdateStatusBody,
    response: { 200: ConnectorModel.connectorUpdateStatusResponse200 },
    detail: {
      tags: ['connector'],
      summary: 'Update the connector status',
      operationId: 'connector-update-status',
    },
  })
