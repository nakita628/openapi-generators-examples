import { Elysia, t } from 'elysia'
import {
  AddAuthorOptionsSchema,
  AddBookOptionsSchema,
  AllowFingerprintingSchema,
  ApiInfoResourceSchema,
  ApplyTagsSchema,
  AuthenticationRequiredTypeSchema,
  AuthenticationTypeSchema,
  AuthorSchema,
  AuthorEditorResourceSchema,
  AuthorLazyLoadedSchema,
  AuthorMetadataSchema,
  AuthorMetadataLazyLoadedSchema,
  AuthorResourceSchema,
  AuthorStatisticsResourceSchema,
  AuthorStatusTypeSchema,
  AuthorTitleInfoSchema,
  BackupResourceSchema,
  BackupTypeSchema,
  BlocklistBulkResourceSchema,
  BlocklistResourceSchema,
  BlocklistResourcePagingResourceSchema,
  BookSchema,
  BookAddTypeSchema,
  BookEditorResourceSchema,
  BookFileSchema,
  BookFileListLazyLoadedSchema,
  BookFileListResourceSchema,
  BookFileResourceSchema,
  BookLazyLoadedSchema,
  BookListLazyLoadedSchema,
  BookResourceSchema,
  BookResourcePagingResourceSchema,
  BookStatisticsResourceSchema,
  BooksMonitoredResourceSchema,
  BookshelfAuthorResourceSchema,
  BookshelfResourceSchema,
  CertificateValidationTypeSchema,
  CommandSchema,
  CommandPrioritySchema,
  CommandResourceSchema,
  CommandResultSchema,
  CommandStatusSchema,
  CommandTriggerSchema,
  CustomFilterResourceSchema,
  CustomFormatSchema,
  CustomFormatResourceSchema,
  CustomFormatSpecificationSchemaSchema,
  DatabaseTypeSchema,
  DelayProfileResourceSchema,
  DevelopmentConfigResourceSchema,
  DiskSpaceResourceSchema,
  DownloadClientBulkResourceSchema,
  DownloadClientConfigResourceSchema,
  DownloadClientResourceSchema,
  DownloadProtocolSchema,
  EditionSchema,
  EditionLazyLoadedSchema,
  EditionListLazyLoadedSchema,
  EditionResourceSchema,
  EntityHistoryEventTypeSchema,
  FieldSchema,
  FileDateTypeSchema,
  HealthCheckResultSchema,
  HealthResourceSchema,
  HistoryResourceSchema,
  HistoryResourcePagingResourceSchema,
  HostConfigResourceSchema,
  ICustomFormatSpecificationSchema,
  ImportListBulkResourceSchema,
  ImportListExclusionResourceSchema,
  ImportListMonitorTypeSchema,
  ImportListResourceSchema,
  ImportListTypeSchema,
  IndexerBulkResourceSchema,
  IndexerConfigResourceSchema,
  IndexerFlagResourceSchema,
  IndexerFlagsSchema,
  IndexerResourceSchema,
  IsoCountrySchema,
  LanguageResourceSchema,
  LinksSchema,
  LogFileResourceSchema,
  LogResourceSchema,
  LogResourcePagingResourceSchema,
  ManualImportResourceSchema,
  ManualImportUpdateResourceSchema,
  MediaCoverSchema,
  MediaCoverTypesSchema,
  MediaInfoModelSchema,
  MediaInfoResourceSchema,
  MediaManagementConfigResourceSchema,
  MetadataProfileSchema,
  MetadataProfileLazyLoadedSchema,
  MetadataProfileResourceSchema,
  MetadataProviderConfigResourceSchema,
  MetadataResourceSchema,
  MonitorTypesSchema,
  MonitoringOptionsSchema,
  NamingConfigResourceSchema,
  NewItemMonitorTypesSchema,
  NotificationResourceSchema,
  ParseResourceSchema,
  ParsedBookInfoSchema,
  ParsedTrackInfoSchema,
  ProfileFormatItemSchema,
  ProfileFormatItemResourceSchema,
  ProperDownloadTypesSchema,
  ProviderMessageSchema,
  ProviderMessageTypeSchema,
  ProxyTypeSchema,
  QualitySchema,
  QualityDefinitionResourceSchema,
  QualityModelSchema,
  QualityProfileSchema,
  QualityProfileLazyLoadedSchema,
  QualityProfileQualityItemSchema,
  QualityProfileQualityItemResourceSchema,
  QualityProfileResourceSchema,
  QueueBulkResourceSchema,
  QueueResourceSchema,
  QueueResourcePagingResourceSchema,
  QueueStatusResourceSchema,
  RatingsSchema,
  RejectionSchema,
  RejectionTypeSchema,
  ReleaseProfileResourceSchema,
  ReleaseResourceSchema,
  RemotePathMappingResourceSchema,
  RenameBookResourceSchema,
  RescanAfterRefreshTypeSchema,
  RetagBookResourceSchema,
  RevisionSchema,
  RootFolderResourceSchema,
  RuntimeModeSchema,
  SelectOptionSchema,
  SeriesSchema,
  SeriesBookLinkSchema,
  SeriesBookLinkListLazyLoadedSchema,
  SeriesBookLinkResourceSchema,
  SeriesLazyLoadedSchema,
  SeriesListLazyLoadedSchema,
  SeriesResourceSchema,
  SortDirectionSchema,
  SystemResourceSchema,
  TagDetailsResourceSchema,
  TagDifferenceSchema,
  TagResourceSchema,
  TaskResourceSchema,
  TrackedDownloadStateSchema,
  TrackedDownloadStatusSchema,
  TrackedDownloadStatusMessageSchema,
  UiConfigResourceSchema,
  UpdateChangesSchema,
  UpdateMechanismSchema,
  UpdateResourceSchema,
  WriteAudioTagsTypeSchema,
  WriteBookTagsTypeSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AddAuthorOptions: AddAuthorOptionsSchema,
    AddBookOptions: AddBookOptionsSchema,
    AllowFingerprinting: AllowFingerprintingSchema,
    ApiInfoResource: ApiInfoResourceSchema,
    ApplyTags: ApplyTagsSchema,
    AuthenticationRequiredType: AuthenticationRequiredTypeSchema,
    AuthenticationType: AuthenticationTypeSchema,
    Author: AuthorSchema,
    AuthorEditorResource: AuthorEditorResourceSchema,
    AuthorLazyLoaded: AuthorLazyLoadedSchema,
    AuthorMetadata: AuthorMetadataSchema,
    AuthorMetadataLazyLoaded: AuthorMetadataLazyLoadedSchema,
    AuthorResource: AuthorResourceSchema,
    AuthorStatisticsResource: AuthorStatisticsResourceSchema,
    AuthorStatusType: AuthorStatusTypeSchema,
    AuthorTitleInfo: AuthorTitleInfoSchema,
    BackupResource: BackupResourceSchema,
    BackupType: BackupTypeSchema,
    BlocklistBulkResource: BlocklistBulkResourceSchema,
    BlocklistResource: BlocklistResourceSchema,
    BlocklistResourcePagingResource: BlocklistResourcePagingResourceSchema,
    Book: BookSchema,
    BookAddType: BookAddTypeSchema,
    BookEditorResource: BookEditorResourceSchema,
    BookFile: BookFileSchema,
    BookFileListLazyLoaded: BookFileListLazyLoadedSchema,
    BookFileListResource: BookFileListResourceSchema,
    BookFileResource: BookFileResourceSchema,
    BookLazyLoaded: BookLazyLoadedSchema,
    BookListLazyLoaded: BookListLazyLoadedSchema,
    BookResource: BookResourceSchema,
    BookResourcePagingResource: BookResourcePagingResourceSchema,
    BookStatisticsResource: BookStatisticsResourceSchema,
    BooksMonitoredResource: BooksMonitoredResourceSchema,
    BookshelfAuthorResource: BookshelfAuthorResourceSchema,
    BookshelfResource: BookshelfResourceSchema,
    CertificateValidationType: CertificateValidationTypeSchema,
    Command: CommandSchema,
    CommandPriority: CommandPrioritySchema,
    CommandResource: CommandResourceSchema,
    CommandResult: CommandResultSchema,
    CommandStatus: CommandStatusSchema,
    CommandTrigger: CommandTriggerSchema,
    CustomFilterResource: CustomFilterResourceSchema,
    CustomFormat: CustomFormatSchema,
    CustomFormatResource: CustomFormatResourceSchema,
    CustomFormatSpecificationSchema: CustomFormatSpecificationSchemaSchema,
    DatabaseType: DatabaseTypeSchema,
    DelayProfileResource: DelayProfileResourceSchema,
    DevelopmentConfigResource: DevelopmentConfigResourceSchema,
    DiskSpaceResource: DiskSpaceResourceSchema,
    DownloadClientBulkResource: DownloadClientBulkResourceSchema,
    DownloadClientConfigResource: DownloadClientConfigResourceSchema,
    DownloadClientResource: DownloadClientResourceSchema,
    DownloadProtocol: DownloadProtocolSchema,
    Edition: EditionSchema,
    EditionLazyLoaded: EditionLazyLoadedSchema,
    EditionListLazyLoaded: EditionListLazyLoadedSchema,
    EditionResource: EditionResourceSchema,
    EntityHistoryEventType: EntityHistoryEventTypeSchema,
    Field: FieldSchema,
    FileDateType: FileDateTypeSchema,
    HealthCheckResult: HealthCheckResultSchema,
    HealthResource: HealthResourceSchema,
    HistoryResource: HistoryResourceSchema,
    HistoryResourcePagingResource: HistoryResourcePagingResourceSchema,
    HostConfigResource: HostConfigResourceSchema,
    ICustomFormatSpecification: ICustomFormatSpecificationSchema,
    ImportListBulkResource: ImportListBulkResourceSchema,
    ImportListExclusionResource: ImportListExclusionResourceSchema,
    ImportListMonitorType: ImportListMonitorTypeSchema,
    ImportListResource: ImportListResourceSchema,
    ImportListType: ImportListTypeSchema,
    IndexerBulkResource: IndexerBulkResourceSchema,
    IndexerConfigResource: IndexerConfigResourceSchema,
    IndexerFlagResource: IndexerFlagResourceSchema,
    IndexerFlags: IndexerFlagsSchema,
    IndexerResource: IndexerResourceSchema,
    IsoCountry: IsoCountrySchema,
    LanguageResource: LanguageResourceSchema,
    Links: LinksSchema,
    LogFileResource: LogFileResourceSchema,
    LogResource: LogResourceSchema,
    LogResourcePagingResource: LogResourcePagingResourceSchema,
    ManualImportResource: ManualImportResourceSchema,
    ManualImportUpdateResource: ManualImportUpdateResourceSchema,
    MediaCover: MediaCoverSchema,
    MediaCoverTypes: MediaCoverTypesSchema,
    MediaInfoModel: MediaInfoModelSchema,
    MediaInfoResource: MediaInfoResourceSchema,
    MediaManagementConfigResource: MediaManagementConfigResourceSchema,
    MetadataProfile: MetadataProfileSchema,
    MetadataProfileLazyLoaded: MetadataProfileLazyLoadedSchema,
    MetadataProfileResource: MetadataProfileResourceSchema,
    MetadataProviderConfigResource: MetadataProviderConfigResourceSchema,
    MetadataResource: MetadataResourceSchema,
    MonitorTypes: MonitorTypesSchema,
    MonitoringOptions: MonitoringOptionsSchema,
    NamingConfigResource: NamingConfigResourceSchema,
    NewItemMonitorTypes: NewItemMonitorTypesSchema,
    NotificationResource: NotificationResourceSchema,
    ParseResource: ParseResourceSchema,
    ParsedBookInfo: ParsedBookInfoSchema,
    ParsedTrackInfo: ParsedTrackInfoSchema,
    ProfileFormatItem: ProfileFormatItemSchema,
    ProfileFormatItemResource: ProfileFormatItemResourceSchema,
    ProperDownloadTypes: ProperDownloadTypesSchema,
    ProviderMessage: ProviderMessageSchema,
    ProviderMessageType: ProviderMessageTypeSchema,
    ProxyType: ProxyTypeSchema,
    Quality: QualitySchema,
    QualityDefinitionResource: QualityDefinitionResourceSchema,
    QualityModel: QualityModelSchema,
    QualityProfile: QualityProfileSchema,
    QualityProfileLazyLoaded: QualityProfileLazyLoadedSchema,
    QualityProfileQualityItem: QualityProfileQualityItemSchema,
    QualityProfileQualityItemResource: QualityProfileQualityItemResourceSchema,
    QualityProfileResource: QualityProfileResourceSchema,
    QueueBulkResource: QueueBulkResourceSchema,
    QueueResource: QueueResourceSchema,
    QueueResourcePagingResource: QueueResourcePagingResourceSchema,
    QueueStatusResource: QueueStatusResourceSchema,
    Ratings: RatingsSchema,
    Rejection: RejectionSchema,
    RejectionType: RejectionTypeSchema,
    ReleaseProfileResource: ReleaseProfileResourceSchema,
    ReleaseResource: ReleaseResourceSchema,
    RemotePathMappingResource: RemotePathMappingResourceSchema,
    RenameBookResource: RenameBookResourceSchema,
    RescanAfterRefreshType: RescanAfterRefreshTypeSchema,
    RetagBookResource: RetagBookResourceSchema,
    Revision: RevisionSchema,
    RootFolderResource: RootFolderResourceSchema,
    RuntimeMode: RuntimeModeSchema,
    SelectOption: SelectOptionSchema,
    Series: SeriesSchema,
    SeriesBookLink: SeriesBookLinkSchema,
    SeriesBookLinkListLazyLoaded: SeriesBookLinkListLazyLoadedSchema,
    SeriesBookLinkResource: SeriesBookLinkResourceSchema,
    SeriesLazyLoaded: SeriesLazyLoadedSchema,
    SeriesListLazyLoaded: SeriesListLazyLoadedSchema,
    SeriesResource: SeriesResourceSchema,
    SortDirection: SortDirectionSchema,
    SystemResource: SystemResourceSchema,
    TagDetailsResource: TagDetailsResourceSchema,
    TagDifference: TagDifferenceSchema,
    TagResource: TagResourceSchema,
    TaskResource: TaskResourceSchema,
    TrackedDownloadState: TrackedDownloadStateSchema,
    TrackedDownloadStatus: TrackedDownloadStatusSchema,
    TrackedDownloadStatusMessage: TrackedDownloadStatusMessageSchema,
    UiConfigResource: UiConfigResourceSchema,
    UpdateChanges: UpdateChangesSchema,
    UpdateMechanism: UpdateMechanismSchema,
    UpdateResource: UpdateResourceSchema,
    WriteAudioTagsType: WriteAudioTagsTypeSchema,
    WriteBookTagsType: WriteBookTagsTypeSchema,
  })
  .get('/api', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiInfoResource' },
    detail: { tags: ['ApiInfo'], operationId: 'getApi' },
  })
  .get('/api/v1/author', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1AuthorResponse200 },
    detail: { tags: ['Author'], operationId: 'getApiV1Author' },
  })
  .post('/api/v1/author', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthorResource',
    response: { 200: 'AuthorResource' },
    detail: { tags: ['Author'], operationId: 'postApiV1Author' },
  })
  .get('/api/v1/author/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1AuthorByIdParams,
    response: { 200: 'AuthorResource' },
    detail: { tags: ['Author'], operationId: 'getApiV1AuthorById' },
  })
  .put('/api/v1/author/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1AuthorByIdParams,
    query: ApiModel.putApiV1AuthorByIdQuery,
    body: 'AuthorResource',
    response: { 200: 'AuthorResource' },
    detail: { tags: ['Author'], operationId: 'putApiV1AuthorById' },
  })
  .delete('/api/v1/author/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1AuthorByIdParams,
    query: ApiModel.deleteApiV1AuthorByIdQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Author'], operationId: 'deleteApiV1AuthorById' },
  })
  .put('/api/v1/author/editor', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthorEditorResource',
    response: { 200: t.Void() },
    detail: { tags: ['AuthorEditor'], operationId: 'putApiV1AuthorEditor' },
  })
  .delete('/api/v1/author/editor', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthorEditorResource',
    response: { 200: t.Void() },
    detail: { tags: ['AuthorEditor'], operationId: 'deleteApiV1AuthorEditor' },
  })
  .get('/api/v1/author/lookup', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1AuthorLookupQuery,
    response: { 200: t.Void() },
    detail: { tags: ['AuthorLookup'], operationId: 'getApiV1AuthorLookup' },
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
  .get('/api/v1/blocklist', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1BlocklistQuery,
    response: { 200: 'BlocklistResourcePagingResource' },
    detail: { tags: ['Blocklist'], operationId: 'getApiV1Blocklist' },
  })
  .delete('/api/v1/blocklist/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1BlocklistByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['Blocklist'], operationId: 'deleteApiV1BlocklistById' },
  })
  .delete('/api/v1/blocklist/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BlocklistBulkResource',
    response: { 200: t.Void() },
    detail: { tags: ['Blocklist'], operationId: 'deleteApiV1BlocklistBulk' },
  })
  .get('/api/v1/book', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1BookQuery,
    response: { 200: ApiModel.getApiV1BookResponse200 },
    detail: { tags: ['Book'], operationId: 'getApiV1Book' },
  })
  .post('/api/v1/book', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BookResource',
    response: { 200: 'BookResource' },
    detail: { tags: ['Book'], operationId: 'postApiV1Book' },
  })
  .get('/api/v1/book/:id/overview', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1BookByIdOverviewParams,
    response: { 200: t.Void() },
    detail: { tags: ['Book'], operationId: 'getApiV1BookByIdOverview' },
  })
  .get('/api/v1/book/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1BookByIdParams,
    response: { 200: 'BookResource' },
    detail: { tags: ['Book'], operationId: 'getApiV1BookById' },
  })
  .put('/api/v1/book/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1BookByIdParams,
    body: 'BookResource',
    response: { 200: 'BookResource' },
    detail: { tags: ['Book'], operationId: 'putApiV1BookById' },
  })
  .delete('/api/v1/book/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1BookByIdParams,
    query: ApiModel.deleteApiV1BookByIdQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Book'], operationId: 'deleteApiV1BookById' },
  })
  .put('/api/v1/book/monitor', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BooksMonitoredResource',
    response: { 200: t.Void() },
    detail: { tags: ['Book'], operationId: 'putApiV1BookMonitor' },
  })
  .put('/api/v1/book/editor', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BookEditorResource',
    response: { 200: t.Void() },
    detail: { tags: ['BookEditor'], operationId: 'putApiV1BookEditor' },
  })
  .delete('/api/v1/book/editor', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BookEditorResource',
    response: { 200: t.Void() },
    detail: { tags: ['BookEditor'], operationId: 'deleteApiV1BookEditor' },
  })
  .get('/api/v1/bookfile', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1BookfileQuery,
    response: { 200: ApiModel.getApiV1BookfileResponse200 },
    detail: { tags: ['BookFile'], operationId: 'getApiV1Bookfile' },
  })
  .get('/api/v1/bookfile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1BookfileByIdParams,
    response: { 200: 'BookFileResource' },
    detail: { tags: ['BookFile'], operationId: 'getApiV1BookfileById' },
  })
  .put('/api/v1/bookfile/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1BookfileByIdParams,
    body: 'BookFileResource',
    response: { 200: 'BookFileResource' },
    detail: { tags: ['BookFile'], operationId: 'putApiV1BookfileById' },
  })
  .delete('/api/v1/bookfile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1BookfileByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['BookFile'], operationId: 'deleteApiV1BookfileById' },
  })
  .put('/api/v1/bookfile/editor', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BookFileListResource',
    response: { 200: t.Void() },
    detail: { tags: ['BookFile'], operationId: 'putApiV1BookfileEditor' },
  })
  .delete('/api/v1/bookfile/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BookFileListResource',
    response: { 200: t.Void() },
    detail: { tags: ['BookFile'], operationId: 'deleteApiV1BookfileBulk' },
  })
  .get('/api/v1/book/lookup', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1BookLookupQuery,
    response: { 200: t.Void() },
    detail: { tags: ['BookLookup'], operationId: 'getApiV1BookLookup' },
  })
  .post('/api/v1/bookshelf', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BookshelfResource',
    response: { 200: t.Void() },
    detail: { tags: ['Bookshelf'], operationId: 'postApiV1Bookshelf' },
  })
  .get('/api/v1/calendar', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1CalendarQuery,
    response: { 200: ApiModel.getApiV1CalendarResponse200 },
    detail: { tags: ['Calendar'], operationId: 'getApiV1Calendar' },
  })
  .get('/api/v1/calendar/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1CalendarByIdParams,
    response: { 200: 'BookResource' },
    detail: { tags: ['Calendar'], operationId: 'getApiV1CalendarById' },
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
  .get('/api/v1/customfilter', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1CustomfilterResponse200 },
    detail: { tags: ['CustomFilter'], operationId: 'getApiV1Customfilter' },
  })
  .post('/api/v1/customfilter', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomFilterResource',
    response: { 200: 'CustomFilterResource' },
    detail: { tags: ['CustomFilter'], operationId: 'postApiV1Customfilter' },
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
  .get('/api/v1/customformat', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1CustomformatResponse200 },
    detail: { tags: ['CustomFormat'], operationId: 'getApiV1Customformat' },
  })
  .post('/api/v1/customformat', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomFormatResource',
    response: { 200: 'CustomFormatResource' },
    detail: { tags: ['CustomFormat'], operationId: 'postApiV1Customformat' },
  })
  .get('/api/v1/customformat/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1CustomformatByIdParams,
    response: { 200: 'CustomFormatResource' },
    detail: { tags: ['CustomFormat'], operationId: 'getApiV1CustomformatById' },
  })
  .put('/api/v1/customformat/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1CustomformatByIdParams,
    body: 'CustomFormatResource',
    response: { 200: 'CustomFormatResource' },
    detail: { tags: ['CustomFormat'], operationId: 'putApiV1CustomformatById' },
  })
  .delete('/api/v1/customformat/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1CustomformatByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['CustomFormat'], operationId: 'deleteApiV1CustomformatById' },
  })
  .get('/api/v1/customformat/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['CustomFormat'], operationId: 'getApiV1CustomformatSchema' },
  })
  .get('/api/v1/wanted/cutoff', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1WantedCutoffQuery,
    response: { 200: 'BookResourcePagingResource' },
    detail: { tags: ['Cutoff'], operationId: 'getApiV1WantedCutoff' },
  })
  .get('/api/v1/wanted/cutoff/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1WantedCutoffByIdParams,
    response: { 200: 'BookResource' },
    detail: { tags: ['Cutoff'], operationId: 'getApiV1WantedCutoffById' },
  })
  .get('/api/v1/delayprofile', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1DelayprofileResponse200 },
    detail: { tags: ['DelayProfile'], operationId: 'getApiV1Delayprofile' },
  })
  .post('/api/v1/delayprofile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DelayProfileResource',
    response: { 200: 'DelayProfileResource' },
    detail: { tags: ['DelayProfile'], operationId: 'postApiV1Delayprofile' },
  })
  .get('/api/v1/delayprofile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1DelayprofileByIdParams,
    response: { 200: 'DelayProfileResource' },
    detail: { tags: ['DelayProfile'], operationId: 'getApiV1DelayprofileById' },
  })
  .put('/api/v1/delayprofile/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1DelayprofileByIdParams,
    body: 'DelayProfileResource',
    response: { 200: 'DelayProfileResource' },
    detail: { tags: ['DelayProfile'], operationId: 'putApiV1DelayprofileById' },
  })
  .delete('/api/v1/delayprofile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1DelayprofileByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['DelayProfile'], operationId: 'deleteApiV1DelayprofileById' },
  })
  .put('/api/v1/delayprofile/reorder/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1DelayprofileReorderByIdParams,
    query: ApiModel.putApiV1DelayprofileReorderByIdQuery,
    response: { 200: t.Void() },
    detail: { tags: ['DelayProfile'], operationId: 'putApiV1DelayprofileReorderById' },
  })
  .get('/api/v1/config/development', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DevelopmentConfigResource' },
    detail: { tags: ['DevelopmentConfig'], operationId: 'getApiV1ConfigDevelopment' },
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
  .get('/api/v1/diskspace', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1DiskspaceResponse200 },
    detail: { tags: ['DiskSpace'], operationId: 'getApiV1Diskspace' },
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
  .get('/api/v1/config/downloadclient', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DownloadClientConfigResource' },
    detail: { tags: ['DownloadClientConfig'], operationId: 'getApiV1ConfigDownloadclient' },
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
  .get('/api/v1/edition', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1EditionQuery,
    response: { 200: ApiModel.getApiV1EditionResponse200 },
    detail: { tags: ['Edition'], operationId: 'getApiV1Edition' },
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
  .get('/api/v1/filesystem/mediafiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1FilesystemMediafilesQuery,
    response: { 200: t.Void() },
    detail: { tags: ['FileSystem'], operationId: 'getApiV1FilesystemMediafiles' },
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
  .get('/api/v1/history/author', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1HistoryAuthorQuery,
    response: { 200: ApiModel.getApiV1HistoryAuthorResponse200 },
    detail: { tags: ['History'], operationId: 'getApiV1HistoryAuthor' },
  })
  .post('/api/v1/history/failed/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1HistoryFailedByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['History'], operationId: 'postApiV1HistoryFailedById' },
  })
  .get('/api/v1/config/host', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HostConfigResource' },
    detail: { tags: ['HostConfig'], operationId: 'getApiV1ConfigHost' },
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
  .get('/api/v1/importlist', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1ImportlistResponse200 },
    detail: { tags: ['ImportList'], operationId: 'getApiV1Importlist' },
  })
  .post('/api/v1/importlist', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1ImportlistQuery,
    body: 'ImportListResource',
    response: { 200: 'ImportListResource' },
    detail: { tags: ['ImportList'], operationId: 'postApiV1Importlist' },
  })
  .get('/api/v1/importlist/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ImportlistByIdParams,
    response: { 200: 'ImportListResource' },
    detail: { tags: ['ImportList'], operationId: 'getApiV1ImportlistById' },
  })
  .put('/api/v1/importlist/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ImportlistByIdParams,
    query: ApiModel.putApiV1ImportlistByIdQuery,
    body: 'ImportListResource',
    response: { 200: 'ImportListResource' },
    detail: { tags: ['ImportList'], operationId: 'putApiV1ImportlistById' },
  })
  .delete('/api/v1/importlist/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1ImportlistByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['ImportList'], operationId: 'deleteApiV1ImportlistById' },
  })
  .put('/api/v1/importlist/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImportListBulkResource',
    response: { 200: 'ImportListResource' },
    detail: { tags: ['ImportList'], operationId: 'putApiV1ImportlistBulk' },
  })
  .delete('/api/v1/importlist/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImportListBulkResource',
    response: { 200: t.Void() },
    detail: { tags: ['ImportList'], operationId: 'deleteApiV1ImportlistBulk' },
  })
  .get('/api/v1/importlist/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1ImportlistSchemaResponse200 },
    detail: { tags: ['ImportList'], operationId: 'getApiV1ImportlistSchema' },
  })
  .post('/api/v1/importlist/test', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1ImportlistTestQuery,
    body: 'ImportListResource',
    response: { 200: t.Void() },
    detail: { tags: ['ImportList'], operationId: 'postApiV1ImportlistTest' },
  })
  .post('/api/v1/importlist/testall', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['ImportList'], operationId: 'postApiV1ImportlistTestall' },
  })
  .post('/api/v1/importlist/action/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1ImportlistActionByNameParams,
    body: 'ImportListResource',
    response: { 200: t.Void() },
    detail: { tags: ['ImportList'], operationId: 'postApiV1ImportlistActionByName' },
  })
  .get('/api/v1/importlistexclusion', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1ImportlistexclusionResponse200 },
    detail: { tags: ['ImportListExclusion'], operationId: 'getApiV1Importlistexclusion' },
  })
  .post('/api/v1/importlistexclusion', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImportListExclusionResource',
    response: { 200: 'ImportListExclusionResource' },
    detail: { tags: ['ImportListExclusion'], operationId: 'postApiV1Importlistexclusion' },
  })
  .get('/api/v1/importlistexclusion/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ImportlistexclusionByIdParams,
    response: { 200: 'ImportListExclusionResource' },
    detail: { tags: ['ImportListExclusion'], operationId: 'getApiV1ImportlistexclusionById' },
  })
  .put('/api/v1/importlistexclusion/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ImportlistexclusionByIdParams,
    body: 'ImportListExclusionResource',
    response: { 200: 'ImportListExclusionResource' },
    detail: { tags: ['ImportListExclusion'], operationId: 'putApiV1ImportlistexclusionById' },
  })
  .delete('/api/v1/importlistexclusion/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1ImportlistexclusionByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['ImportListExclusion'], operationId: 'deleteApiV1ImportlistexclusionById' },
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
  .get('/api/v1/config/indexer', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IndexerConfigResource' },
    detail: { tags: ['IndexerConfig'], operationId: 'getApiV1ConfigIndexer' },
  })
  .get('/api/v1/config/indexer/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ConfigIndexerByIdParams,
    response: { 200: 'IndexerConfigResource' },
    detail: { tags: ['IndexerConfig'], operationId: 'getApiV1ConfigIndexerById' },
  })
  .put('/api/v1/config/indexer/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ConfigIndexerByIdParams,
    body: 'IndexerConfigResource',
    response: { 200: 'IndexerConfigResource' },
    detail: { tags: ['IndexerConfig'], operationId: 'putApiV1ConfigIndexerById' },
  })
  .get('/api/v1/indexerflag', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1IndexerflagResponse200 },
    detail: { tags: ['IndexerFlag'], operationId: 'getApiV1Indexerflag' },
  })
  .get('/api/v1/language', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1LanguageResponse200 },
    detail: { tags: ['Language'], operationId: 'getApiV1Language' },
  })
  .get('/api/v1/language/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LanguageByIdParams,
    response: { 200: 'LanguageResource' },
    detail: { tags: ['Language'], operationId: 'getApiV1LanguageById' },
  })
  .get('/api/v1/localization', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1LocalizationResponse200 },
    detail: { tags: ['Localization'], operationId: 'getApiV1Localization' },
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
  .get('/api/v1/manualimport', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ManualimportQuery,
    response: { 200: ApiModel.getApiV1ManualimportResponse200 },
    detail: { tags: ['ManualImport'], operationId: 'getApiV1Manualimport' },
  })
  .post('/api/v1/manualimport', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1ManualimportBody,
    response: { 200: t.Void() },
    detail: { tags: ['ManualImport'], operationId: 'postApiV1Manualimport' },
  })
  .get('/api/v1/mediacover/author/:authorId/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1MediacoverAuthorByAuthorIdByFilenameParams,
    response: { 200: t.Void() },
    detail: { tags: ['MediaCover'], operationId: 'getApiV1MediacoverAuthorByAuthorIdByFilename' },
  })
  .get('/api/v1/mediacover/book/:bookId/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1MediacoverBookByBookIdByFilenameParams,
    response: { 200: t.Void() },
    detail: { tags: ['MediaCover'], operationId: 'getApiV1MediacoverBookByBookIdByFilename' },
  })
  .get('/api/v1/config/mediamanagement', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MediaManagementConfigResource' },
    detail: { tags: ['MediaManagementConfig'], operationId: 'getApiV1ConfigMediamanagement' },
  })
  .get('/api/v1/config/mediamanagement/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ConfigMediamanagementByIdParams,
    response: { 200: 'MediaManagementConfigResource' },
    detail: { tags: ['MediaManagementConfig'], operationId: 'getApiV1ConfigMediamanagementById' },
  })
  .put('/api/v1/config/mediamanagement/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ConfigMediamanagementByIdParams,
    body: 'MediaManagementConfigResource',
    response: { 200: 'MediaManagementConfigResource' },
    detail: { tags: ['MediaManagementConfig'], operationId: 'putApiV1ConfigMediamanagementById' },
  })
  .get('/api/v1/metadata', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1MetadataResponse200 },
    detail: { tags: ['Metadata'], operationId: 'getApiV1Metadata' },
  })
  .post('/api/v1/metadata', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1MetadataQuery,
    body: 'MetadataResource',
    response: { 200: 'MetadataResource' },
    detail: { tags: ['Metadata'], operationId: 'postApiV1Metadata' },
  })
  .get('/api/v1/metadata/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1MetadataByIdParams,
    response: { 200: 'MetadataResource' },
    detail: { tags: ['Metadata'], operationId: 'getApiV1MetadataById' },
  })
  .put('/api/v1/metadata/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1MetadataByIdParams,
    query: ApiModel.putApiV1MetadataByIdQuery,
    body: 'MetadataResource',
    response: { 200: 'MetadataResource' },
    detail: { tags: ['Metadata'], operationId: 'putApiV1MetadataById' },
  })
  .delete('/api/v1/metadata/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1MetadataByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['Metadata'], operationId: 'deleteApiV1MetadataById' },
  })
  .get('/api/v1/metadata/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1MetadataSchemaResponse200 },
    detail: { tags: ['Metadata'], operationId: 'getApiV1MetadataSchema' },
  })
  .post('/api/v1/metadata/test', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1MetadataTestQuery,
    body: 'MetadataResource',
    response: { 200: t.Void() },
    detail: { tags: ['Metadata'], operationId: 'postApiV1MetadataTest' },
  })
  .post('/api/v1/metadata/testall', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Metadata'], operationId: 'postApiV1MetadataTestall' },
  })
  .post('/api/v1/metadata/action/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1MetadataActionByNameParams,
    body: 'MetadataResource',
    response: { 200: t.Void() },
    detail: { tags: ['Metadata'], operationId: 'postApiV1MetadataActionByName' },
  })
  .get('/api/v1/metadataprofile', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1MetadataprofileResponse200 },
    detail: { tags: ['MetadataProfile'], operationId: 'getApiV1Metadataprofile' },
  })
  .post('/api/v1/metadataprofile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MetadataProfileResource',
    response: { 200: 'MetadataProfileResource' },
    detail: { tags: ['MetadataProfile'], operationId: 'postApiV1Metadataprofile' },
  })
  .get('/api/v1/metadataprofile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1MetadataprofileByIdParams,
    response: { 200: 'MetadataProfileResource' },
    detail: { tags: ['MetadataProfile'], operationId: 'getApiV1MetadataprofileById' },
  })
  .put('/api/v1/metadataprofile/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1MetadataprofileByIdParams,
    body: 'MetadataProfileResource',
    response: { 200: 'MetadataProfileResource' },
    detail: { tags: ['MetadataProfile'], operationId: 'putApiV1MetadataprofileById' },
  })
  .delete('/api/v1/metadataprofile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1MetadataprofileByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['MetadataProfile'], operationId: 'deleteApiV1MetadataprofileById' },
  })
  .get('/api/v1/metadataprofile/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MetadataProfileResource' },
    detail: { tags: ['MetadataProfileSchema'], operationId: 'getApiV1MetadataprofileSchema' },
  })
  .get('/api/v1/config/metadataprovider', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MetadataProviderConfigResource' },
    detail: { tags: ['MetadataProviderConfig'], operationId: 'getApiV1ConfigMetadataprovider' },
  })
  .get('/api/v1/config/metadataprovider/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ConfigMetadataproviderByIdParams,
    response: { 200: 'MetadataProviderConfigResource' },
    detail: { tags: ['MetadataProviderConfig'], operationId: 'getApiV1ConfigMetadataproviderById' },
  })
  .put('/api/v1/config/metadataprovider/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ConfigMetadataproviderByIdParams,
    body: 'MetadataProviderConfigResource',
    response: { 200: 'MetadataProviderConfigResource' },
    detail: { tags: ['MetadataProviderConfig'], operationId: 'putApiV1ConfigMetadataproviderById' },
  })
  .get('/api/v1/wanted/missing', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1WantedMissingQuery,
    response: { 200: 'BookResourcePagingResource' },
    detail: { tags: ['Missing'], operationId: 'getApiV1WantedMissing' },
  })
  .get('/api/v1/wanted/missing/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1WantedMissingByIdParams,
    response: { 200: 'BookResource' },
    detail: { tags: ['Missing'], operationId: 'getApiV1WantedMissingById' },
  })
  .get('/api/v1/config/naming', () => { throw new Error('Not implemented') }, {
    response: { 200: 'NamingConfigResource' },
    detail: { tags: ['NamingConfig'], operationId: 'getApiV1ConfigNaming' },
  })
  .get('/api/v1/config/naming/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ConfigNamingByIdParams,
    response: { 200: 'NamingConfigResource' },
    detail: { tags: ['NamingConfig'], operationId: 'getApiV1ConfigNamingById' },
  })
  .put('/api/v1/config/naming/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ConfigNamingByIdParams,
    body: 'NamingConfigResource',
    response: { 200: 'NamingConfigResource' },
    detail: { tags: ['NamingConfig'], operationId: 'putApiV1ConfigNamingById' },
  })
  .get('/api/v1/config/naming/examples', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ConfigNamingExamplesQuery,
    response: { 200: t.Void() },
    detail: { tags: ['NamingConfig'], operationId: 'getApiV1ConfigNamingExamples' },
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
  .get('/api/v1/parse', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ParseQuery,
    response: { 200: 'ParseResource' },
    detail: { tags: ['Parse'], operationId: 'getApiV1Parse' },
  })
  .get('/api/v1/qualitydefinition/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1QualitydefinitionByIdParams,
    response: { 200: 'QualityDefinitionResource' },
    detail: { tags: ['QualityDefinition'], operationId: 'getApiV1QualitydefinitionById' },
  })
  .put('/api/v1/qualitydefinition/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1QualitydefinitionByIdParams,
    body: 'QualityDefinitionResource',
    response: { 200: 'QualityDefinitionResource' },
    detail: { tags: ['QualityDefinition'], operationId: 'putApiV1QualitydefinitionById' },
  })
  .get('/api/v1/qualitydefinition', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1QualitydefinitionResponse200 },
    detail: { tags: ['QualityDefinition'], operationId: 'getApiV1Qualitydefinition' },
  })
  .put('/api/v1/qualitydefinition/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiV1QualitydefinitionUpdateBody,
    response: { 200: t.Void() },
    detail: { tags: ['QualityDefinition'], operationId: 'putApiV1QualitydefinitionUpdate' },
  })
  .get('/api/v1/qualityprofile', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1QualityprofileResponse200 },
    detail: { tags: ['QualityProfile'], operationId: 'getApiV1Qualityprofile' },
  })
  .post('/api/v1/qualityprofile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QualityProfileResource',
    response: { 200: 'QualityProfileResource' },
    detail: { tags: ['QualityProfile'], operationId: 'postApiV1Qualityprofile' },
  })
  .get('/api/v1/qualityprofile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1QualityprofileByIdParams,
    response: { 200: 'QualityProfileResource' },
    detail: { tags: ['QualityProfile'], operationId: 'getApiV1QualityprofileById' },
  })
  .put('/api/v1/qualityprofile/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1QualityprofileByIdParams,
    body: 'QualityProfileResource',
    response: { 200: 'QualityProfileResource' },
    detail: { tags: ['QualityProfile'], operationId: 'putApiV1QualityprofileById' },
  })
  .delete('/api/v1/qualityprofile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1QualityprofileByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['QualityProfile'], operationId: 'deleteApiV1QualityprofileById' },
  })
  .get('/api/v1/qualityprofile/schema', () => { throw new Error('Not implemented') }, {
    response: { 200: 'QualityProfileResource' },
    detail: { tags: ['QualityProfileSchema'], operationId: 'getApiV1QualityprofileSchema' },
  })
  .delete('/api/v1/queue/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1QueueByIdParams,
    query: ApiModel.deleteApiV1QueueByIdQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Queue'], operationId: 'deleteApiV1QueueById' },
  })
  .delete('/api/v1/queue/bulk', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV1QueueBulkQuery,
    body: 'QueueBulkResource',
    response: { 200: t.Void() },
    detail: { tags: ['Queue'], operationId: 'deleteApiV1QueueBulk' },
  })
  .get('/api/v1/queue', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1QueueQuery,
    response: { 200: 'QueueResourcePagingResource' },
    detail: { tags: ['Queue'], operationId: 'getApiV1Queue' },
  })
  .post('/api/v1/queue/grab/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1QueueGrabByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['QueueAction'], operationId: 'postApiV1QueueGrabById' },
  })
  .post('/api/v1/queue/grab/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QueueBulkResource',
    response: { 200: t.Void() },
    detail: { tags: ['QueueAction'], operationId: 'postApiV1QueueGrabBulk' },
  })
  .get('/api/v1/queue/details', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1QueueDetailsQuery,
    response: { 200: ApiModel.getApiV1QueueDetailsResponse200 },
    detail: { tags: ['QueueDetails'], operationId: 'getApiV1QueueDetails' },
  })
  .get('/api/v1/queue/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'QueueStatusResource' },
    detail: { tags: ['QueueStatus'], operationId: 'getApiV1QueueStatus' },
  })
  .get('/api/v1/release', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ReleaseQuery,
    response: { 200: ApiModel.getApiV1ReleaseResponse200 },
    detail: { tags: ['Release'], operationId: 'getApiV1Release' },
  })
  .post('/api/v1/release', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReleaseResource',
    response: { 200: 'ReleaseResource' },
    detail: { tags: ['Release'], operationId: 'postApiV1Release' },
  })
  .get('/api/v1/releaseprofile', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1ReleaseprofileResponse200 },
    detail: { tags: ['ReleaseProfile'], operationId: 'getApiV1Releaseprofile' },
  })
  .post('/api/v1/releaseprofile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReleaseProfileResource',
    response: { 200: 'ReleaseProfileResource' },
    detail: { tags: ['ReleaseProfile'], operationId: 'postApiV1Releaseprofile' },
  })
  .get('/api/v1/releaseprofile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ReleaseprofileByIdParams,
    response: { 200: 'ReleaseProfileResource' },
    detail: { tags: ['ReleaseProfile'], operationId: 'getApiV1ReleaseprofileById' },
  })
  .put('/api/v1/releaseprofile/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ReleaseprofileByIdParams,
    body: 'ReleaseProfileResource',
    response: { 200: 'ReleaseProfileResource' },
    detail: { tags: ['ReleaseProfile'], operationId: 'putApiV1ReleaseprofileById' },
  })
  .delete('/api/v1/releaseprofile/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1ReleaseprofileByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['ReleaseProfile'], operationId: 'deleteApiV1ReleaseprofileById' },
  })
  .post('/api/v1/release/push', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReleaseResource',
    response: { 200: 'ReleaseResource' },
    detail: { tags: ['ReleasePush'], operationId: 'postApiV1ReleasePush' },
  })
  .get('/api/v1/remotepathmapping', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1RemotepathmappingResponse200 },
    detail: { tags: ['RemotePathMapping'], operationId: 'getApiV1Remotepathmapping' },
  })
  .post('/api/v1/remotepathmapping', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RemotePathMappingResource',
    response: { 200: 'RemotePathMappingResource' },
    detail: { tags: ['RemotePathMapping'], operationId: 'postApiV1Remotepathmapping' },
  })
  .get('/api/v1/remotepathmapping/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1RemotepathmappingByIdParams,
    response: { 200: 'RemotePathMappingResource' },
    detail: { tags: ['RemotePathMapping'], operationId: 'getApiV1RemotepathmappingById' },
  })
  .put('/api/v1/remotepathmapping/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1RemotepathmappingByIdParams,
    body: 'RemotePathMappingResource',
    response: { 200: 'RemotePathMappingResource' },
    detail: { tags: ['RemotePathMapping'], operationId: 'putApiV1RemotepathmappingById' },
  })
  .delete('/api/v1/remotepathmapping/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1RemotepathmappingByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['RemotePathMapping'], operationId: 'deleteApiV1RemotepathmappingById' },
  })
  .get('/api/v1/rename', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RenameQuery,
    response: { 200: ApiModel.getApiV1RenameResponse200 },
    detail: { tags: ['RenameBook'], operationId: 'getApiV1Rename' },
  })
  .get('/api/v1/retag', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RetagQuery,
    response: { 200: ApiModel.getApiV1RetagResponse200 },
    detail: { tags: ['RetagBook'], operationId: 'getApiV1Retag' },
  })
  .get('/api/v1/rootfolder', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1RootfolderResponse200 },
    detail: { tags: ['RootFolder'], operationId: 'getApiV1Rootfolder' },
  })
  .post('/api/v1/rootfolder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RootFolderResource',
    response: { 200: 'RootFolderResource' },
    detail: { tags: ['RootFolder'], operationId: 'postApiV1Rootfolder' },
  })
  .get('/api/v1/rootfolder/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1RootfolderByIdParams,
    response: { 200: 'RootFolderResource' },
    detail: { tags: ['RootFolder'], operationId: 'getApiV1RootfolderById' },
  })
  .put('/api/v1/rootfolder/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1RootfolderByIdParams,
    body: 'RootFolderResource',
    response: { 200: 'RootFolderResource' },
    detail: { tags: ['RootFolder'], operationId: 'putApiV1RootfolderById' },
  })
  .delete('/api/v1/rootfolder/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1RootfolderByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['RootFolder'], operationId: 'deleteApiV1RootfolderById' },
  })
  .get('/api/v1/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SearchQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Search'], operationId: 'getApiV1Search' },
  })
  .get('/api/v1/series', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SeriesQuery,
    response: { 200: ApiModel.getApiV1SeriesResponse200 },
    detail: { tags: ['Series'], operationId: 'getApiV1Series' },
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
  .get('/api/v1/tag', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1TagResponse200 },
    detail: { tags: ['Tag'], operationId: 'getApiV1Tag' },
  })
  .post('/api/v1/tag', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagResource',
    response: { 200: 'TagResource' },
    detail: { tags: ['Tag'], operationId: 'postApiV1Tag' },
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
  .get('/api/v1/tag/detail', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1TagDetailResponse200 },
    detail: { tags: ['TagDetails'], operationId: 'getApiV1TagDetail' },
  })
  .get('/api/v1/tag/detail/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1TagDetailByIdParams,
    response: { 200: 'TagDetailsResource' },
    detail: { tags: ['TagDetails'], operationId: 'getApiV1TagDetailById' },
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
