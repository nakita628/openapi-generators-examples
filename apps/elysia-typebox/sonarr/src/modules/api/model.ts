import { t, type UnwrapSchema } from 'elysia'
import {
  AutoTaggingResourceSchema,
  BackupResourceSchema,
  CommandResourceSchema,
  CustomFilterResourceSchema,
  CustomFormatResourceSchema,
  CustomFormatSpecificationSchemaSchema,
  DelayProfileResourceSchema,
  DiskSpaceResourceSchema,
  DownloadClientResourceSchema,
  EpisodeFileResourceSchema,
  EpisodeResourceSchema,
  HealthResourceSchema,
  HistoryResourceSchema,
  ImportListExclusionResourceSchema,
  ImportListResourceSchema,
  IndexerFlagResourceSchema,
  IndexerResourceSchema,
  LanguageProfileResourceSchema,
  LanguageResourceSchema,
  LogFileResourceSchema,
  ManualImportReprocessResourceSchema,
  ManualImportResourceSchema,
  MetadataResourceSchema,
  NotificationResourceSchema,
  QualityDefinitionResourceSchema,
  QualityProfileResourceSchema,
  QueueResourceSchema,
  ReleaseProfileResourceSchema,
  ReleaseResourceSchema,
  RemotePathMappingResourceSchema,
  RenameEpisodeResourceSchema,
  RootFolderResourceSchema,
  SeriesResourceSchema,
  TagDetailsResourceSchema,
  TagResourceSchema,
  TaskResourceSchema,
  UpdateResourceSchema,
} from '../../components/schemas'

