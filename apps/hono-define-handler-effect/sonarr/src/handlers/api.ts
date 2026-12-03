import { Hono } from 'hono'
import {
  getApiHandler,
  getApiV3AutotaggingHandler,
  postApiV3AutotaggingHandler,
  getApiV3AutotaggingIdHandler,
  putApiV3AutotaggingIdHandler,
  deleteApiV3AutotaggingIdHandler,
  getApiV3AutotaggingSchemaHandler,
  getApiV3SystemBackupHandler,
  deleteApiV3SystemBackupIdHandler,
  postApiV3SystemBackupRestoreIdHandler,
  postApiV3SystemBackupRestoreUploadHandler,
  getApiV3BlocklistHandler,
  deleteApiV3BlocklistIdHandler,
  deleteApiV3BlocklistBulkHandler,
  getApiV3CalendarHandler,
  getApiV3CalendarIdHandler,
  getApiV3CommandHandler,
  postApiV3CommandHandler,
  getApiV3CommandIdHandler,
  deleteApiV3CommandIdHandler,
  getApiV3CustomfilterHandler,
  postApiV3CustomfilterHandler,
  getApiV3CustomfilterIdHandler,
  putApiV3CustomfilterIdHandler,
  deleteApiV3CustomfilterIdHandler,
  getApiV3CustomformatHandler,
  postApiV3CustomformatHandler,
  getApiV3CustomformatIdHandler,
  putApiV3CustomformatIdHandler,
  deleteApiV3CustomformatIdHandler,
  putApiV3CustomformatBulkHandler,
  deleteApiV3CustomformatBulkHandler,
  getApiV3CustomformatSchemaHandler,
  getApiV3WantedCutoffHandler,
  getApiV3WantedCutoffIdHandler,
  getApiV3DelayprofileHandler,
  postApiV3DelayprofileHandler,
  getApiV3DelayprofileIdHandler,
  putApiV3DelayprofileIdHandler,
  deleteApiV3DelayprofileIdHandler,
  putApiV3DelayprofileReorderIdHandler,
  getApiV3DiskspaceHandler,
  getApiV3DownloadclientHandler,
  postApiV3DownloadclientHandler,
  getApiV3DownloadclientIdHandler,
  putApiV3DownloadclientIdHandler,
  deleteApiV3DownloadclientIdHandler,
  putApiV3DownloadclientBulkHandler,
  deleteApiV3DownloadclientBulkHandler,
  getApiV3DownloadclientSchemaHandler,
  postApiV3DownloadclientTestHandler,
  postApiV3DownloadclientTestallHandler,
  postApiV3DownloadclientActionNameHandler,
  getApiV3ConfigDownloadclientHandler,
  getApiV3ConfigDownloadclientIdHandler,
  putApiV3ConfigDownloadclientIdHandler,
  getApiV3EpisodeHandler,
  getApiV3EpisodeIdHandler,
  putApiV3EpisodeIdHandler,
  putApiV3EpisodeMonitorHandler,
  getApiV3EpisodefileHandler,
  getApiV3EpisodefileIdHandler,
  putApiV3EpisodefileIdHandler,
  deleteApiV3EpisodefileIdHandler,
  putApiV3EpisodefileEditorHandler,
  putApiV3EpisodefileBulkHandler,
  deleteApiV3EpisodefileBulkHandler,
  getApiV3FilesystemHandler,
  getApiV3FilesystemTypeHandler,
  getApiV3FilesystemMediafilesHandler,
  getApiV3HealthHandler,
  getApiV3HistoryHandler,
  getApiV3HistorySinceHandler,
  getApiV3HistorySeriesHandler,
  postApiV3HistoryFailedIdHandler,
  getApiV3ConfigHostHandler,
  getApiV3ConfigHostIdHandler,
  putApiV3ConfigHostIdHandler,
  getApiV3ImportlistHandler,
  postApiV3ImportlistHandler,
  getApiV3ImportlistIdHandler,
  putApiV3ImportlistIdHandler,
  deleteApiV3ImportlistIdHandler,
  putApiV3ImportlistBulkHandler,
  deleteApiV3ImportlistBulkHandler,
  getApiV3ImportlistSchemaHandler,
  postApiV3ImportlistTestHandler,
  postApiV3ImportlistTestallHandler,
  postApiV3ImportlistActionNameHandler,
  getApiV3ConfigImportlistHandler,
  getApiV3ConfigImportlistIdHandler,
  putApiV3ConfigImportlistIdHandler,
  getApiV3ImportlistexclusionHandler,
  postApiV3ImportlistexclusionHandler,
  getApiV3ImportlistexclusionPagedHandler,
  getApiV3ImportlistexclusionIdHandler,
  putApiV3ImportlistexclusionIdHandler,
  deleteApiV3ImportlistexclusionIdHandler,
  deleteApiV3ImportlistexclusionBulkHandler,
  getApiV3IndexerHandler,
  postApiV3IndexerHandler,
  getApiV3IndexerIdHandler,
  putApiV3IndexerIdHandler,
  deleteApiV3IndexerIdHandler,
  putApiV3IndexerBulkHandler,
  deleteApiV3IndexerBulkHandler,
  getApiV3IndexerSchemaHandler,
  postApiV3IndexerTestHandler,
  postApiV3IndexerTestallHandler,
  postApiV3IndexerActionNameHandler,
  getApiV3ConfigIndexerHandler,
  getApiV3ConfigIndexerIdHandler,
  putApiV3ConfigIndexerIdHandler,
  getApiV3IndexerflagHandler,
  getApiV3LanguageHandler,
  getApiV3LanguageIdHandler,
  getApiV3LanguageprofileHandler,
  postApiV3LanguageprofileHandler,
  getApiV3LanguageprofileIdHandler,
  putApiV3LanguageprofileIdHandler,
  deleteApiV3LanguageprofileIdHandler,
  getApiV3LanguageprofileSchemaHandler,
  getApiV3LocalizationHandler,
  getApiV3LocalizationLanguageHandler,
  getApiV3LocalizationIdHandler,
  getApiV3LogHandler,
  getApiV3LogFileHandler,
  getApiV3LogFileFilenameHandler,
  getApiV3ManualimportHandler,
  postApiV3ManualimportHandler,
  getApiV3MediacoverSeriesIdFilenameHandler,
  getApiV3ConfigMediamanagementHandler,
  getApiV3ConfigMediamanagementIdHandler,
  putApiV3ConfigMediamanagementIdHandler,
  getApiV3MetadataHandler,
  postApiV3MetadataHandler,
  getApiV3MetadataIdHandler,
  putApiV3MetadataIdHandler,
  deleteApiV3MetadataIdHandler,
  getApiV3MetadataSchemaHandler,
  postApiV3MetadataTestHandler,
  postApiV3MetadataTestallHandler,
  postApiV3MetadataActionNameHandler,
  getApiV3WantedMissingHandler,
  getApiV3WantedMissingIdHandler,
  getApiV3ConfigNamingHandler,
  getApiV3ConfigNamingIdHandler,
  putApiV3ConfigNamingIdHandler,
  getApiV3ConfigNamingExamplesHandler,
  getApiV3NotificationHandler,
  postApiV3NotificationHandler,
  getApiV3NotificationIdHandler,
  putApiV3NotificationIdHandler,
  deleteApiV3NotificationIdHandler,
  getApiV3NotificationSchemaHandler,
  postApiV3NotificationTestHandler,
  postApiV3NotificationTestallHandler,
  postApiV3NotificationActionNameHandler,
  getApiV3ParseHandler,
  getApiV3QualitydefinitionIdHandler,
  putApiV3QualitydefinitionIdHandler,
  getApiV3QualitydefinitionHandler,
  putApiV3QualitydefinitionUpdateHandler,
  getApiV3QualitydefinitionLimitsHandler,
  getApiV3QualityprofileHandler,
  postApiV3QualityprofileHandler,
  getApiV3QualityprofileIdHandler,
  putApiV3QualityprofileIdHandler,
  deleteApiV3QualityprofileIdHandler,
  getApiV3QualityprofileSchemaHandler,
  deleteApiV3QueueIdHandler,
  deleteApiV3QueueBulkHandler,
  getApiV3QueueHandler,
  postApiV3QueueGrabIdHandler,
  postApiV3QueueGrabBulkHandler,
  getApiV3QueueDetailsHandler,
  getApiV3QueueStatusHandler,
  getApiV3ReleaseHandler,
  postApiV3ReleaseHandler,
  getApiV3ReleaseprofileHandler,
  postApiV3ReleaseprofileHandler,
  getApiV3ReleaseprofileIdHandler,
  putApiV3ReleaseprofileIdHandler,
  deleteApiV3ReleaseprofileIdHandler,
  postApiV3ReleasePushHandler,
  getApiV3RemotepathmappingHandler,
  postApiV3RemotepathmappingHandler,
  getApiV3RemotepathmappingIdHandler,
  putApiV3RemotepathmappingIdHandler,
  deleteApiV3RemotepathmappingIdHandler,
  getApiV3RenameHandler,
  getApiV3RenameBulkHandler,
  getApiV3RootfolderHandler,
  postApiV3RootfolderHandler,
  getApiV3RootfolderIdHandler,
  deleteApiV3RootfolderIdHandler,
  postApiV3SeasonpassHandler,
  getApiV3SeriesHandler,
  postApiV3SeriesHandler,
  getApiV3SeriesIdHandler,
  putApiV3SeriesIdHandler,
  deleteApiV3SeriesIdHandler,
  putApiV3SeriesEditorHandler,
  deleteApiV3SeriesEditorHandler,
  getApiV3SeriesIdFolderHandler,
  postApiV3SeriesImportHandler,
  getApiV3SeriesLookupHandler,
  getApiV3SystemStatusHandler,
  getApiV3SystemRoutesHandler,
  getApiV3SystemRoutesDuplicateHandler,
  postApiV3SystemShutdownHandler,
  postApiV3SystemRestartHandler,
  getApiV3TagHandler,
  postApiV3TagHandler,
  getApiV3TagIdHandler,
  putApiV3TagIdHandler,
  deleteApiV3TagIdHandler,
  getApiV3TagDetailHandler,
  getApiV3TagDetailIdHandler,
  getApiV3SystemTaskHandler,
  getApiV3SystemTaskIdHandler,
  getApiV3ConfigUiIdHandler,
  putApiV3ConfigUiIdHandler,
  getApiV3ConfigUiHandler,
  getApiV3UpdateHandler,
  getApiV3LogFileUpdateHandler,
  getApiV3LogFileUpdateFilenameHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api',
    getApiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/autotagging',
    getApiV3AutotaggingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/autotagging',
    postApiV3AutotaggingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/autotagging/:id',
    getApiV3AutotaggingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/autotagging/:id',
    putApiV3AutotaggingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/autotagging/:id',
    deleteApiV3AutotaggingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/autotagging/schema',
    getApiV3AutotaggingSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/system/backup',
    getApiV3SystemBackupHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/system/backup/:id',
    deleteApiV3SystemBackupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/system/backup/restore/:id',
    postApiV3SystemBackupRestoreIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/system/backup/restore/upload',
    postApiV3SystemBackupRestoreUploadHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/blocklist',
    getApiV3BlocklistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/blocklist/:id',
    deleteApiV3BlocklistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/blocklist/bulk',
    deleteApiV3BlocklistBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/calendar',
    getApiV3CalendarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/calendar/:id',
    getApiV3CalendarIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/command',
    getApiV3CommandHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/command',
    postApiV3CommandHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/command/:id',
    getApiV3CommandIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/command/:id',
    deleteApiV3CommandIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/customfilter',
    getApiV3CustomfilterHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/customfilter',
    postApiV3CustomfilterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/customfilter/:id',
    getApiV3CustomfilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/customfilter/:id',
    putApiV3CustomfilterIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/customfilter/:id',
    deleteApiV3CustomfilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/customformat',
    getApiV3CustomformatHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/customformat',
    postApiV3CustomformatHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/customformat/:id',
    getApiV3CustomformatIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/customformat/:id',
    putApiV3CustomformatIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/customformat/:id',
    deleteApiV3CustomformatIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/customformat/bulk',
    putApiV3CustomformatBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/customformat/bulk',
    deleteApiV3CustomformatBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/customformat/schema',
    getApiV3CustomformatSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/wanted/cutoff',
    getApiV3WantedCutoffHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/wanted/cutoff/:id',
    getApiV3WantedCutoffIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/delayprofile',
    getApiV3DelayprofileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/delayprofile',
    postApiV3DelayprofileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/delayprofile/:id',
    getApiV3DelayprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/delayprofile/:id',
    putApiV3DelayprofileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/delayprofile/:id',
    deleteApiV3DelayprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/delayprofile/reorder/:id',
    putApiV3DelayprofileReorderIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/diskspace',
    getApiV3DiskspaceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/downloadclient',
    getApiV3DownloadclientHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/downloadclient',
    postApiV3DownloadclientHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/downloadclient/:id',
    getApiV3DownloadclientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/downloadclient/:id',
    putApiV3DownloadclientIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/downloadclient/:id',
    deleteApiV3DownloadclientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/downloadclient/bulk',
    putApiV3DownloadclientBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/downloadclient/bulk',
    deleteApiV3DownloadclientBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/downloadclient/schema',
    getApiV3DownloadclientSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/downloadclient/test',
    postApiV3DownloadclientTestHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/downloadclient/testall',
    postApiV3DownloadclientTestallHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/downloadclient/action/:name',
    postApiV3DownloadclientActionNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/config/downloadclient',
    getApiV3ConfigDownloadclientHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/config/downloadclient/:id',
    getApiV3ConfigDownloadclientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/config/downloadclient/:id',
    putApiV3ConfigDownloadclientIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/episode',
    getApiV3EpisodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/episode/:id',
    getApiV3EpisodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/episode/:id',
    putApiV3EpisodeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/episode/monitor',
    putApiV3EpisodeMonitorHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/episodefile',
    getApiV3EpisodefileHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/episodefile/:id',
    getApiV3EpisodefileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/episodefile/:id',
    putApiV3EpisodefileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/episodefile/:id',
    deleteApiV3EpisodefileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/episodefile/editor',
    putApiV3EpisodefileEditorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/episodefile/bulk',
    putApiV3EpisodefileBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/episodefile/bulk',
    deleteApiV3EpisodefileBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/filesystem',
    getApiV3FilesystemHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/filesystem/type',
    getApiV3FilesystemTypeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/filesystem/mediafiles',
    getApiV3FilesystemMediafilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/health',
    getApiV3HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/history',
    getApiV3HistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/history/since',
    getApiV3HistorySinceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/history/series',
    getApiV3HistorySeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/history/failed/:id',
    postApiV3HistoryFailedIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/config/host',
    getApiV3ConfigHostHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/config/host/:id',
    getApiV3ConfigHostIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/config/host/:id',
    putApiV3ConfigHostIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/importlist',
    getApiV3ImportlistHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/importlist',
    postApiV3ImportlistHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/importlist/:id',
    getApiV3ImportlistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/importlist/:id',
    putApiV3ImportlistIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/importlist/:id',
    deleteApiV3ImportlistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/importlist/bulk',
    putApiV3ImportlistBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/importlist/bulk',
    deleteApiV3ImportlistBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/importlist/schema',
    getApiV3ImportlistSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/importlist/test',
    postApiV3ImportlistTestHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/importlist/testall',
    postApiV3ImportlistTestallHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/importlist/action/:name',
    postApiV3ImportlistActionNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/config/importlist',
    getApiV3ConfigImportlistHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/config/importlist/:id',
    getApiV3ConfigImportlistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/config/importlist/:id',
    putApiV3ConfigImportlistIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/importlistexclusion',
    getApiV3ImportlistexclusionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/importlistexclusion',
    postApiV3ImportlistexclusionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/importlistexclusion/paged',
    getApiV3ImportlistexclusionPagedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/importlistexclusion/:id',
    getApiV3ImportlistexclusionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/importlistexclusion/:id',
    putApiV3ImportlistexclusionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/importlistexclusion/:id',
    deleteApiV3ImportlistexclusionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/importlistexclusion/bulk',
    deleteApiV3ImportlistexclusionBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/indexer',
    getApiV3IndexerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/indexer',
    postApiV3IndexerHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/indexer/:id',
    getApiV3IndexerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/indexer/:id',
    putApiV3IndexerIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/indexer/:id',
    deleteApiV3IndexerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/indexer/bulk',
    putApiV3IndexerBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/indexer/bulk',
    deleteApiV3IndexerBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/indexer/schema',
    getApiV3IndexerSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/indexer/test',
    postApiV3IndexerTestHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/indexer/testall',
    postApiV3IndexerTestallHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/indexer/action/:name',
    postApiV3IndexerActionNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/config/indexer',
    getApiV3ConfigIndexerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/config/indexer/:id',
    getApiV3ConfigIndexerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/config/indexer/:id',
    putApiV3ConfigIndexerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/indexerflag',
    getApiV3IndexerflagHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/language',
    getApiV3LanguageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/language/:id',
    getApiV3LanguageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/languageprofile',
    getApiV3LanguageprofileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/languageprofile',
    postApiV3LanguageprofileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/languageprofile/:id',
    getApiV3LanguageprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/languageprofile/:id',
    putApiV3LanguageprofileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/languageprofile/:id',
    deleteApiV3LanguageprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/languageprofile/schema',
    getApiV3LanguageprofileSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/localization',
    getApiV3LocalizationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/localization/language',
    getApiV3LocalizationLanguageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/localization/:id',
    getApiV3LocalizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/log',
    getApiV3LogHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/log/file',
    getApiV3LogFileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/log/file/:filename',
    getApiV3LogFileFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/manualimport',
    getApiV3ManualimportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/manualimport',
    postApiV3ManualimportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/mediacover/:seriesId/:filename',
    getApiV3MediacoverSeriesIdFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/config/mediamanagement',
    getApiV3ConfigMediamanagementHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/config/mediamanagement/:id',
    getApiV3ConfigMediamanagementIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/config/mediamanagement/:id',
    putApiV3ConfigMediamanagementIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/metadata',
    getApiV3MetadataHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/metadata',
    postApiV3MetadataHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/metadata/:id',
    getApiV3MetadataIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/metadata/:id',
    putApiV3MetadataIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/metadata/:id',
    deleteApiV3MetadataIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/metadata/schema',
    getApiV3MetadataSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/metadata/test',
    postApiV3MetadataTestHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/metadata/testall',
    postApiV3MetadataTestallHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/metadata/action/:name',
    postApiV3MetadataActionNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/wanted/missing',
    getApiV3WantedMissingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/wanted/missing/:id',
    getApiV3WantedMissingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/config/naming',
    getApiV3ConfigNamingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/config/naming/:id',
    getApiV3ConfigNamingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/config/naming/:id',
    putApiV3ConfigNamingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/config/naming/examples',
    getApiV3ConfigNamingExamplesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/notification',
    getApiV3NotificationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/notification',
    postApiV3NotificationHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/notification/:id',
    getApiV3NotificationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/notification/:id',
    putApiV3NotificationIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/notification/:id',
    deleteApiV3NotificationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/notification/schema',
    getApiV3NotificationSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/notification/test',
    postApiV3NotificationTestHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/notification/testall',
    postApiV3NotificationTestallHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/notification/action/:name',
    postApiV3NotificationActionNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/parse',
    getApiV3ParseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/qualitydefinition/:id',
    getApiV3QualitydefinitionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/qualitydefinition/:id',
    putApiV3QualitydefinitionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/qualitydefinition',
    getApiV3QualitydefinitionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/qualitydefinition/update',
    putApiV3QualitydefinitionUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/qualitydefinition/limits',
    getApiV3QualitydefinitionLimitsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/qualityprofile',
    getApiV3QualityprofileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/qualityprofile',
    postApiV3QualityprofileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/qualityprofile/:id',
    getApiV3QualityprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/qualityprofile/:id',
    putApiV3QualityprofileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/qualityprofile/:id',
    deleteApiV3QualityprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/qualityprofile/schema',
    getApiV3QualityprofileSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/queue/:id',
    deleteApiV3QueueIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/queue/bulk',
    deleteApiV3QueueBulkHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/queue',
    getApiV3QueueHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/queue/grab/:id',
    postApiV3QueueGrabIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/queue/grab/bulk',
    postApiV3QueueGrabBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/queue/details',
    getApiV3QueueDetailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/queue/status',
    getApiV3QueueStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/release',
    getApiV3ReleaseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/release',
    postApiV3ReleaseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/releaseprofile',
    getApiV3ReleaseprofileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/releaseprofile',
    postApiV3ReleaseprofileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/releaseprofile/:id',
    getApiV3ReleaseprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/releaseprofile/:id',
    putApiV3ReleaseprofileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/releaseprofile/:id',
    deleteApiV3ReleaseprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/release/push',
    postApiV3ReleasePushHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/remotepathmapping',
    getApiV3RemotepathmappingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/remotepathmapping',
    postApiV3RemotepathmappingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/remotepathmapping/:id',
    getApiV3RemotepathmappingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/remotepathmapping/:id',
    putApiV3RemotepathmappingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/remotepathmapping/:id',
    deleteApiV3RemotepathmappingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/rename',
    getApiV3RenameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/rename/bulk',
    getApiV3RenameBulkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/rootfolder',
    getApiV3RootfolderHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/rootfolder',
    postApiV3RootfolderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/rootfolder/:id',
    getApiV3RootfolderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/rootfolder/:id',
    deleteApiV3RootfolderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/seasonpass',
    postApiV3SeasonpassHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/series',
    getApiV3SeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/series',
    postApiV3SeriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/series/:id',
    getApiV3SeriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/series/:id',
    putApiV3SeriesIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/series/:id',
    deleteApiV3SeriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/series/editor',
    putApiV3SeriesEditorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/series/editor',
    deleteApiV3SeriesEditorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/series/:id/folder',
    getApiV3SeriesIdFolderHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/series/import',
    postApiV3SeriesImportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/series/lookup',
    getApiV3SeriesLookupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/system/status',
    getApiV3SystemStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/system/routes',
    getApiV3SystemRoutesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/system/routes/duplicate',
    getApiV3SystemRoutesDuplicateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/system/shutdown',
    postApiV3SystemShutdownHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/system/restart',
    postApiV3SystemRestartHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/tag',
    getApiV3TagHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/tag',
    postApiV3TagHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/tag/:id',
    getApiV3TagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/tag/:id',
    putApiV3TagIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/tag/:id',
    deleteApiV3TagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/tag/detail',
    getApiV3TagDetailHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/tag/detail/:id',
    getApiV3TagDetailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/system/task',
    getApiV3SystemTaskHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/system/task/:id',
    getApiV3SystemTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/config/ui/:id',
    getApiV3ConfigUiIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/config/ui/:id',
    putApiV3ConfigUiIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/config/ui',
    getApiV3ConfigUiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/update',
    getApiV3UpdateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/log/file/update',
    getApiV3LogFileUpdateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/log/file/update/:filename',
    getApiV3LogFileUpdateFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
