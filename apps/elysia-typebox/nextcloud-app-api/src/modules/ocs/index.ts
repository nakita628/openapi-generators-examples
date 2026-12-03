import { Elysia } from 'elysia'
import {
  ExAppConfigSchema,
  ExAppConfigValueSchema,
  ExAppPreferenceSchema,
  FileActionSchema,
  InitialStateSchema,
  NotificationSchema,
  OCSMetaSchema,
  OccCommandSchema,
  ScriptSchema,
  StyleSchema,
  TalkBotSchema,
  TaskProcessingProviderSchema,
  TopMenuSchema,
} from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({
    ExAppConfig: ExAppConfigSchema,
    ExAppConfigValue: ExAppConfigValueSchema,
    ExAppPreference: ExAppPreferenceSchema,
    FileAction: FileActionSchema,
    InitialState: InitialStateSchema,
    Notification: NotificationSchema,
    OCSMeta: OCSMetaSchema,
    OccCommand: OccCommandSchema,
    Script: ScriptSchema,
    Style: StyleSchema,
    TalkBot: TalkBotSchema,
    TaskProcessingProvider: TaskProcessingProviderSchema,
    TopMenu: TopMenuSchema,
  })
  .post('/ocs/v2.php/apps/app_api/api/v1/log', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.ocsApiLogHeaders,
    body: OcsModel.ocsApiLogBody,
    response: { 200: OcsModel.ocsApiLogResponse200, 400: OcsModel.ocsApiLogResponse400 },
    detail: {
      tags: ['ocs_api'],
      summary: 'Log a message to the Nextcloud log on behalf of an ExApp',
      operationId: 'ocs_api-log',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/app_api/api/v1/users', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.ocsApiGetncUsersListHeaders,
    response: { 200: OcsModel.ocsApiGetncUsersListResponse200 },
    detail: {
      tags: ['ocs_api'],
      summary: 'Get a list of all Nextcloud user IDs',
      operationId: 'ocs_api-getnc-users-list',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/apps/app_api/apps/status/:appId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.ocsApiSetAppInitProgressDeprecatedParams,
    headers: OcsModel.ocsApiSetAppInitProgressDeprecatedHeaders,
    body: OcsModel.ocsApiSetAppInitProgressDeprecatedBody,
    response: {
      200: OcsModel.ocsApiSetAppInitProgressDeprecatedResponse200,
      404: OcsModel.ocsApiSetAppInitProgressDeprecatedResponse404,
    },
    detail: {
      tags: ['ocs_api'],
      summary: 'Update the initialization progress of an ExApp by its appid',
      operationId: 'ocs_api-set-app-init-progress-deprecated',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/apps/app_api/ex-app/status', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.ocsApiSetAppInitProgressHeaders,
    body: OcsModel.ocsApiSetAppInitProgressBody,
    response: {
      200: OcsModel.ocsApiSetAppInitProgressResponse200,
      404: OcsModel.ocsApiSetAppInitProgressResponse404,
    },
    detail: {
      tags: ['ocs_api'],
      summary: 'Update the initialization progress of the calling ExApp',
      operationId: 'ocs_api-set-app-init-progress',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/app_api/ex-app/state', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.ocsApiGetEnabledStateHeaders,
    response: {
      200: OcsModel.ocsApiGetEnabledStateResponse200,
      404: OcsModel.ocsApiGetEnabledStateResponse404,
    },
    detail: {
      tags: ['ocs_api'],
      summary: 'Get the enabled state of the calling ExApp (0 for disabled, 1 for enabled)',
      description: 'Note: This endpoint is accessible even if the ExApp itself is disabled.',
      operationId: 'ocs_api-get-enabled-state',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/app_api/api/v1/info/nextcloud_url/absolute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.ocsApiGetNextcloudAbsoluteUrlQuery,
    headers: OcsModel.ocsApiGetNextcloudAbsoluteUrlHeaders,
    response: { 200: OcsModel.ocsApiGetNextcloudAbsoluteUrlResponse200 },
    detail: {
      tags: ['ocs_api'],
      summary: 'Build an absolute URL from a Nextcloud-relative URL',
      operationId: 'ocs_api-get-nextcloud-absolute-url',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/app_api/api/v1/ex-app/config', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.appConfigSetAppConfigValueHeaders,
    body: OcsModel.appConfigSetAppConfigValueBody,
    response: {
      200: OcsModel.appConfigSetAppConfigValueResponse200,
      400: OcsModel.appConfigSetAppConfigValueResponse400,
    },
    detail: {
      tags: ['app_config'],
      summary: 'Set a configuration value for the calling ExApp',
      operationId: 'app_config-set-app-config-value',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/app_api/api/v1/ex-app/config', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.appConfigDeleteAppConfigValuesQuery,
    headers: OcsModel.appConfigDeleteAppConfigValuesHeaders,
    response: {
      200: OcsModel.appConfigDeleteAppConfigValuesResponse200,
      400: OcsModel.appConfigDeleteAppConfigValuesResponse400,
      404: OcsModel.appConfigDeleteAppConfigValuesResponse404,
    },
    detail: {
      tags: ['app_config'],
      summary: 'Delete configuration values of the calling ExApp',
      operationId: 'app_config-delete-app-config-values',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/app_api/api/v1/ex-app/config/get-values', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.appConfigGetAppConfigValuesHeaders,
    body: OcsModel.appConfigGetAppConfigValuesBody,
    response: { 200: OcsModel.appConfigGetAppConfigValuesResponse200 },
    detail: {
      tags: ['app_config'],
      summary: 'Get configuration values of the calling ExApp',
      operationId: 'app_config-get-app-config-values',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/app_api/api/v1/ex-app/preference', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.preferencesSetUserConfigValueHeaders,
    body: OcsModel.preferencesSetUserConfigValueBody,
    response: {
      200: OcsModel.preferencesSetUserConfigValueResponse200,
      400: OcsModel.preferencesSetUserConfigValueResponse400,
    },
    detail: {
      tags: ['preferences'],
      summary: 'Set a preference value for the current user and the calling ExApp',
      operationId: 'preferences-set-user-config-value',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/app_api/api/v1/ex-app/preference', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.preferencesDeleteUserConfigValuesQuery,
    headers: OcsModel.preferencesDeleteUserConfigValuesHeaders,
    response: {
      200: OcsModel.preferencesDeleteUserConfigValuesResponse200,
      400: OcsModel.preferencesDeleteUserConfigValuesResponse400,
      404: OcsModel.preferencesDeleteUserConfigValuesResponse404,
    },
    detail: {
      tags: ['preferences'],
      summary: 'Delete preference values of the current user for the calling ExApp',
      operationId: 'preferences-delete-user-config-values',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/app_api/api/v1/ex-app/preference/get-values', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.preferencesGetUserConfigValuesHeaders,
    body: OcsModel.preferencesGetUserConfigValuesBody,
    response: { 200: OcsModel.preferencesGetUserConfigValuesResponse200 },
    detail: {
      tags: ['preferences'],
      summary: 'Get preference values of the current user for the calling ExApp',
      operationId: 'preferences-get-user-config-values',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/app_api/api/v1/notification', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.notificationsSendNotificationHeaders,
    body: OcsModel.notificationsSendNotificationBody,
    response: {
      200: OcsModel.notificationsSendNotificationResponse200,
      404: OcsModel.notificationsSendNotificationResponse404,
    },
    detail: {
      tags: ['notifications'],
      summary: 'Send a notification to a user on behalf of the calling ExApp',
      operationId: 'notifications-send-notification',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/app_api/api/v1/occ_command', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.occCommandGetCommandQuery,
    headers: OcsModel.occCommandGetCommandHeaders,
    response: {
      200: OcsModel.occCommandGetCommandResponse200,
      404: OcsModel.occCommandGetCommandResponse404,
    },
    detail: {
      tags: ['occ_command'],
      summary: 'Get an occ command of the calling ExApp',
      operationId: 'occ_command-get-command',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/app_api/api/v1/occ_command', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.occCommandRegisterCommandHeaders,
    body: OcsModel.occCommandRegisterCommandBody,
    response: {
      200: OcsModel.occCommandRegisterCommandResponse200,
      400: OcsModel.occCommandRegisterCommandResponse400,
    },
    detail: {
      tags: ['occ_command'],
      summary: 'Register an occ command for the calling ExApp',
      operationId: 'occ_command-register-command',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/app_api/api/v1/occ_command', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.occCommandUnregisterCommandQuery,
    headers: OcsModel.occCommandUnregisterCommandHeaders,
    response: {
      200: OcsModel.occCommandUnregisterCommandResponse200,
      404: OcsModel.occCommandUnregisterCommandResponse404,
    },
    detail: {
      tags: ['occ_command'],
      summary: 'Unregister an occ command of the calling ExApp',
      operationId: 'occ_command-unregister-command',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/app_api/api/v1/talk_bot', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.talkBotRegisterExAppTalkBotHeaders,
    body: OcsModel.talkBotRegisterExAppTalkBotBody,
    response: {
      200: OcsModel.talkBotRegisterExAppTalkBotResponse200,
      400: OcsModel.talkBotRegisterExAppTalkBotResponse400,
    },
    detail: {
      tags: ['talk_bot'],
      summary: 'Register a Talk bot for the calling ExApp',
      operationId: 'talk_bot-register-ex-app-talk-bot',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/app_api/api/v1/talk_bot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.talkBotUnregisterExAppTalkBotQuery,
    headers: OcsModel.talkBotUnregisterExAppTalkBotHeaders,
    response: {
      200: OcsModel.talkBotUnregisterExAppTalkBotResponse200,
      404: OcsModel.talkBotUnregisterExAppTalkBotResponse404,
    },
    detail: {
      tags: ['talk_bot'],
      summary: 'Unregister a Talk bot of the calling ExApp',
      operationId: 'talk_bot-unregister-ex-app-talk-bot',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/app_api/api/v1/talk_proxy/:appId/:route', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.talkBotProxyTalkMessageParams,
    headers: OcsModel.talkBotProxyTalkMessageHeaders,
    response: {
      200: OcsModel.talkBotProxyTalkMessageResponse200,
      404: OcsModel.talkBotProxyTalkMessageResponse404,
      500: OcsModel.talkBotProxyTalkMessageResponse500,
    },
    detail: {
      tags: ['talk_bot'],
      summary: 'Proxy a Talk chat message to the bot of a registered ExApp',
      operationId: 'talk_bot-proxy-talk-message',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.ocsUiGetFileActionMenuQuery,
    headers: OcsModel.ocsUiGetFileActionMenuHeaders,
    response: {
      200: OcsModel.ocsUiGetFileActionMenuResponse200,
      404: OcsModel.ocsUiGetFileActionMenuResponse404,
    },
    detail: {
      tags: ['ocs_ui'],
      summary: 'Get a files action menu entry of the calling ExApp',
      operationId: 'ocs_ui-get-file-action-menu',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.ocsUiRegisterFileActionMenuHeaders,
    body: OcsModel.ocsUiRegisterFileActionMenuBody,
    response: {
      200: OcsModel.ocsUiRegisterFileActionMenuResponse200,
      400: OcsModel.ocsUiRegisterFileActionMenuResponse400,
    },
    detail: {
      tags: ['ocs_ui'],
      summary: 'Register a files action menu entry for the calling ExApp',
      operationId: 'ocs_ui-register-file-action-menu',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.ocsUiUnregisterFileActionMenuQuery,
    headers: OcsModel.ocsUiUnregisterFileActionMenuHeaders,
    response: {
      200: OcsModel.ocsUiUnregisterFileActionMenuResponse200,
      404: OcsModel.ocsUiUnregisterFileActionMenuResponse404,
    },
    detail: {
      tags: ['ocs_ui'],
      summary: 'Unregister a files action menu entry of the calling ExApp',
      operationId: 'ocs_ui-unregister-file-action-menu',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/app_api/api/v2/ui/files-actions-menu', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.ocsUiRegisterFileActionMenuV2Headers,
    body: OcsModel.ocsUiRegisterFileActionMenuV2Body,
    response: {
      200: OcsModel.ocsUiRegisterFileActionMenuV2Response200,
      400: OcsModel.ocsUiRegisterFileActionMenuV2Response400,
    },
    detail: {
      tags: ['ocs_ui'],
      summary: 'Register a files action menu entry (v2) for the calling ExApp',
      operationId: 'ocs_ui-register-file-action-menu-v2',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/app_api/api/v1/ui/top-menu', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.ocsUiGetExAppMenuEntryQuery,
    headers: OcsModel.ocsUiGetExAppMenuEntryHeaders,
    response: {
      200: OcsModel.ocsUiGetExAppMenuEntryResponse200,
      404: OcsModel.ocsUiGetExAppMenuEntryResponse404,
    },
    detail: {
      tags: ['ocs_ui'],
      summary: 'Get a top menu entry of the calling ExApp',
      operationId: 'ocs_ui-get-ex-app-menu-entry',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/app_api/api/v1/ui/top-menu', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.ocsUiRegisterExAppMenuEntryHeaders,
    body: OcsModel.ocsUiRegisterExAppMenuEntryBody,
    response: {
      200: OcsModel.ocsUiRegisterExAppMenuEntryResponse200,
      400: OcsModel.ocsUiRegisterExAppMenuEntryResponse400,
    },
    detail: {
      tags: ['ocs_ui'],
      summary: 'Register a top menu entry for the calling ExApp',
      operationId: 'ocs_ui-register-ex-app-menu-entry',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/app_api/api/v1/ui/top-menu', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.ocsUiUnregisterExAppMenuEntryQuery,
    headers: OcsModel.ocsUiUnregisterExAppMenuEntryHeaders,
    response: {
      200: OcsModel.ocsUiUnregisterExAppMenuEntryResponse200,
      404: OcsModel.ocsUiUnregisterExAppMenuEntryResponse404,
    },
    detail: {
      tags: ['ocs_ui'],
      summary: 'Unregister a top menu entry of the calling ExApp',
      operationId: 'ocs_ui-unregister-ex-app-menu-entry',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/app_api/api/v1/ui/initial-state', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.ocsUiGetExAppInitialStateQuery,
    headers: OcsModel.ocsUiGetExAppInitialStateHeaders,
    response: {
      200: OcsModel.ocsUiGetExAppInitialStateResponse200,
      404: OcsModel.ocsUiGetExAppInitialStateResponse404,
    },
    detail: {
      tags: ['ocs_ui'],
      summary: 'Get an initial state of the calling ExApp',
      operationId: 'ocs_ui-get-ex-app-initial-state',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/app_api/api/v1/ui/initial-state', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.ocsUiSetExAppInitialStateHeaders,
    body: OcsModel.ocsUiSetExAppInitialStateBody,
    response: {
      200: OcsModel.ocsUiSetExAppInitialStateResponse200,
      400: OcsModel.ocsUiSetExAppInitialStateResponse400,
    },
    detail: {
      tags: ['ocs_ui'],
      summary: 'Set an initial state for a page of the calling ExApp',
      operationId: 'ocs_ui-set-ex-app-initial-state',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/app_api/api/v1/ui/initial-state', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.ocsUiDeleteExAppInitialStateQuery,
    headers: OcsModel.ocsUiDeleteExAppInitialStateHeaders,
    response: {
      200: OcsModel.ocsUiDeleteExAppInitialStateResponse200,
      404: OcsModel.ocsUiDeleteExAppInitialStateResponse404,
    },
    detail: {
      tags: ['ocs_ui'],
      summary: 'Delete an initial state of the calling ExApp',
      operationId: 'ocs_ui-delete-ex-app-initial-state',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/app_api/api/v1/ui/script', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.ocsUiGetExAppScriptQuery,
    headers: OcsModel.ocsUiGetExAppScriptHeaders,
    response: {
      200: OcsModel.ocsUiGetExAppScriptResponse200,
      404: OcsModel.ocsUiGetExAppScriptResponse404,
    },
    detail: {
      tags: ['ocs_ui'],
      summary: 'Get a script of the calling ExApp',
      operationId: 'ocs_ui-get-ex-app-script',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/app_api/api/v1/ui/script', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.ocsUiSetExAppScriptHeaders,
    body: OcsModel.ocsUiSetExAppScriptBody,
    response: {
      200: OcsModel.ocsUiSetExAppScriptResponse200,
      400: OcsModel.ocsUiSetExAppScriptResponse400,
    },
    detail: {
      tags: ['ocs_ui'],
      summary: 'Register a script for a page of the calling ExApp',
      operationId: 'ocs_ui-set-ex-app-script',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/app_api/api/v1/ui/script', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.ocsUiDeleteExAppScriptQuery,
    headers: OcsModel.ocsUiDeleteExAppScriptHeaders,
    response: {
      200: OcsModel.ocsUiDeleteExAppScriptResponse200,
      404: OcsModel.ocsUiDeleteExAppScriptResponse404,
    },
    detail: {
      tags: ['ocs_ui'],
      summary: 'Delete a script of the calling ExApp',
      operationId: 'ocs_ui-delete-ex-app-script',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/app_api/api/v1/ui/style', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.ocsUiGetExAppStyleQuery,
    headers: OcsModel.ocsUiGetExAppStyleHeaders,
    response: {
      200: OcsModel.ocsUiGetExAppStyleResponse200,
      404: OcsModel.ocsUiGetExAppStyleResponse404,
    },
    detail: {
      tags: ['ocs_ui'],
      summary: 'Get a style of the calling ExApp',
      operationId: 'ocs_ui-get-ex-app-style',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/app_api/api/v1/ui/style', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.ocsUiSetExAppStyleHeaders,
    body: OcsModel.ocsUiSetExAppStyleBody,
    response: {
      200: OcsModel.ocsUiSetExAppStyleResponse200,
      400: OcsModel.ocsUiSetExAppStyleResponse400,
    },
    detail: {
      tags: ['ocs_ui'],
      summary: 'Register a style for a page of the calling ExApp',
      operationId: 'ocs_ui-set-ex-app-style',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/app_api/api/v1/ui/style', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.ocsUiDeleteExAppStyleQuery,
    headers: OcsModel.ocsUiDeleteExAppStyleHeaders,
    response: {
      200: OcsModel.ocsUiDeleteExAppStyleResponse200,
      404: OcsModel.ocsUiDeleteExAppStyleResponse404,
    },
    detail: {
      tags: ['ocs_ui'],
      summary: 'Delete a style of the calling ExApp',
      operationId: 'ocs_ui-delete-ex-app-style',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/app_api/api/v1/ui/settings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.ocsSettingsGetFormQuery,
    headers: OcsModel.ocsSettingsGetFormHeaders,
    response: {
      200: OcsModel.ocsSettingsGetFormResponse200,
      404: OcsModel.ocsSettingsGetFormResponse404,
    },
    detail: {
      tags: ['ocs_settings'],
      summary: 'Get a declarative settings form of the calling ExApp',
      operationId: 'ocs_settings-get-form',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/app_api/api/v1/ui/settings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.ocsSettingsRegisterFormHeaders,
    body: OcsModel.ocsSettingsRegisterFormBody,
    response: {
      200: OcsModel.ocsSettingsRegisterFormResponse200,
      400: OcsModel.ocsSettingsRegisterFormResponse400,
    },
    detail: {
      tags: ['ocs_settings'],
      summary: 'Register a declarative settings form for the calling ExApp',
      operationId: 'ocs_settings-register-form',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/app_api/api/v1/ui/settings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.ocsSettingsUnregisterFormQuery,
    headers: OcsModel.ocsSettingsUnregisterFormHeaders,
    response: {
      200: OcsModel.ocsSettingsUnregisterFormResponse200,
      404: OcsModel.ocsSettingsUnregisterFormResponse404,
    },
    detail: {
      tags: ['ocs_settings'],
      summary: 'Unregister a declarative settings form of the calling ExApp',
      operationId: 'ocs_settings-unregister-form',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.taskProcessingGetProviderQuery,
    headers: OcsModel.taskProcessingGetProviderHeaders,
    response: {
      200: OcsModel.taskProcessingGetProviderResponse200,
      404: OcsModel.taskProcessingGetProviderResponse404,
    },
    detail: {
      tags: ['task_processing'],
      summary: 'Get a Task Processing provider of the calling ExApp',
      operationId: 'task_processing-get-provider',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.taskProcessingRegisterProviderHeaders,
    body: OcsModel.taskProcessingRegisterProviderBody,
    response: {
      200: OcsModel.taskProcessingRegisterProviderResponse200,
      400: OcsModel.taskProcessingRegisterProviderResponse400,
    },
    detail: {
      tags: ['task_processing'],
      summary: 'Register a Task Processing provider for the calling ExApp',
      operationId: 'task_processing-register-provider',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: OcsModel.taskProcessingUnregisterProviderQuery,
      headers: OcsModel.taskProcessingUnregisterProviderHeaders,
      response: {
        200: OcsModel.taskProcessingUnregisterProviderResponse200,
        404: OcsModel.taskProcessingUnregisterProviderResponse404,
      },
      detail: {
        tags: ['task_processing'],
        summary: 'Unregister a Task Processing provider of the calling ExApp',
        operationId: 'task_processing-unregister-provider',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post('/ocs/v2.php/apps/app_api/api/v1/setup_check', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.setupCheckRegisterChecksHeaders,
    response: { 200: OcsModel.setupCheckRegisterChecksResponse200 },
    detail: {
      tags: ['setup_check'],
      summary: 'Opt the calling ExApp in to setup checks',
      description:
        'The ExApp is identified from the authenticated `ex-app-id` header, so it can only ever opt itself in. Its live results are then fetched from the ExApp\'s `/setup_checks` endpoint by a background job and surfaced in the admin "Security & setup warnings" panel.',
      operationId: 'setup_check-register-checks',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/app_api/api/v1/setup_check', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.setupCheckUnregisterChecksHeaders,
    response: { 200: OcsModel.setupCheckUnregisterChecksResponse200 },
    detail: {
      tags: ['setup_check'],
      summary: 'Opt the calling ExApp out of setup checks',
      operationId: 'setup_check-unregister-checks',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
