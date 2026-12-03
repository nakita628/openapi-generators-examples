import { Hono } from 'hono'
import {
  getKGuestGuestSpaceIdV1AppJsonHandler,
  getKGuestGuestSpaceIdV1AppAclJsonHandler,
  putKGuestGuestSpaceIdV1AppAclJsonHandler,
  getKGuestGuestSpaceIdV1AppActionsJsonHandler,
  getKGuestGuestSpaceIdV1AppAdminNotesJsonHandler,
  getKGuestGuestSpaceIdV1AppCustomizeJsonHandler,
  getKGuestGuestSpaceIdV1AppFormFieldsJsonHandler,
  getKGuestGuestSpaceIdV1AppFormLayoutJsonHandler,
  postKGuestGuestSpaceIdV1AppMoveJsonHandler,
  getKGuestGuestSpaceIdV1AppNotificationsGeneralJsonHandler,
  getKGuestGuestSpaceIdV1AppNotificationsPerRecordJsonHandler,
  getKGuestGuestSpaceIdV1AppNotificationsReminderJsonHandler,
  getKGuestGuestSpaceIdV1AppPluginsJsonHandler,
  getKGuestGuestSpaceIdV1AppReportsJsonHandler,
  getKGuestGuestSpaceIdV1AppSettingsJsonHandler,
  getKGuestGuestSpaceIdV1AppStatusJsonHandler,
  getKGuestGuestSpaceIdV1AppViewsJsonHandler,
  getKGuestGuestSpaceIdV1AppsJsonHandler,
  getKGuestGuestSpaceIdV1AppsStatisticsJsonHandler,
  postKGuestGuestSpaceIdV1BulkRequestJsonHandler,
  getKGuestGuestSpaceIdV1FieldAclJsonHandler,
  putKGuestGuestSpaceIdV1FieldAclJsonHandler,
  getKGuestGuestSpaceIdV1FileJsonHandler,
  postKGuestGuestSpaceIdV1FileJsonHandler,
  getKGuestGuestSpaceIdV1FormJsonHandler,
  postKGuestGuestSpaceIdV1GuestsJsonHandler,
  deleteKGuestGuestSpaceIdV1GuestsJsonHandler,
  putKGuestGuestSpaceIdV1PluginJsonHandler,
  postKGuestGuestSpaceIdV1PluginJsonHandler,
  deleteKGuestGuestSpaceIdV1PluginJsonHandler,
  getKGuestGuestSpaceIdV1PluginAppsJsonHandler,
  getKGuestGuestSpaceIdV1PluginsJsonHandler,
  getKGuestGuestSpaceIdV1PluginsRequiredJsonHandler,
  postKGuestGuestSpaceIdV1PreviewAppJsonHandler,
  getKGuestGuestSpaceIdV1PreviewAppAclJsonHandler,
  putKGuestGuestSpaceIdV1PreviewAppAclJsonHandler,
  getKGuestGuestSpaceIdV1PreviewAppActionsJsonHandler,
  putKGuestGuestSpaceIdV1PreviewAppActionsJsonHandler,
  getKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonHandler,
  putKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonHandler,
  getKGuestGuestSpaceIdV1PreviewAppCustomizeJsonHandler,
  putKGuestGuestSpaceIdV1PreviewAppCustomizeJsonHandler,
  getKGuestGuestSpaceIdV1PreviewAppDeployJsonHandler,
  postKGuestGuestSpaceIdV1PreviewAppDeployJsonHandler,
  getKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonHandler,
  putKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonHandler,
  postKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonHandler,
  deleteKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonHandler,
  getKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonHandler,
  putKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonHandler,
  getKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonHandler,
  putKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonHandler,
  getKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonHandler,
  putKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonHandler,
  getKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonHandler,
  putKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonHandler,
  getKGuestGuestSpaceIdV1PreviewAppPluginsJsonHandler,
  postKGuestGuestSpaceIdV1PreviewAppPluginsJsonHandler,
  getKGuestGuestSpaceIdV1PreviewAppReportsJsonHandler,
  putKGuestGuestSpaceIdV1PreviewAppReportsJsonHandler,
  getKGuestGuestSpaceIdV1PreviewAppSettingsJsonHandler,
  putKGuestGuestSpaceIdV1PreviewAppSettingsJsonHandler,
  getKGuestGuestSpaceIdV1PreviewAppStatusJsonHandler,
  putKGuestGuestSpaceIdV1PreviewAppStatusJsonHandler,
  getKGuestGuestSpaceIdV1PreviewAppViewsJsonHandler,
  putKGuestGuestSpaceIdV1PreviewAppViewsJsonHandler,
  getKGuestGuestSpaceIdV1PreviewFieldAclJsonHandler,
  putKGuestGuestSpaceIdV1PreviewFieldAclJsonHandler,
  getKGuestGuestSpaceIdV1PreviewFormJsonHandler,
  getKGuestGuestSpaceIdV1PreviewRecordAclJsonHandler,
  putKGuestGuestSpaceIdV1PreviewRecordAclJsonHandler,
  getKGuestGuestSpaceIdV1RecordJsonHandler,
  putKGuestGuestSpaceIdV1RecordJsonHandler,
  postKGuestGuestSpaceIdV1RecordJsonHandler,
  getKGuestGuestSpaceIdV1RecordAclJsonHandler,
  putKGuestGuestSpaceIdV1RecordAclJsonHandler,
  putKGuestGuestSpaceIdV1RecordAssigneesJsonHandler,
  postKGuestGuestSpaceIdV1RecordCommentJsonHandler,
  deleteKGuestGuestSpaceIdV1RecordCommentJsonHandler,
  getKGuestGuestSpaceIdV1RecordCommentsJsonHandler,
  putKGuestGuestSpaceIdV1RecordStatusJsonHandler,
  getKGuestGuestSpaceIdV1RecordsJsonHandler,
  putKGuestGuestSpaceIdV1RecordsJsonHandler,
  postKGuestGuestSpaceIdV1RecordsJsonHandler,
  deleteKGuestGuestSpaceIdV1RecordsJsonHandler,
  getKGuestGuestSpaceIdV1RecordsAclEvaluateJsonHandler,
  getKGuestGuestSpaceIdV1RecordsCursorJsonHandler,
  postKGuestGuestSpaceIdV1RecordsCursorJsonHandler,
  deleteKGuestGuestSpaceIdV1RecordsCursorJsonHandler,
  putKGuestGuestSpaceIdV1RecordsStatusJsonHandler,
  postKGuestGuestSpaceIdV1SearchJsonHandler,
  getKGuestGuestSpaceIdV1SpaceJsonHandler,
  putKGuestGuestSpaceIdV1SpaceJsonHandler,
  deleteKGuestGuestSpaceIdV1SpaceJsonHandler,
  putKGuestGuestSpaceIdV1SpaceBodyJsonHandler,
  putKGuestGuestSpaceIdV1SpaceGuestsJsonHandler,
  getKGuestGuestSpaceIdV1SpaceMembersJsonHandler,
  putKGuestGuestSpaceIdV1SpaceMembersJsonHandler,
  putKGuestGuestSpaceIdV1SpaceThreadJsonHandler,
  postKGuestGuestSpaceIdV1SpaceThreadJsonHandler,
  postKGuestGuestSpaceIdV1SpaceThreadCommentJsonHandler,
  getKGuestGuestSpaceIdV1SpacesStatisticsJsonHandler,
  postKGuestGuestSpaceIdV1TemplateSpaceJsonHandler,
  postKGuestV1SearchJsonHandler,
  getKV1AppJsonHandler,
  getKV1AppAclJsonHandler,
  putKV1AppAclJsonHandler,
  getKV1AppActionsJsonHandler,
  getKV1AppAdminNotesJsonHandler,
  getKV1AppCustomizeJsonHandler,
  getKV1AppFormFieldsJsonHandler,
  getKV1AppFormLayoutJsonHandler,
  postKV1AppMoveJsonHandler,
  getKV1AppNotificationsGeneralJsonHandler,
  getKV1AppNotificationsPerRecordJsonHandler,
  getKV1AppNotificationsReminderJsonHandler,
  getKV1AppPluginsJsonHandler,
  getKV1AppReportsJsonHandler,
  getKV1AppSettingsJsonHandler,
  getKV1AppStatusJsonHandler,
  getKV1AppViewsJsonHandler,
  getKV1AppsJsonHandler,
  getKV1AppsStatisticsJsonHandler,
  postKV1BulkRequestJsonHandler,
  getKV1FieldAclJsonHandler,
  putKV1FieldAclJsonHandler,
  getKV1FileJsonHandler,
  postKV1FileJsonHandler,
  getKV1FormJsonHandler,
  postKV1GuestsJsonHandler,
  deleteKV1GuestsJsonHandler,
  putKV1PluginJsonHandler,
  postKV1PluginJsonHandler,
  deleteKV1PluginJsonHandler,
  getKV1PluginAppsJsonHandler,
  getKV1PluginsJsonHandler,
  getKV1PluginsRequiredJsonHandler,
  postKV1PreviewAppJsonHandler,
  getKV1PreviewAppAclJsonHandler,
  putKV1PreviewAppAclJsonHandler,
  getKV1PreviewAppActionsJsonHandler,
  putKV1PreviewAppActionsJsonHandler,
  getKV1PreviewAppAdminNotesJsonHandler,
  putKV1PreviewAppAdminNotesJsonHandler,
  getKV1PreviewAppCustomizeJsonHandler,
  putKV1PreviewAppCustomizeJsonHandler,
  getKV1PreviewAppDeployJsonHandler,
  postKV1PreviewAppDeployJsonHandler,
  getKV1PreviewAppFormFieldsJsonHandler,
  putKV1PreviewAppFormFieldsJsonHandler,
  postKV1PreviewAppFormFieldsJsonHandler,
  deleteKV1PreviewAppFormFieldsJsonHandler,
  getKV1PreviewAppFormLayoutJsonHandler,
  putKV1PreviewAppFormLayoutJsonHandler,
  getKV1PreviewAppNotificationsGeneralJsonHandler,
  putKV1PreviewAppNotificationsGeneralJsonHandler,
  getKV1PreviewAppNotificationsPerRecordJsonHandler,
  putKV1PreviewAppNotificationsPerRecordJsonHandler,
  getKV1PreviewAppNotificationsReminderJsonHandler,
  putKV1PreviewAppNotificationsReminderJsonHandler,
  getKV1PreviewAppPluginsJsonHandler,
  postKV1PreviewAppPluginsJsonHandler,
  getKV1PreviewAppReportsJsonHandler,
  putKV1PreviewAppReportsJsonHandler,
  getKV1PreviewAppSettingsJsonHandler,
  putKV1PreviewAppSettingsJsonHandler,
  getKV1PreviewAppStatusJsonHandler,
  putKV1PreviewAppStatusJsonHandler,
  getKV1PreviewAppViewsJsonHandler,
  putKV1PreviewAppViewsJsonHandler,
  getKV1PreviewFieldAclJsonHandler,
  putKV1PreviewFieldAclJsonHandler,
  getKV1PreviewFormJsonHandler,
  getKV1PreviewRecordAclJsonHandler,
  putKV1PreviewRecordAclJsonHandler,
  getKV1RecordJsonHandler,
  putKV1RecordJsonHandler,
  postKV1RecordJsonHandler,
  getKV1RecordAclJsonHandler,
  putKV1RecordAclJsonHandler,
  putKV1RecordAssigneesJsonHandler,
  postKV1RecordAsyncTokenJsonHandler,
  postKV1RecordCommentJsonHandler,
  deleteKV1RecordCommentJsonHandler,
  getKV1RecordCommentsJsonHandler,
  putKV1RecordStatusJsonHandler,
  getKV1RecordsJsonHandler,
  putKV1RecordsJsonHandler,
  postKV1RecordsJsonHandler,
  deleteKV1RecordsJsonHandler,
  getKV1RecordsAclEvaluateJsonHandler,
  getKV1RecordsCursorJsonHandler,
  postKV1RecordsCursorJsonHandler,
  deleteKV1RecordsCursorJsonHandler,
  putKV1RecordsStatusJsonHandler,
  postKV1SearchJsonHandler,
  getKV1SpaceJsonHandler,
  putKV1SpaceJsonHandler,
  deleteKV1SpaceJsonHandler,
  putKV1SpaceBodyJsonHandler,
  getKV1SpaceMembersJsonHandler,
  putKV1SpaceMembersJsonHandler,
  putKV1SpaceThreadJsonHandler,
  postKV1SpaceThreadJsonHandler,
  postKV1SpaceThreadCommentJsonHandler,
  getKV1SpacesStatisticsJsonHandler,
  postKV1TemplateSpaceJsonHandler,
} from '../routes'

