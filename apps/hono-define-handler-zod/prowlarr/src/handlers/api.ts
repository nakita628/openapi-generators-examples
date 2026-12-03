import { Hono } from 'hono'
import {
  getApiHandler,
  getApiV1ApplicationsIdHandler,
  putApiV1ApplicationsIdHandler,
  deleteApiV1ApplicationsIdHandler,
  getApiV1ApplicationsHandler,
  postApiV1ApplicationsHandler,
  putApiV1ApplicationsBulkHandler,
  deleteApiV1ApplicationsBulkHandler,
  getApiV1ApplicationsSchemaHandler,
  postApiV1ApplicationsTestHandler,
  postApiV1ApplicationsTestallHandler,
  postApiV1ApplicationsActionNameHandler,
  getApiV1AppprofileHandler,
  postApiV1AppprofileHandler,
  getApiV1AppprofileIdHandler,
  putApiV1AppprofileIdHandler,
  deleteApiV1AppprofileIdHandler,
  getApiV1AppprofileSchemaHandler,
  getApiV1SystemBackupHandler,
  deleteApiV1SystemBackupIdHandler,
  postApiV1SystemBackupRestoreIdHandler,
  postApiV1SystemBackupRestoreUploadHandler,
  getApiV1CommandIdHandler,
  deleteApiV1CommandIdHandler,
  getApiV1CommandHandler,
  postApiV1CommandHandler,
  getApiV1CustomfilterIdHandler,
  putApiV1CustomfilterIdHandler,
  deleteApiV1CustomfilterIdHandler,
  getApiV1CustomfilterHandler,
  postApiV1CustomfilterHandler,
  getApiV1ConfigDevelopmentIdHandler,
  putApiV1ConfigDevelopmentIdHandler,
  getApiV1ConfigDevelopmentHandler,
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
  getApiV1HealthHandler,
  getApiV1HistoryHandler,
  getApiV1HistorySinceHandler,
  getApiV1HistoryIndexerHandler,
  getApiV1ConfigHostIdHandler,
  putApiV1ConfigHostIdHandler,
  getApiV1ConfigHostHandler,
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
  getApiV1IndexerCategoriesHandler,
  getApiV1IndexerproxyIdHandler,
  putApiV1IndexerproxyIdHandler,
  deleteApiV1IndexerproxyIdHandler,
  getApiV1IndexerproxyHandler,
  postApiV1IndexerproxyHandler,
  getApiV1IndexerproxySchemaHandler,
  postApiV1IndexerproxyTestHandler,
  postApiV1IndexerproxyTestallHandler,
  postApiV1IndexerproxyActionNameHandler,
  getApiV1IndexerstatsHandler,
  getApiV1IndexerstatusHandler,
  getApiV1LocalizationHandler,
  getApiV1LocalizationOptionsHandler,
  getApiV1LogHandler,
  getApiV1LogFileHandler,
  getApiV1LogFileFilenameHandler,
  getApiV1IndexerIdNewznabHandler,
  getApiV1IndexerIdDownloadHandler,
  getApiV1NotificationIdHandler,
  putApiV1NotificationIdHandler,
  deleteApiV1NotificationIdHandler,
  getApiV1NotificationHandler,
  postApiV1NotificationHandler,
  getApiV1NotificationSchemaHandler,
  postApiV1NotificationTestHandler,
  postApiV1NotificationTestallHandler,
  postApiV1NotificationActionNameHandler,
  getApiV1SearchHandler,
  postApiV1SearchHandler,
  postApiV1SearchBulkHandler,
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
  getApiV1ConfigUiIdHandler,
  putApiV1ConfigUiIdHandler,
  getApiV1ConfigUiHandler,
  getApiV1UpdateHandler,
  getApiV1LogFileUpdateHandler,
  getApiV1LogFileUpdateFilenameHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api',
    getApiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/applications/:id',
    getApiV1ApplicationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/applications/:id',
    putApiV1ApplicationsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/applications/:id',
    deleteApiV1ApplicationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/applications',
    getApiV1ApplicationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/applications',
    postApiV1ApplicationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/applications/bulk',
    putApiV1ApplicationsBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/applications/bulk',
    deleteApiV1ApplicationsBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/applications/schema',
    getApiV1ApplicationsSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/applications/test',
    postApiV1ApplicationsTestHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/applications/testall',
    postApiV1ApplicationsTestallHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/applications/action/:name',
    postApiV1ApplicationsActionNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/appprofile',
    getApiV1AppprofileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/appprofile',
    postApiV1AppprofileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/appprofile/:id',
    getApiV1AppprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/appprofile/:id',
    putApiV1AppprofileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/appprofile/:id',
    deleteApiV1AppprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/appprofile/schema',
    getApiV1AppprofileSchemaHandler(async (c) => { throw new Error('Not implemented') }),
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
    '/api/v1/config/development/:id',
    getApiV1ConfigDevelopmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/config/development/:id',
    putApiV1ConfigDevelopmentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config/development',
    getApiV1ConfigDevelopmentHandler(async (c) => { throw new Error('Not implemented') }),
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
    '/api/v1/history/indexer',
    getApiV1HistoryIndexerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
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
    '/api/v1/indexer/categories',
    getApiV1IndexerCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/indexerproxy/:id',
    getApiV1IndexerproxyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/indexerproxy/:id',
    putApiV1IndexerproxyIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/indexerproxy/:id',
    deleteApiV1IndexerproxyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/indexerproxy',
    getApiV1IndexerproxyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/indexerproxy',
    postApiV1IndexerproxyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/indexerproxy/schema',
    getApiV1IndexerproxySchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/indexerproxy/test',
    postApiV1IndexerproxyTestHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/indexerproxy/testall',
    postApiV1IndexerproxyTestallHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/indexerproxy/action/:name',
    postApiV1IndexerproxyActionNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/indexerstats',
    getApiV1IndexerstatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/indexerstatus',
    getApiV1IndexerstatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/localization',
    getApiV1LocalizationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/localization/options',
    getApiV1LocalizationOptionsHandler(async (c) => { throw new Error('Not implemented') }),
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
    '/api/v1/indexer/:id/newznab',
    getApiV1IndexerIdNewznabHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/indexer/:id/download',
    getApiV1IndexerIdDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
    '/api/v1/search',
    getApiV1SearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/search',
    postApiV1SearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/search/bulk',
    postApiV1SearchBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
