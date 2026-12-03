import { Elysia, t } from 'elysia'
import {
  AddMovieMethodSchema,
  AddMovieOptionsSchema,
  AlternativeTitleSchema,
  AlternativeTitleResourceSchema,
  ApiInfoResourceSchema,
  ApplyTagsSchema,
  AuthenticationRequiredTypeSchema,
  AuthenticationTypeSchema,
  AutoTaggingResourceSchema,
  AutoTaggingSpecificationSchemaSchema,
  BackupResourceSchema,
  BackupRestoreErrorResourceSchema,
  BackupRestoreResourceSchema,
  BackupTypeSchema,
  BlocklistBulkResourceSchema,
  BlocklistResourceSchema,
  BlocklistResourcePagingResourceSchema,
  CertificateValidationTypeSchema,
  CollectionMovieResourceSchema,
  CollectionResourceSchema,
  CollectionUpdateResourceSchema,
  ColonReplacementFormatSchema,
  CommandSchema,
  CommandPrioritySchema,
  CommandResourceSchema,
  CommandResultSchema,
  CommandStatusSchema,
  CommandTriggerSchema,
  CreditResourceSchema,
  CreditTypeSchema,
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
  ExtraFileResourceSchema,
  ExtraFileTypeSchema,
  FieldSchema,
  FileDateTypeSchema,
  FileSystemEntityTypeSchema,
  FileSystemMediaFileResourceSchema,
  FileSystemModelSchema,
  FileSystemResultSchema,
  FileSystemTypeResourceSchema,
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
  ImportListMoviesResourceSchema,
  ImportListResourceSchema,
  ImportListTypeSchema,
  ImportRejectionResourceSchema,
  IndexerBulkResourceSchema,
  IndexerConfigResourceSchema,
  IndexerFlagResourceSchema,
  IndexerResourceSchema,
  LanguageSchema,
  LanguageResourceSchema,
  LocalizationLanguageResourceSchema,
  LogFileResourceSchema,
  LogResourceSchema,
  LogResourcePagingResourceSchema,
  ManualImportReprocessResourceSchema,
  ManualImportResourceSchema,
  MediaCoverSchema,
  MediaCoverTypesSchema,
  MediaInfoAudioStreamResourceSchema,
  MediaInfoResourceSchema,
  MediaInfoSubtitleStreamResourceSchema,
  MediaManagementConfigResourceSchema,
  MetadataConfigResourceSchema,
  MetadataResourceSchema,
  ModifierSchema,
  MonitorTypesSchema,
  MovieCollectionSchema,
  MovieCollectionResourceSchema,
  MovieEditorResourceSchema,
  MovieFileListResourceSchema,
  MovieFileResourceSchema,
  MovieFolderResourceSchema,
  MovieHistoryEventTypeSchema,
  MovieMetadataSchema,
  MovieResourceSchema,
  MovieResourcePagingResourceSchema,
  MovieRuntimeFormatTypeSchema,
  MovieStatisticsResourceSchema,
  MovieStatusTypeSchema,
  MovieTranslationSchema,
  NamingConfigResourceSchema,
  NamingExampleResourceSchema,
  NotificationResourceSchema,
  ParseResourceSchema,
  ParsedMovieInfoSchema,
  PrivacyLevelSchema,
  ProfileFormatItemResourceSchema,
  ProperDownloadTypesSchema,
  ProviderMessageSchema,
  ProviderMessageTypeSchema,
  ProviderTestAllResultSchema,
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
  RatingChildSchema,
  RatingTypeSchema,
  RatingsSchema,
  RejectionTypeSchema,
  ReleaseHistoryResourceSchema,
  ReleaseProfileResourceSchema,
  ReleaseResourceSchema,
  RemotePathMappingResourceSchema,
  RenameMovieResourceSchema,
  RescanAfterRefreshTypeSchema,
  RevisionSchema,
  RootFolderResourceSchema,
  RuntimeModeSchema,
  SelectOptionSchema,
  SeveritySchema,
  SortDirectionSchema,
  SourceTypeSchema,
  SystemResourceSchema,
  SystemRestartResourceSchema,
  SystemShutdownResourceSchema,
  TMDbCountryCodeSchema,
  TagDetailsResourceSchema,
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
  ValidationFailureSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AddMovieMethod: AddMovieMethodSchema,
    AddMovieOptions: AddMovieOptionsSchema,
    AlternativeTitle: AlternativeTitleSchema,
    AlternativeTitleResource: AlternativeTitleResourceSchema,
    ApiInfoResource: ApiInfoResourceSchema,
    ApplyTags: ApplyTagsSchema,
    AuthenticationRequiredType: AuthenticationRequiredTypeSchema,
    AuthenticationType: AuthenticationTypeSchema,
    AutoTaggingResource: AutoTaggingResourceSchema,
    AutoTaggingSpecificationSchema: AutoTaggingSpecificationSchemaSchema,
    BackupResource: BackupResourceSchema,
    BackupRestoreErrorResource: BackupRestoreErrorResourceSchema,
    BackupRestoreResource: BackupRestoreResourceSchema,
    BackupType: BackupTypeSchema,
    BlocklistBulkResource: BlocklistBulkResourceSchema,
    BlocklistResource: BlocklistResourceSchema,
    BlocklistResourcePagingResource: BlocklistResourcePagingResourceSchema,
    CertificateValidationType: CertificateValidationTypeSchema,
    CollectionMovieResource: CollectionMovieResourceSchema,
    CollectionResource: CollectionResourceSchema,
    CollectionUpdateResource: CollectionUpdateResourceSchema,
    ColonReplacementFormat: ColonReplacementFormatSchema,
    Command: CommandSchema,
    CommandPriority: CommandPrioritySchema,
    CommandResource: CommandResourceSchema,
    CommandResult: CommandResultSchema,
    CommandStatus: CommandStatusSchema,
    CommandTrigger: CommandTriggerSchema,
    CreditResource: CreditResourceSchema,
    CreditType: CreditTypeSchema,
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
    ExtraFileResource: ExtraFileResourceSchema,
    ExtraFileType: ExtraFileTypeSchema,
    Field: FieldSchema,
    FileDateType: FileDateTypeSchema,
    FileSystemEntityType: FileSystemEntityTypeSchema,
    FileSystemMediaFileResource: FileSystemMediaFileResourceSchema,
    FileSystemModel: FileSystemModelSchema,
    FileSystemResult: FileSystemResultSchema,
    FileSystemTypeResource: FileSystemTypeResourceSchema,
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
    ImportListMoviesResource: ImportListMoviesResourceSchema,
    ImportListResource: ImportListResourceSchema,
    ImportListType: ImportListTypeSchema,
    ImportRejectionResource: ImportRejectionResourceSchema,
    IndexerBulkResource: IndexerBulkResourceSchema,
    IndexerConfigResource: IndexerConfigResourceSchema,
    IndexerFlagResource: IndexerFlagResourceSchema,
    IndexerResource: IndexerResourceSchema,
    Language: LanguageSchema,
    LanguageResource: LanguageResourceSchema,
    LocalizationLanguageResource: LocalizationLanguageResourceSchema,
    LogFileResource: LogFileResourceSchema,
    LogResource: LogResourceSchema,
    LogResourcePagingResource: LogResourcePagingResourceSchema,
    ManualImportReprocessResource: ManualImportReprocessResourceSchema,
    ManualImportResource: ManualImportResourceSchema,
    MediaCover: MediaCoverSchema,
    MediaCoverTypes: MediaCoverTypesSchema,
    MediaInfoAudioStreamResource: MediaInfoAudioStreamResourceSchema,
    MediaInfoResource: MediaInfoResourceSchema,
    MediaInfoSubtitleStreamResource: MediaInfoSubtitleStreamResourceSchema,
    MediaManagementConfigResource: MediaManagementConfigResourceSchema,
    MetadataConfigResource: MetadataConfigResourceSchema,
    MetadataResource: MetadataResourceSchema,
    Modifier: ModifierSchema,
    MonitorTypes: MonitorTypesSchema,
    MovieCollection: MovieCollectionSchema,
    MovieCollectionResource: MovieCollectionResourceSchema,
    MovieEditorResource: MovieEditorResourceSchema,
    MovieFileListResource: MovieFileListResourceSchema,
    MovieFileResource: MovieFileResourceSchema,
    MovieFolderResource: MovieFolderResourceSchema,
    MovieHistoryEventType: MovieHistoryEventTypeSchema,
    MovieMetadata: MovieMetadataSchema,
    MovieResource: MovieResourceSchema,
    MovieResourcePagingResource: MovieResourcePagingResourceSchema,
    MovieRuntimeFormatType: MovieRuntimeFormatTypeSchema,
    MovieStatisticsResource: MovieStatisticsResourceSchema,
    MovieStatusType: MovieStatusTypeSchema,
    MovieTranslation: MovieTranslationSchema,
    NamingConfigResource: NamingConfigResourceSchema,
    NamingExampleResource: NamingExampleResourceSchema,
    NotificationResource: NotificationResourceSchema,
    ParseResource: ParseResourceSchema,
    ParsedMovieInfo: ParsedMovieInfoSchema,
    PrivacyLevel: PrivacyLevelSchema,
    ProfileFormatItemResource: ProfileFormatItemResourceSchema,
    ProperDownloadTypes: ProperDownloadTypesSchema,
    ProviderMessage: ProviderMessageSchema,
    ProviderMessageType: ProviderMessageTypeSchema,
    ProviderTestAllResult: ProviderTestAllResultSchema,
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
    RatingChild: RatingChildSchema,
    RatingType: RatingTypeSchema,
    Ratings: RatingsSchema,
    RejectionType: RejectionTypeSchema,
    ReleaseHistoryResource: ReleaseHistoryResourceSchema,
    ReleaseProfileResource: ReleaseProfileResourceSchema,
    ReleaseResource: ReleaseResourceSchema,
    RemotePathMappingResource: RemotePathMappingResourceSchema,
    RenameMovieResource: RenameMovieResourceSchema,
    RescanAfterRefreshType: RescanAfterRefreshTypeSchema,
    Revision: RevisionSchema,
    RootFolderResource: RootFolderResourceSchema,
    RuntimeMode: RuntimeModeSchema,
    SelectOption: SelectOptionSchema,
    Severity: SeveritySchema,
    SortDirection: SortDirectionSchema,
    SourceType: SourceTypeSchema,
    SystemResource: SystemResourceSchema,
    SystemRestartResource: SystemRestartResourceSchema,
    SystemShutdownResource: SystemShutdownResourceSchema,
    TMDbCountryCode: TMDbCountryCodeSchema,
    TagDetailsResource: TagDetailsResourceSchema,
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
    ValidationFailure: ValidationFailureSchema,
  })
  .get('/api/v3/alttitle', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3AlttitleQuery,
    response: { 200: ApiModel.getApiV3AlttitleResponse200 },
    detail: { tags: ['AlternativeTitle'], operationId: 'getApiV3Alttitle' },
  })
  .get('/api/v3/alttitle/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3AlttitleByIdParams,
    response: { 200: 'AlternativeTitleResource', 404: t.Void() },
    detail: { tags: ['AlternativeTitle'], operationId: 'getApiV3AlttitleById' },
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
    response: { 201: 'AutoTaggingResource', 404: t.Void() },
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
    response: { 202: 'AutoTaggingResource', 404: t.Void() },
    detail: { tags: ['AutoTagging'], operationId: 'putApiV3AutotaggingById' },
  })
  .delete('/api/v3/autotagging/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3AutotaggingByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['AutoTagging'], operationId: 'deleteApiV3AutotaggingById' },
  })
  .get('/api/v3/autotagging/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3AutotaggingSchemaResponse200 },
    detail: { tags: ['AutoTagging'], operationId: 'getApiV3AutotaggingSchema' },
  })
  .get('/api/v3/system/backup', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3SystemBackupResponse200 },
    detail: { tags: ['Backup'], operationId: 'getApiV3SystemBackup' },
  })
  .delete('/api/v3/system/backup/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3SystemBackupByIdParams,
    response: { 200: ApiModel.deleteApiV3SystemBackupByIdResponse200, 404: t.Void() },
    detail: { tags: ['Backup'], operationId: 'deleteApiV3SystemBackupById' },
  })
  .post('/api/v3/system/backup/restore/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV3SystemBackupRestoreByIdParams,
    response: { 200: 'BackupRestoreResource', 404: t.Void() },
    detail: { tags: ['Backup'], operationId: 'postApiV3SystemBackupRestoreById' },
  })
  .post('/api/v3/system/backup/restore/upload', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BackupRestoreResource', 400: 'BackupRestoreErrorResource' },
    detail: { tags: ['Backup'], operationId: 'postApiV3SystemBackupRestoreUpload' },
  })
  .get('/api/v3/blocklist', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3BlocklistQuery,
    response: { 200: 'BlocklistResourcePagingResource' },
    detail: { tags: ['Blocklist'], operationId: 'getApiV3Blocklist' },
  })
  .get('/api/v3/blocklist/movie', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3BlocklistMovieQuery,
    response: { 200: ApiModel.getApiV3BlocklistMovieResponse200 },
    detail: { tags: ['Blocklist'], operationId: 'getApiV3BlocklistMovie' },
  })
  .delete('/api/v3/blocklist/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3BlocklistByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['Blocklist'], operationId: 'deleteApiV3BlocklistById' },
  })
  .delete('/api/v3/blocklist/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BlocklistBulkResource',
    response: { 200: ApiModel.deleteApiV3BlocklistBulkResponse200 },
    detail: { tags: ['Blocklist'], operationId: 'deleteApiV3BlocklistBulk' },
  })
  .get('/api/v3/calendar', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3CalendarQuery,
    response: { 200: ApiModel.getApiV3CalendarResponse200 },
    detail: { tags: ['Calendar'], operationId: 'getApiV3Calendar' },
  })
  .get('/api/v3/collection', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3CollectionQuery,
    response: { 200: ApiModel.getApiV3CollectionResponse200 },
    detail: { tags: ['Collection'], operationId: 'getApiV3Collection' },
  })
  .put('/api/v3/collection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionUpdateResource',
    response: { 200: ApiModel.putApiV3CollectionResponse200 },
    detail: { tags: ['Collection'], operationId: 'putApiV3Collection' },
  })
  .get('/api/v3/collection/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3CollectionByIdParams,
    response: { 200: 'CollectionResource', 404: t.Void() },
    detail: { tags: ['Collection'], operationId: 'getApiV3CollectionById' },
  })
  .put('/api/v3/collection/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3CollectionByIdParams,
    body: 'CollectionResource',
    response: { 202: 'CollectionResource', 404: t.Void() },
    detail: { tags: ['Collection'], operationId: 'putApiV3CollectionById' },
  })
  .get('/api/v3/command', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3CommandResponse200 },
    detail: { tags: ['Command'], operationId: 'getApiV3Command' },
  })
  .post('/api/v3/command', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CommandResource',
    response: { 201: 'CommandResource', 404: t.Void() },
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
  .get('/api/v3/credit', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3CreditQuery,
    response: { 200: ApiModel.getApiV3CreditResponse200 },
    detail: { tags: ['Credit'], operationId: 'getApiV3Credit' },
  })
  .get('/api/v3/credit/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3CreditByIdParams,
    response: { 200: 'CreditResource', 404: t.Void() },
    detail: { tags: ['Credit'], operationId: 'getApiV3CreditById' },
  })
  .get('/api/v3/customfilter', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3CustomfilterResponse200 },
    detail: { tags: ['CustomFilter'], operationId: 'getApiV3Customfilter' },
  })
  .post('/api/v3/customfilter', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomFilterResource',
    response: { 201: 'CustomFilterResource', 404: t.Void() },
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
    response: { 202: 'CustomFilterResource', 404: t.Void() },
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
    response: { 201: 'CustomFormatResource', 404: t.Void() },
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
    response: { 202: 'CustomFormatResource', 404: t.Void() },
    detail: { tags: ['CustomFormat'], operationId: 'putApiV3CustomformatById' },
  })
  .delete('/api/v3/customformat/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3CustomformatByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['CustomFormat'], operationId: 'deleteApiV3CustomformatById' },
  })
  .put('/api/v3/customformat/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomFormatBulkResource',
    response: { 200: ApiModel.putApiV3CustomformatBulkResponse200, 400: t.Void() },
    detail: { tags: ['CustomFormat'], operationId: 'putApiV3CustomformatBulk' },
  })
  .delete('/api/v3/customformat/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomFormatBulkResource',
    response: { 200: ApiModel.deleteApiV3CustomformatBulkResponse200 },
    detail: { tags: ['CustomFormat'], operationId: 'deleteApiV3CustomformatBulk' },
  })
  .get('/api/v3/customformat/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3CustomformatSchemaResponse200 },
    detail: { tags: ['CustomFormat'], operationId: 'getApiV3CustomformatSchema' },
  })
  .get('/api/v3/wanted/cutoff', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3WantedCutoffQuery,
    response: { 200: 'MovieResourcePagingResource' },
    detail: { tags: ['Cutoff'], operationId: 'getApiV3WantedCutoff' },
  })
  .get('/api/v3/delayprofile', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3DelayprofileResponse200 },
    detail: { tags: ['DelayProfile'], operationId: 'getApiV3Delayprofile' },
  })
  .post('/api/v3/delayprofile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DelayProfileResource',
    response: { 201: 'DelayProfileResource', 404: t.Void() },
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
    response: { 202: 'DelayProfileResource', 404: t.Void() },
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
    response: { 201: 'DownloadClientResource', 404: t.Void() },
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
    response: { 202: 'DownloadClientResource', 404: t.Void() },
    detail: { tags: ['DownloadClient'], operationId: 'putApiV3DownloadclientById' },
  })
  .delete('/api/v3/downloadclient/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3DownloadclientByIdParams,
    response: { 200: ApiModel.deleteApiV3DownloadclientByIdResponse200 },
    detail: { tags: ['DownloadClient'], operationId: 'deleteApiV3DownloadclientById' },
  })
  .put('/api/v3/downloadclient/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DownloadClientBulkResource',
    response: { 200: ApiModel.putApiV3DownloadclientBulkResponse200, 400: t.Void() },
    detail: { tags: ['DownloadClient'], operationId: 'putApiV3DownloadclientBulk' },
  })
  .delete('/api/v3/downloadclient/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DownloadClientBulkResource',
    response: { 200: ApiModel.deleteApiV3DownloadclientBulkResponse200 },
    detail: { tags: ['DownloadClient'], operationId: 'deleteApiV3DownloadclientBulk' },
  })
  .get('/api/v3/downloadclient/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3DownloadclientSchemaResponse200 },
    detail: { tags: ['DownloadClient'], operationId: 'getApiV3DownloadclientSchema' },
  })
  .post('/api/v3/downloadclient/test', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3DownloadclientTestQuery,
    body: 'DownloadClientResource',
    response: { 204: t.Void() },
    detail: { tags: ['DownloadClient'], operationId: 'postApiV3DownloadclientTest' },
  })
  .post('/api/v3/downloadclient/testall', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.postApiV3DownloadclientTestallResponse200,
      400: ApiModel.postApiV3DownloadclientTestallResponse400,
    },
    detail: { tags: ['DownloadClient'], operationId: 'postApiV3DownloadclientTestall' },
  })
  .post('/api/v3/downloadclient/action/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV3DownloadclientActionByNameParams,
    body: 'DownloadClientResource',
    response: { 400: t.Void() },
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
    response: { 202: 'DownloadClientConfigResource', 404: t.Void() },
    detail: { tags: ['DownloadClientConfig'], operationId: 'putApiV3ConfigDownloadclientById' },
  })
  .get('/api/v3/extrafile', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3ExtrafileQuery,
    response: { 200: ApiModel.getApiV3ExtrafileResponse200 },
    detail: { tags: ['ExtraFile'], operationId: 'getApiV3Extrafile' },
  })
  .get('/api/v3/filesystem', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3FilesystemQuery,
    response: { 200: 'FileSystemResult' },
    detail: { tags: ['FileSystem'], operationId: 'getApiV3Filesystem' },
  })
  .get('/api/v3/filesystem/type', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3FilesystemTypeQuery,
    response: { 200: 'FileSystemTypeResource' },
    detail: { tags: ['FileSystem'], operationId: 'getApiV3FilesystemType' },
  })
  .get('/api/v3/filesystem/mediafiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3FilesystemMediafilesQuery,
    response: { 200: ApiModel.getApiV3FilesystemMediafilesResponse200 },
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
  .get('/api/v3/history/movie', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3HistoryMovieQuery,
    response: { 200: ApiModel.getApiV3HistoryMovieResponse200 },
    detail: { tags: ['History'], operationId: 'getApiV3HistoryMovie' },
  })
  .post('/api/v3/history/failed/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV3HistoryFailedByIdParams,
    response: { 200: ApiModel.postApiV3HistoryFailedByIdResponse200 },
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
    response: { 202: 'HostConfigResource', 404: t.Void() },
    detail: { tags: ['HostConfig'], operationId: 'putApiV3ConfigHostById' },
  })
  .get('/api/v3/importlist', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3ImportlistResponse200 },
    detail: { tags: ['ImportList'], operationId: 'getApiV3Importlist' },
  })
  .post('/api/v3/importlist', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3ImportlistQuery,
    body: 'ImportListResource',
    response: { 201: 'ImportListResource', 404: t.Void() },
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
    response: { 202: 'ImportListResource', 404: t.Void() },
    detail: { tags: ['ImportList'], operationId: 'putApiV3ImportlistById' },
  })
  .delete('/api/v3/importlist/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3ImportlistByIdParams,
    response: { 200: ApiModel.deleteApiV3ImportlistByIdResponse200 },
    detail: { tags: ['ImportList'], operationId: 'deleteApiV3ImportlistById' },
  })
  .put('/api/v3/importlist/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImportListBulkResource',
    response: { 200: ApiModel.putApiV3ImportlistBulkResponse200, 400: t.Void() },
    detail: { tags: ['ImportList'], operationId: 'putApiV3ImportlistBulk' },
  })
  .delete('/api/v3/importlist/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImportListBulkResource',
    response: { 200: ApiModel.deleteApiV3ImportlistBulkResponse200 },
    detail: { tags: ['ImportList'], operationId: 'deleteApiV3ImportlistBulk' },
  })
  .get('/api/v3/importlist/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3ImportlistSchemaResponse200 },
    detail: { tags: ['ImportList'], operationId: 'getApiV3ImportlistSchema' },
  })
  .post('/api/v3/importlist/test', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3ImportlistTestQuery,
    body: 'ImportListResource',
    response: { 204: t.Void() },
    detail: { tags: ['ImportList'], operationId: 'postApiV3ImportlistTest' },
  })
  .post('/api/v3/importlist/testall', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.postApiV3ImportlistTestallResponse200,
      400: ApiModel.postApiV3ImportlistTestallResponse400,
    },
    detail: { tags: ['ImportList'], operationId: 'postApiV3ImportlistTestall' },
  })
  .post('/api/v3/importlist/action/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV3ImportlistActionByNameParams,
    body: 'ImportListResource',
    response: { 400: t.Void() },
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
    response: { 202: 'ImportListConfigResource', 404: t.Void() },
    detail: { tags: ['ImportListConfig'], operationId: 'putApiV3ConfigImportlistById' },
  })
  .get('/api/v3/exclusions', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3ExclusionsResponse200 },
    detail: { tags: ['ImportListExclusion'], operationId: 'getApiV3Exclusions' },
  })
  .post('/api/v3/exclusions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImportListExclusionResource',
    response: { 201: 'ImportListExclusionResource', 404: t.Void() },
    detail: { tags: ['ImportListExclusion'], operationId: 'postApiV3Exclusions' },
  })
  .get('/api/v3/exclusions/paged', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3ExclusionsPagedQuery,
    response: { 200: 'ImportListExclusionResourcePagingResource' },
    detail: { tags: ['ImportListExclusion'], operationId: 'getApiV3ExclusionsPaged' },
  })
  .get('/api/v3/exclusions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3ExclusionsByIdParams,
    response: { 200: 'ImportListExclusionResource', 404: t.Void() },
    detail: { tags: ['ImportListExclusion'], operationId: 'getApiV3ExclusionsById' },
  })
  .put('/api/v3/exclusions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3ExclusionsByIdParams,
    body: 'ImportListExclusionResource',
    response: { 202: 'ImportListExclusionResource', 404: t.Void() },
    detail: { tags: ['ImportListExclusion'], operationId: 'putApiV3ExclusionsById' },
  })
  .delete('/api/v3/exclusions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3ExclusionsByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['ImportListExclusion'], operationId: 'deleteApiV3ExclusionsById' },
  })
  .post('/api/v3/exclusions/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV3ExclusionsBulkBody,
    response: { 200: ApiModel.postApiV3ExclusionsBulkResponse200 },
    detail: { tags: ['ImportListExclusion'], operationId: 'postApiV3ExclusionsBulk' },
  })
  .delete('/api/v3/exclusions/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImportListExclusionBulkResource',
    response: { 200: ApiModel.deleteApiV3ExclusionsBulkResponse200 },
    detail: { tags: ['ImportListExclusion'], operationId: 'deleteApiV3ExclusionsBulk' },
  })
  .get('/api/v3/importlist/movie', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3ImportlistMovieQuery,
    response: { 200: ApiModel.getApiV3ImportlistMovieResponse200 },
    detail: { tags: ['ImportListMovies'], operationId: 'getApiV3ImportlistMovie' },
  })
  .post('/api/v3/importlist/movie', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV3ImportlistMovieBody,
    response: { 200: ApiModel.postApiV3ImportlistMovieResponse200 },
    detail: { tags: ['ImportListMovies'], operationId: 'postApiV3ImportlistMovie' },
  })
  .get('/api/v3/indexer', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3IndexerResponse200 },
    detail: { tags: ['Indexer'], operationId: 'getApiV3Indexer' },
  })
  .post('/api/v3/indexer', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3IndexerQuery,
    body: 'IndexerResource',
    response: { 201: 'IndexerResource', 404: t.Void() },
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
    response: { 202: 'IndexerResource', 404: t.Void() },
    detail: { tags: ['Indexer'], operationId: 'putApiV3IndexerById' },
  })
  .delete('/api/v3/indexer/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3IndexerByIdParams,
    response: { 200: ApiModel.deleteApiV3IndexerByIdResponse200 },
    detail: { tags: ['Indexer'], operationId: 'deleteApiV3IndexerById' },
  })
  .put('/api/v3/indexer/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IndexerBulkResource',
    response: { 200: ApiModel.putApiV3IndexerBulkResponse200, 400: t.Void() },
    detail: { tags: ['Indexer'], operationId: 'putApiV3IndexerBulk' },
  })
  .delete('/api/v3/indexer/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IndexerBulkResource',
    response: { 200: ApiModel.deleteApiV3IndexerBulkResponse200 },
    detail: { tags: ['Indexer'], operationId: 'deleteApiV3IndexerBulk' },
  })
  .get('/api/v3/indexer/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3IndexerSchemaResponse200 },
    detail: { tags: ['Indexer'], operationId: 'getApiV3IndexerSchema' },
  })
  .post('/api/v3/indexer/test', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3IndexerTestQuery,
    body: 'IndexerResource',
    response: { 204: t.Void() },
    detail: { tags: ['Indexer'], operationId: 'postApiV3IndexerTest' },
  })
  .post('/api/v3/indexer/testall', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.postApiV3IndexerTestallResponse200,
      400: ApiModel.postApiV3IndexerTestallResponse400,
    },
    detail: { tags: ['Indexer'], operationId: 'postApiV3IndexerTestall' },
  })
  .post('/api/v3/indexer/action/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV3IndexerActionByNameParams,
    body: 'IndexerResource',
    response: { 400: t.Void() },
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
    response: { 202: 'IndexerConfigResource', 404: t.Void() },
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
  .get('/api/v3/localization', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Localization'], operationId: 'getApiV3Localization' },
  })
  .get('/api/v3/localization/language', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LocalizationLanguageResource' },
    detail: { tags: ['Localization'], operationId: 'getApiV3LocalizationLanguage' },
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
    response: { 200: t.Void(), 404: t.Void() },
    detail: { tags: ['LogFile'], operationId: 'getApiV3LogFileByFilename' },
  })
  .get('/api/v3/manualimport', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3ManualimportQuery,
    response: { 200: ApiModel.getApiV3ManualimportResponse200 },
    detail: { tags: ['ManualImport'], operationId: 'getApiV3Manualimport' },
  })
  .post('/api/v3/manualimport', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV3ManualimportBody,
    response: { 200: ApiModel.postApiV3ManualimportResponse200, 400: t.Void() },
    detail: { tags: ['ManualImport'], operationId: 'postApiV3Manualimport' },
  })
  .get('/api/v3/mediacover/:movieId/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3MediacoverByMovieIdByFilenameParams,
    response: { 404: t.Void() },
    detail: { tags: ['MediaCover'], operationId: 'getApiV3MediacoverByMovieIdByFilename' },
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
    response: { 202: 'MediaManagementConfigResource', 404: t.Void() },
    detail: { tags: ['MediaManagementConfig'], operationId: 'putApiV3ConfigMediamanagementById' },
  })
  .get('/api/v3/metadata', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3MetadataResponse200 },
    detail: { tags: ['Metadata'], operationId: 'getApiV3Metadata' },
  })
  .post('/api/v3/metadata', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3MetadataQuery,
    body: 'MetadataResource',
    response: { 201: 'MetadataResource', 404: t.Void() },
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
    response: { 202: 'MetadataResource', 404: t.Void() },
    detail: { tags: ['Metadata'], operationId: 'putApiV3MetadataById' },
  })
  .delete('/api/v3/metadata/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3MetadataByIdParams,
    response: { 200: ApiModel.deleteApiV3MetadataByIdResponse200 },
    detail: { tags: ['Metadata'], operationId: 'deleteApiV3MetadataById' },
  })
  .get('/api/v3/metadata/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3MetadataSchemaResponse200 },
    detail: { tags: ['Metadata'], operationId: 'getApiV3MetadataSchema' },
  })
  .post('/api/v3/metadata/test', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3MetadataTestQuery,
    body: 'MetadataResource',
    response: { 204: t.Void() },
    detail: { tags: ['Metadata'], operationId: 'postApiV3MetadataTest' },
  })
  .post('/api/v3/metadata/testall', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.postApiV3MetadataTestallResponse200,
      400: ApiModel.postApiV3MetadataTestallResponse400,
    },
    detail: { tags: ['Metadata'], operationId: 'postApiV3MetadataTestall' },
  })
  .post('/api/v3/metadata/action/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV3MetadataActionByNameParams,
    body: 'MetadataResource',
    response: { 400: t.Void() },
    detail: { tags: ['Metadata'], operationId: 'postApiV3MetadataActionByName' },
  })
  .get('/api/v3/config/metadata', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MetadataConfigResource' },
    detail: { tags: ['MetadataConfig'], operationId: 'getApiV3ConfigMetadata' },
  })
  .get('/api/v3/config/metadata/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3ConfigMetadataByIdParams,
    response: { 200: 'MetadataConfigResource', 404: t.Void() },
    detail: { tags: ['MetadataConfig'], operationId: 'getApiV3ConfigMetadataById' },
  })
  .put('/api/v3/config/metadata/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3ConfigMetadataByIdParams,
    body: 'MetadataConfigResource',
    response: { 202: 'MetadataConfigResource', 404: t.Void() },
    detail: { tags: ['MetadataConfig'], operationId: 'putApiV3ConfigMetadataById' },
  })
  .get('/api/v3/wanted/missing', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3WantedMissingQuery,
    response: { 200: 'MovieResourcePagingResource' },
    detail: { tags: ['Missing'], operationId: 'getApiV3WantedMissing' },
  })
  .get('/api/v3/movie', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3MovieQuery,
    response: { 200: ApiModel.getApiV3MovieResponse200 },
    detail: { tags: ['Movie'], operationId: 'getApiV3Movie' },
  })
  .post('/api/v3/movie', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MovieResource',
    response: { 201: 'MovieResource', 404: t.Void() },
    detail: { tags: ['Movie'], operationId: 'postApiV3Movie' },
  })
  .get('/api/v3/movie/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3MovieByIdParams,
    response: { 200: 'MovieResource', 404: t.Void() },
    detail: { tags: ['Movie'], operationId: 'getApiV3MovieById' },
  })
  .put('/api/v3/movie/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3MovieByIdParams,
    query: ApiModel.putApiV3MovieByIdQuery,
    body: 'MovieResource',
    response: { 202: 'MovieResource', 404: t.Void() },
    detail: { tags: ['Movie'], operationId: 'putApiV3MovieById' },
  })
  .delete('/api/v3/movie/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3MovieByIdParams,
    query: ApiModel.deleteApiV3MovieByIdQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Movie'], operationId: 'deleteApiV3MovieById' },
  })
  .put('/api/v3/movie/editor', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MovieEditorResource',
    response: { 200: ApiModel.putApiV3MovieEditorResponse200, 400: t.Void() },
    detail: { tags: ['MovieEditor'], operationId: 'putApiV3MovieEditor' },
  })
  .delete('/api/v3/movie/editor', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MovieEditorResource',
    response: { 200: ApiModel.deleteApiV3MovieEditorResponse200 },
    detail: { tags: ['MovieEditor'], operationId: 'deleteApiV3MovieEditor' },
  })
  .get('/api/v3/moviefile', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3MoviefileQuery,
    response: { 200: ApiModel.getApiV3MoviefileResponse200, 400: t.Void() },
    detail: { tags: ['MovieFile'], operationId: 'getApiV3Moviefile' },
  })
  .get('/api/v3/moviefile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3MoviefileByIdParams,
    response: { 200: 'MovieFileResource', 404: t.Void() },
    detail: { tags: ['MovieFile'], operationId: 'getApiV3MoviefileById' },
  })
  .put('/api/v3/moviefile/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV3MoviefileByIdParams,
    body: 'MovieFileResource',
    response: { 202: 'MovieFileResource', 404: t.Void() },
    detail: { tags: ['MovieFile'], operationId: 'putApiV3MoviefileById' },
  })
  .delete('/api/v3/moviefile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3MoviefileByIdParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: { tags: ['MovieFile'], operationId: 'deleteApiV3MoviefileById' },
  })
  .put('/api/v3/moviefile/editor', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MovieFileListResource',
    response: { 200: ApiModel.putApiV3MoviefileEditorResponse200 },
    detail: { tags: ['MovieFile'], operationId: 'putApiV3MoviefileEditor' },
  })
  .put('/api/v3/moviefile/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiV3MoviefileBulkBody,
    response: { 200: ApiModel.putApiV3MoviefileBulkResponse200 },
    detail: { tags: ['MovieFile'], operationId: 'putApiV3MoviefileBulk' },
  })
  .delete('/api/v3/moviefile/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MovieFileListResource',
    response: { 200: ApiModel.deleteApiV3MoviefileBulkResponse200, 400: t.Void() },
    detail: { tags: ['MovieFile'], operationId: 'deleteApiV3MoviefileBulk' },
  })
  .get('/api/v3/movie/:id/folder', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3MovieByIdFolderParams,
    response: { 200: 'MovieFolderResource' },
    detail: { tags: ['MovieFolder'], operationId: 'getApiV3MovieByIdFolder' },
  })
  .post('/api/v3/movie/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV3MovieImportBody,
    response: { 200: ApiModel.postApiV3MovieImportResponse200 },
    detail: { tags: ['MovieImport'], operationId: 'postApiV3MovieImport' },
  })
  .get('/api/v3/movie/lookup/tmdb', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3MovieLookupTmdbQuery,
    response: { 200: 'MovieResource' },
    detail: { tags: ['MovieLookup'], operationId: 'getApiV3MovieLookupTmdb' },
  })
  .get('/api/v3/movie/lookup/imdb', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3MovieLookupImdbQuery,
    response: { 200: 'MovieResource' },
    detail: { tags: ['MovieLookup'], operationId: 'getApiV3MovieLookupImdb' },
  })
  .get('/api/v3/movie/lookup', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3MovieLookupQuery,
    response: { 200: ApiModel.getApiV3MovieLookupResponse200 },
    detail: { tags: ['MovieLookup'], operationId: 'getApiV3MovieLookup' },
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
    response: { 202: 'NamingConfigResource', 404: t.Void() },
    detail: { tags: ['NamingConfig'], operationId: 'putApiV3ConfigNamingById' },
  })
  .get('/api/v3/config/naming/examples', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3ConfigNamingExamplesQuery,
    response: { 200: 'NamingExampleResource' },
    detail: { tags: ['NamingConfig'], operationId: 'getApiV3ConfigNamingExamples' },
  })
  .get('/api/v3/notification', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3NotificationResponse200 },
    detail: { tags: ['Notification'], operationId: 'getApiV3Notification' },
  })
  .post('/api/v3/notification', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3NotificationQuery,
    body: 'NotificationResource',
    response: { 201: 'NotificationResource', 404: t.Void() },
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
    response: { 202: 'NotificationResource', 404: t.Void() },
    detail: { tags: ['Notification'], operationId: 'putApiV3NotificationById' },
  })
  .delete('/api/v3/notification/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3NotificationByIdParams,
    response: { 200: ApiModel.deleteApiV3NotificationByIdResponse200 },
    detail: { tags: ['Notification'], operationId: 'deleteApiV3NotificationById' },
  })
  .get('/api/v3/notification/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3NotificationSchemaResponse200 },
    detail: { tags: ['Notification'], operationId: 'getApiV3NotificationSchema' },
  })
  .post('/api/v3/notification/test', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3NotificationTestQuery,
    body: 'NotificationResource',
    response: { 204: t.Void() },
    detail: { tags: ['Notification'], operationId: 'postApiV3NotificationTest' },
  })
  .post('/api/v3/notification/testall', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.postApiV3NotificationTestallResponse200,
      400: ApiModel.postApiV3NotificationTestallResponse400,
    },
    detail: { tags: ['Notification'], operationId: 'postApiV3NotificationTestall' },
  })
  .post('/api/v3/notification/action/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV3NotificationActionByNameParams,
    body: 'NotificationResource',
    response: { 400: t.Void() },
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
    response: { 202: 'QualityDefinitionResource', 404: t.Void() },
    detail: { tags: ['QualityDefinition'], operationId: 'putApiV3QualitydefinitionById' },
  })
  .get('/api/v3/qualitydefinition', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3QualitydefinitionResponse200 },
    detail: { tags: ['QualityDefinition'], operationId: 'getApiV3Qualitydefinition' },
  })
  .put('/api/v3/qualitydefinition/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiV3QualitydefinitionUpdateBody,
    response: { 200: ApiModel.putApiV3QualitydefinitionUpdateResponse200 },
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
    response: { 201: 'QualityProfileResource', 404: t.Void() },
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
    response: { 202: 'QualityProfileResource', 404: t.Void() },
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
    response: { 200: t.Void(), 404: t.Void() },
    detail: { tags: ['Queue'], operationId: 'deleteApiV3QueueById' },
  })
  .delete('/api/v3/queue/bulk', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV3QueueBulkQuery,
    body: 'QueueBulkResource',
    response: { 200: ApiModel.deleteApiV3QueueBulkResponse200 },
    detail: { tags: ['Queue'], operationId: 'deleteApiV3QueueBulk' },
  })
  .get('/api/v3/queue', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3QueueQuery,
    response: { 200: 'QueueResourcePagingResource' },
    detail: { tags: ['Queue'], operationId: 'getApiV3Queue' },
  })
  .post('/api/v3/queue/grab/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV3QueueGrabByIdParams,
    response: { 200: ApiModel.postApiV3QueueGrabByIdResponse200, 404: t.Void() },
    detail: { tags: ['QueueAction'], operationId: 'postApiV3QueueGrabById' },
  })
  .post('/api/v3/queue/grab/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QueueBulkResource',
    response: { 200: ApiModel.postApiV3QueueGrabBulkResponse200, 404: t.Void() },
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
    response: { 200: ApiModel.getApiV3ReleaseResponse200, 400: t.Void() },
    detail: { tags: ['Release'], operationId: 'getApiV3Release' },
  })
  .post('/api/v3/release', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReleaseResource',
    response: { 200: 'ReleaseResource', 404: t.Void() },
    detail: { tags: ['Release'], operationId: 'postApiV3Release' },
  })
  .get('/api/v3/releaseprofile', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3ReleaseprofileResponse200 },
    detail: { tags: ['ReleaseProfile'], operationId: 'getApiV3Releaseprofile' },
  })
  .post('/api/v3/releaseprofile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReleaseProfileResource',
    response: { 201: 'ReleaseProfileResource', 404: t.Void() },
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
    response: { 202: 'ReleaseProfileResource', 404: t.Void() },
    detail: { tags: ['ReleaseProfile'], operationId: 'putApiV3ReleaseprofileById' },
  })
  .delete('/api/v3/releaseprofile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3ReleaseprofileByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['ReleaseProfile'], operationId: 'deleteApiV3ReleaseprofileById' },
  })
  .post('/api/v3/release/push', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReleaseResource',
    response: { 200: ApiModel.postApiV3ReleasePushResponse200, 400: t.Void() },
    detail: { tags: ['ReleasePush'], operationId: 'postApiV3ReleasePush' },
  })
  .get('/api/v3/remotepathmapping', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3RemotepathmappingResponse200 },
    detail: { tags: ['RemotePathMapping'], operationId: 'getApiV3Remotepathmapping' },
  })
  .post('/api/v3/remotepathmapping', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RemotePathMappingResource',
    response: { 201: 'RemotePathMappingResource', 404: t.Void() },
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
    response: { 200: 'RemotePathMappingResource', 404: t.Void() },
    detail: { tags: ['RemotePathMapping'], operationId: 'putApiV3RemotepathmappingById' },
  })
  .delete('/api/v3/remotepathmapping/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV3RemotepathmappingByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['RemotePathMapping'], operationId: 'deleteApiV3RemotepathmappingById' },
  })
  .get('/api/v3/rename', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3RenameQuery,
    response: { 200: ApiModel.getApiV3RenameResponse200, 400: t.Void() },
    detail: { tags: ['RenameMovie'], operationId: 'getApiV3Rename' },
  })
  .get('/api/v3/rootfolder', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3RootfolderResponse200 },
    detail: { tags: ['RootFolder'], operationId: 'getApiV3Rootfolder' },
  })
  .post('/api/v3/rootfolder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RootFolderResource',
    response: { 201: 'RootFolderResource', 404: t.Void() },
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
  .get('/api/v3/system/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemResource' },
    detail: { tags: ['System'], operationId: 'getApiV3SystemStatus' },
  })
  .get('/api/v3/system/routes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['System'], operationId: 'getApiV3SystemRoutes' },
  })
  .get('/api/v3/system/routes/duplicate', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3SystemRoutesDuplicateResponse200 },
    detail: { tags: ['System'], operationId: 'getApiV3SystemRoutesDuplicate' },
  })
  .post('/api/v3/system/shutdown', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemShutdownResource' },
    detail: { tags: ['System'], operationId: 'postApiV3SystemShutdown' },
  })
  .post('/api/v3/system/restart', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemRestartResource' },
    detail: { tags: ['System'], operationId: 'postApiV3SystemRestart' },
  })
  .get('/api/v3/tag', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3TagResponse200 },
    detail: { tags: ['Tag'], operationId: 'getApiV3Tag' },
  })
  .post('/api/v3/tag', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagResource',
    response: { 201: 'TagResource', 404: t.Void() },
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
    response: { 202: 'TagResource', 404: t.Void() },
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
    response: { 202: 'UiConfigResource', 404: t.Void() },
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
    response: { 200: t.Void(), 404: t.Void() },
    detail: { tags: ['UpdateLogFile'], operationId: 'getApiV3LogFileUpdateByFilename' },
  })
