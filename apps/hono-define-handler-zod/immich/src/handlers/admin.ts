import { Hono } from 'hono'
import {
  postAdminAuthUnlinkAllHandler,
  getAdminConfigHandler,
  putAdminConfigHandler,
  getAdminConfigDefaultsHandler,
  getAdminConfigStorageTemplateHandler,
  postAdminConfigStorageTemplatePreviewHandler,
  getAdminDatabaseBackupsHandler,
  deleteAdminDatabaseBackupsHandler,
  postAdminDatabaseBackupsStartRestoreHandler,
  postAdminDatabaseBackupsUploadHandler,
  getAdminDatabaseBackupsFilenameHandler,
  getAdminIntegrityReportHandler,
  deleteAdminIntegrityReportIdHandler,
  getAdminIntegrityReportIdFileHandler,
  getAdminIntegrityReportTypeCsvHandler,
  getAdminIntegritySummaryHandler,
  postAdminMaintenanceHandler,
  getAdminMaintenanceDetectInstallHandler,
  postAdminMaintenanceLoginHandler,
  getAdminMaintenanceStatusHandler,
  postAdminNotificationsHandler,
  postAdminNotificationsTemplatesNameHandler,
  postAdminNotificationsTemplatesNamePreviewHandler,
  postAdminNotificationsTestEmailHandler,
  getAdminUsersHandler,
  postAdminUsersHandler,
  getAdminUsersIdHandler,
  putAdminUsersIdHandler,
  deleteAdminUsersIdHandler,
  getAdminUsersIdCalendarHeatmapHandler,
  getAdminUsersIdPreferencesHandler,
  putAdminUsersIdPreferencesHandler,
  postAdminUsersIdRestoreHandler,
  getAdminUsersIdSessionsHandler,
  getAdminUsersIdStatisticsHandler,
} from '../routes'

export const adminHandler = new Hono()
  .post(
    '/admin/auth/unlink-all',
    postAdminAuthUnlinkAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/config',
    getAdminConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/config',
    putAdminConfigHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/config/defaults',
    getAdminConfigDefaultsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/config/storage-template',
    getAdminConfigStorageTemplateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/storage-template/preview',
    postAdminConfigStorageTemplatePreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/database-backups',
    getAdminDatabaseBackupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/database-backups',
    deleteAdminDatabaseBackupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/database-backups/start-restore',
    postAdminDatabaseBackupsStartRestoreHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/database-backups/upload',
    postAdminDatabaseBackupsUploadHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/database-backups/:filename',
    getAdminDatabaseBackupsFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/integrity/report',
    getAdminIntegrityReportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/integrity/report/:id',
    deleteAdminIntegrityReportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/integrity/report/:id/file',
    getAdminIntegrityReportIdFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/integrity/report/:type/csv',
    getAdminIntegrityReportTypeCsvHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/integrity/summary',
    getAdminIntegritySummaryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/maintenance',
    postAdminMaintenanceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/maintenance/detect-install',
    getAdminMaintenanceDetectInstallHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/maintenance/login',
    postAdminMaintenanceLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/maintenance/status',
    getAdminMaintenanceStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/notifications',
    postAdminNotificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/notifications/templates/:name',
    postAdminNotificationsTemplatesNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/notifications/templates/:name/preview',
    postAdminNotificationsTemplatesNamePreviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/notifications/test-email',
    postAdminNotificationsTestEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users',
    getAdminUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/users',
    postAdminUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users/:id',
    getAdminUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/users/:id',
    putAdminUsersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/users/:id',
    deleteAdminUsersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users/:id/calendar-heatmap',
    getAdminUsersIdCalendarHeatmapHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users/:id/preferences',
    getAdminUsersIdPreferencesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/users/:id/preferences',
    putAdminUsersIdPreferencesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/users/:id/restore',
    postAdminUsersIdRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users/:id/sessions',
    getAdminUsersIdSessionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users/:id/statistics',
    getAdminUsersIdStatisticsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
