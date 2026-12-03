import { Elysia } from 'elysia'
import {
  BigQueryDatasetSchema,
  BigQueryOptionsSchema,
  BucketOptionsSchema,
  CmekSettingsSchema,
  CopyLogEntriesRequestSchema,
  DefaultSinkConfigSchema,
  EmptySchema,
  ExplicitSchema,
  ExponentialSchema,
  HttpRequestSchema,
  IndexConfigSchema,
  LabelDescriptorSchema,
  LinearSchema,
  LinkSchema,
  ListBucketsResponseSchema,
  ListExclusionsResponseSchema,
  ListLinksResponseSchema,
  ListLocationsResponseSchema,
  ListLogEntriesRequestSchema,
  ListLogEntriesResponseSchema,
  ListLogMetricsResponseSchema,
  ListLogsResponseSchema,
  ListMonitoredResourceDescriptorsResponseSchema,
  ListOperationsResponseSchema,
  ListRecentQueriesResponseSchema,
  ListSavedQueriesResponseSchema,
  ListSinksResponseSchema,
  ListViewsResponseSchema,
  LocationSchema,
  LogBucketSchema,
  LogEntrySchema,
  LogEntryOperationSchema,
  LogEntrySourceLocationSchema,
  LogErrorGroupSchema,
  LogExclusionSchema,
  LogMetricSchema,
  LogSinkSchema,
  LogSplitSchema,
  LogViewSchema,
  LoggingQuerySchema,
  MetricDescriptorSchema,
  MetricDescriptorMetadataSchema,
  MonitoredResourceSchema,
  MonitoredResourceDescriptorSchema,
  MonitoredResourceMetadataSchema,
  OperationSchema,
  OpsAnalyticsQuerySchema,
  RecentQuerySchema,
  SavedQuerySchema,
  SettingsSchema,
  StatusSchema,
  SummaryFieldSchema,
  SuppressionInfoSchema,
  TailLogEntriesRequestSchema,
  TailLogEntriesResponseSchema,
  WriteLogEntriesRequestSchema,
  WriteLogEntriesResponseSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    BigQueryDataset: BigQueryDatasetSchema,
    BigQueryOptions: BigQueryOptionsSchema,
    BucketOptions: BucketOptionsSchema,
    CmekSettings: CmekSettingsSchema,
    CopyLogEntriesRequest: CopyLogEntriesRequestSchema,
    DefaultSinkConfig: DefaultSinkConfigSchema,
    Empty: EmptySchema,
    Explicit: ExplicitSchema,
    Exponential: ExponentialSchema,
    HttpRequest: HttpRequestSchema,
    IndexConfig: IndexConfigSchema,
    LabelDescriptor: LabelDescriptorSchema,
    Linear: LinearSchema,
    Link: LinkSchema,
    ListBucketsResponse: ListBucketsResponseSchema,
    ListExclusionsResponse: ListExclusionsResponseSchema,
    ListLinksResponse: ListLinksResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListLogEntriesRequest: ListLogEntriesRequestSchema,
    ListLogEntriesResponse: ListLogEntriesResponseSchema,
    ListLogMetricsResponse: ListLogMetricsResponseSchema,
    ListLogsResponse: ListLogsResponseSchema,
    ListMonitoredResourceDescriptorsResponse: ListMonitoredResourceDescriptorsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListRecentQueriesResponse: ListRecentQueriesResponseSchema,
    ListSavedQueriesResponse: ListSavedQueriesResponseSchema,
    ListSinksResponse: ListSinksResponseSchema,
    ListViewsResponse: ListViewsResponseSchema,
    Location: LocationSchema,
    LogBucket: LogBucketSchema,
    LogEntry: LogEntrySchema,
    LogEntryOperation: LogEntryOperationSchema,
    LogEntrySourceLocation: LogEntrySourceLocationSchema,
    LogErrorGroup: LogErrorGroupSchema,
    LogExclusion: LogExclusionSchema,
    LogMetric: LogMetricSchema,
    LogSink: LogSinkSchema,
    LogSplit: LogSplitSchema,
    LogView: LogViewSchema,
    LoggingQuery: LoggingQuerySchema,
    MetricDescriptor: MetricDescriptorSchema,
    MetricDescriptorMetadata: MetricDescriptorMetadataSchema,
    MonitoredResource: MonitoredResourceSchema,
    MonitoredResourceDescriptor: MonitoredResourceDescriptorSchema,
    MonitoredResourceMetadata: MonitoredResourceMetadataSchema,
    Operation: OperationSchema,
    OpsAnalyticsQuery: OpsAnalyticsQuerySchema,
    RecentQuery: RecentQuerySchema,
    SavedQuery: SavedQuerySchema,
    Settings: SettingsSchema,
    Status: StatusSchema,
    SummaryField: SummaryFieldSchema,
    SuppressionInfo: SuppressionInfoSchema,
    TailLogEntriesRequest: TailLogEntriesRequestSchema,
    TailLogEntriesResponse: TailLogEntriesResponseSchema,
    WriteLogEntriesRequest: WriteLogEntriesRequestSchema,
    WriteLogEntriesResponse: WriteLogEntriesResponseSchema,
  })
  .post('/v2/entries:copy', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.loggingEntriesCopyQuery,
    body: 'CopyLogEntriesRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['entries'],
      description: 'Copies a set of log entries from a log bucket to a Cloud Storage bucket.',
      operationId: 'logging.entries.copy',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
      ],
    },
  })
  .post('/v2/entries:list', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.loggingEntriesListQuery,
    body: 'ListLogEntriesRequest',
    response: { 200: 'ListLogEntriesResponse' },
    detail: {
      tags: ['entries'],
      description:
        'Lists log entries. Use this method to retrieve log entries that originated from a project/folder/organization/billing account. For ways to export log entries, see Exporting Logs (https://cloud.google.com/logging/docs/export).',
      operationId: 'logging.entries.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.read'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.read'],
        },
      ],
    },
  })
  .post('/v2/entries:tail', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.loggingEntriesTailQuery,
    body: 'TailLogEntriesRequest',
    response: { 200: 'TailLogEntriesResponse' },
    detail: {
      tags: ['entries'],
      description:
        'Streaming read of log entries as they are received. Until the stream is terminated, it will continue reading logs.',
      operationId: 'logging.entries.tail',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.read'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.read'],
        },
      ],
    },
  })
  .post('/v2/entries:write', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.loggingEntriesWriteQuery,
    body: 'WriteLogEntriesRequest',
    response: { 200: 'WriteLogEntriesResponse' },
    detail: {
      tags: ['entries'],
      description:
        'Writes log entries to Logging. This API method is the only way to send log entries to Logging. This method is used, directly or indirectly, by the Logging agent (fluentd) and all logging libraries configured to use Logging. A single request may contain log entries for a maximum of 1000 different resource names (projects, organizations, billing accounts or folders), where the resource name for a log entry is determined from its logName field.',
      operationId: 'logging.entries.write',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.write'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.write'],
        },
      ],
    },
  })
  .get('/v2/monitoredResourceDescriptors', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.loggingMonitoredResourceDescriptorsListQuery,
    response: { 200: 'ListMonitoredResourceDescriptorsResponse' },
    detail: {
      tags: ['monitoredResourceDescriptors'],
      description: 'Lists the descriptors for monitored resource types used by Logging.',
      operationId: 'logging.monitoredResourceDescriptors.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.read'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.read'],
        },
      ],
    },
  })
  .delete('/v2/:metricName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsLogsDeleteParams,
    query: V2Model.loggingProjectsLogsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes all the log entries in a log for the _Default Log Bucket. The log reappears if it receives new entries. Log entries written shortly before the delete operation might not be deleted. Entries received after the delete operation with a timestamp before the operation will be deleted.',
      operationId: 'logging.projects.logs.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
      ],
    },
  })
  .get('/v2/:metricName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsMetricsGetParams,
    query: V2Model.loggingProjectsMetricsGetQuery,
    response: { 200: 'LogMetric' },
    detail: {
      tags: ['projects'],
      description: 'Gets a logs-based metric.',
      operationId: 'logging.projects.metrics.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.read'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.read'],
        },
      ],
    },
  })
  .put('/v2/:metricName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsMetricsUpdateParams,
    query: V2Model.loggingProjectsMetricsUpdateQuery,
    body: 'LogMetric',
    response: { 200: 'LogMetric' },
    detail: {
      tags: ['projects'],
      description: 'Creates or updates a logs-based metric.',
      operationId: 'logging.projects.metrics.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.write'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.write'],
        },
      ],
    },
  })
  .delete('/v2/:metricName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsMetricsDeleteParams,
    query: V2Model.loggingProjectsMetricsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a logs-based metric.',
      operationId: 'logging.projects.metrics.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.write'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.write'],
        },
      ],
    },
  })
  .get('/v2/:metricName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsLocationsOperationsGetParams,
    query: V2Model.loggingProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'logging.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.read'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.read'],
        },
      ],
    },
  })
  .delete('/v2/:metricName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsLocationsSavedQueriesDeleteParams,
    query: V2Model.loggingProjectsLocationsSavedQueriesDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes an existing SavedQuery that was created by the user making the request.',
      operationId: 'logging.projects.locations.savedQueries.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
      ],
    },
  })
  .patch('/v2/:metricName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsLocationsBucketsViewsPatchParams,
    query: V2Model.loggingProjectsLocationsBucketsViewsPatchQuery,
    body: 'LogView',
    response: { 200: 'LogView' },
    detail: {
      tags: ['projects'],
      description:
        'Updates a view on a log bucket. This method replaces the value of the filter field from the existing view with the corresponding value from the new view. If an UNAVAILABLE error is returned, this indicates that system is not in a state where it can update the view. If this occurs, please try again in a few minutes.',
      operationId: 'logging.projects.locations.buckets.views.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
      ],
    },
  })
  .get('/v2/:metricName/cmekSettings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingGetCmekSettingsParams,
    query: V2Model.loggingGetCmekSettingsQuery,
    response: { 200: 'CmekSettings' },
    detail: {
      tags: ['v2'],
      description:
        'Gets the Logging CMEK settings for the given resource.Note: CMEK for the Log Router can be configured for Google Cloud projects, folders, organizations, and billing accounts. Once configured for an organization, it applies to all projects and folders in the Google Cloud organization.See Enabling CMEK for Log Router (https://cloud.google.com/logging/docs/routing/managed-encryption) for more information.',
      operationId: 'logging.getCmekSettings',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.read'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.read'],
        },
      ],
    },
  })
  .patch('/v2/:metricName/cmekSettings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingUpdateCmekSettingsParams,
    query: V2Model.loggingUpdateCmekSettingsQuery,
    body: 'CmekSettings',
    response: { 200: 'CmekSettings' },
    detail: {
      tags: ['v2'],
      description:
        "Updates the Log Router CMEK settings for the given resource.Note: CMEK for the Log Router can currently only be configured for Google Cloud organizations. Once configured, it applies to all projects and folders in the Google Cloud organization.UpdateCmekSettings fails when any of the following are true: The value of kms_key_name is invalid. The associated service account doesn't have the required roles/cloudkms.cryptoKeyEncrypterDecrypter role assigned for the key. Access to the key is disabled.See Enabling CMEK for Log Router (https://cloud.google.com/logging/docs/routing/managed-encryption) for more information.",
      operationId: 'logging.updateCmekSettings',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
      ],
    },
  })
  .get('/v2/:metricName/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsLocationsListParams,
    query: V2Model.loggingProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'logging.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.read'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.read'],
        },
      ],
    },
  })
  .get('/v2/:metricName/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsLocationsOperationsListParams,
    query: V2Model.loggingProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns UNIMPLEMENTED.",
      operationId: 'logging.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.read'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.read'],
        },
      ],
    },
  })
  .get('/v2/:metricName/settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingGetSettingsParams,
    query: V2Model.loggingGetSettingsQuery,
    response: { 200: 'Settings' },
    detail: {
      tags: ['v2'],
      description:
        'Gets the settings for the given resource.Note: Settings can be retrieved for Google Cloud projects, folders, organizations, and billing accounts.See View default resource settings for Logging (https://cloud.google.com/logging/docs/default-settings#view-org-settings) for more information.',
      operationId: 'logging.getSettings',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.read'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.read'],
        },
      ],
    },
  })
  .patch('/v2/:metricName/settings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingUpdateSettingsParams,
    query: V2Model.loggingUpdateSettingsQuery,
    body: 'Settings',
    response: { 200: 'Settings' },
    detail: {
      tags: ['v2'],
      description:
        "Updates the settings for the given resource. This method applies to all feature configurations for organization and folders.UpdateSettings fails when any of the following are true: The value of storage_location either isn't supported by Logging or violates the location OrgPolicy. The default_sink_config field is set, but it has an unspecified filter write mode. The value of kms_key_name is invalid. The associated service account doesn't have the required roles/cloudkms.cryptoKeyEncrypterDecrypter role assigned for the key. Access to the key is disabled.See Configure default settings for organizations and folders (https://cloud.google.com/logging/docs/default-settings) for more information.",
      operationId: 'logging.updateSettings',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
      ],
    },
  })
  .get('/v2/:metricName/buckets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsLocationsBucketsListParams,
    query: V2Model.loggingProjectsLocationsBucketsListQuery,
    response: { 200: 'ListBucketsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists log buckets.',
      operationId: 'logging.projects.locations.buckets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.read'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.read'],
        },
      ],
    },
  })
  .post('/v2/:metricName/buckets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsLocationsBucketsCreateParams,
    query: V2Model.loggingProjectsLocationsBucketsCreateQuery,
    body: 'LogBucket',
    response: { 200: 'LogBucket' },
    detail: {
      tags: ['projects'],
      description:
        "Creates a log bucket that can be used to store log entries. After a bucket has been created, the bucket's location cannot be changed.",
      operationId: 'logging.projects.locations.buckets.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
      ],
    },
  })
  .post('/v2/:metricName/buckets:createAsync', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsLocationsBucketsCreateAsyncParams,
    query: V2Model.loggingProjectsLocationsBucketsCreateAsyncQuery,
    body: 'LogBucket',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        "Creates a log bucket asynchronously that can be used to store log entries.After a bucket has been created, the bucket's location cannot be changed.",
      operationId: 'logging.projects.locations.buckets.createAsync',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
      ],
    },
  })
  .get('/v2/:metricName/exclusions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsExclusionsListParams,
    query: V2Model.loggingProjectsExclusionsListQuery,
    response: { 200: 'ListExclusionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all the exclusions on the _Default sink in a parent resource.',
      operationId: 'logging.projects.exclusions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.read'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.read'],
        },
      ],
    },
  })
  .post('/v2/:metricName/exclusions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsExclusionsCreateParams,
    query: V2Model.loggingProjectsExclusionsCreateQuery,
    body: 'LogExclusion',
    response: { 200: 'LogExclusion' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new exclusion in the _Default sink in a specified parent resource. Only log entries belonging to that resource can be excluded. You can have up to 10 exclusions in a resource.',
      operationId: 'logging.projects.exclusions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
      ],
    },
  })
  .get('/v2/:metricName/links', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsLocationsBucketsLinksListParams,
    query: V2Model.loggingProjectsLocationsBucketsLinksListQuery,
    response: { 200: 'ListLinksResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists links.',
      operationId: 'logging.projects.locations.buckets.links.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.read'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.read'],
        },
      ],
    },
  })
  .post('/v2/:metricName/links', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsLocationsBucketsLinksCreateParams,
    query: V2Model.loggingProjectsLocationsBucketsLinksCreateQuery,
    body: 'Link',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Asynchronously creates a linked dataset in BigQuery which makes it possible to use BigQuery to read the logs stored in the log bucket. A log bucket may currently only contain one link.',
      operationId: 'logging.projects.locations.buckets.links.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
      ],
    },
  })
  .get('/v2/:metricName/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsLogsListParams,
    query: V2Model.loggingProjectsLogsListQuery,
    response: { 200: 'ListLogsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed.',
      operationId: 'logging.projects.logs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.read'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.read'],
        },
      ],
    },
  })
  .get('/v2/:metricName/metrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsMetricsListParams,
    query: V2Model.loggingProjectsMetricsListQuery,
    response: { 200: 'ListLogMetricsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists logs-based metrics.',
      operationId: 'logging.projects.metrics.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.read'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.read'],
        },
      ],
    },
  })
  .post('/v2/:metricName/metrics', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsMetricsCreateParams,
    query: V2Model.loggingProjectsMetricsCreateQuery,
    body: 'LogMetric',
    response: { 200: 'LogMetric' },
    detail: {
      tags: ['projects'],
      description: 'Creates a logs-based metric.',
      operationId: 'logging.projects.metrics.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.write'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.write'],
        },
      ],
    },
  })
  .get('/v2/:metricName/recentQueries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsLocationsRecentQueriesListParams,
    query: V2Model.loggingProjectsLocationsRecentQueriesListQuery,
    response: { 200: 'ListRecentQueriesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the RecentQueries that were created by the user making the request.',
      operationId: 'logging.projects.locations.recentQueries.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.read'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.read'],
        },
      ],
    },
  })
  .get('/v2/:metricName/savedQueries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsLocationsSavedQueriesListParams,
    query: V2Model.loggingProjectsLocationsSavedQueriesListQuery,
    response: { 200: 'ListSavedQueriesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the SavedQueries that were created by the user making the request.',
      operationId: 'logging.projects.locations.savedQueries.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.read'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.read'],
        },
      ],
    },
  })
  .post('/v2/:metricName/savedQueries', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsLocationsSavedQueriesCreateParams,
    query: V2Model.loggingProjectsLocationsSavedQueriesCreateQuery,
    body: 'SavedQuery',
    response: { 200: 'SavedQuery' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new SavedQuery for the user making the request.',
      operationId: 'logging.projects.locations.savedQueries.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
      ],
    },
  })
  .get('/v2/:metricName/sinks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingSinksListParams,
    query: V2Model.loggingSinksListQuery,
    response: { 200: 'ListSinksResponse' },
    detail: {
      tags: ['sinks'],
      description: 'Lists sinks.',
      operationId: 'logging.sinks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.read'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.read'],
        },
      ],
    },
  })
  .post('/v2/:metricName/sinks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingSinksCreateParams,
    query: V2Model.loggingSinksCreateQuery,
    body: 'LogSink',
    response: { 200: 'LogSink' },
    detail: {
      tags: ['sinks'],
      description:
        "Creates a sink that exports specified log entries to a destination. The export begins upon ingress, unless the sink's writer_identity is not permitted to write to the destination. A sink can export log entries only from the resource owning the sink.",
      operationId: 'logging.sinks.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
      ],
    },
  })
  .get('/v2/:metricName/views', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsLocationsBucketsViewsListParams,
    query: V2Model.loggingProjectsLocationsBucketsViewsListQuery,
    response: { 200: 'ListViewsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists views on a log bucket.',
      operationId: 'logging.projects.locations.buckets.views.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.read'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.read'],
        },
      ],
    },
  })
  .post('/v2/:metricName/views', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsLocationsBucketsViewsCreateParams,
    query: V2Model.loggingProjectsLocationsBucketsViewsCreateQuery,
    body: 'LogView',
    response: { 200: 'LogView' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a view over log entries in a log bucket. A bucket may contain a maximum of 30 views.',
      operationId: 'logging.projects.locations.buckets.views.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
      ],
    },
  })
  .get('/v2/:metricName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingSinksGetParams,
    query: V2Model.loggingSinksGetQuery,
    response: { 200: 'LogSink' },
    detail: {
      tags: ['sinks'],
      description: 'Gets a sink.',
      operationId: 'logging.sinks.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.read'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.read'],
        },
      ],
    },
  })
  .put('/v2/:metricName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingSinksUpdateParams,
    query: V2Model.loggingSinksUpdateQuery,
    body: 'LogSink',
    response: { 200: 'LogSink' },
    detail: {
      tags: ['sinks'],
      description:
        'Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.',
      operationId: 'logging.sinks.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
      ],
    },
  })
  .delete('/v2/:metricName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingSinksDeleteParams,
    query: V2Model.loggingSinksDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['sinks'],
      description:
        'Deletes a sink. If the sink has a unique writer_identity, then that service account is also deleted.',
      operationId: 'logging.sinks.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
      ],
    },
  })
  .patch('/v2/:metricName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.loggingProjectsSinksPatchParams,
    query: V2Model.loggingProjectsSinksPatchQuery,
    body: 'LogSink',
    response: { 200: 'LogSink' },
    detail: {
      tags: ['projects'],
      description:
        'Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.',
      operationId: 'logging.projects.sinks.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/logging.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/logging.admin'],
        },
      ],
    },
  })
