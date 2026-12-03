import { Elysia, t } from 'elysia'
import {
  ApiInfoResourceSchema,
  AppProfileResourceSchema,
  ApplicationBulkResourceSchema,
  ApplicationResourceSchema,
  ApplicationSyncLevelSchema,
  ApplyTagsSchema,
  AuthenticationRequiredTypeSchema,
  AuthenticationTypeSchema,
  BackupResourceSchema,
  BackupTypeSchema,
  BookSearchParamSchema,
  CertificateValidationTypeSchema,
  CommandSchema,
  CommandPrioritySchema,
  CommandResourceSchema,
  CommandStatusSchema,
  CommandTriggerSchema,
  CustomFilterResourceSchema,
  DatabaseTypeSchema,
  DevelopmentConfigResourceSchema,
  DownloadClientBulkResourceSchema,
  DownloadClientCategorySchema,
  DownloadClientConfigResourceSchema,
  DownloadClientResourceSchema,
  DownloadProtocolSchema,
  FieldSchema,
  HealthCheckResultSchema,
  HealthResourceSchema,
  HistoryEventTypeSchema,
  HistoryResourceSchema,
  HistoryResourcePagingResourceSchema,
  HostConfigResourceSchema,
  HostStatisticsSchema,
  IndexerBulkResourceSchema,
  IndexerCapabilityResourceSchema,
  IndexerCategorySchema,
  IndexerPrivacySchema,
  IndexerProxyResourceSchema,
  IndexerResourceSchema,
  IndexerStatisticsSchema,
  IndexerStatsResourceSchema,
  IndexerStatusResourceSchema,
  LocalizationOptionSchema,
  LogFileResourceSchema,
  LogResourceSchema,
  LogResourcePagingResourceSchema,
  MovieSearchParamSchema,
  MusicSearchParamSchema,
  NotificationResourceSchema,
  PrivacyLevelSchema,
  ProviderMessageSchema,
  ProviderMessageTypeSchema,
  ProxyTypeSchema,
  ReleaseResourceSchema,
  RuntimeModeSchema,
  SearchParamSchema,
  SelectOptionSchema,
  SortDirectionSchema,
  SystemResourceSchema,
  TagDetailsResourceSchema,
  TagResourceSchema,
  TaskResourceSchema,
  TvSearchParamSchema,
  UiConfigResourceSchema,
  UpdateChangesSchema,
  UpdateMechanismSchema,
  UpdateResourceSchema,
  UserAgentStatisticsSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    ApiInfoResource: ApiInfoResourceSchema,
    AppProfileResource: AppProfileResourceSchema,
    ApplicationBulkResource: ApplicationBulkResourceSchema,
    ApplicationResource: ApplicationResourceSchema,
    ApplicationSyncLevel: ApplicationSyncLevelSchema,
    ApplyTags: ApplyTagsSchema,
    AuthenticationRequiredType: AuthenticationRequiredTypeSchema,
    AuthenticationType: AuthenticationTypeSchema,
    BackupResource: BackupResourceSchema,
    BackupType: BackupTypeSchema,
    BookSearchParam: BookSearchParamSchema,
    CertificateValidationType: CertificateValidationTypeSchema,
    Command: CommandSchema,
    CommandPriority: CommandPrioritySchema,
    CommandResource: CommandResourceSchema,
    CommandStatus: CommandStatusSchema,
    CommandTrigger: CommandTriggerSchema,
    CustomFilterResource: CustomFilterResourceSchema,
    DatabaseType: DatabaseTypeSchema,
    DevelopmentConfigResource: DevelopmentConfigResourceSchema,
    DownloadClientBulkResource: DownloadClientBulkResourceSchema,
    DownloadClientCategory: DownloadClientCategorySchema,
    DownloadClientConfigResource: DownloadClientConfigResourceSchema,
    DownloadClientResource: DownloadClientResourceSchema,
    DownloadProtocol: DownloadProtocolSchema,
    Field: FieldSchema,
    HealthCheckResult: HealthCheckResultSchema,
    HealthResource: HealthResourceSchema,
    HistoryEventType: HistoryEventTypeSchema,
    HistoryResource: HistoryResourceSchema,
    HistoryResourcePagingResource: HistoryResourcePagingResourceSchema,
    HostConfigResource: HostConfigResourceSchema,
    HostStatistics: HostStatisticsSchema,
    IndexerBulkResource: IndexerBulkResourceSchema,
    IndexerCapabilityResource: IndexerCapabilityResourceSchema,
    IndexerCategory: IndexerCategorySchema,
    IndexerPrivacy: IndexerPrivacySchema,
    IndexerProxyResource: IndexerProxyResourceSchema,
    IndexerResource: IndexerResourceSchema,
    IndexerStatistics: IndexerStatisticsSchema,
    IndexerStatsResource: IndexerStatsResourceSchema,
    IndexerStatusResource: IndexerStatusResourceSchema,
    LocalizationOption: LocalizationOptionSchema,
    LogFileResource: LogFileResourceSchema,
    LogResource: LogResourceSchema,
    LogResourcePagingResource: LogResourcePagingResourceSchema,
    MovieSearchParam: MovieSearchParamSchema,
    MusicSearchParam: MusicSearchParamSchema,
    NotificationResource: NotificationResourceSchema,
    PrivacyLevel: PrivacyLevelSchema,
    ProviderMessage: ProviderMessageSchema,
    ProviderMessageType: ProviderMessageTypeSchema,
    ProxyType: ProxyTypeSchema,
    ReleaseResource: ReleaseResourceSchema,
    RuntimeMode: RuntimeModeSchema,
    SearchParam: SearchParamSchema,
    SelectOption: SelectOptionSchema,
    SortDirection: SortDirectionSchema,
    SystemResource: SystemResourceSchema,
    TagDetailsResource: TagDetailsResourceSchema,
    TagResource: TagResourceSchema,
    TaskResource: TaskResourceSchema,
    TvSearchParam: TvSearchParamSchema,
    UiConfigResource: UiConfigResourceSchema,
    UpdateChanges: UpdateChangesSchema,
    UpdateMechanism: UpdateMechanismSchema,
    UpdateResource: UpdateResourceSchema,
    UserAgentStatistics: UserAgentStatisticsSchema,
  })
  .get('/api', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiInfoResource' },
    detail: { tags: ['ApiInfo'], operationId: 'getApi' },
  })
  .get('/api/v1/applications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ApplicationsByIdParams,
    response: { 200: 'ApplicationResource' },
    detail: { tags: ['Application'], operationId: 'getApiV1ApplicationsById' },
  })
  .put('/api/v1/applications/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ApplicationsByIdParams,
    query: ApiModel.putApiV1ApplicationsByIdQuery,
    body: 'ApplicationResource',
    response: { 200: 'ApplicationResource' },
    detail: { tags: ['Application'], operationId: 'putApiV1ApplicationsById' },
  })
  .delete('/api/v1/applications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1ApplicationsByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['Application'], operationId: 'deleteApiV1ApplicationsById' },
  })
  .get('/api/v1/applications', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1ApplicationsResponse200 },
    detail: { tags: ['Application'], operationId: 'getApiV1Applications' },
  })
  .post('/api/v1/applications', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1ApplicationsQuery,
    body: 'ApplicationResource',
    response: { 200: 'ApplicationResource' },
    detail: { tags: ['Application'], operationId: 'postApiV1Applications' },
  })
  .put('/api/v1/applications/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApplicationBulkResource',
    response: { 200: 'ApplicationResource' },
    detail: { tags: ['Application'], operationId: 'putApiV1ApplicationsBulk' },
  })
  .delete('/api/v1/applications/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApplicationBulkResource',
    response: { 200: t.Void() },
    detail: { tags: ['Application'], operationId: 'deleteApiV1ApplicationsBulk' },
  })
  .get('/api/v1/applications/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1ApplicationsSchemaResponse200 },
    detail: { tags: ['Application'], operationId: 'getApiV1ApplicationsSchema' },
  })
  .post('/api/v1/applications/test', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1ApplicationsTestQuery,
    body: 'ApplicationResource',
    response: { 200: t.Void() },
    detail: { tags: ['Application'], operationId: 'postApiV1ApplicationsTest' },
  })
  .post('/api/v1/applications/testall', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Application'], operationId: 'postApiV1ApplicationsTestall' },
  })
  .post('/api/v1/applications/action/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1ApplicationsActionByNameParams,
    body: 'ApplicationResource',
    response: { 200: t.Void() },
    detail: { tags: ['Application'], operationId: 'postApiV1ApplicationsActionByName' },
  })
  .get('/api/v1/appprofile', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1AppprofileResponse200 },
    detail: { tags: ['AppProfile'], operationId: 'getApiV1Appprofile' },
  })
  .post('/api/v1/appprofile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppProfileResource',
    response: { 200: 'AppProfileResource' },
    detail: { tags: ['AppProfile'], operationId: 'postApiV1Appprofile' },
  })
  .get('/api/v1/appprofile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1AppprofileByIdParams,
    response: {
      200: 'AppProfileResource',
      404: ApiModel.getApiV1AppprofileByIdResponse404,
      500: t.Void(),
    },
    detail: { tags: ['AppProfile'], operationId: 'getApiV1AppprofileById' },
  })
  .put('/api/v1/appprofile/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1AppprofileByIdParams,
    body: 'AppProfileResource',
    response: { 200: 'AppProfileResource' },
    detail: { tags: ['AppProfile'], operationId: 'putApiV1AppprofileById' },
  })
  .delete('/api/v1/appprofile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1AppprofileByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['AppProfile'], operationId: 'deleteApiV1AppprofileById' },
  })
  .get('/api/v1/appprofile/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AppProfileResource' },
    detail: { tags: ['AppProfile'], operationId: 'getApiV1AppprofileSchema' },
  })
  .get('/api/v1/system/backup', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1SystemBackupResponse200 },
    detail: { tags: ['Backup'], operationId: 'getApiV1SystemBackup' },
  })
  .delete('/api/v1/system/backup/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1SystemBackupByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['Backup'], operationId: 'deleteApiV1SystemBackupById' },
  })
  .post('/api/v1/system/backup/restore/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1SystemBackupRestoreByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['Backup'], operationId: 'postApiV1SystemBackupRestoreById' },
  })
  .post('/api/v1/system/backup/restore/upload', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Backup'], operationId: 'postApiV1SystemBackupRestoreUpload' },
  })
  .get('/api/v1/command/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1CommandByIdParams,
    response: { 200: 'CommandResource' },
    detail: { tags: ['Command'], operationId: 'getApiV1CommandById' },
  })
  .delete('/api/v1/command/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1CommandByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['Command'], operationId: 'deleteApiV1CommandById' },
  })
  .get('/api/v1/command', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1CommandResponse200 },
    detail: { tags: ['Command'], operationId: 'getApiV1Command' },
  })
  .post('/api/v1/command', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CommandResource',
    response: { 200: 'CommandResource' },
    detail: { tags: ['Command'], operationId: 'postApiV1Command' },
  })
  .get('/api/v1/customfilter/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1CustomfilterByIdParams,
    response: { 200: 'CustomFilterResource' },
    detail: { tags: ['CustomFilter'], operationId: 'getApiV1CustomfilterById' },
  })
  .put('/api/v1/customfilter/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1CustomfilterByIdParams,
    body: 'CustomFilterResource',
    response: { 200: 'CustomFilterResource' },
    detail: { tags: ['CustomFilter'], operationId: 'putApiV1CustomfilterById' },
  })
  .delete('/api/v1/customfilter/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1CustomfilterByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['CustomFilter'], operationId: 'deleteApiV1CustomfilterById' },
  })
  .get('/api/v1/customfilter', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1CustomfilterResponse200 },
    detail: { tags: ['CustomFilter'], operationId: 'getApiV1Customfilter' },
  })
  .post('/api/v1/customfilter', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomFilterResource',
    response: { 200: 'CustomFilterResource' },
    detail: { tags: ['CustomFilter'], operationId: 'postApiV1Customfilter' },
  })
  .get('/api/v1/config/development/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ConfigDevelopmentByIdParams,
    response: { 200: 'DevelopmentConfigResource' },
    detail: { tags: ['DevelopmentConfig'], operationId: 'getApiV1ConfigDevelopmentById' },
  })
  .put('/api/v1/config/development/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ConfigDevelopmentByIdParams,
    body: 'DevelopmentConfigResource',
    response: { 200: 'DevelopmentConfigResource' },
    detail: { tags: ['DevelopmentConfig'], operationId: 'putApiV1ConfigDevelopmentById' },
  })
  .get('/api/v1/config/development', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DevelopmentConfigResource' },
    detail: { tags: ['DevelopmentConfig'], operationId: 'getApiV1ConfigDevelopment' },
  })
  .get('/api/v1/downloadclient/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DownloadclientByIdParams,
    response: { 200: 'DownloadClientResource' },
    detail: { tags: ['DownloadClient'], operationId: 'getApiV1DownloadclientById' },
  })
  .put('/api/v1/downloadclient/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1DownloadclientByIdParams,
    query: ApiModel.putApiV1DownloadclientByIdQuery,
    body: 'DownloadClientResource',
    response: { 200: 'DownloadClientResource' },
    detail: { tags: ['DownloadClient'], operationId: 'putApiV1DownloadclientById' },
  })
  .delete('/api/v1/downloadclient/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1DownloadclientByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['DownloadClient'], operationId: 'deleteApiV1DownloadclientById' },
  })
  .get('/api/v1/downloadclient', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1DownloadclientResponse200 },
    detail: { tags: ['DownloadClient'], operationId: 'getApiV1Downloadclient' },
  })
  .post('/api/v1/downloadclient', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1DownloadclientQuery,
    body: 'DownloadClientResource',
    response: { 200: 'DownloadClientResource' },
    detail: { tags: ['DownloadClient'], operationId: 'postApiV1Downloadclient' },
  })
  .put('/api/v1/downloadclient/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DownloadClientBulkResource',
    response: { 200: 'DownloadClientResource' },
    detail: { tags: ['DownloadClient'], operationId: 'putApiV1DownloadclientBulk' },
  })
  .delete('/api/v1/downloadclient/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DownloadClientBulkResource',
    response: { 200: t.Void() },
    detail: { tags: ['DownloadClient'], operationId: 'deleteApiV1DownloadclientBulk' },
  })
  .get('/api/v1/downloadclient/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1DownloadclientSchemaResponse200 },
    detail: { tags: ['DownloadClient'], operationId: 'getApiV1DownloadclientSchema' },
  })
  .post('/api/v1/downloadclient/test', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1DownloadclientTestQuery,
    body: 'DownloadClientResource',
    response: { 200: t.Void() },
    detail: { tags: ['DownloadClient'], operationId: 'postApiV1DownloadclientTest' },
  })
  .post('/api/v1/downloadclient/testall', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['DownloadClient'], operationId: 'postApiV1DownloadclientTestall' },
  })
  .post('/api/v1/downloadclient/action/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1DownloadclientActionByNameParams,
    body: 'DownloadClientResource',
    response: { 200: t.Void() },
    detail: { tags: ['DownloadClient'], operationId: 'postApiV1DownloadclientActionByName' },
  })
  .get('/api/v1/config/downloadclient/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ConfigDownloadclientByIdParams,
    response: { 200: 'DownloadClientConfigResource' },
    detail: { tags: ['DownloadClientConfig'], operationId: 'getApiV1ConfigDownloadclientById' },
  })
  .put('/api/v1/config/downloadclient/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ConfigDownloadclientByIdParams,
    body: 'DownloadClientConfigResource',
    response: { 200: 'DownloadClientConfigResource' },
    detail: { tags: ['DownloadClientConfig'], operationId: 'putApiV1ConfigDownloadclientById' },
  })
  .get('/api/v1/config/downloadclient', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DownloadClientConfigResource' },
    detail: { tags: ['DownloadClientConfig'], operationId: 'getApiV1ConfigDownloadclient' },
  })
  .get('/api/v1/filesystem', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1FilesystemQuery,
    response: { 200: t.Void() },
    detail: { tags: ['FileSystem'], operationId: 'getApiV1Filesystem' },
  })
  .get('/api/v1/filesystem/type', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1FilesystemTypeQuery,
    response: { 200: t.Void() },
    detail: { tags: ['FileSystem'], operationId: 'getApiV1FilesystemType' },
  })
  .get('/api/v1/health', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1HealthResponse200 },
    detail: { tags: ['Health'], operationId: 'getApiV1Health' },
  })
  .get('/api/v1/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1HistoryQuery,
    response: { 200: 'HistoryResourcePagingResource' },
    detail: { tags: ['History'], operationId: 'getApiV1History' },
  })
  .get('/api/v1/history/since', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1HistorySinceQuery,
    response: { 200: ApiModel.getApiV1HistorySinceResponse200 },
    detail: { tags: ['History'], operationId: 'getApiV1HistorySince' },
  })
  .get('/api/v1/history/indexer', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1HistoryIndexerQuery,
    response: { 200: ApiModel.getApiV1HistoryIndexerResponse200 },
    detail: { tags: ['History'], operationId: 'getApiV1HistoryIndexer' },
  })
  .get('/api/v1/config/host/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ConfigHostByIdParams,
    response: { 200: 'HostConfigResource' },
    detail: { tags: ['HostConfig'], operationId: 'getApiV1ConfigHostById' },
  })
  .put('/api/v1/config/host/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ConfigHostByIdParams,
    body: 'HostConfigResource',
    response: { 200: 'HostConfigResource' },
    detail: { tags: ['HostConfig'], operationId: 'putApiV1ConfigHostById' },
  })
  .get('/api/v1/config/host', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HostConfigResource' },
    detail: { tags: ['HostConfig'], operationId: 'getApiV1ConfigHost' },
  })
  .get('/api/v1/indexer/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1IndexerByIdParams,
    response: { 200: 'IndexerResource' },
    detail: { tags: ['Indexer'], operationId: 'getApiV1IndexerById' },
  })
  .put('/api/v1/indexer/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1IndexerByIdParams,
    query: ApiModel.putApiV1IndexerByIdQuery,
    body: 'IndexerResource',
    response: { 200: 'IndexerResource' },
    detail: { tags: ['Indexer'], operationId: 'putApiV1IndexerById' },
  })
  .delete('/api/v1/indexer/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1IndexerByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['Indexer'], operationId: 'deleteApiV1IndexerById' },
  })
  .get('/api/v1/indexer', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1IndexerResponse200 },
    detail: { tags: ['Indexer'], operationId: 'getApiV1Indexer' },
  })
  .post('/api/v1/indexer', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1IndexerQuery,
    body: 'IndexerResource',
    response: { 200: 'IndexerResource' },
    detail: { tags: ['Indexer'], operationId: 'postApiV1Indexer' },
  })
  .put('/api/v1/indexer/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IndexerBulkResource',
    response: { 200: 'IndexerResource' },
    detail: { tags: ['Indexer'], operationId: 'putApiV1IndexerBulk' },
  })
  .delete('/api/v1/indexer/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IndexerBulkResource',
    response: { 200: t.Void() },
    detail: { tags: ['Indexer'], operationId: 'deleteApiV1IndexerBulk' },
  })
  .get('/api/v1/indexer/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1IndexerSchemaResponse200 },
    detail: { tags: ['Indexer'], operationId: 'getApiV1IndexerSchema' },
  })
  .post('/api/v1/indexer/test', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1IndexerTestQuery,
    body: 'IndexerResource',
    response: { 200: t.Void() },
    detail: { tags: ['Indexer'], operationId: 'postApiV1IndexerTest' },
  })
  .post('/api/v1/indexer/testall', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Indexer'], operationId: 'postApiV1IndexerTestall' },
  })
  .post('/api/v1/indexer/action/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1IndexerActionByNameParams,
    body: 'IndexerResource',
    response: { 200: t.Void() },
    detail: { tags: ['Indexer'], operationId: 'postApiV1IndexerActionByName' },
  })
  .get('/api/v1/indexer/categories', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1IndexerCategoriesResponse200 },
    detail: { tags: ['IndexerDefaultCategories'], operationId: 'getApiV1IndexerCategories' },
  })
  .get('/api/v1/indexerproxy/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1IndexerproxyByIdParams,
    response: { 200: 'IndexerProxyResource' },
    detail: { tags: ['IndexerProxy'], operationId: 'getApiV1IndexerproxyById' },
  })
  .put('/api/v1/indexerproxy/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1IndexerproxyByIdParams,
    query: ApiModel.putApiV1IndexerproxyByIdQuery,
    body: 'IndexerProxyResource',
    response: { 200: 'IndexerProxyResource' },
    detail: { tags: ['IndexerProxy'], operationId: 'putApiV1IndexerproxyById' },
  })
  .delete('/api/v1/indexerproxy/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1IndexerproxyByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['IndexerProxy'], operationId: 'deleteApiV1IndexerproxyById' },
  })
  .get('/api/v1/indexerproxy', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1IndexerproxyResponse200 },
    detail: { tags: ['IndexerProxy'], operationId: 'getApiV1Indexerproxy' },
  })
  .post('/api/v1/indexerproxy', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1IndexerproxyQuery,
    body: 'IndexerProxyResource',
    response: { 200: 'IndexerProxyResource' },
    detail: { tags: ['IndexerProxy'], operationId: 'postApiV1Indexerproxy' },
  })
  .get('/api/v1/indexerproxy/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1IndexerproxySchemaResponse200 },
    detail: { tags: ['IndexerProxy'], operationId: 'getApiV1IndexerproxySchema' },
  })
  .post('/api/v1/indexerproxy/test', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1IndexerproxyTestQuery,
    body: 'IndexerProxyResource',
    response: { 200: t.Void() },
    detail: { tags: ['IndexerProxy'], operationId: 'postApiV1IndexerproxyTest' },
  })
  .post('/api/v1/indexerproxy/testall', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['IndexerProxy'], operationId: 'postApiV1IndexerproxyTestall' },
  })
  .post('/api/v1/indexerproxy/action/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1IndexerproxyActionByNameParams,
    body: 'IndexerProxyResource',
    response: { 200: t.Void() },
    detail: { tags: ['IndexerProxy'], operationId: 'postApiV1IndexerproxyActionByName' },
  })
  .get('/api/v1/indexerstats', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1IndexerstatsQuery,
    response: { 200: 'IndexerStatsResource' },
    detail: { tags: ['IndexerStats'], operationId: 'getApiV1Indexerstats' },
  })
  .get('/api/v1/indexerstatus', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1IndexerstatusResponse200 },
    detail: { tags: ['IndexerStatus'], operationId: 'getApiV1Indexerstatus' },
  })
  .get('/api/v1/localization', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Localization'], operationId: 'getApiV1Localization' },
  })
  .get('/api/v1/localization/options', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1LocalizationOptionsResponse200 },
    detail: { tags: ['Localization'], operationId: 'getApiV1LocalizationOptions' },
  })
  .get('/api/v1/log', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LogQuery,
    response: { 200: 'LogResourcePagingResource' },
    detail: { tags: ['Log'], operationId: 'getApiV1Log' },
  })
  .get('/api/v1/log/file', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1LogFileResponse200 },
    detail: { tags: ['LogFile'], operationId: 'getApiV1LogFile' },
  })
  .get('/api/v1/log/file/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LogFileByFilenameParams,
    response: { 200: t.Void() },
    detail: { tags: ['LogFile'], operationId: 'getApiV1LogFileByFilename' },
  })
  .get('/api/v1/indexer/:id/newznab', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1IndexerByIdNewznabParams,
    query: ApiModel.getApiV1IndexerByIdNewznabQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Newznab'], operationId: 'getApiV1IndexerByIdNewznab' },
  })
  .get('/:path/api', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getByPathApiParams,
    query: ApiModel.getByPathApiQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Newznab'], operationId: 'getByPathApi' },
  })
  .get('/api/v1/indexer/:id/download', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1IndexerByIdDownloadParams,
    query: ApiModel.getApiV1IndexerByIdDownloadQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Newznab'], operationId: 'getApiV1IndexerByIdDownload' },
  })
  .get('/api/v1/notification/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1NotificationByIdParams,
    response: { 200: 'NotificationResource' },
    detail: { tags: ['Notification'], operationId: 'getApiV1NotificationById' },
  })
  .put('/api/v1/notification/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1NotificationByIdParams,
    query: ApiModel.putApiV1NotificationByIdQuery,
    body: 'NotificationResource',
    response: { 200: 'NotificationResource' },
    detail: { tags: ['Notification'], operationId: 'putApiV1NotificationById' },
  })
  .delete('/api/v1/notification/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1NotificationByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['Notification'], operationId: 'deleteApiV1NotificationById' },
  })
  .get('/api/v1/notification', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1NotificationResponse200 },
    detail: { tags: ['Notification'], operationId: 'getApiV1Notification' },
  })
  .post('/api/v1/notification', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1NotificationQuery,
    body: 'NotificationResource',
    response: { 200: 'NotificationResource' },
    detail: { tags: ['Notification'], operationId: 'postApiV1Notification' },
  })
  .get('/api/v1/notification/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1NotificationSchemaResponse200 },
    detail: { tags: ['Notification'], operationId: 'getApiV1NotificationSchema' },
  })
  .post('/api/v1/notification/test', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1NotificationTestQuery,
    body: 'NotificationResource',
    response: { 200: t.Void() },
    detail: { tags: ['Notification'], operationId: 'postApiV1NotificationTest' },
  })
  .post('/api/v1/notification/testall', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Notification'], operationId: 'postApiV1NotificationTestall' },
  })
  .post('/api/v1/notification/action/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1NotificationActionByNameParams,
    body: 'NotificationResource',
    response: { 200: t.Void() },
    detail: { tags: ['Notification'], operationId: 'postApiV1NotificationActionByName' },
  })
  .get('/api/v1/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SearchQuery,
    response: { 200: ApiModel.getApiV1SearchResponse200 },
    detail: { tags: ['Search'], operationId: 'getApiV1Search' },
  })
  .post('/api/v1/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReleaseResource',
    response: { 200: 'ReleaseResource' },
    detail: { tags: ['Search'], operationId: 'postApiV1Search' },
  })
  .post('/api/v1/search/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1SearchBulkBody,
    response: { 200: 'ReleaseResource' },
    detail: { tags: ['Search'], operationId: 'postApiV1SearchBulk' },
  })
  .get('/api/v1/system/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemResource' },
    detail: { tags: ['System'], operationId: 'getApiV1SystemStatus' },
  })
  .get('/api/v1/system/routes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['System'], operationId: 'getApiV1SystemRoutes' },
  })
  .get('/api/v1/system/routes/duplicate', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['System'], operationId: 'getApiV1SystemRoutesDuplicate' },
  })
  .post('/api/v1/system/shutdown', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['System'], operationId: 'postApiV1SystemShutdown' },
  })
  .post('/api/v1/system/restart', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['System'], operationId: 'postApiV1SystemRestart' },
  })
  .get('/api/v1/tag/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1TagByIdParams,
    response: { 200: 'TagResource' },
    detail: { tags: ['Tag'], operationId: 'getApiV1TagById' },
  })
  .put('/api/v1/tag/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1TagByIdParams,
    body: 'TagResource',
    response: { 200: 'TagResource' },
    detail: { tags: ['Tag'], operationId: 'putApiV1TagById' },
  })
  .delete('/api/v1/tag/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1TagByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['Tag'], operationId: 'deleteApiV1TagById' },
  })
  .get('/api/v1/tag', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1TagResponse200 },
    detail: { tags: ['Tag'], operationId: 'getApiV1Tag' },
  })
  .post('/api/v1/tag', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagResource',
    response: { 200: 'TagResource' },
    detail: { tags: ['Tag'], operationId: 'postApiV1Tag' },
  })
  .get('/api/v1/tag/detail/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1TagDetailByIdParams,
    response: { 200: 'TagDetailsResource' },
    detail: { tags: ['TagDetails'], operationId: 'getApiV1TagDetailById' },
  })
  .get('/api/v1/tag/detail', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1TagDetailResponse200 },
    detail: { tags: ['TagDetails'], operationId: 'getApiV1TagDetail' },
  })
  .get('/api/v1/system/task', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1SystemTaskResponse200 },
    detail: { tags: ['Task'], operationId: 'getApiV1SystemTask' },
  })
  .get('/api/v1/system/task/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1SystemTaskByIdParams,
    response: { 200: 'TaskResource' },
    detail: { tags: ['Task'], operationId: 'getApiV1SystemTaskById' },
  })
  .get('/api/v1/config/ui/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ConfigUiByIdParams,
    response: { 200: 'UiConfigResource' },
    detail: { tags: ['UiConfig'], operationId: 'getApiV1ConfigUiById' },
  })
  .put('/api/v1/config/ui/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ConfigUiByIdParams,
    body: 'UiConfigResource',
    response: { 200: 'UiConfigResource' },
    detail: { tags: ['UiConfig'], operationId: 'putApiV1ConfigUiById' },
  })
  .get('/api/v1/config/ui', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UiConfigResource' },
    detail: { tags: ['UiConfig'], operationId: 'getApiV1ConfigUi' },
  })
  .get('/api/v1/update', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1UpdateResponse200 },
    detail: { tags: ['Update'], operationId: 'getApiV1Update' },
  })
  .get('/api/v1/log/file/update', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1LogFileUpdateResponse200 },
    detail: { tags: ['UpdateLogFile'], operationId: 'getApiV1LogFileUpdate' },
  })
  .get('/api/v1/log/file/update/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LogFileUpdateByFilenameParams,
    response: { 200: t.Void() },
    detail: { tags: ['UpdateLogFile'], operationId: 'getApiV1LogFileUpdateByFilename' },
  })