export const kHandler = new Hono()
  .get(
    '/k/guest/:guestSpaceId/v1/app.json',
    getKGuestGuestSpaceIdV1AppJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/acl.json',
    getKGuestGuestSpaceIdV1AppAclJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/app/acl.json',
    putKGuestGuestSpaceIdV1AppAclJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/actions.json',
    getKGuestGuestSpaceIdV1AppActionsJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/adminNotes.json',
    getKGuestGuestSpaceIdV1AppAdminNotesJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/customize.json',
    getKGuestGuestSpaceIdV1AppCustomizeJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/form/fields.json',
    getKGuestGuestSpaceIdV1AppFormFieldsJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/form/layout.json',
    getKGuestGuestSpaceIdV1AppFormLayoutJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/guest/:guestSpaceId/v1/app/move.json',
    postKGuestGuestSpaceIdV1AppMoveJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/notifications/general.json',
    getKGuestGuestSpaceIdV1AppNotificationsGeneralJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/notifications/perRecord.json',
    getKGuestGuestSpaceIdV1AppNotificationsPerRecordJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/notifications/reminder.json',
    getKGuestGuestSpaceIdV1AppNotificationsReminderJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/plugins.json',
    getKGuestGuestSpaceIdV1AppPluginsJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/reports.json',
    getKGuestGuestSpaceIdV1AppReportsJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/settings.json',
    getKGuestGuestSpaceIdV1AppSettingsJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/status.json',
    getKGuestGuestSpaceIdV1AppStatusJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/views.json',
    getKGuestGuestSpaceIdV1AppViewsJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/apps.json',
    getKGuestGuestSpaceIdV1AppsJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/apps/statistics.json',
    getKGuestGuestSpaceIdV1AppsStatisticsJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/guest/:guestSpaceId/v1/bulkRequest.json',
    postKGuestGuestSpaceIdV1BulkRequestJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/field/acl.json',
    getKGuestGuestSpaceIdV1FieldAclJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/field/acl.json',
    putKGuestGuestSpaceIdV1FieldAclJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/file.json',
    getKGuestGuestSpaceIdV1FileJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/guest/:guestSpaceId/v1/file.json',
    postKGuestGuestSpaceIdV1FileJsonHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/form.json',
    getKGuestGuestSpaceIdV1FormJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/guest/:guestSpaceId/v1/guests.json',
    postKGuestGuestSpaceIdV1GuestsJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/guests.json',
    deleteKGuestGuestSpaceIdV1GuestsJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/plugin.json',
    putKGuestGuestSpaceIdV1PluginJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/guest/:guestSpaceId/v1/plugin.json',
    postKGuestGuestSpaceIdV1PluginJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/plugin.json',
    deleteKGuestGuestSpaceIdV1PluginJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/plugin/apps.json',
    getKGuestGuestSpaceIdV1PluginAppsJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/plugins.json',
    getKGuestGuestSpaceIdV1PluginsJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/plugins/required.json',
    getKGuestGuestSpaceIdV1PluginsRequiredJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/guest/:guestSpaceId/v1/preview/app.json',
    postKGuestGuestSpaceIdV1PreviewAppJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/acl.json',
    getKGuestGuestSpaceIdV1PreviewAppAclJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/acl.json',
    putKGuestGuestSpaceIdV1PreviewAppAclJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/actions.json',
    getKGuestGuestSpaceIdV1PreviewAppActionsJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/actions.json',
    putKGuestGuestSpaceIdV1PreviewAppActionsJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/adminNotes.json',
    getKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/adminNotes.json',
    putKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/customize.json',
    getKGuestGuestSpaceIdV1PreviewAppCustomizeJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/customize.json',
    putKGuestGuestSpaceIdV1PreviewAppCustomizeJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/deploy.json',
    getKGuestGuestSpaceIdV1PreviewAppDeployJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/guest/:guestSpaceId/v1/preview/app/deploy.json',
    postKGuestGuestSpaceIdV1PreviewAppDeployJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/form/fields.json',
    getKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/form/fields.json',
    putKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/guest/:guestSpaceId/v1/preview/app/form/fields.json',
    postKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/preview/app/form/fields.json',
    deleteKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/form/layout.json',
    getKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/form/layout.json',
    putKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/general.json',
    getKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/general.json',
    putKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/perRecord.json',
    getKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/perRecord.json',
    putKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/reminder.json',
    getKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/reminder.json',
    putKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/plugins.json',
    getKGuestGuestSpaceIdV1PreviewAppPluginsJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/guest/:guestSpaceId/v1/preview/app/plugins.json',
    postKGuestGuestSpaceIdV1PreviewAppPluginsJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/reports.json',
    getKGuestGuestSpaceIdV1PreviewAppReportsJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/reports.json',
    putKGuestGuestSpaceIdV1PreviewAppReportsJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/settings.json',
    getKGuestGuestSpaceIdV1PreviewAppSettingsJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/settings.json',
    putKGuestGuestSpaceIdV1PreviewAppSettingsJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/status.json',
    getKGuestGuestSpaceIdV1PreviewAppStatusJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/status.json',
    putKGuestGuestSpaceIdV1PreviewAppStatusJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/views.json',
    getKGuestGuestSpaceIdV1PreviewAppViewsJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/views.json',
    putKGuestGuestSpaceIdV1PreviewAppViewsJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/field/acl.json',
    getKGuestGuestSpaceIdV1PreviewFieldAclJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/field/acl.json',
    putKGuestGuestSpaceIdV1PreviewFieldAclJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/form.json',
    getKGuestGuestSpaceIdV1PreviewFormJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/record/acl.json',
    getKGuestGuestSpaceIdV1PreviewRecordAclJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/record/acl.json',
    putKGuestGuestSpaceIdV1PreviewRecordAclJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/record.json',
    getKGuestGuestSpaceIdV1RecordJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/record.json',
    putKGuestGuestSpaceIdV1RecordJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/guest/:guestSpaceId/v1/record.json',
    postKGuestGuestSpaceIdV1RecordJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/record/acl.json',
    getKGuestGuestSpaceIdV1RecordAclJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/record/acl.json',
    putKGuestGuestSpaceIdV1RecordAclJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/record/assignees.json',
    putKGuestGuestSpaceIdV1RecordAssigneesJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/guest/:guestSpaceId/v1/record/comment.json',
    postKGuestGuestSpaceIdV1RecordCommentJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/record/comment.json',
    deleteKGuestGuestSpaceIdV1RecordCommentJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/record/comments.json',
    getKGuestGuestSpaceIdV1RecordCommentsJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/record/status.json',
    putKGuestGuestSpaceIdV1RecordStatusJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/records.json',
    getKGuestGuestSpaceIdV1RecordsJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/records.json',
    putKGuestGuestSpaceIdV1RecordsJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/guest/:guestSpaceId/v1/records.json',
    postKGuestGuestSpaceIdV1RecordsJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/records.json',
    deleteKGuestGuestSpaceIdV1RecordsJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/records/acl/evaluate.json',
    getKGuestGuestSpaceIdV1RecordsAclEvaluateJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/records/cursor.json',
    getKGuestGuestSpaceIdV1RecordsCursorJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/guest/:guestSpaceId/v1/records/cursor.json',
    postKGuestGuestSpaceIdV1RecordsCursorJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/records/cursor.json',
    deleteKGuestGuestSpaceIdV1RecordsCursorJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/records/status.json',
    putKGuestGuestSpaceIdV1RecordsStatusJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/guest/:guestSpaceId/v1/search.json',
    postKGuestGuestSpaceIdV1SearchJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/space.json',
    getKGuestGuestSpaceIdV1SpaceJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/space.json',
    putKGuestGuestSpaceIdV1SpaceJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/space.json',
    deleteKGuestGuestSpaceIdV1SpaceJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/space/body.json',
    putKGuestGuestSpaceIdV1SpaceBodyJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/space/guests.json',
    putKGuestGuestSpaceIdV1SpaceGuestsJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/space/members.json',
    getKGuestGuestSpaceIdV1SpaceMembersJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/space/members.json',
    putKGuestGuestSpaceIdV1SpaceMembersJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/guest/:guestSpaceId/v1/space/thread.json',
    putKGuestGuestSpaceIdV1SpaceThreadJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/guest/:guestSpaceId/v1/space/thread.json',
    postKGuestGuestSpaceIdV1SpaceThreadJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/guest/:guestSpaceId/v1/space/thread/comment.json',
    postKGuestGuestSpaceIdV1SpaceThreadCommentJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/guest/:guestSpaceId/v1/spaces/statistics.json',
    getKGuestGuestSpaceIdV1SpacesStatisticsJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/guest/:guestSpaceId/v1/template/space.json',
    postKGuestGuestSpaceIdV1TemplateSpaceJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/guest/v1/search.json',
    postKGuestV1SearchJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/app.json',
    getKV1AppJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/app/acl.json',
    getKV1AppAclJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/app/acl.json',
    putKV1AppAclJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/app/actions.json',
    getKV1AppActionsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/app/adminNotes.json',
    getKV1AppAdminNotesJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/app/customize.json',
    getKV1AppCustomizeJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/app/form/fields.json',
    getKV1AppFormFieldsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/app/form/layout.json',
    getKV1AppFormLayoutJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/v1/app/move.json',
    postKV1AppMoveJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/app/notifications/general.json',
    getKV1AppNotificationsGeneralJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/app/notifications/perRecord.json',
    getKV1AppNotificationsPerRecordJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/app/notifications/reminder.json',
    getKV1AppNotificationsReminderJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/app/plugins.json',
    getKV1AppPluginsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/app/reports.json',
    getKV1AppReportsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/app/settings.json',
    getKV1AppSettingsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/app/status.json',
    getKV1AppStatusJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/app/views.json',
    getKV1AppViewsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/apps.json',
    getKV1AppsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/apps/statistics.json',
    getKV1AppsStatisticsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/v1/bulkRequest.json',
    postKV1BulkRequestJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/field/acl.json',
    getKV1FieldAclJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/field/acl.json',
    putKV1FieldAclJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/file.json',
    getKV1FileJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/v1/file.json',
    postKV1FileJsonHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/form.json',
    getKV1FormJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/v1/guests.json',
    postKV1GuestsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/k/v1/guests.json',
    deleteKV1GuestsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/plugin.json',
    putKV1PluginJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/v1/plugin.json',
    postKV1PluginJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/k/v1/plugin.json',
    deleteKV1PluginJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/plugin/apps.json',
    getKV1PluginAppsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/plugins.json',
    getKV1PluginsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/plugins/required.json',
    getKV1PluginsRequiredJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/v1/preview/app.json',
    postKV1PreviewAppJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/preview/app/acl.json',
    getKV1PreviewAppAclJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/preview/app/acl.json',
    putKV1PreviewAppAclJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/preview/app/actions.json',
    getKV1PreviewAppActionsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/preview/app/actions.json',
    putKV1PreviewAppActionsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/preview/app/adminNotes.json',
    getKV1PreviewAppAdminNotesJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/preview/app/adminNotes.json',
    putKV1PreviewAppAdminNotesJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/preview/app/customize.json',
    getKV1PreviewAppCustomizeJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/preview/app/customize.json',
    putKV1PreviewAppCustomizeJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/preview/app/deploy.json',
    getKV1PreviewAppDeployJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/v1/preview/app/deploy.json',
    postKV1PreviewAppDeployJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/preview/app/form/fields.json',
    getKV1PreviewAppFormFieldsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/preview/app/form/fields.json',
    putKV1PreviewAppFormFieldsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/v1/preview/app/form/fields.json',
    postKV1PreviewAppFormFieldsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/k/v1/preview/app/form/fields.json',
    deleteKV1PreviewAppFormFieldsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/preview/app/form/layout.json',
    getKV1PreviewAppFormLayoutJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/preview/app/form/layout.json',
    putKV1PreviewAppFormLayoutJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/preview/app/notifications/general.json',
    getKV1PreviewAppNotificationsGeneralJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/preview/app/notifications/general.json',
    putKV1PreviewAppNotificationsGeneralJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/preview/app/notifications/perRecord.json',
    getKV1PreviewAppNotificationsPerRecordJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/preview/app/notifications/perRecord.json',
    putKV1PreviewAppNotificationsPerRecordJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/preview/app/notifications/reminder.json',
    getKV1PreviewAppNotificationsReminderJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/preview/app/notifications/reminder.json',
    putKV1PreviewAppNotificationsReminderJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/preview/app/plugins.json',
    getKV1PreviewAppPluginsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/v1/preview/app/plugins.json',
    postKV1PreviewAppPluginsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/preview/app/reports.json',
    getKV1PreviewAppReportsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/preview/app/reports.json',
    putKV1PreviewAppReportsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/preview/app/settings.json',
    getKV1PreviewAppSettingsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/preview/app/settings.json',
    putKV1PreviewAppSettingsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/preview/app/status.json',
    getKV1PreviewAppStatusJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/preview/app/status.json',
    putKV1PreviewAppStatusJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/preview/app/views.json',
    getKV1PreviewAppViewsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/preview/app/views.json',
    putKV1PreviewAppViewsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/preview/field/acl.json',
    getKV1PreviewFieldAclJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/preview/field/acl.json',
    putKV1PreviewFieldAclJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/preview/form.json',
    getKV1PreviewFormJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/preview/record/acl.json',
    getKV1PreviewRecordAclJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/preview/record/acl.json',
    putKV1PreviewRecordAclJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/record.json',
    getKV1RecordJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/record.json',
    putKV1RecordJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/v1/record.json',
    postKV1RecordJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/record/acl.json',
    getKV1RecordAclJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/record/acl.json',
    putKV1RecordAclJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/record/assignees.json',
    putKV1RecordAssigneesJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/v1/record/async/token.json',
    postKV1RecordAsyncTokenJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/v1/record/comment.json',
    postKV1RecordCommentJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/k/v1/record/comment.json',
    deleteKV1RecordCommentJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/record/comments.json',
    getKV1RecordCommentsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/record/status.json',
    putKV1RecordStatusJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/records.json',
    getKV1RecordsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/records.json',
    putKV1RecordsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/v1/records.json',
    postKV1RecordsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/k/v1/records.json',
    deleteKV1RecordsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/records/acl/evaluate.json',
    getKV1RecordsAclEvaluateJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/records/cursor.json',
    getKV1RecordsCursorJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/v1/records/cursor.json',
    postKV1RecordsCursorJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/k/v1/records/cursor.json',
    deleteKV1RecordsCursorJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/records/status.json',
    putKV1RecordsStatusJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/v1/search.json',
    postKV1SearchJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/space.json',
    getKV1SpaceJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/space.json',
    putKV1SpaceJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/k/v1/space.json',
    deleteKV1SpaceJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/space/body.json',
    putKV1SpaceBodyJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/space/members.json',
    getKV1SpaceMembersJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/space/members.json',
    putKV1SpaceMembersJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/k/v1/space/thread.json',
    putKV1SpaceThreadJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/v1/space/thread.json',
    postKV1SpaceThreadJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/v1/space/thread/comment.json',
    postKV1SpaceThreadCommentJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/k/v1/spaces/statistics.json',
    getKV1SpacesStatisticsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/k/v1/template/space.json',
    postKV1TemplateSpaceJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
