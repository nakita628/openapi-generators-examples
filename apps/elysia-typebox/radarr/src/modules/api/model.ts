import { t, type UnwrapSchema } from 'elysia'
import {
  AlternativeTitleResourceSchema,
  AutoTaggingResourceSchema,
  AutoTaggingSpecificationSchemaSchema,
  BackupResourceSchema,
  BlocklistResourceSchema,
  CollectionResourceSchema,
  CommandResourceSchema,
  CreditResourceSchema,
  CustomFilterResourceSchema,
  CustomFormatResourceSchema,
  CustomFormatSpecificationSchemaSchema,
  DelayProfileResourceSchema,
  DiskSpaceResourceSchema,
  DownloadClientResourceSchema,
  ExtraFileResourceSchema,
  FileSystemMediaFileResourceSchema,
  HealthResourceSchema,
  HistoryResourceSchema,
  ImportListExclusionResourceSchema,
  ImportListMoviesResourceSchema,
  ImportListResourceSchema,
  IndexerFlagResourceSchema,
  IndexerResourceSchema,
  LanguageResourceSchema,
  LogFileResourceSchema,
  ManualImportReprocessResourceSchema,
  ManualImportResourceSchema,
  MetadataResourceSchema,
  MovieFileResourceSchema,
  MovieResourceSchema,
  NotificationResourceSchema,
  ProviderTestAllResultSchema,
  QualityDefinitionResourceSchema,
  QualityProfileResourceSchema,
  QueueResourceSchema,
  ReleaseProfileResourceSchema,
  ReleaseResourceSchema,
  RemotePathMappingResourceSchema,
  RenameMovieResourceSchema,
  RootFolderResourceSchema,
  TagDetailsResourceSchema,
  TagResourceSchema,
  TaskResourceSchema,
  UpdateResourceSchema,
} from '../../components/schemas'

