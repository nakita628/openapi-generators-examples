import { Elysia, t } from 'elysia'
import {
  AddSeriesOptionsSchema,
  AlternateTitleResourceSchema,
  ApiInfoResourceSchema,
  ApplyTagsSchema,
  AuthenticationRequiredTypeSchema,
  AuthenticationTypeSchema,
  AutoTaggingResourceSchema,
  AutoTaggingSpecificationSchemaSchema,
  BackupResourceSchema,
  BackupTypeSchema,
  BlocklistBulkResourceSchema,
  BlocklistResourceSchema,
  BlocklistResourcePagingResourceSchema,
  CertificateValidationTypeSchema,
  CommandSchema,
  CommandPrioritySchema,
  CommandResourceSchema,
  CommandResultSchema,
  CommandStatusSchema,
  CommandTriggerSchema,
  CustomFilterResourceSchema,
  CustomFormatBulkResourceSchema,
  CustomFormatResourceSchema,
  CustomFormatSpecificationSchemaSchema,
  DatabaseTypeSchema,
  DelayProfileResourceSchema,
  DiskSpaceResourceSchema,
  DownloadClientBulkResourceSchema,
  DownloadClientConfigResourceSchema,
  DownloadClientResourceSchema,
  DownloadProtocolSchema,
  EpisodeFileListResourceSchema,
  EpisodeFileResourceSchema,
  EpisodeHistoryEventTypeSchema,
  EpisodeResourceSchema,
  EpisodeResourcePagingResourceSchema,
  EpisodeTitleRequiredTypeSchema,
  EpisodesMonitoredResourceSchema,
  FieldSchema,
  FileDateTypeSchema,
  HealthCheckResultSchema,
  HealthResourceSchema,
  HistoryResourceSchema,
  HistoryResourcePagingResourceSchema,
  HostConfigResourceSchema,
  ImportListBulkResourceSchema,
  ImportListConfigResourceSchema,
  ImportListExclusionBulkResourceSchema,
  ImportListExclusionResourceSchema,
  ImportListExclusionResourcePagingResourceSchema,
  ImportListResourceSchema,
  ImportListTypeSchema,
  ImportRejectionResourceSchema,
  IndexerBulkResourceSchema,
  IndexerConfigResourceSchema,
  IndexerFlagResourceSchema,
  IndexerResourceSchema,
  LanguageSchema,
  LanguageProfileItemResourceSchema,
  LanguageProfileResourceSchema,
  LanguageResourceSchema,
  ListSyncLevelTypeSchema,
  LocalizationLanguageResourceSchema,
  LocalizationResourceSchema,
  LogFileResourceSchema,
  LogResourceSchema,
  LogResourcePagingResourceSchema,
  ManualImportReprocessResourceSchema,
  ManualImportResourceSchema,
  MediaCoverSchema,
  MediaCoverTypesSchema,
  MediaInfoResourceSchema,
  MediaManagementConfigResourceSchema,
  MetadataResourceSchema,
  MonitorTypesSchema,
  MonitoringOptionsSchema,
  NamingConfigResourceSchema,
  NewItemMonitorTypesSchema,
  NotificationResourceSchema,
  ParseResourceSchema,
  ParsedEpisodeInfoResourceSchema,
  PrivacyLevelSchema,
  ProfileFormatItemResourceSchema,
  ProperDownloadTypesSchema,
  ProviderMessageSchema,
  ProviderMessageTypeSchema,
  ProxyTypeSchema,
  QualitySchema,
  QualityDefinitionLimitsResourceSchema,
  QualityDefinitionResourceSchema,
  QualityModelSchema,
  QualityProfileQualityItemResourceSchema,
  QualityProfileResourceSchema,
  QualitySourceSchema,
  QueueBulkResourceSchema,
  QueueResourceSchema,
  QueueResourcePagingResourceSchema,
  QueueStatusSchema,
  QueueStatusResourceSchema,
  RatingsSchema,
  RejectionTypeSchema,
  ReleaseEpisodeResourceSchema,
  ReleaseProfileResourceSchema,
  ReleaseResourceSchema,
  ReleaseTypeSchema,
  RemotePathMappingResourceSchema,
  RenameEpisodeResourceSchema,
  RescanAfterRefreshTypeSchema,
  RevisionSchema,
  RootFolderResourceSchema,
  RuntimeModeSchema,
  SeasonPackUpgradeTypeSchema,
  SeasonPassResourceSchema,
  SeasonPassSeriesResourceSchema,
  SeasonResourceSchema,
  SeasonStatisticsResourceSchema,
  SeasonTypeResourceSchema,
  SelectOptionSchema,
  SeriesEditorResourceSchema,
  SeriesFolderResourceSchema,
  SeriesResourceSchema,
  SeriesStatisticsResourceSchema,
  SeriesStatusTypeSchema,
  SeriesTitleInfoSchema,
  SeriesTranslationResourceSchema,
  SeriesTypesSchema,
  SortDirectionSchema,
  SystemResourceSchema,
  TagDetailsResourceSchema,
  TagExistingTypeSchema,
  TagResourceSchema,
  TaskResourceSchema,
  TrackedDownloadStateSchema,
  TrackedDownloadStatusSchema,
  TrackedDownloadStatusMessageSchema,
  UiConfigResourceSchema,
  UnmappedFolderSchema,
  UpdateChangesSchema,
  UpdateMechanismSchema,
  UpdateResourceSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AddSeriesOptions: AddSeriesOptionsSchema,
    AlternateTitleResource: AlternateTitleResourceSchema,
    ApiInfoResource: ApiInfoResourceSchema,
    ApplyTags: ApplyTagsSchema,
    AuthenticationRequiredType: AuthenticationRequiredTypeSchema,
    AuthenticationType: AuthenticationTypeSchema,
    AutoTaggingResource: AutoTaggingResourceSchema,
    AutoTaggingSpecificationSchema: AutoTaggingSpecificationSchemaSchema,
    BackupResource: BackupResourceSchema,
    BackupType: BackupTypeSchema,
    BlocklistBulkResource: BlocklistBulkResourceSchema,
    BlocklistResource: BlocklistResourceSchema,
    BlocklistResourcePagingResource: BlocklistResourcePagingResourceSchema,
    CertificateValidationType: CertificateValidationTypeSchema,
    Command: CommandSchema,
    CommandPriority: CommandPrioritySchema,
    CommandResource: CommandResourceSchema,
    CommandResult: CommandResultSchema,
    CommandStatus: CommandStatusSchema,
    CommandTrigger: CommandTriggerSchema,
    CustomFilterResource: CustomFilterResourceSchema,
    CustomFormatBulkResource: CustomFormatBulkResourceSchema,
    CustomFormatResource: CustomFormatResourceSchema,
    CustomFormatSpecificationSchema: CustomFormatSpecificationSchemaSchema,
    DatabaseType: DatabaseTypeSchema,
    DelayProfileResource: DelayProfileResourceSchema,
    DiskSpaceResource: DiskSpaceResourceSchema,
    DownloadClientBulkResource: DownloadClientBulkResourceSchema,
    DownloadClientConfigResource: DownloadClientConfigResourceSchema,
    DownloadClientResource: DownloadClientResourceSchema,
    DownloadProtocol: DownloadProtocolSchema,
    EpisodeFileListResource: EpisodeFileListResourceSchema,
    EpisodeFileResource: EpisodeFileResourceSchema,
    EpisodeHistoryEventType: EpisodeHistoryEventTypeSchema,
    EpisodeResource: EpisodeResourceSchema,
    EpisodeResourcePagingResource: EpisodeResourcePagingResourceSchema,
    EpisodeTitleRequiredType: EpisodeTitleRequiredTypeSchema,
    EpisodesMonitoredResource: EpisodesMonitoredResourceSchema,
    Field: FieldSchema,
    FileDateType: FileDateTypeSchema,
    HealthCheckResult: HealthCheckResultSchema,
    HealthResource: HealthResourceSchema,
    HistoryResource: HistoryResourceSchema,
    HistoryResourcePagingResource: HistoryResourcePagingResourceSchema,
    HostConfigResource: HostConfigResourceSchema,
    ImportListBulkResource: ImportListBulkResourceSchema,
    ImportListConfigResource: ImportListConfigResourceSchema,
    ImportListExclusionBulkResource: ImportListExclusionBulkResourceSchema,
    ImportListExclusionResource: ImportListExclusionResourceSchema,
    ImportListExclusionResourcePagingResource: ImportListExclusionResourcePagingResourceSchema,
    ImportListResource: ImportListResourceSchema,
    ImportListType: ImportListTypeSchema,
    ImportRejectionResource: ImportRejectionResourceSchema,
    IndexerBulkResource: IndexerBulkResourceSchema,
    IndexerConfigResource: IndexerConfigResourceSchema,
    IndexerFlagResource: IndexerFlagResourceSchema,
    IndexerResource: IndexerResourceSchema,
    Language: LanguageSchema,
    LanguageProfileItemResource: LanguageProfileItemResourceSchema,
    LanguageProfileResource: LanguageProfileResourceSchema,
    LanguageResource: LanguageResourceSchema,
    ListSyncLevelType: ListSyncLevelTypeSchema,
    LocalizationLanguageResource: LocalizationLanguageResourceSchema,
    LocalizationResource: LocalizationResourceSchema,
    LogFileResource: LogFileResourceSchema,
    LogResource: LogResourceSchema,
    LogResourcePagingResource: LogResourcePagingResourceSchema,
    ManualImportReprocessResource: ManualImportReprocessResourceSchema,
    ManualImportResource: ManualImportResourceSchema,
    MediaCover: MediaCoverSchema,
    MediaCoverTypes: MediaCoverTypesSchema,
    MediaInfoResource: MediaInfoResourceSchema,
    MediaManagementConfigResource: MediaManagementConfigResourceSchema,
    MetadataResource: MetadataResourceSchema,
    MonitorTypes: MonitorTypesSchema,
    MonitoringOptions: MonitoringOptionsSchema,
    NamingConfigResource: NamingConfigResourceSchema,
    NewItemMonitorTypes: NewItemMonitorTypesSchema,
    NotificationResource: NotificationResourceSchema,
    ParseResource: ParseResourceSchema,
    ParsedEpisodeInfoResource: ParsedEpisodeInfoResourceSchema,
    PrivacyLevel: PrivacyLevelSchema,
    ProfileFormatItemResource: ProfileFormatItemResourceSchema,
    ProperDownloadTypes: ProperDownloadTypesSchema,
    ProviderMessage: ProviderMessageSchema,
    ProviderMessageType: ProviderMessageTypeSchema,
    ProxyType: ProxyTypeSchema,
    Quality: QualitySchema,
    QualityDefinitionLimitsResource: QualityDefinitionLimitsResourceSchema,
    QualityDefinitionResource: QualityDefinitionResourceSchema,
    QualityModel: QualityModelSchema,
    QualityProfileQualityItemResource: QualityProfileQualityItemResourceSchema,
    QualityProfileResource: QualityProfileResourceSchema,
    QualitySource: QualitySourceSchema,
    QueueBulkResource: QueueBulkResourceSchema,
    QueueResource: QueueResourceSchema,
    QueueResourcePagingResource: QueueResourcePagingResourceSchema,
    QueueStatus: QueueStatusSchema,
    QueueStatusResource: QueueStatusResourceSchema,
    Ratings: RatingsSchema,
    RejectionType: RejectionTypeSchema,
    ReleaseEpisodeResource: ReleaseEpisodeResourceSchema,
    ReleaseProfileResource: ReleaseProfileResourceSchema,
    ReleaseResource: ReleaseResourceSchema,
    ReleaseType: ReleaseTypeSchema,
    RemotePathMappingResource: RemotePathMappingResourceSchema,
    RenameEpisodeResource: RenameEpisodeResourceSchema,
    RescanAfterRefreshType: RescanAfterRefreshTypeSchema,
    Revision: RevisionSchema,
    RootFolderResource: RootFolderResourceSchema,
    RuntimeMode: RuntimeModeSchema,
    SeasonPackUpgradeType: SeasonPackUpgradeTypeSchema,
    SeasonPassResource: SeasonPassResourceSchema,
    SeasonPassSeriesResource: SeasonPassSeriesResourceSchema,
    SeasonResource: SeasonResourceSchema,
    SeasonStatisticsResource: SeasonStatisticsResourceSchema,
    SeasonTypeResource: SeasonTypeResourceSchema,
    SelectOption: SelectOptionSchema,
    SeriesEditorResource: SeriesEditorResourceSchema,
    SeriesFolderResource: SeriesFolderResourceSchema,
    SeriesResource: SeriesResourceSchema,
    SeriesStatisticsResource: SeriesStatisticsResourceSchema,
    SeriesStatusType: SeriesStatusTypeSchema,
    SeriesTitleInfo: SeriesTitleInfoSchema,
    SeriesTranslationResource: SeriesTranslationResourceSchema,
    SeriesTypes: SeriesTypesSchema,
    SortDirection: SortDirectionSchema,
    SystemResource: SystemResourceSchema,
    TagDetailsResource: TagDetailsResourceSchema,
    TagExistingType: TagExistingTypeSchema,
    TagResource: TagResourceSchema,
    TaskResource: TaskResourceSchema,
    TrackedDownloadState: TrackedDownloadStateSchema,
    TrackedDownloadStatus: TrackedDownloadStatusSchema,
    TrackedDownloadStatusMessage: TrackedDownloadStatusMessageSchema,
    UiConfigResource: UiConfigResourceSchema,
    UnmappedFolder: UnmappedFolderSchema,
    UpdateChanges: UpdateChangesSchema,
    UpdateMechanism: UpdateMechanismSchema,
    UpdateResource: UpdateResourceSchema,
  })
  .get('/api', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiInfoResource' },
    detail: { tags: ['ApiInfo'], operationId: 'getApi' },
  })
  .get('/api/v3/autotagging', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3AutotaggingResponse200 },
    detail: { tags: ['AutoTagging'], operationId: 'getApiV3Autotagging' },
  })
  .post('/api/v3/autotagging', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AutoTaggingResource',
    response: { 200: 'AutoTaggingResource' },
    detail: { tags: ['AutoTagging'], operationId: 'postApiV3Autotagging' },
  })
  .get('/api/v3/autotagging/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3AutotaggingByIdParams,
    response: { 200: 'AutoTaggingResource', 404: t.Void() },
    detail: { tags: ['AutoTagging'], operationId: 'getApiV3AutotaggingById' },
  })
  .put('/api/v3/autotagging/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3AutotaggingByIdParams,
    body: 'AutoTaggingResource',
    response: { 200: 'AutoTaggingResource' },
    detail: { tags: ['AutoTagging'], operationId: 'putApiV3AutotaggingById' },
  })
  .delete('/api/v3/autotagging/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3AutotaggingByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['AutoTagging'], operationId: 'deleteApiV3AutotaggingById' },
  })
  .get('/api/v3/autotagging/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['AutoTagging'], operationId: 'getApiV3AutotaggingSchema' },
  })
  .get('/api/v3/system/backup', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3SystemBackupResponse200 },
    detail: { tags: ['Backup'], operationId: 'getApiV3SystemBackup' },
  })
  .delete('/api/v3/system/backup/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3SystemBackupByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['Backup'], operationId: 'deleteApiV3SystemBackupById' },
  })
  .post('/api/v3/system/backup/restore/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV3SystemBackupRestoreByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['Backup'], operationId: 'postApiV3SystemBackupRestoreById' },
  })
  .post('/api/v3/system/backup/restore/upload', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Backup'], operationId: 'postApiV3SystemBackupRestoreUpload' },
  })
  .get('/api/v3/blocklist', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3BlocklistQuery,
    response: { 200: 'BlocklistResourcePagingResource' },
    detail: { tags: ['Blocklist'], operationId: 'getApiV3Blocklist' },
  })
  .delete('/api/v3/blocklist/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3BlocklistByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['Blocklist'], operationId: 'deleteApiV3BlocklistById' },
  })
  .delete('/api/v3/blocklist/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BlocklistBulkResource',
    response: { 200: t.Void() },
    detail: { tags: ['Blocklist'], operationId: 'deleteApiV3BlocklistBulk' },
  })
  .get('/api/v3/calendar', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3CalendarQuery,
    response: { 200: ApiModel.getApiV3CalendarResponse200 },
    detail: { tags: ['Calendar'], operationId: 'getApiV3Calendar' },
  })
  .get('/api/v3/calendar/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3CalendarByIdParams,
    response: { 200: 'EpisodeResource', 404: t.Void() },
    detail: { tags: ['Calendar'], operationId: 'getApiV3CalendarById' },
  })
  .get('/api/v3/command', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3CommandResponse200 },
    detail: { tags: ['Command'], operationId: 'getApiV3Command' },
  })
  .post('/api/v3/command', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CommandResource',
    response: { 200: 'CommandResource' },
    detail: { tags: ['Command'], operationId: 'postApiV3Command' },
  })
  .get('/api/v3/command/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3CommandByIdParams,
    response: { 200: 'CommandResource', 404: t.Void() },
    detail: { tags: ['Command'], operationId: 'getApiV3CommandById' },
  })
  .delete('/api/v3/command/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3CommandByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['Command'], operationId: 'deleteApiV3CommandById' },
  })
  .get('/api/v3/customfilter', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3CustomfilterResponse200 },
    detail: { tags: ['CustomFilter'], operationId: 'getApiV3Customfilter' },
  })
  .post('/api/v3/customfilter', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomFilterResource',
    response: { 200: 'CustomFilterResource' },
    detail: { tags: ['CustomFilter'], operationId: 'postApiV3Customfilter' },
  })
  .get('/api/v3/customfilter/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3CustomfilterByIdParams,
    response: { 200: 'CustomFilterResource', 404: t.Void() },
    detail: { tags: ['CustomFilter'], operationId: 'getApiV3CustomfilterById' },
  })
  .put('/api/v3/customfilter/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3CustomfilterByIdParams,
    body: 'CustomFilterResource',
    response: { 200: 'CustomFilterResource' },
    detail: { tags: ['CustomFilter'], operationId: 'putApiV3CustomfilterById' },
  })
  .delete('/api/v3/customfilter/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3CustomfilterByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['CustomFilter'], operationId: 'deleteApiV3CustomfilterById' },
  })
  .get('/api/v3/customformat', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3CustomformatResponse200 },
    detail: { tags: ['CustomFormat'], operationId: 'getApiV3Customformat' },
  })
  .post('/api/v3/customformat', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomFormatResource',
    response: { 200: 'CustomFormatResource' },
    detail: { tags: ['CustomFormat'], operationId: 'postApiV3Customformat' },
  })
  .get('/api/v3/customformat/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3CustomformatByIdParams,
    response: { 200: 'CustomFormatResource', 404: t.Void() },
    detail: { tags: ['CustomFormat'], operationId: 'getApiV3CustomformatById' },
  })
  .put('/api/v3/customformat/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3CustomformatByIdParams,
    body: 'CustomFormatResource',
    response: { 200: 'CustomFormatResource' },
    detail: { tags: ['CustomFormat'], operationId: 'putApiV3CustomformatById' },
  })
  .delete('/api/v3/customformat/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3CustomformatByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['CustomFormat'], operationId: 'deleteApiV3CustomformatById' },
  })
  .put('/api/v3/customformat/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomFormatBulkResource',
    response: { 200: 'CustomFormatResource' },
    detail: { tags: ['CustomFormat'], operationId: 'putApiV3CustomformatBulk' },
  })
  .delete('/api/v3/customformat/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomFormatBulkResource',
    response: { 200: t.Void() },
    detail: { tags: ['CustomFormat'], operationId: 'deleteApiV3CustomformatBulk' },
  })
  .get('/api/v3/customformat/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3CustomformatSchemaResponse200 },
    detail: { tags: ['CustomFormat'], operationId: 'getApiV3CustomformatSchema' },
  })
  .get('/api/v3/wanted/cutoff', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3WantedCutoffQuery,
    response: { 200: 'EpisodeResourcePagingResource' },
    detail: { tags: ['Cutoff'], operationId: 'getApiV3WantedCutoff' },
  })
  .get('/api/v3/wanted/cutoff/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3WantedCutoffByIdParams,
    response: { 200: 'EpisodeResource', 404: t.Void() },
    detail: { tags: ['Cutoff'], operationId: 'getApiV3WantedCutoffById' },
  })
  .get('/api/v3/delayprofile', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3DelayprofileResponse200 },
    detail: { tags: ['DelayProfile'], operationId: 'getApiV3Delayprofile' },
  })
  .post('/api/v3/delayprofile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DelayProfileResource',
    response: { 200: 'DelayProfileResource' },
    detail: { tags: ['DelayProfile'], operationId: 'postApiV3Delayprofile' },
  })
  .get('/api/v3/delayprofile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3DelayprofileByIdParams,
    response: { 200: 'DelayProfileResource', 404: t.Void() },
    detail: { tags: ['DelayProfile'], operationId: 'getApiV3DelayprofileById' },
  })
  .put('/api/v3/delayprofile/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3DelayprofileByIdParams,
    body: 'DelayProfileResource',
    response: { 200: 'DelayProfileResource' },
    detail: { tags: ['DelayProfile'], operationId: 'putApiV3DelayprofileById' },
  })
  .delete('/api/v3/delayprofile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3DelayprofileByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['DelayProfile'], operationId: 'deleteApiV3DelayprofileById' },
  })
  .put('/api/v3/delayprofile/reorder/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3DelayprofileReorderByIdParams,
    query: ApiModel.putApiV3DelayprofileReorderByIdQuery,
    response: { 200: ApiModel.putApiV3DelayprofileReorderByIdResponse200 },
    detail: { tags: ['DelayProfile'], operationId: 'putApiV3DelayprofileReorderById' },
  })
  .get('/api/v3/diskspace', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3DiskspaceResponse200 },
    detail: { tags: ['DiskSpace'], operationId: 'getApiV3Diskspace' },
  })
  .get('/api/v3/downloadclient', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3DownloadclientResponse200 },
    detail: { tags: ['DownloadClient'], operationId: 'getApiV3Downloadclient' },
  })
  .post('/api/v3/downloadclient', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3DownloadclientQuery,
    body: 'DownloadClientResource',
    response: { 200: 'DownloadClientResource' },
    detail: { tags: ['DownloadClient'], operationId: 'postApiV3Downloadclient' },
  })
  .get('/api/v3/downloadclient/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3DownloadclientByIdParams,
    response: { 200: 'DownloadClientResource', 404: t.Void() },
    detail: { tags: ['DownloadClient'], operationId: 'getApiV3DownloadclientById' },
  })
  .put('/api/v3/downloadclient/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3DownloadclientByIdParams,
    query: ApiModel.putApiV3DownloadclientByIdQuery,
    body: 'DownloadClientResource',
    response: { 200: 'DownloadClientResource' },
    detail: { tags: ['DownloadClient'], operationId: 'putApiV3DownloadclientById' },
  })
  .delete('/api/v3/downloadclient/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3DownloadclientByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['DownloadClient'], operationId: 'deleteApiV3DownloadclientById' },
  })
  .put('/api/v3/downloadclient/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DownloadClientBulkResource',
    response: { 200: 'DownloadClientResource' },
    detail: { tags: ['DownloadClient'], operationId: 'putApiV3DownloadclientBulk' },
  })
  .delete('/api/v3/downloadclient/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DownloadClientBulkResource',
    response: { 200: t.Void() },
    detail: { tags: ['DownloadClient'], operationId: 'deleteApiV3DownloadclientBulk' },
  })
  .get('/api/v3/downloadclient/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3DownloadclientSchemaResponse200 },
    detail: { tags: ['DownloadClient'], operationId: 'getApiV3DownloadclientSchema' },
  })
  .post('/api/v3/downloadclient/test', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3DownloadclientTestQuery,
    body: 'DownloadClientResource',
    response: { 200: t.Void() },
    detail: { tags: ['DownloadClient'], operationId: 'postApiV3DownloadclientTest' },
  })
  .post('/api/v3/downloadclient/testall', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['DownloadClient'], operationId: 'postApiV3DownloadclientTestall' },
  })
  .post('/api/v3/downloadclient/action/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV3DownloadclientActionByNameParams,
    body: 'DownloadClientResource',
    response: { 200: t.Void() },
    detail: { tags: ['DownloadClient'], operationId: 'postApiV3DownloadclientActionByName' },
  })
  .get('/api/v3/config/downloadclient', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DownloadClientConfigResource' },
    detail: { tags: ['DownloadClientConfig'], operationId: 'getApiV3ConfigDownloadclient' },
  })
  .get('/api/v3/config/downloadclient/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3ConfigDownloadclientByIdParams,
    response: { 200: 'DownloadClientConfigResource', 404: t.Void() },
    detail: { tags: ['DownloadClientConfig'], operationId: 'getApiV3ConfigDownloadclientById' },
  })
  .put('/api/v3/config/downloadclient/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3ConfigDownloadclientByIdParams,
    body: 'DownloadClientConfigResource',
    response: { 200: 'DownloadClientConfigResource' },
    detail: { tags: ['DownloadClientConfig'], operationId: 'putApiV3ConfigDownloadclientById' },
  })
  .get('/api/v3/episode', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3EpisodeQuery,
    response: { 200: ApiModel.getApiV3EpisodeResponse200 },
    detail: { tags: ['Episode'], operationId: 'getApiV3Episode' },
  })
  .get('/api/v3/episode/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3EpisodeByIdParams,
    response: { 200: 'EpisodeResource', 404: t.Void() },
    detail: { tags: ['Episode'], operationId: 'getApiV3EpisodeById' },
  })
  .put('/api/v3/episode/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3EpisodeByIdParams,
    body: 'EpisodeResource',
    response: { 200: 'EpisodeResource' },
    detail: { tags: ['Episode'], operationId: 'putApiV3EpisodeById' },
  })
  .put('/api/v3/episode/monitor', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.putApiV3EpisodeMonitorQuery,
    body: 'EpisodesMonitoredResource',
    response: { 200: t.Void() },
    detail: { tags: ['Episode'], operationId: 'putApiV3EpisodeMonitor' },
  })
  .get('/api/v3/episodefile', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3EpisodefileQuery,
    response: { 200: ApiModel.getApiV3EpisodefileResponse200 },
    detail: { tags: ['EpisodeFile'], operationId: 'getApiV3Episodefile' },
  })
  .get('/api/v3/episodefile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3EpisodefileByIdParams,
    response: { 200: 'EpisodeFileResource', 404: t.Void() },
    detail: { tags: ['EpisodeFile'], operationId: 'getApiV3EpisodefileById' },
  })
  .put('/api/v3/episodefile/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3EpisodefileByIdParams,
    body: 'EpisodeFileResource',
    response: { 200: 'EpisodeFileResource' },
    detail: { tags: ['EpisodeFile'], operationId: 'putApiV3EpisodefileById' },
  })
  .delete('/api/v3/episodefile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3EpisodefileByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['EpisodeFile'], operationId: 'deleteApiV3EpisodefileById' },
  })
  .put('/api/v3/episodefile/editor', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EpisodeFileListResource',
    response: { 200: t.Void() },
    detail: { tags: ['EpisodeFile'], operationId: 'putApiV3EpisodefileEditor' },
  })
  .put('/api/v3/episodefile/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiV3EpisodefileBulkBody,
    response: { 200: t.Void() },
    detail: { tags: ['EpisodeFile'], operationId: 'putApiV3EpisodefileBulk' },
  })
  .delete('/api/v3/episodefile/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EpisodeFileListResource',
    response: { 200: t.Void() },
    detail: { tags: ['EpisodeFile'], operationId: 'deleteApiV3EpisodefileBulk' },
  })
  .get('/api/v3/filesystem', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3FilesystemQuery,
    response: { 200: t.Void() },
    detail: { tags: ['FileSystem'], operationId: 'getApiV3Filesystem' },
  })
  .get('/api/v3/filesystem/type', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3FilesystemTypeQuery,
    response: { 200: t.Void() },
    detail: { tags: ['FileSystem'], operationId: 'getApiV3FilesystemType' },
  })
  .get('/api/v3/filesystem/mediafiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3FilesystemMediafilesQuery,
    response: { 200: t.Void() },
    detail: { tags: ['FileSystem'], operationId: 'getApiV3FilesystemMediafiles' },
  })
  .get('/api/v3/health', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3HealthResponse200 },
    detail: { tags: ['Health'], operationId: 'getApiV3Health' },
  })
  .get('/api/v3/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3HistoryQuery,
    response: { 200: 'HistoryResourcePagingResource' },
    detail: { tags: ['History'], operationId: 'getApiV3History' },
  })
  .get('/api/v3/history/since', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3HistorySinceQuery,
    response: { 200: ApiModel.getApiV3HistorySinceResponse200 },
    detail: { tags: ['History'], operationId: 'getApiV3HistorySince' },
  })
  .get('/api/v3/history/series', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3HistorySeriesQuery,
    response: { 200: ApiModel.getApiV3HistorySeriesResponse200 },
    detail: { tags: ['History'], operationId: 'getApiV3HistorySeries' },
  })
  .post('/api/v3/history/failed/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV3HistoryFailedByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['History'], operationId: 'postApiV3HistoryFailedById' },
  })
  .get('/api/v3/config/host', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HostConfigResource' },
    detail: { tags: ['HostConfig'], operationId: 'getApiV3ConfigHost' },
  })
  .get('/api/v3/config/host/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3ConfigHostByIdParams,
    response: { 200: 'HostConfigResource', 404: t.Void() },
    detail: { tags: ['HostConfig'], operationId: 'getApiV3ConfigHostById' },
  })
  .put('/api/v3/config/host/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3ConfigHostByIdParams,
    body: 'HostConfigResource',
    response: { 200: 'HostConfigResource' },
    detail: { tags: ['HostConfig'], operationId: 'putApiV3ConfigHostById' },
  })
  .get('/api/v3/importlist', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3ImportlistResponse200 },
    detail: { tags: ['ImportList'], operationId: 'getApiV3Importlist' },
  })
  .post('/api/v3/importlist', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3ImportlistQuery,
    body: 'ImportListResource',
    response: { 200: 'ImportListResource' },
    detail: { tags: ['ImportList'], operationId: 'postApiV3Importlist' },
  })
  .get('/api/v3/importlist/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3ImportlistByIdParams,
    response: { 200: 'ImportListResource', 404: t.Void() },
    detail: { tags: ['ImportList'], operationId: 'getApiV3ImportlistById' },
  })
  .put('/api/v3/importlist/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3ImportlistByIdParams,
    query: ApiModel.putApiV3ImportlistByIdQuery,
    body: 'ImportListResource',
    response: { 200: 'ImportListResource' },
    detail: { tags: ['ImportList'], operationId: 'putApiV3ImportlistById' },
  })
  .delete('/api/v3/importlist/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3ImportlistByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['ImportList'], operationId: 'deleteApiV3ImportlistById' },
  })
  .put('/api/v3/importlist/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImportListBulkResource',
    response: { 200: 'ImportListResource' },
    detail: { tags: ['ImportList'], operationId: 'putApiV3ImportlistBulk' },
  })
  .delete('/api/v3/importlist/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImportListBulkResource',
    response: { 200: t.Void() },
    detail: { tags: ['ImportList'], operationId: 'deleteApiV3ImportlistBulk' },
  })
  .get('/api/v3/importlist/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3ImportlistSchemaResponse200 },
    detail: { tags: ['ImportList'], operationId: 'getApiV3ImportlistSchema' },
  })
  .post('/api/v3/importlist/test', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3ImportlistTestQuery,
    body: 'ImportListResource',
    response: { 200: t.Void() },
    detail: { tags: ['ImportList'], operationId: 'postApiV3ImportlistTest' },
  })
  .post('/api/v3/importlist/testall', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['ImportList'], operationId: 'postApiV3ImportlistTestall' },
  })
  .post('/api/v3/importlist/action/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV3ImportlistActionByNameParams,
    body: 'ImportListResource',
    response: { 200: t.Void() },
    detail: { tags: ['ImportList'], operationId: 'postApiV3ImportlistActionByName' },
  })
  .get('/api/v3/config/importlist', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ImportListConfigResource' },
    detail: { tags: ['ImportListConfig'], operationId: 'getApiV3ConfigImportlist' },
  })
  .get('/api/v3/config/importlist/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3ConfigImportlistByIdParams,
    response: { 200: 'ImportListConfigResource', 404: t.Void() },
    detail: { tags: ['ImportListConfig'], operationId: 'getApiV3ConfigImportlistById' },
  })
  .put('/api/v3/config/importlist/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3ConfigImportlistByIdParams,
    body: 'ImportListConfigResource',
    response: { 200: 'ImportListConfigResource' },
    detail: { tags: ['ImportListConfig'], operationId: 'putApiV3ConfigImportlistById' },
  })
  .get('/api/v3/importlistexclusion', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3ImportlistexclusionResponse200 },
    detail: { tags: ['ImportListExclusion'], operationId: 'getApiV3Importlistexclusion' },
  })
  .post('/api/v3/importlistexclusion', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImportListExclusionResource',
    response: { 200: 'ImportListExclusionResource' },
    detail: { tags: ['ImportListExclusion'], operationId: 'postApiV3Importlistexclusion' },
  })
  .get('/api/v3/importlistexclusion/paged', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3ImportlistexclusionPagedQuery,
    response: { 200: 'ImportListExclusionResourcePagingResource' },
    detail: { tags: ['ImportListExclusion'], operationId: 'getApiV3ImportlistexclusionPaged' },
  })
  .get('/api/v3/importlistexclusion/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3ImportlistexclusionByIdParams,
    response: { 200: 'ImportListExclusionResource', 404: t.Void() },
    detail: { tags: ['ImportListExclusion'], operationId: 'getApiV3ImportlistexclusionById' },
  })
  .put('/api/v3/importlistexclusion/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3ImportlistexclusionByIdParams,
    body: 'ImportListExclusionResource',
    response: { 200: 'ImportListExclusionResource' },
    detail: { tags: ['ImportListExclusion'], operationId: 'putApiV3ImportlistexclusionById' },
  })
  .delete('/api/v3/importlistexclusion/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3ImportlistexclusionByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['ImportListExclusion'], operationId: 'deleteApiV3ImportlistexclusionById' },
  })
  .delete('/api/v3/importlistexclusion/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImportListExclusionBulkResource',
    response: { 200: t.Void() },
    detail: { tags: ['ImportListExclusion'], operationId: 'deleteApiV3ImportlistexclusionBulk' },
  })
  .get('/api/v3/indexer', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3IndexerResponse200 },
    detail: { tags: ['Indexer'], operationId: 'getApiV3Indexer' },
  })
  .post('/api/v3/indexer', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3IndexerQuery,
    body: 'IndexerResource',
    response: { 200: 'IndexerResource' },
    detail: { tags: ['Indexer'], operationId: 'postApiV3Indexer' },
  })
  .get('/api/v3/indexer/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3IndexerByIdParams,
    response: { 200: 'IndexerResource', 404: t.Void() },
    detail: { tags: ['Indexer'], operationId: 'getApiV3IndexerById' },
  })
  .put('/api/v3/indexer/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3IndexerByIdParams,
    query: ApiModel.putApiV3IndexerByIdQuery,
    body: 'IndexerResource',
    response: { 200: 'IndexerResource' },
    detail: { tags: ['Indexer'], operationId: 'putApiV3IndexerById' },
  })
  .delete('/api/v3/indexer/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3IndexerByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['Indexer'], operationId: 'deleteApiV3IndexerById' },
  })
  .put('/api/v3/indexer/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IndexerBulkResource',
    response: { 200: 'IndexerResource' },
    detail: { tags: ['Indexer'], operationId: 'putApiV3IndexerBulk' },
  })
  .delete('/api/v3/indexer/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IndexerBulkResource',
    response: { 200: t.Void() },
    detail: { tags: ['Indexer'], operationId: 'deleteApiV3IndexerBulk' },
  })
  .get('/api/v3/indexer/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3IndexerSchemaResponse200 },
    detail: { tags: ['Indexer'], operationId: 'getApiV3IndexerSchema' },
  })
  .post('/api/v3/indexer/test', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3IndexerTestQuery,
    body: 'IndexerResource',
    response: { 200: t.Void() },
    detail: { tags: ['Indexer'], operationId: 'postApiV3IndexerTest' },
  })
  .post('/api/v3/indexer/testall', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Indexer'], operationId: 'postApiV3IndexerTestall' },
  })
  .post('/api/v3/indexer/action/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV3IndexerActionByNameParams,
    body: 'IndexerResource',
    response: { 200: t.Void() },
    detail: { tags: ['Indexer'], operationId: 'postApiV3IndexerActionByName' },
  })
  .get('/api/v3/config/indexer', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IndexerConfigResource' },
    detail: { tags: ['IndexerConfig'], operationId: 'getApiV3ConfigIndexer' },
  })
  .get('/api/v3/config/indexer/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3ConfigIndexerByIdParams,
    response: { 200: 'IndexerConfigResource', 404: t.Void() },
    detail: { tags: ['IndexerConfig'], operationId: 'getApiV3ConfigIndexerById' },
  })
  .put('/api/v3/config/indexer/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3ConfigIndexerByIdParams,
    body: 'IndexerConfigResource',
    response: { 200: 'IndexerConfigResource' },
    detail: { tags: ['IndexerConfig'], operationId: 'putApiV3ConfigIndexerById' },
  })
  .get('/api/v3/indexerflag', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3IndexerflagResponse200 },
    detail: { tags: ['IndexerFlag'], operationId: 'getApiV3Indexerflag' },
  })
  .get('/api/v3/language', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3LanguageResponse200 },
    detail: { tags: ['Language'], operationId: 'getApiV3Language' },
  })
  .get('/api/v3/language/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3LanguageByIdParams,
    response: { 200: 'LanguageResource', 404: t.Void() },
    detail: { tags: ['Language'], operationId: 'getApiV3LanguageById' },
  })
  .get('/api/v3/languageprofile', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3LanguageprofileResponse200 },
    detail: { tags: ['LanguageProfile'], operationId: 'getApiV3Languageprofile' },
  })
  .post('/api/v3/languageprofile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LanguageProfileResource',
    response: { 200: 'LanguageProfileResource' },
    detail: { tags: ['LanguageProfile'], operationId: 'postApiV3Languageprofile' },
  })
  .get('/api/v3/languageprofile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3LanguageprofileByIdParams,
    response: { 200: 'LanguageProfileResource', 404: t.Void() },
    detail: { tags: ['LanguageProfile'], operationId: 'getApiV3LanguageprofileById' },
  })
  .put('/api/v3/languageprofile/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3LanguageprofileByIdParams,
    body: 'LanguageProfileResource',
    response: { 200: 'LanguageProfileResource' },
    detail: { tags: ['LanguageProfile'], operationId: 'putApiV3LanguageprofileById' },
  })
  .delete('/api/v3/languageprofile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3LanguageprofileByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['LanguageProfile'], operationId: 'deleteApiV3LanguageprofileById' },
  })
  .get('/api/v3/languageprofile/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LanguageProfileResource' },
    detail: { tags: ['LanguageProfileSchema'], operationId: 'getApiV3LanguageprofileSchema' },
  })
  .get('/api/v3/localization', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LocalizationResource' },
    detail: { tags: ['Localization'], operationId: 'getApiV3Localization' },
  })
  .get('/api/v3/localization/language', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LocalizationLanguageResource' },
    detail: { tags: ['Localization'], operationId: 'getApiV3LocalizationLanguage' },
  })
  .get('/api/v3/localization/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3LocalizationByIdParams,
    response: { 200: 'LocalizationResource', 404: t.Void() },
    detail: { tags: ['Localization'], operationId: 'getApiV3LocalizationById' },
  })
  .get('/api/v3/log', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3LogQuery,
    response: { 200: 'LogResourcePagingResource' },
    detail: { tags: ['Log'], operationId: 'getApiV3Log' },
  })
  .get('/api/v3/log/file', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3LogFileResponse200 },
    detail: { tags: ['LogFile'], operationId: 'getApiV3LogFile' },
  })
  .get('/api/v3/log/file/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3LogFileByFilenameParams,
    response: { 200: t.Void() },
    detail: { tags: ['LogFile'], operationId: 'getApiV3LogFileByFilename' },
  })
  .get('/api/v3/manualimport', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3ManualimportQuery,
    response: { 200: ApiModel.getApiV3ManualimportResponse200 },
    detail: { tags: ['ManualImport'], operationId: 'getApiV3Manualimport' },
  })
  .post('/api/v3/manualimport', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV3ManualimportBody,
    response: { 200: t.Void() },
    detail: { tags: ['ManualImport'], operationId: 'postApiV3Manualimport' },
  })
  .get('/api/v3/mediacover/:seriesId/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3MediacoverBySeriesIdByFilenameParams,
    response: { 200: t.Void() },
    detail: { tags: ['MediaCover'], operationId: 'getApiV3MediacoverBySeriesIdByFilename' },
  })
  .get('/api/v3/config/mediamanagement', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MediaManagementConfigResource' },
    detail: { tags: ['MediaManagementConfig'], operationId: 'getApiV3ConfigMediamanagement' },
  })
  .get('/api/v3/config/mediamanagement/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3ConfigMediamanagementByIdParams,
    response: { 200: 'MediaManagementConfigResource', 404: t.Void() },
    detail: { tags: ['MediaManagementConfig'], operationId: 'getApiV3ConfigMediamanagementById' },
  })
  .put('/api/v3/config/mediamanagement/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3ConfigMediamanagementByIdParams,
    body: 'MediaManagementConfigResource',
    response: { 200: 'MediaManagementConfigResource' },
    detail: { tags: ['MediaManagementConfig'], operationId: 'putApiV3ConfigMediamanagementById' },
  })
  .get('/api/v3/metadata', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3MetadataResponse200 },
    detail: { tags: ['Metadata'], operationId: 'getApiV3Metadata' },
  })
  .post('/api/v3/metadata', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3MetadataQuery,
    body: 'MetadataResource',
    response: { 200: 'MetadataResource' },
    detail: { tags: ['Metadata'], operationId: 'postApiV3Metadata' },
  })
  .get('/api/v3/metadata/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3MetadataByIdParams,
    response: { 200: 'MetadataResource', 404: t.Void() },
    detail: { tags: ['Metadata'], operationId: 'getApiV3MetadataById' },
  })
  .put('/api/v3/metadata/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3MetadataByIdParams,
    query: ApiModel.putApiV3MetadataByIdQuery,
    body: 'MetadataResource',
    response: { 200: 'MetadataResource' },
    detail: { tags: ['Metadata'], operationId: 'putApiV3MetadataById' },
  })
  .delete('/api/v3/metadata/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3MetadataByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['Metadata'], operationId: 'deleteApiV3MetadataById' },
  })
  .get('/api/v3/metadata/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3MetadataSchemaResponse200 },
    detail: { tags: ['Metadata'], operationId: 'getApiV3MetadataSchema' },
  })
  .post('/api/v3/metadata/test', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3MetadataTestQuery,
    body: 'MetadataResource',
    response: { 200: t.Void() },
    detail: { tags: ['Metadata'], operationId: 'postApiV3MetadataTest' },
  })
  .post('/api/v3/metadata/testall', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Metadata'], operationId: 'postApiV3MetadataTestall' },
  })
  .post('/api/v3/metadata/action/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV3MetadataActionByNameParams,
    body: 'MetadataResource',
    response: { 200: t.Void() },
    detail: { tags: ['Metadata'], operationId: 'postApiV3MetadataActionByName' },
  })
  .get('/api/v3/wanted/missing', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3WantedMissingQuery,
    response: { 200: 'EpisodeResourcePagingResource' },
    detail: { tags: ['Missing'], operationId: 'getApiV3WantedMissing' },
  })
  .get('/api/v3/wanted/missing/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3WantedMissingByIdParams,
    response: { 200: 'EpisodeResource', 404: t.Void() },
    detail: { tags: ['Missing'], operationId: 'getApiV3WantedMissingById' },
  })
  .get('/api/v3/config/naming', () => { throw new Error('Not implemented') }, {
    response: { 200: 'NamingConfigResource' },
    detail: { tags: ['NamingConfig'], operationId: 'getApiV3ConfigNaming' },
  })
  .get('/api/v3/config/naming/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3ConfigNamingByIdParams,
    response: { 200: 'NamingConfigResource', 404: t.Void() },
    detail: { tags: ['NamingConfig'], operationId: 'getApiV3ConfigNamingById' },
  })
  .put('/api/v3/config/naming/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3ConfigNamingByIdParams,
    body: 'NamingConfigResource',
    response: { 200: 'NamingConfigResource' },
    detail: { tags: ['NamingConfig'], operationId: 'putApiV3ConfigNamingById' },
  })
  .get('/api/v3/config/naming/examples', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3ConfigNamingExamplesQuery,
    response: { 200: t.Void() },
    detail: { tags: ['NamingConfig'], operationId: 'getApiV3ConfigNamingExamples' },
  })
  .get('/api/v3/notification', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3NotificationResponse200 },
    detail: { tags: ['Notification'], operationId: 'getApiV3Notification' },
  })
  .post('/api/v3/notification', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3NotificationQuery,
    body: 'NotificationResource',
    response: { 200: 'NotificationResource' },
    detail: { tags: ['Notification'], operationId: 'postApiV3Notification' },
  })
  .get('/api/v3/notification/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3NotificationByIdParams,
    response: { 200: 'NotificationResource', 404: t.Void() },
    detail: { tags: ['Notification'], operationId: 'getApiV3NotificationById' },
  })
  .put('/api/v3/notification/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3NotificationByIdParams,
    query: ApiModel.putApiV3NotificationByIdQuery,
    body: 'NotificationResource',
    response: { 200: 'NotificationResource' },
    detail: { tags: ['Notification'], operationId: 'putApiV3NotificationById' },
  })
  .delete('/api/v3/notification/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3NotificationByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['Notification'], operationId: 'deleteApiV3NotificationById' },
  })
  .get('/api/v3/notification/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3NotificationSchemaResponse200 },
    detail: { tags: ['Notification'], operationId: 'getApiV3NotificationSchema' },
  })
  .post('/api/v3/notification/test', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3NotificationTestQuery,
    body: 'NotificationResource',
    response: { 200: t.Void() },
    detail: { tags: ['Notification'], operationId: 'postApiV3NotificationTest' },
  })
  .post('/api/v3/notification/testall', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Notification'], operationId: 'postApiV3NotificationTestall' },
  })
  .post('/api/v3/notification/action/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV3NotificationActionByNameParams,
    body: 'NotificationResource',
    response: { 200: t.Void() },
    detail: { tags: ['Notification'], operationId: 'postApiV3NotificationActionByName' },
  })
  .get('/api/v3/parse', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3ParseQuery,
    response: { 200: 'ParseResource' },
    detail: { tags: ['Parse'], operationId: 'getApiV3Parse' },
  })
  .get('/api/v3/qualitydefinition/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3QualitydefinitionByIdParams,
    response: { 200: 'QualityDefinitionResource', 404: t.Void() },
    detail: { tags: ['QualityDefinition'], operationId: 'getApiV3QualitydefinitionById' },
  })
  .put('/api/v3/qualitydefinition/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3QualitydefinitionByIdParams,
    body: 'QualityDefinitionResource',
    response: { 200: 'QualityDefinitionResource' },
    detail: { tags: ['QualityDefinition'], operationId: 'putApiV3QualitydefinitionById' },
  })
  .get('/api/v3/qualitydefinition', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3QualitydefinitionResponse200 },
    detail: { tags: ['QualityDefinition'], operationId: 'getApiV3Qualitydefinition' },
  })
  .put('/api/v3/qualitydefinition/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiV3QualitydefinitionUpdateBody,
    response: { 200: t.Void() },
    detail: { tags: ['QualityDefinition'], operationId: 'putApiV3QualitydefinitionUpdate' },
  })
  .get('/api/v3/qualitydefinition/limits', () => { throw new Error('Not implemented') }, {
    response: { 200: 'QualityDefinitionLimitsResource' },
    detail: { tags: ['QualityDefinition'], operationId: 'getApiV3QualitydefinitionLimits' },
  })
  .get('/api/v3/qualityprofile', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3QualityprofileResponse200 },
    detail: { tags: ['QualityProfile'], operationId: 'getApiV3Qualityprofile' },
  })
  .post('/api/v3/qualityprofile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QualityProfileResource',
    response: { 200: 'QualityProfileResource' },
    detail: { tags: ['QualityProfile'], operationId: 'postApiV3Qualityprofile' },
  })
  .get('/api/v3/qualityprofile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3QualityprofileByIdParams,
    response: { 200: 'QualityProfileResource', 404: t.Void() },
    detail: { tags: ['QualityProfile'], operationId: 'getApiV3QualityprofileById' },
  })
  .put('/api/v3/qualityprofile/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3QualityprofileByIdParams,
    body: 'QualityProfileResource',
    response: { 200: 'QualityProfileResource' },
    detail: { tags: ['QualityProfile'], operationId: 'putApiV3QualityprofileById' },
  })
  .delete('/api/v3/qualityprofile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3QualityprofileByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['QualityProfile'], operationId: 'deleteApiV3QualityprofileById' },
  })
  .get('/api/v3/qualityprofile/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: 'QualityProfileResource' },
    detail: { tags: ['QualityProfileSchema'], operationId: 'getApiV3QualityprofileSchema' },
  })
  .delete('/api/v3/queue/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3QueueByIdParams,
    query: ApiModel.deleteApiV3QueueByIdQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Queue'], operationId: 'deleteApiV3QueueById' },
  })
  .delete('/api/v3/queue/bulk', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV3QueueBulkQuery,
    body: 'QueueBulkResource',
    response: { 200: t.Void() },
    detail: { tags: ['Queue'], operationId: 'deleteApiV3QueueBulk' },
  })
  .get('/api/v3/queue', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3QueueQuery,
    response: { 200: 'QueueResourcePagingResource' },
    detail: { tags: ['Queue'], operationId: 'getApiV3Queue' },
  })
  .post('/api/v3/queue/grab/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV3QueueGrabByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['QueueAction'], operationId: 'postApiV3QueueGrabById' },
  })
  .post('/api/v3/queue/grab/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QueueBulkResource',
    response: { 200: t.Void() },
    detail: { tags: ['QueueAction'], operationId: 'postApiV3QueueGrabBulk' },
  })
  .get('/api/v3/queue/details', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3QueueDetailsQuery,
    response: { 200: ApiModel.getApiV3QueueDetailsResponse200 },
    detail: { tags: ['QueueDetails'], operationId: 'getApiV3QueueDetails' },
  })
  .get('/api/v3/queue/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'QueueStatusResource' },
    detail: { tags: ['QueueStatus'], operationId: 'getApiV3QueueStatus' },
  })
  .get('/api/v3/release', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3ReleaseQuery,
    response: { 200: ApiModel.getApiV3ReleaseResponse200 },
    detail: { tags: ['Release'], operationId: 'getApiV3Release' },
  })
  .post('/api/v3/release', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReleaseResource',
    response: { 200: t.Void() },
    detail: { tags: ['Release'], operationId: 'postApiV3Release' },
  })
  .get('/api/v3/releaseprofile', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3ReleaseprofileResponse200 },
    detail: { tags: ['ReleaseProfile'], operationId: 'getApiV3Releaseprofile' },
  })
  .post('/api/v3/releaseprofile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReleaseProfileResource',
    response: { 200: 'ReleaseProfileResource' },
    detail: { tags: ['ReleaseProfile'], operationId: 'postApiV3Releaseprofile' },
  })
  .get('/api/v3/releaseprofile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3ReleaseprofileByIdParams,
    response: { 200: 'ReleaseProfileResource', 404: t.Void() },
    detail: { tags: ['ReleaseProfile'], operationId: 'getApiV3ReleaseprofileById' },
  })
  .put('/api/v3/releaseprofile/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3ReleaseprofileByIdParams,
    body: 'ReleaseProfileResource',
    response: { 200: 'ReleaseProfileResource' },
    detail: { tags: ['ReleaseProfile'], operationId: 'putApiV3ReleaseprofileById' },
  })
  .delete('/api/v3/releaseprofile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3ReleaseprofileByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['ReleaseProfile'], operationId: 'deleteApiV3ReleaseprofileById' },
  })
  .post('/api/v3/release/push', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReleaseResource',
    response: { 200: ApiModel.postApiV3ReleasePushResponse200 },
    detail: { tags: ['ReleasePush'], operationId: 'postApiV3ReleasePush' },
  })
  .get('/api/v3/remotepathmapping', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3RemotepathmappingResponse200 },
    detail: { tags: ['RemotePathMapping'], operationId: 'getApiV3Remotepathmapping' },
  })
  .post('/api/v3/remotepathmapping', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RemotePathMappingResource',
    response: { 200: 'RemotePathMappingResource' },
    detail: { tags: ['RemotePathMapping'], operationId: 'postApiV3Remotepathmapping' },
  })
  .get('/api/v3/remotepathmapping/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3RemotepathmappingByIdParams,
    response: { 200: 'RemotePathMappingResource', 404: t.Void() },
    detail: { tags: ['RemotePathMapping'], operationId: 'getApiV3RemotepathmappingById' },
  })
  .put('/api/v3/remotepathmapping/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3RemotepathmappingByIdParams,
    body: 'RemotePathMappingResource',
    response: { 200: 'RemotePathMappingResource' },
    detail: { tags: ['RemotePathMapping'], operationId: 'putApiV3RemotepathmappingById' },
  })
  .delete('/api/v3/remotepathmapping/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3RemotepathmappingByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['RemotePathMapping'], operationId: 'deleteApiV3RemotepathmappingById' },
  })
  .get('/api/v3/rename', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3RenameQuery,
    response: { 200: ApiModel.getApiV3RenameResponse200 },
    detail: { tags: ['RenameEpisode'], operationId: 'getApiV3Rename' },
  })
  .get('/api/v3/rename/bulk', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3RenameBulkQuery,
    response: { 200: ApiModel.getApiV3RenameBulkResponse200 },
    detail: { tags: ['RenameEpisode'], operationId: 'getApiV3RenameBulk' },
  })
  .get('/api/v3/rootfolder', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3RootfolderResponse200 },
    detail: { tags: ['RootFolder'], operationId: 'getApiV3Rootfolder' },
  })
  .post('/api/v3/rootfolder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RootFolderResource',
    response: { 200: 'RootFolderResource' },
    detail: { tags: ['RootFolder'], operationId: 'postApiV3Rootfolder' },
  })
  .get('/api/v3/rootfolder/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3RootfolderByIdParams,
    response: { 200: 'RootFolderResource', 404: t.Void() },
    detail: { tags: ['RootFolder'], operationId: 'getApiV3RootfolderById' },
  })
  .delete('/api/v3/rootfolder/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3RootfolderByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['RootFolder'], operationId: 'deleteApiV3RootfolderById' },
  })
  .post('/api/v3/seasonpass', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SeasonPassResource',
    response: { 200: t.Void() },
    detail: { tags: ['SeasonPass'], operationId: 'postApiV3Seasonpass' },
  })
  .get('/api/v3/series', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3SeriesQuery,
    response: { 200: ApiModel.getApiV3SeriesResponse200 },
    detail: { tags: ['Series'], operationId: 'getApiV3Series' },
  })
  .post('/api/v3/series', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SeriesResource',
    response: { 200: 'SeriesResource' },
    detail: { tags: ['Series'], operationId: 'postApiV3Series' },
  })
  .get('/api/v3/series/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3SeriesByIdParams,
    query: ApiModel.getApiV3SeriesByIdQuery,
    response: { 200: 'SeriesResource' },
    detail: { tags: ['Series'], operationId: 'getApiV3SeriesById' },
  })
  .put('/api/v3/series/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3SeriesByIdParams,
    query: ApiModel.putApiV3SeriesByIdQuery,
    body: 'SeriesResource',
    response: { 200: 'SeriesResource' },
    detail: { tags: ['Series'], operationId: 'putApiV3SeriesById' },
  })
  .delete('/api/v3/series/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3SeriesByIdParams,
    query: ApiModel.deleteApiV3SeriesByIdQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Series'], operationId: 'deleteApiV3SeriesById' },
  })
  .put('/api/v3/series/editor', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SeriesEditorResource',
    response: { 200: t.Void() },
    detail: { tags: ['SeriesEditor'], operationId: 'putApiV3SeriesEditor' },
  })
  .delete('/api/v3/series/editor', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SeriesEditorResource',
    response: { 200: t.Void() },
    detail: { tags: ['SeriesEditor'], operationId: 'deleteApiV3SeriesEditor' },
  })
  .get('/api/v3/series/:id/folder', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3SeriesByIdFolderParams,
    response: { 200: t.Void() },
    detail: { tags: ['SeriesFolder'], operationId: 'getApiV3SeriesByIdFolder' },
  })
  .post('/api/v3/series/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV3SeriesImportBody,
    response: { 200: t.Void() },
    detail: { tags: ['SeriesImport'], operationId: 'postApiV3SeriesImport' },
  })
  .get('/api/v3/series/lookup', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3SeriesLookupQuery,
    response: { 200: ApiModel.getApiV3SeriesLookupResponse200 },
    detail: { tags: ['SeriesLookup'], operationId: 'getApiV3SeriesLookup' },
  })
  .get('/api/v3/system/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemResource' },
    detail: { tags: ['System'], operationId: 'getApiV3SystemStatus' },
  })
  .get('/api/v3/system/routes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['System'], operationId: 'getApiV3SystemRoutes' },
  })
  .get('/api/v3/system/routes/duplicate', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['System'], operationId: 'getApiV3SystemRoutesDuplicate' },
  })
  .post('/api/v3/system/shutdown', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['System'], operationId: 'postApiV3SystemShutdown' },
  })
  .post('/api/v3/system/restart', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['System'], operationId: 'postApiV3SystemRestart' },
  })
  .get('/api/v3/tag', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3TagResponse200 },
    detail: { tags: ['Tag'], operationId: 'getApiV3Tag' },
  })
  .post('/api/v3/tag', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagResource',
    response: { 200: 'TagResource' },
    detail: { tags: ['Tag'], operationId: 'postApiV3Tag' },
  })
  .get('/api/v3/tag/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3TagByIdParams,
    response: { 200: 'TagResource', 404: t.Void() },
    detail: { tags: ['Tag'], operationId: 'getApiV3TagById' },
  })
  .put('/api/v3/tag/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3TagByIdParams,
    body: 'TagResource',
    response: { 200: 'TagResource' },
    detail: { tags: ['Tag'], operationId: 'putApiV3TagById' },
  })
  .delete('/api/v3/tag/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3TagByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['Tag'], operationId: 'deleteApiV3TagById' },
  })
  .get('/api/v3/tag/detail', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3TagDetailResponse200 },
    detail: { tags: ['TagDetails'], operationId: 'getApiV3TagDetail' },
  })
  .get('/api/v3/tag/detail/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3TagDetailByIdParams,
    response: { 200: 'TagDetailsResource', 404: t.Void() },
    detail: { tags: ['TagDetails'], operationId: 'getApiV3TagDetailById' },
  })
  .get('/api/v3/system/task', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3SystemTaskResponse200 },
    detail: { tags: ['Task'], operationId: 'getApiV3SystemTask' },
  })
  .get('/api/v3/system/task/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3SystemTaskByIdParams,
    response: { 200: 'TaskResource', 404: t.Void() },
    detail: { tags: ['Task'], operationId: 'getApiV3SystemTaskById' },
  })
  .get('/api/v3/config/ui/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3ConfigUiByIdParams,
    response: { 200: 'UiConfigResource', 404: t.Void() },
    detail: { tags: ['UiConfig'], operationId: 'getApiV3ConfigUiById' },
  })
  .put('/api/v3/config/ui/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3ConfigUiByIdParams,
    body: 'UiConfigResource',
    response: { 200: 'UiConfigResource' },
    detail: { tags: ['UiConfig'], operationId: 'putApiV3ConfigUiById' },
  })
  .get('/api/v3/config/ui', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UiConfigResource' },
    detail: { tags: ['UiConfig'], operationId: 'getApiV3ConfigUi' },
  })
  .get('/api/v3/update', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3UpdateResponse200 },
    detail: { tags: ['Update'], operationId: 'getApiV3Update' },
  })
  .get('/api/v3/log/file/update', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3LogFileUpdateResponse200 },
    detail: { tags: ['UpdateLogFile'], operationId: 'getApiV3LogFileUpdate' },
  })
  .get('/api/v3/log/file/update/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3LogFileUpdateByFilenameParams,
    response: { 200: t.Void() },
    detail: { tags: ['UpdateLogFile'], operationId: 'getApiV3LogFileUpdateByFilename' },
  })
