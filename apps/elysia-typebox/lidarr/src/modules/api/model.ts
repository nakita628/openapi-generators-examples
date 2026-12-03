import { t, type UnwrapSchema } from 'elysia'
import {
  AlbumResourceSchema,
  ArtistResourceSchema,
  AutoTaggingResourceSchema,
  BackupResourceSchema,
  CommandResourceSchema,
  CustomFilterResourceSchema,
  CustomFormatResourceSchema,
  DelayProfileResourceSchema,
  DiskSpaceResourceSchema,
  DownloadClientResourceSchema,
  HealthResourceSchema,
  HistoryResourceSchema,
  ImportListExclusionResourceSchema,
  ImportListResourceSchema,
  IndexerFlagResourceSchema,
  IndexerResourceSchema,
  LanguageResourceSchema,
  LogFileResourceSchema,
  ManualImportResourceSchema,
  ManualImportUpdateResourceSchema,
  MetadataProfileResourceSchema,
  MetadataResourceSchema,
  NotificationResourceSchema,
  QualityDefinitionResourceSchema,
  QualityProfileResourceSchema,
  QueueResourceSchema,
  ReleaseProfileResourceSchema,
  ReleaseResourceSchema,
  RemotePathMappingResourceSchema,
  RenameTrackResourceSchema,
  RetagTrackResourceSchema,
  RootFolderResourceSchema,
  SearchResourceSchema,
  TagDetailsResourceSchema,
  TagResourceSchema,
  TaskResourceSchema,
  TrackFileResourceSchema,
  TrackResourceSchema,
  UpdateResourceSchema,
} from '../../components/schemas'