export const ApiModel = {
  getApiV3AlttitleQuery: t.Object({
    movieId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    movieMetadataId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiV3AlttitleResponse200: t.Array(AlternativeTitleResourceSchema),
  getApiV3AlttitleByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV3AutotaggingResponse200: t.Array(AutoTaggingResourceSchema),
  getApiV3AutotaggingByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3AutotaggingByIdParams: t.Object({ id: t.String() }),
  deleteApiV3AutotaggingByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV3AutotaggingSchemaResponse200: t.Array(AutoTaggingSpecificationSchemaSchema),
  getApiV3SystemBackupResponse200: t.Array(BackupResourceSchema),
  deleteApiV3SystemBackupByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV3SystemBackupByIdResponse200: t.Unknown(),
  postApiV3SystemBackupRestoreByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV3BlocklistQuery: t.Object({
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    sortKey: t.Optional(t.String()),
    sortDirection: t.Optional(
      t.UnionEnum(['default', 'ascending', 'descending'], { default: undefined }),
    ),
    movieIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    protocols: t.Optional(
      t.Array(t.UnionEnum(['unknown', 'usenet', 'torrent'], { default: undefined })),
    ),
  }),
  getApiV3BlocklistMovieQuery: t.Object({
    movieId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiV3BlocklistMovieResponse200: t.Array(BlocklistResourceSchema),
  deleteApiV3BlocklistByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV3BlocklistBulkResponse200: t.Unknown(),
  getApiV3CalendarQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    unmonitored: t.Optional(t.Boolean({ default: false })),
    tags: t.Optional(t.String({ default: '' })),
  }),
  getApiV3CalendarResponse200: t.Array(MovieResourceSchema),
  getApiV3CollectionQuery: t.Object({
    tmdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiV3CollectionResponse200: t.Array(CollectionResourceSchema),
  putApiV3CollectionResponse200: t.Array(CollectionResourceSchema),
  getApiV3CollectionByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3CollectionByIdParams: t.Object({ id: t.String() }),
  getApiV3CommandResponse200: t.Array(CommandResourceSchema),
  getApiV3CommandByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV3CommandByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV3CreditQuery: t.Object({
    movieId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    movieMetadataId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiV3CreditResponse200: t.Array(CreditResourceSchema),
  getApiV3CreditByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV3CustomfilterResponse200: t.Array(CustomFilterResourceSchema),
  getApiV3CustomfilterByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3CustomfilterByIdParams: t.Object({ id: t.String() }),
  deleteApiV3CustomfilterByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV3CustomformatResponse200: t.Array(CustomFormatResourceSchema),
  getApiV3CustomformatByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3CustomformatByIdParams: t.Object({ id: t.String() }),
  deleteApiV3CustomformatByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3CustomformatBulkResponse200: t.Array(CustomFormatResourceSchema),
  deleteApiV3CustomformatBulkResponse200: t.Unknown(),
  getApiV3CustomformatSchemaResponse200: t.Array(CustomFormatSpecificationSchemaSchema),
  getApiV3WantedCutoffQuery: t.Object({
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    sortKey: t.Optional(t.String()),
    sortDirection: t.Optional(
      t.UnionEnum(['default', 'ascending', 'descending'], { default: undefined }),
    ),
    monitored: t.Optional(t.Boolean({ default: true })),
  }),
  getApiV3DelayprofileResponse200: t.Array(DelayProfileResourceSchema),
  getApiV3DelayprofileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3DelayprofileByIdParams: t.Object({ id: t.String() }),
  deleteApiV3DelayprofileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3DelayprofileReorderByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3DelayprofileReorderByIdQuery: t.Object({
    after: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  putApiV3DelayprofileReorderByIdResponse200: t.Array(DelayProfileResourceSchema),
  getApiV3DiskspaceResponse200: t.Array(DiskSpaceResourceSchema),
  getApiV3DownloadclientResponse200: t.Array(DownloadClientResourceSchema),
  postApiV3DownloadclientQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  getApiV3DownloadclientByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3DownloadclientByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3DownloadclientByIdQuery: t.Object({
    forceSave: t.Optional(t.Boolean({ default: false })),
  }),
  deleteApiV3DownloadclientByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV3DownloadclientByIdResponse200: t.Unknown(),
  putApiV3DownloadclientBulkResponse200: t.Array(DownloadClientResourceSchema),
  deleteApiV3DownloadclientBulkResponse200: t.Unknown(),
  getApiV3DownloadclientSchemaResponse200: t.Array(DownloadClientResourceSchema),
  postApiV3DownloadclientTestQuery: t.Object({
    forceTest: t.Optional(t.Boolean({ default: false })),
  }),
  postApiV3DownloadclientTestallResponse200: t.Array(ProviderTestAllResultSchema),
  postApiV3DownloadclientTestallResponse400: t.Array(ProviderTestAllResultSchema),
  postApiV3DownloadclientActionByNameParams: t.Object({ name: t.String() }),
  getApiV3ConfigDownloadclientByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3ConfigDownloadclientByIdParams: t.Object({ id: t.String() }),
  getApiV3ExtrafileQuery: t.Object({
    movieId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiV3ExtrafileResponse200: t.Array(ExtraFileResourceSchema),
  getApiV3FilesystemQuery: t.Object({
    path: t.Optional(t.String()),
    includeFiles: t.Optional(t.Boolean({ default: false })),
    allowFoldersWithoutTrailingSlashes: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV3FilesystemTypeQuery: t.Object({ path: t.Optional(t.String()) }),
  getApiV3FilesystemMediafilesQuery: t.Object({ path: t.Optional(t.String()) }),
  getApiV3FilesystemMediafilesResponse200: t.Array(FileSystemMediaFileResourceSchema),
  getApiV3HealthResponse200: t.Array(HealthResourceSchema),
  getApiV3HistoryQuery: t.Object({
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    sortKey: t.Optional(t.String()),
    sortDirection: t.Optional(
      t.UnionEnum(['default', 'ascending', 'descending'], { default: undefined }),
    ),
    includeMovie: t.Optional(t.Boolean()),
    eventType: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    downloadId: t.Optional(t.String()),
    movieIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    languages: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    quality: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
  }),
  getApiV3HistorySinceQuery: t.Object({
    date: t.Optional(t.Date()),
    eventType: t.Optional(
      t.UnionEnum(
        [
          'unknown',
          'grabbed',
          'downloadFolderImported',
          'downloadFailed',
          'movieFileDeleted',
          'movieFolderImported',
          'movieFileRenamed',
          'downloadIgnored',
        ],
        { default: undefined },
      ),
    ),
    includeMovie: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV3HistorySinceResponse200: t.Array(HistoryResourceSchema),
  getApiV3HistoryMovieQuery: t.Object({
    movieId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    eventType: t.Optional(
      t.UnionEnum(
        [
          'unknown',
          'grabbed',
          'downloadFolderImported',
          'downloadFailed',
          'movieFileDeleted',
          'movieFolderImported',
          'movieFileRenamed',
          'downloadIgnored',
        ],
        { default: undefined },
      ),
    ),
    includeMovie: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV3HistoryMovieResponse200: t.Array(HistoryResourceSchema),
  postApiV3HistoryFailedByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiV3HistoryFailedByIdResponse200: t.Unknown(),
  getApiV3ConfigHostByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3ConfigHostByIdParams: t.Object({ id: t.String() }),
  getApiV3ImportlistResponse200: t.Array(ImportListResourceSchema),
  postApiV3ImportlistQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  getApiV3ImportlistByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3ImportlistByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3ImportlistByIdQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  deleteApiV3ImportlistByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV3ImportlistByIdResponse200: t.Unknown(),
  putApiV3ImportlistBulkResponse200: t.Array(ImportListResourceSchema),
  deleteApiV3ImportlistBulkResponse200: t.Unknown(),
  getApiV3ImportlistSchemaResponse200: t.Array(ImportListResourceSchema),
  postApiV3ImportlistTestQuery: t.Object({ forceTest: t.Optional(t.Boolean({ default: false })) }),
  postApiV3ImportlistTestallResponse200: t.Array(ProviderTestAllResultSchema),
  postApiV3ImportlistTestallResponse400: t.Array(ProviderTestAllResultSchema),
  postApiV3ImportlistActionByNameParams: t.Object({ name: t.String() }),
  getApiV3ConfigImportlistByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3ConfigImportlistByIdParams: t.Object({ id: t.String() }),
  getApiV3ExclusionsResponse200: t.Array(ImportListExclusionResourceSchema),
  getApiV3ExclusionsPagedQuery: t.Object({
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    sortKey: t.Optional(t.String()),
    sortDirection: t.Optional(
      t.UnionEnum(['default', 'ascending', 'descending'], { default: undefined }),
    ),
  }),
  getApiV3ExclusionsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3ExclusionsByIdParams: t.Object({ id: t.String() }),
  deleteApiV3ExclusionsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiV3ExclusionsBulkBody: t.Array(ImportListExclusionResourceSchema),
  postApiV3ExclusionsBulkResponse200: t.Array(ImportListExclusionResourceSchema),
  deleteApiV3ExclusionsBulkResponse200: t.Unknown(),
  getApiV3ImportlistMovieQuery: t.Object({
    includeRecommendations: t.Optional(t.Boolean({ default: false })),
    includeTrending: t.Optional(t.Boolean({ default: false })),
    includePopular: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV3ImportlistMovieResponse200: t.Array(ImportListMoviesResourceSchema),
  postApiV3ImportlistMovieBody: t.Array(MovieResourceSchema),
  postApiV3ImportlistMovieResponse200: t.Array(MovieResourceSchema),
  getApiV3IndexerResponse200: t.Array(IndexerResourceSchema),
  postApiV3IndexerQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  getApiV3IndexerByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3IndexerByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3IndexerByIdQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  deleteApiV3IndexerByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV3IndexerByIdResponse200: t.Unknown(),
  putApiV3IndexerBulkResponse200: t.Array(IndexerResourceSchema),
  deleteApiV3IndexerBulkResponse200: t.Unknown(),
  getApiV3IndexerSchemaResponse200: t.Array(IndexerResourceSchema),
  postApiV3IndexerTestQuery: t.Object({ forceTest: t.Optional(t.Boolean({ default: false })) }),
  postApiV3IndexerTestallResponse200: t.Array(ProviderTestAllResultSchema),
  postApiV3IndexerTestallResponse400: t.Array(ProviderTestAllResultSchema),
  postApiV3IndexerActionByNameParams: t.Object({ name: t.String() }),
  getApiV3ConfigIndexerByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3ConfigIndexerByIdParams: t.Object({ id: t.String() }),
  getApiV3IndexerflagResponse200: t.Array(IndexerFlagResourceSchema),
  getApiV3LanguageResponse200: t.Array(LanguageResourceSchema),
  getApiV3LanguageByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV3LogQuery: t.Object({
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    sortKey: t.Optional(t.String()),
    sortDirection: t.Optional(
      t.UnionEnum(['default', 'ascending', 'descending'], { default: undefined }),
    ),
    level: t.Optional(t.String()),
  }),
  getApiV3LogFileResponse200: t.Array(LogFileResourceSchema),
  getApiV3LogFileByFilenameParams: t.Object({
    filename: t.String({ pattern: '[-.a-zA-Z0-9]+?\\.txt' }),
  }),
  getApiV3ManualimportQuery: t.Object({
    folder: t.Optional(t.String()),
    downloadId: t.Optional(t.String()),
    movieId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filterExistingFiles: t.Optional(t.Boolean({ default: true })),
  }),
  getApiV3ManualimportResponse200: t.Array(ManualImportResourceSchema),
  postApiV3ManualimportBody: t.Array(ManualImportReprocessResourceSchema),
  postApiV3ManualimportResponse200: t.Array(ManualImportReprocessResourceSchema),
  getApiV3MediacoverByMovieIdByFilenameParams: t.Object({
    movieId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    filename: t.String({ pattern: '(.+)\\.(jpg|png|gif)' }),
  }),
  getApiV3ConfigMediamanagementByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3ConfigMediamanagementByIdParams: t.Object({ id: t.String() }),
  getApiV3MetadataResponse200: t.Array(MetadataResourceSchema),
  postApiV3MetadataQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  getApiV3MetadataByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3MetadataByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3MetadataByIdQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  deleteApiV3MetadataByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV3MetadataByIdResponse200: t.Unknown(),
  getApiV3MetadataSchemaResponse200: t.Array(MetadataResourceSchema),
  postApiV3MetadataTestQuery: t.Object({ forceTest: t.Optional(t.Boolean({ default: false })) }),
  postApiV3MetadataTestallResponse200: t.Array(ProviderTestAllResultSchema),
  postApiV3MetadataTestallResponse400: t.Array(ProviderTestAllResultSchema),
  postApiV3MetadataActionByNameParams: t.Object({ name: t.String() }),
  getApiV3ConfigMetadataByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3ConfigMetadataByIdParams: t.Object({ id: t.String() }),
  getApiV3WantedMissingQuery: t.Object({
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    sortKey: t.Optional(t.String()),
    sortDirection: t.Optional(
      t.UnionEnum(['default', 'ascending', 'descending'], { default: undefined }),
    ),
    monitored: t.Optional(t.Boolean({ default: true })),
  }),
  getApiV3MovieQuery: t.Object({
    tmdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    excludeLocalCovers: t.Optional(t.Boolean({ default: false })),
    languageId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiV3MovieResponse200: t.Array(MovieResourceSchema),
  getApiV3MovieByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3MovieByIdParams: t.Object({ id: t.String() }),
  putApiV3MovieByIdQuery: t.Object({ moveFiles: t.Optional(t.Boolean({ default: false })) }),
  deleteApiV3MovieByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV3MovieByIdQuery: t.Object({
    deleteFiles: t.Optional(t.Boolean({ default: false })),
    addImportExclusion: t.Optional(t.Boolean({ default: false })),
  }),
  putApiV3MovieEditorResponse200: t.Array(MovieResourceSchema),
  deleteApiV3MovieEditorResponse200: t.Unknown(),
  getApiV3MoviefileQuery: t.Object({
    movieId: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    movieFileIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
  }),
  getApiV3MoviefileResponse200: t.Array(MovieFileResourceSchema),
  getApiV3MoviefileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3MoviefileByIdParams: t.Object({ id: t.String() }),
  deleteApiV3MoviefileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3MoviefileEditorResponse200: t.Array(MovieFileResourceSchema),
  putApiV3MoviefileBulkBody: t.Array(MovieFileResourceSchema),
  putApiV3MoviefileBulkResponse200: t.Array(MovieFileResourceSchema),
  deleteApiV3MoviefileBulkResponse200: t.Unknown(),
  getApiV3MovieByIdFolderParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiV3MovieImportBody: t.Array(MovieResourceSchema),
  postApiV3MovieImportResponse200: t.Array(MovieResourceSchema),
  getApiV3MovieLookupTmdbQuery: t.Object({
    tmdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiV3MovieLookupImdbQuery: t.Object({ imdbId: t.Optional(t.String()) }),
  getApiV3MovieLookupQuery: t.Object({ term: t.Optional(t.String()) }),
  getApiV3MovieLookupResponse200: t.Array(MovieResourceSchema),
  getApiV3ConfigNamingByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3ConfigNamingByIdParams: t.Object({ id: t.String() }),
  getApiV3ConfigNamingExamplesQuery: t.Object({
    renameMovies: t.Optional(t.Boolean()),
    replaceIllegalCharacters: t.Optional(t.Boolean()),
    colonReplacementFormat: t.Optional(
      t.UnionEnum(['delete', 'dash', 'spaceDash', 'spaceDashSpace', 'smart'], {
        default: undefined,
      }),
    ),
    standardMovieFormat: t.Optional(t.String()),
    movieFolderFormat: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    resourceName: t.Optional(t.String()),
  }),
  getApiV3NotificationResponse200: t.Array(NotificationResourceSchema),
  postApiV3NotificationQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  getApiV3NotificationByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3NotificationByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3NotificationByIdQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  deleteApiV3NotificationByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV3NotificationByIdResponse200: t.Unknown(),
  getApiV3NotificationSchemaResponse200: t.Array(NotificationResourceSchema),
  postApiV3NotificationTestQuery: t.Object({
    forceTest: t.Optional(t.Boolean({ default: false })),
  }),
  postApiV3NotificationTestallResponse200: t.Array(ProviderTestAllResultSchema),
  postApiV3NotificationTestallResponse400: t.Array(ProviderTestAllResultSchema),
  postApiV3NotificationActionByNameParams: t.Object({ name: t.String() }),
  getApiV3ParseQuery: t.Object({ title: t.Optional(t.String()) }),
  getApiV3QualitydefinitionByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3QualitydefinitionByIdParams: t.Object({ id: t.String() }),
  getApiV3QualitydefinitionResponse200: t.Array(QualityDefinitionResourceSchema),
  putApiV3QualitydefinitionUpdateBody: t.Array(QualityDefinitionResourceSchema),
  putApiV3QualitydefinitionUpdateResponse200: t.Array(QualityDefinitionResourceSchema),
  getApiV3QualityprofileResponse200: t.Array(QualityProfileResourceSchema),
  getApiV3QualityprofileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3QualityprofileByIdParams: t.Object({ id: t.String() }),
  deleteApiV3QualityprofileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV3QueueByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV3QueueByIdQuery: t.Object({
    removeFromClient: t.Optional(t.Boolean({ default: true })),
    blocklist: t.Optional(t.Boolean({ default: false })),
    skipRedownload: t.Optional(t.Boolean({ default: false })),
    changeCategory: t.Optional(t.Boolean({ default: false })),
  }),
  deleteApiV3QueueBulkQuery: t.Object({
    removeFromClient: t.Optional(t.Boolean({ default: true })),
    blocklist: t.Optional(t.Boolean({ default: false })),
    skipRedownload: t.Optional(t.Boolean({ default: false })),
    changeCategory: t.Optional(t.Boolean({ default: false })),
  }),
  deleteApiV3QueueBulkResponse200: t.Unknown(),
  getApiV3QueueQuery: t.Object({
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    sortKey: t.Optional(t.String()),
    sortDirection: t.Optional(
      t.UnionEnum(['default', 'ascending', 'descending'], { default: undefined }),
    ),
    includeUnknownMovieItems: t.Optional(t.Boolean({ default: false })),
    includeMovie: t.Optional(t.Boolean({ default: false })),
    movieIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    protocol: t.Optional(t.UnionEnum(['unknown', 'usenet', 'torrent'], { default: undefined })),
    languages: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    quality: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    status: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'unknown',
            'queued',
            'paused',
            'downloading',
            'completed',
            'failed',
            'warning',
            'delay',
            'downloadClientUnavailable',
            'fallback',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  postApiV3QueueGrabByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiV3QueueGrabByIdResponse200: t.Unknown(),
  postApiV3QueueGrabBulkResponse200: t.Unknown(),
  getApiV3QueueDetailsQuery: t.Object({
    movieId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    includeMovie: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV3QueueDetailsResponse200: t.Array(QueueResourceSchema),
  getApiV3ReleaseQuery: t.Object({
    movieId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiV3ReleaseResponse200: t.Array(ReleaseResourceSchema),
  getApiV3ReleaseprofileResponse200: t.Array(ReleaseProfileResourceSchema),
  getApiV3ReleaseprofileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3ReleaseprofileByIdParams: t.Object({ id: t.String() }),
  deleteApiV3ReleaseprofileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiV3ReleasePushResponse200: t.Array(ReleaseResourceSchema),
  getApiV3RemotepathmappingResponse200: t.Array(RemotePathMappingResourceSchema),
  getApiV3RemotepathmappingByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3RemotepathmappingByIdParams: t.Object({ id: t.String() }),
  deleteApiV3RemotepathmappingByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV3RenameQuery: t.Object({
    movieId: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
  }),
  getApiV3RenameResponse200: t.Array(RenameMovieResourceSchema),
  getApiV3RootfolderResponse200: t.Array(RootFolderResourceSchema),
  getApiV3RootfolderByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV3RootfolderByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV3SystemRoutesDuplicateResponse200: t.Record(t.String(), t.Array(t.String())),
  getApiV3TagResponse200: t.Array(TagResourceSchema),
  getApiV3TagByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3TagByIdParams: t.Object({ id: t.String() }),
  deleteApiV3TagByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV3TagDetailResponse200: t.Array(TagDetailsResourceSchema),
  getApiV3TagDetailByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV3SystemTaskResponse200: t.Array(TaskResourceSchema),
  getApiV3SystemTaskByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV3ConfigUiByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3ConfigUiByIdParams: t.Object({ id: t.String() }),
  getApiV3UpdateResponse200: t.Array(UpdateResourceSchema),
  getApiV3LogFileUpdateResponse200: t.Array(LogFileResourceSchema),
  getApiV3LogFileUpdateByFilenameParams: t.Object({
    filename: t.String({ pattern: '[-.a-zA-Z0-9]+?\\.txt' }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
