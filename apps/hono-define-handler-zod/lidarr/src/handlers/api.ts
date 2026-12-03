import { Hono } from 'hono'
import {
  getApiV1AlbumHandler,
  postApiV1AlbumHandler,
  getApiV1AlbumIdHandler,
  putApiV1AlbumIdHandler,
  deleteApiV1AlbumIdHandler,
  putApiV1AlbumMonitorHandler,
  getApiV1AlbumLookupHandler,
  postApiV1AlbumstudioHandler,
  getApiHandler,
  getApiV1ArtistIdHandler,
  putApiV1ArtistIdHandler,
  deleteApiV1ArtistIdHandler,
  getApiV1ArtistHandler,
  postApiV1ArtistHandler,
  putApiV1ArtistEditorHandler,
  deleteApiV1ArtistEditorHandler,
  getApiV1ArtistLookupHandler,
  getApiV1AutotaggingIdHandler,
  putApiV1AutotaggingIdHandler,
  deleteApiV1AutotaggingIdHandler,
  getApiV1AutotaggingHandler,
  postApiV1AutotaggingHandler,
  getApiV1AutotaggingSchemaHandler,
  getApiV1SystemBackupHandler,
  deleteApiV1SystemBackupIdHandler,
  postApiV1SystemBackupRestoreIdHandler,
  postApiV1SystemBackupRestoreUploadHandler,
  getApiV1BlocklistHandler,
  deleteApiV1BlocklistIdHandler,
  deleteApiV1BlocklistBulkHandler,
  getApiV1CalendarHandler,
  getApiV1CalendarIdHandler,
  getApiV1CommandIdHandler,
  deleteApiV1CommandIdHandler,
  getApiV1CommandHandler,
  postApiV1CommandHandler,
  getApiV1CustomfilterIdHandler,
  putApiV1CustomfilterIdHandler,
  deleteApiV1CustomfilterIdHandler,
  getApiV1CustomfilterHandler,
  postApiV1CustomfilterHandler,
  getApiV1CustomformatIdHandler,
  putApiV1CustomformatIdHandler,
  deleteApiV1CustomformatIdHandler,
  getApiV1CustomformatHandler,
  postApiV1CustomformatHandler,
  putApiV1CustomformatBulkHandler,
  deleteApiV1CustomformatBulkHandler,
  getApiV1CustomformatSchemaHandler,
  getApiV1WantedCutoffHandler,
  getApiV1WantedCutoffIdHandler,
  getApiV1DelayprofileHandler,
  postApiV1DelayprofileHandler,
  getApiV1DelayprofileIdHandler,
  putApiV1DelayprofileIdHandler,
  deleteApiV1DelayprofileIdHandler,
  putApiV1DelayprofileReorderIdHandler,
  getApiV1DiskspaceHandler,
  getApiV1DownloadclientIdHandler,
  putApiV1DownloadclientIdHandler,
  deleteApiV1DownloadclientIdHandler,
  getApiV1DownloadclientHandler,
  postApiV1DownloadclientHandler,
  putApiV1DownloadclientBulkHandler,
  deleteApiV1DownloadclientBulkHandler,
  getApiV1DownloadclientSchemaHandler,
  postApiV1DownloadclientTestHandler,
  postApiV1DownloadclientTestallHandler,
  postApiV1DownloadclientActionNameHandler,
  getApiV1ConfigDownloadclientIdHandler,
  putApiV1ConfigDownloadclientIdHandler,
  getApiV1ConfigDownloadclientHandler,
  getApiV1FilesystemHandler,
  getApiV1FilesystemTypeHandler,
  getApiV1FilesystemMediafilesHandler,
  getApiV1HealthHandler,
  getApiV1HistoryHandler,
  getApiV1HistorySinceHandler,
  getApiV1HistoryArtistHandler,
  postApiV1HistoryFailedIdHandler,
  getApiV1ConfigHostIdHandler,
  putApiV1ConfigHostIdHandler,
  getApiV1ConfigHostHandler,
  getApiV1ImportlistIdHandler,
  putApiV1ImportlistIdHandler,
  deleteApiV1ImportlistIdHandler,
  getApiV1ImportlistHandler,
  postApiV1ImportlistHandler,
  putApiV1ImportlistBulkHandler,
  deleteApiV1ImportlistBulkHandler,
  getApiV1ImportlistSchemaHandler,
  postApiV1ImportlistTestHandler,
  postApiV1ImportlistTestallHandler,
  postApiV1ImportlistActionNameHandler,
  getApiV1ImportlistexclusionIdHandler,
  putApiV1ImportlistexclusionIdHandler,
  deleteApiV1ImportlistexclusionIdHandler,
  getApiV1ImportlistexclusionHandler,
  postApiV1ImportlistexclusionHandler,
  getApiV1IndexerIdHandler,
  putApiV1IndexerIdHandler,
  deleteApiV1IndexerIdHandler,
  getApiV1IndexerHandler,
  postApiV1IndexerHandler,
  putApiV1IndexerBulkHandler,
  deleteApiV1IndexerBulkHandler,
  getApiV1IndexerSchemaHandler,
  postApiV1IndexerTestHandler,
  postApiV1IndexerTestallHandler,
  postApiV1IndexerActionNameHandler,
  getApiV1ConfigIndexerIdHandler,
  putApiV1ConfigIndexerIdHandler,
  getApiV1ConfigIndexerHandler,
  getApiV1IndexerflagHandler,
  getApiV1LanguageIdHandler,
  getApiV1LanguageHandler,
  getApiV1LocalizationHandler,
  getApiV1LogHandler,
  getApiV1LogFileHandler,
  getApiV1LogFileFilenameHandler,
  getApiV1ManualimportHandler,
  postApiV1ManualimportHandler,
  getApiV1MediacoverArtistArtistIdFilenameHandler,
  getApiV1MediacoverAlbumAlbumIdFilenameHandler,
  getApiV1ConfigMediamanagementIdHandler,
  putApiV1ConfigMediamanagementIdHandler,
  getApiV1ConfigMediamanagementHandler,
  getApiV1MetadataIdHandler,
  putApiV1MetadataIdHandler,
  deleteApiV1MetadataIdHandler,
  getApiV1MetadataHandler,
  postApiV1MetadataHandler,
  getApiV1MetadataSchemaHandler,
  postApiV1MetadataTestHandler,
  postApiV1MetadataTestallHandler,
  postApiV1MetadataActionNameHandler,
  getApiV1MetadataprofileHandler,
  postApiV1MetadataprofileHandler,
  getApiV1MetadataprofileIdHandler,
  putApiV1MetadataprofileIdHandler,
  deleteApiV1MetadataprofileIdHandler,
  getApiV1MetadataprofileSchemaHandler,
  getApiV1ConfigMetadataproviderIdHandler,
  putApiV1ConfigMetadataproviderIdHandler,
  getApiV1ConfigMetadataproviderHandler,
  getApiV1WantedMissingHandler,
  getApiV1WantedMissingIdHandler,
  getApiV1ConfigNamingIdHandler,
  putApiV1ConfigNamingIdHandler,
  getApiV1ConfigNamingHandler,
  getApiV1ConfigNamingExamplesHandler,
  getApiV1NotificationIdHandler,
  putApiV1NotificationIdHandler,
  deleteApiV1NotificationIdHandler,
  getApiV1NotificationHandler,
  postApiV1NotificationHandler,
  getApiV1NotificationSchemaHandler,
  postApiV1NotificationTestHandler,
  postApiV1NotificationTestallHandler,
  postApiV1NotificationActionNameHandler,
  getApiV1ParseHandler,
  getApiV1QualitydefinitionIdHandler,
  putApiV1QualitydefinitionIdHandler,
  getApiV1QualitydefinitionHandler,
  putApiV1QualitydefinitionUpdateHandler,
  getApiV1QualityprofileHandler,
  postApiV1QualityprofileHandler,
  getApiV1QualityprofileIdHandler,
  putApiV1QualityprofileIdHandler,
  deleteApiV1QualityprofileIdHandler,
  getApiV1QualityprofileSchemaHandler,
  deleteApiV1QueueIdHandler,
  deleteApiV1QueueBulkHandler,
  getApiV1QueueHandler,
  postApiV1QueueGrabIdHandler,
  postApiV1QueueGrabBulkHandler,
  getApiV1QueueDetailsHandler,
  getApiV1QueueStatusHandler,
  getApiV1ReleaseHandler,
  postApiV1ReleaseHandler,
  getApiV1ReleaseprofileIdHandler,
  putApiV1ReleaseprofileIdHandler,
  deleteApiV1ReleaseprofileIdHandler,
  getApiV1ReleaseprofileHandler,
  postApiV1ReleaseprofileHandler,
  postApiV1ReleasePushHandler,
  getApiV1RemotepathmappingIdHandler,
  putApiV1RemotepathmappingIdHandler,
  deleteApiV1RemotepathmappingIdHandler,
  getApiV1RemotepathmappingHandler,
  postApiV1RemotepathmappingHandler,
  getApiV1RenameHandler,
  getApiV1RetagHandler,
  getApiV1RootfolderIdHandler,
  putApiV1RootfolderIdHandler,
  deleteApiV1RootfolderIdHandler,
  getApiV1RootfolderHandler,
  postApiV1RootfolderHandler,
  getApiV1SearchHandler,
  getApiV1SystemStatusHandler,
  getApiV1SystemRoutesHandler,
  getApiV1SystemRoutesDuplicateHandler,
  postApiV1SystemShutdownHandler,
  postApiV1SystemRestartHandler,
  getApiV1TagIdHandler,
  putApiV1TagIdHandler,
  deleteApiV1TagIdHandler,
  getApiV1TagHandler,
  postApiV1TagHandler,
  getApiV1TagDetailIdHandler,
  getApiV1TagDetailHandler,
  getApiV1SystemTaskHandler,
  getApiV1SystemTaskIdHandler,
  getApiV1TrackHandler,
  getApiV1TrackIdHandler,
  getApiV1TrackfileIdHandler,
  putApiV1TrackfileIdHandler,
  deleteApiV1TrackfileIdHandler,
  getApiV1TrackfileHandler,
  putApiV1TrackfileEditorHandler,
  deleteApiV1TrackfileBulkHandler,
  getApiV1ConfigUiIdHandler,
  putApiV1ConfigUiIdHandler,
  getApiV1ConfigUiHandler,
  getApiV1UpdateHandler,
  getApiV1LogFileUpdateHandler,
  getApiV1LogFileUpdateFilenameHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/album',
    getApiV1AlbumHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/album',
    postApiV1AlbumHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/album/:id',
    getApiV1AlbumIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/album/:id',
    putApiV1AlbumIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/album/:id',
    deleteApiV1AlbumIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/album/monitor',
    putApiV1AlbumMonitorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/album/lookup',
    getApiV1AlbumLookupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/albumstudio',
    postApiV1AlbumstudioHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api',
    getApiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/artist/:id',
    getApiV1ArtistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/artist/:id',
    putApiV1ArtistIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/artist/:id',
    deleteApiV1ArtistIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/artist',
    getApiV1ArtistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/artist',
    postApiV1ArtistHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/artist/editor',
    putApiV1ArtistEditorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/artist/editor',
    deleteApiV1ArtistEditorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/artist/lookup',
    getApiV1ArtistLookupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/autotagging/:id',
    getApiV1AutotaggingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/autotagging/:id',
    putApiV1AutotaggingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/autotagging/:id',
    deleteApiV1AutotaggingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/autotagging',
    getApiV1AutotaggingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/autotagging',
    postApiV1AutotaggingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/autotagging/schema',
    getApiV1AutotaggingSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/system/backup',
    getApiV1SystemBackupHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/system/backup/:id',
    deleteApiV1SystemBackupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/system/backup/restore/:id',
    postApiV1SystemBackupRestoreIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/system/backup/restore/upload',
    postApiV1SystemBackupRestoreUploadHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/blocklist',
    getApiV1BlocklistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/blocklist/:id',
    deleteApiV1BlocklistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/blocklist/bulk',
    deleteApiV1BlocklistBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/calendar',
    getApiV1CalendarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/calendar/:id',
    getApiV1CalendarIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/command/:id',
    getApiV1CommandIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/command/:id',
    deleteApiV1CommandIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/command',
    getApiV1CommandHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/command',
    postApiV1CommandHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/customfilter/:id',
    getApiV1CustomfilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/customfilter/:id',
    putApiV1CustomfilterIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/customfilter/:id',
    deleteApiV1CustomfilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/customfilter',
    getApiV1CustomfilterHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/customfilter',
    postApiV1CustomfilterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/customformat/:id',
    getApiV1CustomformatIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/customformat/:id',
    putApiV1CustomformatIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/customformat/:id',
    deleteApiV1CustomformatIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/customformat',
    getApiV1CustomformatHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/customformat',
    postApiV1CustomformatHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/customformat/bulk',
    putApiV1CustomformatBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/customformat/bulk',
    deleteApiV1CustomformatBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/customformat/schema',
    getApiV1CustomformatSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/wanted/cutoff',
    getApiV1WantedCutoffHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/wanted/cutoff/:id',
    getApiV1WantedCutoffIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/delayprofile',
    getApiV1DelayprofileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/delayprofile',
    postApiV1DelayprofileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/delayprofile/:id',
    getApiV1DelayprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/delayprofile/:id',
    putApiV1DelayprofileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/delayprofile/:id',
    deleteApiV1DelayprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/delayprofile/reorder/:id',
    putApiV1DelayprofileReorderIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/diskspace',
    getApiV1DiskspaceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/downloadclient/:id',
    getApiV1DownloadclientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/downloadclient/:id',
    putApiV1DownloadclientIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/downloadclient/:id',
    deleteApiV1DownloadclientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/downloadclient',
    getApiV1DownloadclientHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/downloadclient',
    postApiV1DownloadclientHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/downloadclient/bulk',
    putApiV1DownloadclientBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/downloadclient/bulk',
    deleteApiV1DownloadclientBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/downloadclient/schema',
    getApiV1DownloadclientSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/downloadclient/test',
    postApiV1DownloadclientTestHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/downloadclient/testall',
    postApiV1DownloadclientTestallHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/downloadclient/action/:name',
    postApiV1DownloadclientActionNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config/downloadclient/:id',
    getApiV1ConfigDownloadclientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/config/downloadclient/:id',
    putApiV1ConfigDownloadclientIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config/downloadclient',
    getApiV1ConfigDownloadclientHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/filesystem',
    getApiV1FilesystemHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/filesystem/type',
    getApiV1FilesystemTypeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/filesystem/mediafiles',
    getApiV1FilesystemMediafilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/health',
    getApiV1HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/history',
    getApiV1HistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/history/since',
    getApiV1HistorySinceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/history/artist',
    getApiV1HistoryArtistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/history/failed/:id',
    postApiV1HistoryFailedIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config/host/:id',
    getApiV1ConfigHostIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/config/host/:id',
    putApiV1ConfigHostIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config/host',
    getApiV1ConfigHostHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/importlist/:id',
    getApiV1ImportlistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/importlist/:id',
    putApiV1ImportlistIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/importlist/:id',
    deleteApiV1ImportlistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/importlist',
    getApiV1ImportlistHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/importlist',
    postApiV1ImportlistHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/importlist/bulk',
    putApiV1ImportlistBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/importlist/bulk',
    deleteApiV1ImportlistBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/importlist/schema',
    getApiV1ImportlistSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/importlist/test',
    postApiV1ImportlistTestHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/importlist/testall',
    postApiV1ImportlistTestallHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/importlist/action/:name',
    postApiV1ImportlistActionNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/importlistexclusion/:id',
    getApiV1ImportlistexclusionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/importlistexclusion/:id',
    putApiV1ImportlistexclusionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/importlistexclusion/:id',
    deleteApiV1ImportlistexclusionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/importlistexclusion',
    getApiV1ImportlistexclusionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/importlistexclusion',
    postApiV1ImportlistexclusionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/indexer/:id',
    getApiV1IndexerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/indexer/:id',
    putApiV1IndexerIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/indexer/:id',
    deleteApiV1IndexerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/indexer',
    getApiV1IndexerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/indexer',
    postApiV1IndexerHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/indexer/bulk',
    putApiV1IndexerBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/indexer/bulk',
    deleteApiV1IndexerBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/indexer/schema',
    getApiV1IndexerSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/indexer/test',
    postApiV1IndexerTestHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/indexer/testall',
    postApiV1IndexerTestallHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/indexer/action/:name',
    postApiV1IndexerActionNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config/indexer/:id',
    getApiV1ConfigIndexerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/config/indexer/:id',
    putApiV1ConfigIndexerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config/indexer',
    getApiV1ConfigIndexerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/indexerflag',
    getApiV1IndexerflagHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/language/:id',
    getApiV1LanguageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/language',
    getApiV1LanguageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/localization',
    getApiV1LocalizationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/log',
    getApiV1LogHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/log/file',
    getApiV1LogFileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/log/file/:filename',
    getApiV1LogFileFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/manualimport',
    getApiV1ManualimportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/manualimport',
    postApiV1ManualimportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/mediacover/artist/:artistId/:filename',
    getApiV1MediacoverArtistArtistIdFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/mediacover/album/:albumId/:filename',
    getApiV1MediacoverAlbumAlbumIdFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config/mediamanagement/:id',
    getApiV1ConfigMediamanagementIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/config/mediamanagement/:id',
    putApiV1ConfigMediamanagementIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config/mediamanagement',
    getApiV1ConfigMediamanagementHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/metadata/:id',
    getApiV1MetadataIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/metadata/:id',
    putApiV1MetadataIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/metadata/:id',
    deleteApiV1MetadataIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/metadata',
    getApiV1MetadataHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/metadata',
    postApiV1MetadataHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/metadata/schema',
    getApiV1MetadataSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/metadata/test',
    postApiV1MetadataTestHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/metadata/testall',
    postApiV1MetadataTestallHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/metadata/action/:name',
    postApiV1MetadataActionNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/metadataprofile',
    getApiV1MetadataprofileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/metadataprofile',
    postApiV1MetadataprofileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/metadataprofile/:id',
    getApiV1MetadataprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/metadataprofile/:id',
    putApiV1MetadataprofileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/metadataprofile/:id',
    deleteApiV1MetadataprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/metadataprofile/schema',
    getApiV1MetadataprofileSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config/metadataprovider/:id',
    getApiV1ConfigMetadataproviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/config/metadataprovider/:id',
    putApiV1ConfigMetadataproviderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config/metadataprovider',
    getApiV1ConfigMetadataproviderHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/wanted/missing',
    getApiV1WantedMissingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/wanted/missing/:id',
    getApiV1WantedMissingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config/naming/:id',
    getApiV1ConfigNamingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/config/naming/:id',
    putApiV1ConfigNamingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config/naming',
    getApiV1ConfigNamingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config/naming/examples',
    getApiV1ConfigNamingExamplesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/notification/:id',
    getApiV1NotificationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/notification/:id',
    putApiV1NotificationIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/notification/:id',
    deleteApiV1NotificationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/notification',
    getApiV1NotificationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/notification',
    postApiV1NotificationHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/notification/schema',
    getApiV1NotificationSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/notification/test',
    postApiV1NotificationTestHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/notification/testall',
    postApiV1NotificationTestallHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/notification/action/:name',
    postApiV1NotificationActionNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/parse',
    getApiV1ParseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/qualitydefinition/:id',
    getApiV1QualitydefinitionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/qualitydefinition/:id',
    putApiV1QualitydefinitionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/qualitydefinition',
    getApiV1QualitydefinitionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/qualitydefinition/update',
    putApiV1QualitydefinitionUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/qualityprofile',
    getApiV1QualityprofileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/qualityprofile',
    postApiV1QualityprofileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/qualityprofile/:id',
    getApiV1QualityprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/qualityprofile/:id',
    putApiV1QualityprofileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/qualityprofile/:id',
    deleteApiV1QualityprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/qualityprofile/schema',
    getApiV1QualityprofileSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/queue/:id',
    deleteApiV1QueueIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/queue/bulk',
    deleteApiV1QueueBulkHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/queue',
    getApiV1QueueHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/queue/grab/:id',
    postApiV1QueueGrabIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/queue/grab/bulk',
    postApiV1QueueGrabBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/queue/details',
    getApiV1QueueDetailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/queue/status',
    getApiV1QueueStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/release',
    getApiV1ReleaseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/release',
    postApiV1ReleaseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/releaseprofile/:id',
    getApiV1ReleaseprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/releaseprofile/:id',
    putApiV1ReleaseprofileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/releaseprofile/:id',
    deleteApiV1ReleaseprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/releaseprofile',
    getApiV1ReleaseprofileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/releaseprofile',
    postApiV1ReleaseprofileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/release/push',
    postApiV1ReleasePushHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/remotepathmapping/:id',
    getApiV1RemotepathmappingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/remotepathmapping/:id',
    putApiV1RemotepathmappingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/remotepathmapping/:id',
    deleteApiV1RemotepathmappingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/remotepathmapping',
    getApiV1RemotepathmappingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/remotepathmapping',
    postApiV1RemotepathmappingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rename',
    getApiV1RenameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/retag',
    getApiV1RetagHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rootfolder/:id',
    getApiV1RootfolderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/rootfolder/:id',
    putApiV1RootfolderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/rootfolder/:id',
    deleteApiV1RootfolderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rootfolder',
    getApiV1RootfolderHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/rootfolder',
    postApiV1RootfolderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/search',
    getApiV1SearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/system/status',
    getApiV1SystemStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/system/routes',
    getApiV1SystemRoutesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/system/routes/duplicate',
    getApiV1SystemRoutesDuplicateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/system/shutdown',
    postApiV1SystemShutdownHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/system/restart',
    postApiV1SystemRestartHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tag/:id',
    getApiV1TagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/tag/:id',
    putApiV1TagIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/tag/:id',
    deleteApiV1TagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tag',
    getApiV1TagHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/tag',
    postApiV1TagHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tag/detail/:id',
    getApiV1TagDetailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tag/detail',
    getApiV1TagDetailHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/system/task',
    getApiV1SystemTaskHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/system/task/:id',
    getApiV1SystemTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/track',
    getApiV1TrackHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/track/:id',
    getApiV1TrackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/trackfile/:id',
    getApiV1TrackfileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/trackfile/:id',
    putApiV1TrackfileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/trackfile/:id',
    deleteApiV1TrackfileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/trackfile',
    getApiV1TrackfileHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/trackfile/editor',
    putApiV1TrackfileEditorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/trackfile/bulk',
    deleteApiV1TrackfileBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config/ui/:id',
    getApiV1ConfigUiIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/config/ui/:id',
    putApiV1ConfigUiIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config/ui',
    getApiV1ConfigUiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/update',
    getApiV1UpdateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/log/file/update',
    getApiV1LogFileUpdateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/log/file/update/:filename',
    getApiV1LogFileUpdateFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