export const ApiModel = {
  getApiV3AutotaggingResponse200: t.Array(AutoTaggingResourceSchema),
  getApiV3AutotaggingByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3AutotaggingByIdParams: t.Object({ id: t.String() }),
  deleteApiV3AutotaggingByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV3SystemBackupResponse200: t.Array(BackupResourceSchema),
  deleteApiV3SystemBackupByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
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
    seriesIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    protocols: t.Optional(
      t.Array(t.UnionEnum(['unknown', 'usenet', 'torrent'], { default: undefined })),
    ),
  }),
  deleteApiV3BlocklistByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV3CalendarQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    unmonitored: t.Optional(t.Boolean({ default: false })),
    includeSeries: t.Optional(t.Boolean({ default: false })),
    includeEpisodeFile: t.Optional(t.Boolean({ default: false })),
    includeEpisodeImages: t.Optional(t.Boolean({ default: false })),
    tags: t.Optional(t.String({ default: '' })),
  }),
  getApiV3CalendarResponse200: t.Array(EpisodeResourceSchema),
  getApiV3CalendarByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV3CommandResponse200: t.Array(CommandResourceSchema),
  getApiV3CommandByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV3CommandByIdParams: t.Object({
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
    includeSeries: t.Optional(t.Boolean({ default: false })),
    includeEpisodeFile: t.Optional(t.Boolean({ default: false })),
    includeImages: t.Optional(t.Boolean({ default: false })),
    monitored: t.Optional(t.Boolean({ default: true })),
  }),
  getApiV3WantedCutoffByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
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
  getApiV3DownloadclientSchemaResponse200: t.Array(DownloadClientResourceSchema),
  postApiV3DownloadclientTestQuery: t.Object({
    forceTest: t.Optional(t.Boolean({ default: false })),
  }),
  postApiV3DownloadclientActionByNameParams: t.Object({ name: t.String() }),
  getApiV3ConfigDownloadclientByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3ConfigDownloadclientByIdParams: t.Object({ id: t.String() }),
  getApiV3EpisodeQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seasonNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    episodeIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    episodeFileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    includeSeries: t.Optional(t.Boolean({ default: false })),
    includeEpisodeFile: t.Optional(t.Boolean({ default: false })),
    includeImages: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV3EpisodeResponse200: t.Array(EpisodeResourceSchema),
  getApiV3EpisodeByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3EpisodeByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3EpisodeMonitorQuery: t.Object({
    includeImages: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV3EpisodefileQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    episodeFileIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
  }),
  getApiV3EpisodefileResponse200: t.Array(EpisodeFileResourceSchema),
  getApiV3EpisodefileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3EpisodefileByIdParams: t.Object({ id: t.String() }),
  deleteApiV3EpisodefileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3EpisodefileBulkBody: t.Array(EpisodeFileResourceSchema),
  getApiV3FilesystemQuery: t.Object({
    path: t.Optional(t.String()),
    includeFiles: t.Optional(t.Boolean({ default: false })),
    allowFoldersWithoutTrailingSlashes: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV3FilesystemTypeQuery: t.Object({ path: t.Optional(t.String()) }),
  getApiV3FilesystemMediafilesQuery: t.Object({ path: t.Optional(t.String()) }),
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
    includeSeries: t.Optional(t.Boolean()),
    includeEpisode: t.Optional(t.Boolean()),
    eventType: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    episodeId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    downloadId: t.Optional(t.String()),
    seriesIds: t.Optional(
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
          'seriesFolderImported',
          'downloadFolderImported',
          'downloadFailed',
          'episodeFileDeleted',
          'episodeFileRenamed',
          'downloadIgnored',
        ],
        { default: undefined },
      ),
    ),
    includeSeries: t.Optional(t.Boolean({ default: false })),
    includeEpisode: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV3HistorySinceResponse200: t.Array(HistoryResourceSchema),
  getApiV3HistorySeriesQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seasonNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    eventType: t.Optional(
      t.UnionEnum(
        [
          'unknown',
          'grabbed',
          'seriesFolderImported',
          'downloadFolderImported',
          'downloadFailed',
          'episodeFileDeleted',
          'episodeFileRenamed',
          'downloadIgnored',
        ],
        { default: undefined },
      ),
    ),
    includeSeries: t.Optional(t.Boolean({ default: false })),
    includeEpisode: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV3HistorySeriesResponse200: t.Array(HistoryResourceSchema),
  postApiV3HistoryFailedByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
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
  getApiV3ImportlistSchemaResponse200: t.Array(ImportListResourceSchema),
  postApiV3ImportlistTestQuery: t.Object({ forceTest: t.Optional(t.Boolean({ default: false })) }),
  postApiV3ImportlistActionByNameParams: t.Object({ name: t.String() }),
  getApiV3ConfigImportlistByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3ConfigImportlistByIdParams: t.Object({ id: t.String() }),
  getApiV3ImportlistexclusionResponse200: t.Array(ImportListExclusionResourceSchema),
  getApiV3ImportlistexclusionPagedQuery: t.Object({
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
  getApiV3ImportlistexclusionByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3ImportlistexclusionByIdParams: t.Object({ id: t.String() }),
  deleteApiV3ImportlistexclusionByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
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
  getApiV3IndexerSchemaResponse200: t.Array(IndexerResourceSchema),
  postApiV3IndexerTestQuery: t.Object({ forceTest: t.Optional(t.Boolean({ default: false })) }),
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
  getApiV3LanguageprofileResponse200: t.Array(LanguageProfileResourceSchema),
  getApiV3LanguageprofileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3LanguageprofileByIdParams: t.Object({ id: t.String() }),
  deleteApiV3LanguageprofileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV3LocalizationByIdParams: t.Object({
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
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seasonNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    filterExistingFiles: t.Optional(t.Boolean({ default: true })),
  }),
  getApiV3ManualimportResponse200: t.Array(ManualImportResourceSchema),
  postApiV3ManualimportBody: t.Array(ManualImportReprocessResourceSchema),
  getApiV3MediacoverBySeriesIdByFilenameParams: t.Object({
    seriesId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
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
  getApiV3MetadataSchemaResponse200: t.Array(MetadataResourceSchema),
  postApiV3MetadataTestQuery: t.Object({ forceTest: t.Optional(t.Boolean({ default: false })) }),
  postApiV3MetadataActionByNameParams: t.Object({ name: t.String() }),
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
    includeSeries: t.Optional(t.Boolean({ default: false })),
    includeImages: t.Optional(t.Boolean({ default: false })),
    monitored: t.Optional(t.Boolean({ default: true })),
  }),
  getApiV3WantedMissingByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV3ConfigNamingByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3ConfigNamingByIdParams: t.Object({ id: t.String() }),
  getApiV3ConfigNamingExamplesQuery: t.Object({
    renameEpisodes: t.Optional(t.Boolean()),
    replaceIllegalCharacters: t.Optional(t.Boolean()),
    colonReplacementFormat: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    customColonReplacementFormat: t.Optional(t.String()),
    multiEpisodeStyle: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    standardEpisodeFormat: t.Optional(t.String()),
    dailyEpisodeFormat: t.Optional(t.String()),
    animeEpisodeFormat: t.Optional(t.String()),
    seriesFolderFormat: t.Optional(t.String()),
    seasonFolderFormat: t.Optional(t.String()),
    specialsFolderFormat: t.Optional(t.String()),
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
  getApiV3NotificationSchemaResponse200: t.Array(NotificationResourceSchema),
  postApiV3NotificationTestQuery: t.Object({
    forceTest: t.Optional(t.Boolean({ default: false })),
  }),
  postApiV3NotificationActionByNameParams: t.Object({ name: t.String() }),
  getApiV3ParseQuery: t.Object({ title: t.Optional(t.String()), path: t.Optional(t.String()) }),
  getApiV3QualitydefinitionByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV3QualitydefinitionByIdParams: t.Object({ id: t.String() }),
  getApiV3QualitydefinitionResponse200: t.Array(QualityDefinitionResourceSchema),
  putApiV3QualitydefinitionUpdateBody: t.Array(QualityDefinitionResourceSchema),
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
    includeUnknownSeriesItems: t.Optional(t.Boolean({ default: false })),
    includeSeries: t.Optional(t.Boolean({ default: false })),
    includeEpisode: t.Optional(t.Boolean({ default: false })),
    seriesIds: t.Optional(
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
  getApiV3QueueDetailsQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    episodeIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    includeSeries: t.Optional(t.Boolean({ default: false })),
    includeEpisode: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV3QueueDetailsResponse200: t.Array(QueueResourceSchema),
  getApiV3ReleaseQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    episodeId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seasonNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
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
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seasonNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiV3RenameResponse200: t.Array(RenameEpisodeResourceSchema),
  getApiV3RenameBulkQuery: t.Object({
    seriesIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
  }),
  getApiV3RenameBulkResponse200: t.Array(RenameEpisodeResourceSchema),
  getApiV3RootfolderResponse200: t.Array(RootFolderResourceSchema),
  getApiV3RootfolderByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV3RootfolderByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV3SeriesQuery: t.Object({
    tvdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    includeSeasonImages: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV3SeriesResponse200: t.Array(SeriesResourceSchema),
  getApiV3SeriesByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV3SeriesByIdQuery: t.Object({
    includeSeasonImages: t.Optional(t.Boolean({ default: false })),
  }),
  putApiV3SeriesByIdParams: t.Object({ id: t.String() }),
  putApiV3SeriesByIdQuery: t.Object({ moveFiles: t.Optional(t.Boolean({ default: false })) }),
  deleteApiV3SeriesByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV3SeriesByIdQuery: t.Object({
    deleteFiles: t.Optional(t.Boolean({ default: false })),
    addImportListExclusion: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV3SeriesByIdFolderParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiV3SeriesImportBody: t.Array(SeriesResourceSchema),
  getApiV3SeriesLookupQuery: t.Object({
    term: t.Optional(t.String()),
    language: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiV3SeriesLookupResponse200: t.Array(SeriesResourceSchema),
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