export const ApiModel = {
  getApiV1AlbumQuery: t.Object({
    artistId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    albumIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    foreignAlbumId: t.Optional(t.String()),
    includeAllArtistAlbums: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV1AlbumResponse200: t.Array(AlbumResourceSchema),
  getApiV1AlbumByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1AlbumByIdParams: t.Object({ id: t.String() }),
  deleteApiV1AlbumByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV1AlbumByIdQuery: t.Object({
    deleteFiles: t.Optional(t.Boolean({ default: false })),
    addImportListExclusion: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV1AlbumLookupQuery: t.Object({ term: t.Optional(t.String()) }),
  getApiV1AlbumLookupResponse200: t.Array(AlbumResourceSchema),
  getApiV1ArtistByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1ArtistByIdParams: t.Object({ id: t.String() }),
  putApiV1ArtistByIdQuery: t.Object({ moveFiles: t.Optional(t.Boolean({ default: false })) }),
  deleteApiV1ArtistByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV1ArtistByIdQuery: t.Object({
    deleteFiles: t.Optional(t.Boolean({ default: false })),
    addImportListExclusion: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV1ArtistQuery: t.Object({ mbId: t.Optional(t.String({ format: 'uuid' })) }),
  getApiV1ArtistResponse200: t.Array(ArtistResourceSchema),
  getApiV1ArtistLookupQuery: t.Object({ term: t.Optional(t.String()) }),
  getApiV1ArtistLookupResponse200: t.Array(ArtistResourceSchema),
  getApiV1AutotaggingByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1AutotaggingByIdParams: t.Object({ id: t.String() }),
  deleteApiV1AutotaggingByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1AutotaggingResponse200: t.Array(AutoTaggingResourceSchema),
  getApiV1SystemBackupResponse200: t.Array(BackupResourceSchema),
  deleteApiV1SystemBackupByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiV1SystemBackupRestoreByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1BlocklistQuery: t.Object({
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
  deleteApiV1BlocklistByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1CalendarQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    unmonitored: t.Optional(t.Boolean({ default: false })),
    includeArtist: t.Optional(t.Boolean({ default: false })),
    tags: t.Optional(t.String({ default: '' })),
  }),
  getApiV1CalendarResponse200: t.Array(AlbumResourceSchema),
  getApiV1CalendarByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1CommandByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV1CommandByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1CommandResponse200: t.Array(CommandResourceSchema),
  getApiV1CustomfilterByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1CustomfilterByIdParams: t.Object({ id: t.String() }),
  deleteApiV1CustomfilterByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1CustomfilterResponse200: t.Array(CustomFilterResourceSchema),
  getApiV1CustomformatByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1CustomformatByIdParams: t.Object({ id: t.String() }),
  deleteApiV1CustomformatByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1CustomformatResponse200: t.Array(CustomFormatResourceSchema),
  getApiV1WantedCutoffQuery: t.Object({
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
    includeArtist: t.Optional(t.Boolean({ default: false })),
    monitored: t.Optional(t.Boolean({ default: true })),
  }),
  getApiV1WantedCutoffByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1DelayprofileResponse200: t.Array(DelayProfileResourceSchema),
  getApiV1DelayprofileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1DelayprofileByIdParams: t.Object({ id: t.String() }),
  deleteApiV1DelayprofileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1DelayprofileReorderByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1DelayprofileReorderByIdQuery: t.Object({
    afterId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiV1DiskspaceResponse200: t.Array(DiskSpaceResourceSchema),
  getApiV1DownloadclientByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1DownloadclientByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1DownloadclientByIdQuery: t.Object({
    forceSave: t.Optional(t.Boolean({ default: false })),
  }),
  deleteApiV1DownloadclientByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1DownloadclientResponse200: t.Array(DownloadClientResourceSchema),
  postApiV1DownloadclientQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  getApiV1DownloadclientSchemaResponse200: t.Array(DownloadClientResourceSchema),
  postApiV1DownloadclientTestQuery: t.Object({
    forceTest: t.Optional(t.Boolean({ default: false })),
  }),
  postApiV1DownloadclientActionByNameParams: t.Object({ name: t.String() }),
  getApiV1ConfigDownloadclientByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1ConfigDownloadclientByIdParams: t.Object({ id: t.String() }),
  getApiV1FilesystemQuery: t.Object({
    path: t.Optional(t.String()),
    includeFiles: t.Optional(t.Boolean({ default: false })),
    allowFoldersWithoutTrailingSlashes: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV1FilesystemTypeQuery: t.Object({ path: t.Optional(t.String()) }),
  getApiV1FilesystemMediafilesQuery: t.Object({ path: t.Optional(t.String()) }),
  getApiV1HealthResponse200: t.Array(HealthResourceSchema),
  getApiV1HistoryQuery: t.Object({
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
    includeArtist: t.Optional(t.Boolean()),
    includeAlbum: t.Optional(t.Boolean()),
    includeTrack: t.Optional(t.Boolean()),
    eventType: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    albumId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    downloadId: t.Optional(t.String()),
    artistIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    quality: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
  }),
  getApiV1HistorySinceQuery: t.Object({
    date: t.Optional(t.Date()),
    eventType: t.Optional(
      t.UnionEnum(
        [
          'unknown',
          'grabbed',
          'artistFolderImported',
          'trackFileImported',
          'downloadFailed',
          'trackFileDeleted',
          'trackFileRenamed',
          'albumImportIncomplete',
          'downloadImported',
          'trackFileRetagged',
          'downloadIgnored',
        ],
        { default: undefined },
      ),
    ),
    includeArtist: t.Optional(t.Boolean({ default: false })),
    includeAlbum: t.Optional(t.Boolean({ default: false })),
    includeTrack: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV1HistorySinceResponse200: t.Array(HistoryResourceSchema),
  getApiV1HistoryArtistQuery: t.Object({
    artistId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    albumId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    eventType: t.Optional(
      t.UnionEnum(
        [
          'unknown',
          'grabbed',
          'artistFolderImported',
          'trackFileImported',
          'downloadFailed',
          'trackFileDeleted',
          'trackFileRenamed',
          'albumImportIncomplete',
          'downloadImported',
          'trackFileRetagged',
          'downloadIgnored',
        ],
        { default: undefined },
      ),
    ),
    includeArtist: t.Optional(t.Boolean({ default: false })),
    includeAlbum: t.Optional(t.Boolean({ default: false })),
    includeTrack: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV1HistoryArtistResponse200: t.Array(HistoryResourceSchema),
  postApiV1HistoryFailedByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1ConfigHostByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1ConfigHostByIdParams: t.Object({ id: t.String() }),
  getApiV1ImportlistByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1ImportlistByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1ImportlistByIdQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  deleteApiV1ImportlistByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1ImportlistResponse200: t.Array(ImportListResourceSchema),
  postApiV1ImportlistQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  getApiV1ImportlistSchemaResponse200: t.Array(ImportListResourceSchema),
  postApiV1ImportlistTestQuery: t.Object({ forceTest: t.Optional(t.Boolean({ default: false })) }),
  postApiV1ImportlistActionByNameParams: t.Object({ name: t.String() }),
  getApiV1ImportlistexclusionByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1ImportlistexclusionByIdParams: t.Object({ id: t.String() }),
  deleteApiV1ImportlistexclusionByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1ImportlistexclusionResponse200: t.Array(ImportListExclusionResourceSchema),
  getApiV1IndexerByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1IndexerByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1IndexerByIdQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  deleteApiV1IndexerByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1IndexerResponse200: t.Array(IndexerResourceSchema),
  postApiV1IndexerQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  getApiV1IndexerSchemaResponse200: t.Array(IndexerResourceSchema),
  postApiV1IndexerTestQuery: t.Object({ forceTest: t.Optional(t.Boolean({ default: false })) }),
  postApiV1IndexerActionByNameParams: t.Object({ name: t.String() }),
  getApiV1ConfigIndexerByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1ConfigIndexerByIdParams: t.Object({ id: t.String() }),
  getApiV1IndexerflagResponse200: t.Array(IndexerFlagResourceSchema),
  getApiV1LanguageByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1LanguageResponse200: t.Array(LanguageResourceSchema),
  getApiV1LogQuery: t.Object({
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
  getApiV1LogFileResponse200: t.Array(LogFileResourceSchema),
  getApiV1LogFileByFilenameParams: t.Object({
    filename: t.String({ pattern: '[-.a-zA-Z0-9]+?\\.txt' }),
  }),
  getApiV1ManualimportQuery: t.Object({
    folder: t.Optional(t.String()),
    downloadId: t.Optional(t.String()),
    artistId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filterExistingFiles: t.Optional(t.Boolean({ default: true })),
    replaceExistingFiles: t.Optional(t.Boolean({ default: true })),
  }),
  getApiV1ManualimportResponse200: t.Array(ManualImportResourceSchema),
  postApiV1ManualimportBody: t.Array(ManualImportUpdateResourceSchema),
  getApiV1MediacoverArtistByArtistIdByFilenameParams: t.Object({
    artistId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    filename: t.String({ pattern: '(.+)\\.(jpg|png|gif)' }),
  }),
  getApiV1MediacoverAlbumByAlbumIdByFilenameParams: t.Object({
    albumId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    filename: t.String({ pattern: '(.+)\\.(jpg|png|gif)' }),
  }),
  getApiV1ConfigMediamanagementByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1ConfigMediamanagementByIdParams: t.Object({ id: t.String() }),
  getApiV1MetadataByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1MetadataByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1MetadataByIdQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  deleteApiV1MetadataByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1MetadataResponse200: t.Array(MetadataResourceSchema),
  postApiV1MetadataQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  getApiV1MetadataSchemaResponse200: t.Array(MetadataResourceSchema),
  postApiV1MetadataTestQuery: t.Object({ forceTest: t.Optional(t.Boolean({ default: false })) }),
  postApiV1MetadataActionByNameParams: t.Object({ name: t.String() }),
  getApiV1MetadataprofileResponse200: t.Array(MetadataProfileResourceSchema),
  getApiV1MetadataprofileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1MetadataprofileByIdParams: t.Object({ id: t.String() }),
  deleteApiV1MetadataprofileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1ConfigMetadataproviderByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1ConfigMetadataproviderByIdParams: t.Object({ id: t.String() }),
  getApiV1WantedMissingQuery: t.Object({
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
    includeArtist: t.Optional(t.Boolean({ default: false })),
    monitored: t.Optional(t.Boolean({ default: true })),
  }),
  getApiV1WantedMissingByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1ConfigNamingByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1ConfigNamingByIdParams: t.Object({ id: t.String() }),
  getApiV1ConfigNamingExamplesQuery: t.Object({
    renameTracks: t.Optional(t.Boolean()),
    replaceIllegalCharacters: t.Optional(t.Boolean()),
    colonReplacementFormat: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    standardTrackFormat: t.Optional(t.String()),
    multiDiscTrackFormat: t.Optional(t.String()),
    artistFolderFormat: t.Optional(t.String()),
    includeArtistName: t.Optional(t.Boolean()),
    includeAlbumTitle: t.Optional(t.Boolean()),
    includeQuality: t.Optional(t.Boolean()),
    replaceSpaces: t.Optional(t.Boolean()),
    separator: t.Optional(t.String()),
    numberStyle: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    resourceName: t.Optional(t.String()),
  }),
  getApiV1NotificationByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1NotificationByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1NotificationByIdQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  deleteApiV1NotificationByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1NotificationResponse200: t.Array(NotificationResourceSchema),
  postApiV1NotificationQuery: t.Object({ forceSave: t.Optional(t.Boolean({ default: false })) }),
  getApiV1NotificationSchemaResponse200: t.Array(NotificationResourceSchema),
  postApiV1NotificationTestQuery: t.Object({
    forceTest: t.Optional(t.Boolean({ default: false })),
  }),
  postApiV1NotificationActionByNameParams: t.Object({ name: t.String() }),
  getApiV1ParseQuery: t.Object({ title: t.Optional(t.String()) }),
  getApiV1QualitydefinitionByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1QualitydefinitionByIdParams: t.Object({ id: t.String() }),
  getApiV1QualitydefinitionResponse200: t.Array(QualityDefinitionResourceSchema),
  putApiV1QualitydefinitionUpdateBody: t.Array(QualityDefinitionResourceSchema),
  getApiV1QualityprofileResponse200: t.Array(QualityProfileResourceSchema),
  getApiV1QualityprofileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1QualityprofileByIdParams: t.Object({ id: t.String() }),
  deleteApiV1QualityprofileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV1QueueByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiV1QueueByIdQuery: t.Object({
    removeFromClient: t.Optional(t.Boolean({ default: true })),
    blocklist: t.Optional(t.Boolean({ default: false })),
    skipRedownload: t.Optional(t.Boolean({ default: false })),
    changeCategory: t.Optional(t.Boolean({ default: false })),
  }),
  deleteApiV1QueueBulkQuery: t.Object({
    removeFromClient: t.Optional(t.Boolean({ default: true })),
    blocklist: t.Optional(t.Boolean({ default: false })),
    skipRedownload: t.Optional(t.Boolean({ default: false })),
    changeCategory: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV1QueueQuery: t.Object({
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
    includeUnknownArtistItems: t.Optional(t.Boolean({ default: false })),
    includeArtist: t.Optional(t.Boolean({ default: false })),
    includeAlbum: t.Optional(t.Boolean({ default: false })),
    artistIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    protocol: t.Optional(t.UnionEnum(['unknown', 'usenet', 'torrent'], { default: undefined })),
    quality: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
  }),
  postApiV1QueueGrabByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1QueueDetailsQuery: t.Object({
    artistId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    albumIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    includeArtist: t.Optional(t.Boolean({ default: false })),
    includeAlbum: t.Optional(t.Boolean({ default: true })),
  }),
  getApiV1QueueDetailsResponse200: t.Array(QueueResourceSchema),
  getApiV1ReleaseQuery: t.Object({
    albumId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    artistId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiV1ReleaseResponse200: t.Array(ReleaseResourceSchema),
  getApiV1ReleaseprofileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1ReleaseprofileByIdParams: t.Object({ id: t.String() }),
  deleteApiV1ReleaseprofileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1ReleaseprofileResponse200: t.Array(ReleaseProfileResourceSchema),
  getApiV1RemotepathmappingByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1RemotepathmappingByIdParams: t.Object({ id: t.String() }),
  deleteApiV1RemotepathmappingByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1RemotepathmappingResponse200: t.Array(RemotePathMappingResourceSchema),
  getApiV1RenameQuery: t.Object({
    artistId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    albumId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiV1RenameResponse200: t.Array(RenameTrackResourceSchema),
  getApiV1RetagQuery: t.Object({
    artistId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    albumId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiV1RetagResponse200: t.Array(RetagTrackResourceSchema),
  getApiV1RootfolderByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1RootfolderByIdParams: t.Object({ id: t.String() }),
  deleteApiV1RootfolderByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1RootfolderResponse200: t.Array(RootFolderResourceSchema),
  getApiV1SearchQuery: t.Object({ term: t.Optional(t.String()) }),
  getApiV1SearchResponse200: t.Array(SearchResourceSchema),
  getApiV1TagByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1TagByIdParams: t.Object({ id: t.String() }),
  deleteApiV1TagByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1TagResponse200: t.Array(TagResourceSchema),
  getApiV1TagDetailByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1TagDetailResponse200: t.Array(TagDetailsResourceSchema),
  getApiV1SystemTaskResponse200: t.Array(TaskResourceSchema),
  getApiV1SystemTaskByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1TrackQuery: t.Object({
    artistId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    albumId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    albumReleaseId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    trackIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
  }),
  getApiV1TrackResponse200: t.Array(TrackResourceSchema),
  getApiV1TrackByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1TrackfileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1TrackfileByIdParams: t.Object({ id: t.String() }),
  deleteApiV1TrackfileByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiV1TrackfileQuery: t.Object({
    artistId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    trackFileIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    albumId: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    unmapped: t.Optional(t.Boolean()),
  }),
  getApiV1TrackfileResponse200: t.Array(TrackFileResourceSchema),
  getApiV1ConfigUiByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putApiV1ConfigUiByIdParams: t.Object({ id: t.String() }),
  getApiV1UpdateResponse200: t.Array(UpdateResourceSchema),
  getApiV1LogFileUpdateResponse200: t.Array(LogFileResourceSchema),
  getApiV1LogFileUpdateByFilenameParams: t.Object({
    filename: t.String({ pattern: '[-.a-zA-Z0-9]+?\\.txt' }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
