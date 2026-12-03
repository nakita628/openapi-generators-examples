import { Hono } from 'hono'
import {
  postOcsV2PhpAppsAppApiApiV1LogHandler,
  getOcsV2PhpAppsAppApiApiV1UsersHandler,
  putOcsV2PhpAppsAppApiAppsStatusAppIdHandler,
  putOcsV2PhpAppsAppApiExAppStatusHandler,
  getOcsV2PhpAppsAppApiExAppStateHandler,
  getOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsoluteHandler,
  postOcsV2PhpAppsAppApiApiV1ExAppConfigHandler,
  deleteOcsV2PhpAppsAppApiApiV1ExAppConfigHandler,
  postOcsV2PhpAppsAppApiApiV1ExAppConfigGetValuesHandler,
  postOcsV2PhpAppsAppApiApiV1ExAppPreferenceHandler,
  deleteOcsV2PhpAppsAppApiApiV1ExAppPreferenceHandler,
  postOcsV2PhpAppsAppApiApiV1ExAppPreferenceGetValuesHandler,
  postOcsV2PhpAppsAppApiApiV1NotificationHandler,
  getOcsV2PhpAppsAppApiApiV1OccCommandHandler,
  postOcsV2PhpAppsAppApiApiV1OccCommandHandler,
  deleteOcsV2PhpAppsAppApiApiV1OccCommandHandler,
  postOcsV2PhpAppsAppApiApiV1TalkBotHandler,
  deleteOcsV2PhpAppsAppApiApiV1TalkBotHandler,
  postOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRouteHandler,
  getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuHandler,
  postOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuHandler,
  deleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuHandler,
  postOcsV2PhpAppsAppApiApiV2UiFilesActionsMenuHandler,
  getOcsV2PhpAppsAppApiApiV1UiTopMenuHandler,
  postOcsV2PhpAppsAppApiApiV1UiTopMenuHandler,
  deleteOcsV2PhpAppsAppApiApiV1UiTopMenuHandler,
  getOcsV2PhpAppsAppApiApiV1UiInitialStateHandler,
  postOcsV2PhpAppsAppApiApiV1UiInitialStateHandler,
  deleteOcsV2PhpAppsAppApiApiV1UiInitialStateHandler,
  getOcsV2PhpAppsAppApiApiV1UiScriptHandler,
  postOcsV2PhpAppsAppApiApiV1UiScriptHandler,
  deleteOcsV2PhpAppsAppApiApiV1UiScriptHandler,
  getOcsV2PhpAppsAppApiApiV1UiStyleHandler,
  postOcsV2PhpAppsAppApiApiV1UiStyleHandler,
  deleteOcsV2PhpAppsAppApiApiV1UiStyleHandler,
  getOcsV2PhpAppsAppApiApiV1UiSettingsHandler,
  postOcsV2PhpAppsAppApiApiV1UiSettingsHandler,
  deleteOcsV2PhpAppsAppApiApiV1UiSettingsHandler,
  getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingHandler,
  postOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingHandler,
  deleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingHandler,
  postOcsV2PhpAppsAppApiApiV1SetupCheckHandler,
  deleteOcsV2PhpAppsAppApiApiV1SetupCheckHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/log',
    postOcsV2PhpAppsAppApiApiV1LogHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/users',
    getOcsV2PhpAppsAppApiApiV1UsersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/app_api/apps/status/:appId',
    putOcsV2PhpAppsAppApiAppsStatusAppIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/app_api/ex-app/status',
    putOcsV2PhpAppsAppApiExAppStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/app_api/ex-app/state',
    getOcsV2PhpAppsAppApiExAppStateHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/info/nextcloud_url/absolute',
    getOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsoluteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ex-app/config',
    postOcsV2PhpAppsAppApiApiV1ExAppConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ex-app/config',
    deleteOcsV2PhpAppsAppApiApiV1ExAppConfigHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ex-app/config/get-values',
    postOcsV2PhpAppsAppApiApiV1ExAppConfigGetValuesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ex-app/preference',
    postOcsV2PhpAppsAppApiApiV1ExAppPreferenceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ex-app/preference',
    deleteOcsV2PhpAppsAppApiApiV1ExAppPreferenceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ex-app/preference/get-values',
    postOcsV2PhpAppsAppApiApiV1ExAppPreferenceGetValuesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/notification',
    postOcsV2PhpAppsAppApiApiV1NotificationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/occ_command',
    getOcsV2PhpAppsAppApiApiV1OccCommandHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/occ_command',
    postOcsV2PhpAppsAppApiApiV1OccCommandHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/occ_command',
    deleteOcsV2PhpAppsAppApiApiV1OccCommandHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/talk_bot',
    postOcsV2PhpAppsAppApiApiV1TalkBotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/talk_bot',
    deleteOcsV2PhpAppsAppApiApiV1TalkBotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/talk_proxy/:appId/:route',
    postOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRouteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu',
    getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu',
    postOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu',
    deleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v2/ui/files-actions-menu',
    postOcsV2PhpAppsAppApiApiV2UiFilesActionsMenuHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu',
    getOcsV2PhpAppsAppApiApiV1UiTopMenuHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu',
    postOcsV2PhpAppsAppApiApiV1UiTopMenuHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu',
    deleteOcsV2PhpAppsAppApiApiV1UiTopMenuHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state',
    getOcsV2PhpAppsAppApiApiV1UiInitialStateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state',
    postOcsV2PhpAppsAppApiApiV1UiInitialStateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state',
    deleteOcsV2PhpAppsAppApiApiV1UiInitialStateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ui/script',
    getOcsV2PhpAppsAppApiApiV1UiScriptHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ui/script',
    postOcsV2PhpAppsAppApiApiV1UiScriptHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ui/script',
    deleteOcsV2PhpAppsAppApiApiV1UiScriptHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ui/style',
    getOcsV2PhpAppsAppApiApiV1UiStyleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ui/style',
    postOcsV2PhpAppsAppApiApiV1UiStyleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ui/style',
    deleteOcsV2PhpAppsAppApiApiV1UiStyleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ui/settings',
    getOcsV2PhpAppsAppApiApiV1UiSettingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ui/settings',
    postOcsV2PhpAppsAppApiApiV1UiSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ui/settings',
    deleteOcsV2PhpAppsAppApiApiV1UiSettingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing',
    getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing',
    postOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing',
    deleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/setup_check',
    postOcsV2PhpAppsAppApiApiV1SetupCheckHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/setup_check',
    deleteOcsV2PhpAppsAppApiApiV1SetupCheckHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
