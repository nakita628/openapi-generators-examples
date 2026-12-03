import { t, type UnwrapSchema } from 'elysia'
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

export const OcsModel = {
  ocsApiLogHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsApiLogBody: t.Object({
    level: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Log level (0 - debug, 1 - info, 2 - warning, 3 - error, 4 - fatal)',
    }),
    message: t.String({ description: 'Message to log' }),
  }),
  ocsApiLogResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ocsApiLogResponse400: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ocsApiGetncUsersListHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  ocsApiGetncUsersListResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(t.String()) }),
  }),
  ocsApiSetAppInitProgressDeprecatedParams: t.Object({ appId: t.String() }),
  ocsApiSetAppInitProgressDeprecatedHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsApiSetAppInitProgressDeprecatedBody: t.Object({
    progress: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Initialization progress in percent (0-100)',
    }),
    error: t.Optional(
      t.String({ description: 'Error message in case the initialization failed', default: '' }),
    ),
  }),
  ocsApiSetAppInitProgressDeprecatedResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsApiSetAppInitProgressDeprecatedResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsApiSetAppInitProgressHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsApiSetAppInitProgressBody: t.Object({
    progress: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Initialization progress in percent (0-100)',
    }),
    error: t.Optional(
      t.String({ description: 'Error message in case the initialization failed', default: '' }),
    ),
  }),
  ocsApiSetAppInitProgressResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsApiSetAppInitProgressResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsApiGetEnabledStateHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsApiGetEnabledStateResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    }),
  }),
  ocsApiGetEnabledStateResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsApiGetNextcloudAbsoluteUrlQuery: t.Object({ url: t.String() }),
  ocsApiGetNextcloudAbsoluteUrlHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsApiGetNextcloudAbsoluteUrlResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ absolute_url: t.String() }) }),
  }),
  appConfigSetAppConfigValueHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  appConfigSetAppConfigValueBody: t.Object({
    configKey: t.String({ description: 'Configuration key' }),
    configValue: t.Object({}, { description: 'Configuration value' }),
    sensitive: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  }),
  appConfigSetAppConfigValueResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ExAppConfigSchema }),
  }),
  appConfigSetAppConfigValueResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appConfigDeleteAppConfigValuesQuery: t.Object({ 'configKeys[]': t.Array(t.String()) }),
  appConfigDeleteAppConfigValuesHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  appConfigDeleteAppConfigValuesResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    }),
  }),
  appConfigDeleteAppConfigValuesResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appConfigDeleteAppConfigValuesResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appConfigGetAppConfigValuesHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  appConfigGetAppConfigValuesBody: t.Object({
    configKeys: t.Array(t.String(), { description: 'Configuration keys to retrieve' }),
  }),
  appConfigGetAppConfigValuesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ExAppConfigValueSchema) }),
  }),
  preferencesSetUserConfigValueHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  preferencesSetUserConfigValueBody: t.Object({
    configKey: t.String({ description: 'Preference key' }),
    configValue: t.Object({}, { description: 'Preference value' }),
    sensitive: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  }),
  preferencesSetUserConfigValueResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ExAppPreferenceSchema }),
  }),
  preferencesSetUserConfigValueResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  preferencesDeleteUserConfigValuesQuery: t.Object({ 'configKeys[]': t.Array(t.String()) }),
  preferencesDeleteUserConfigValuesHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  preferencesDeleteUserConfigValuesResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    }),
  }),
  preferencesDeleteUserConfigValuesResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  preferencesDeleteUserConfigValuesResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  preferencesGetUserConfigValuesHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  preferencesGetUserConfigValuesBody: t.Object({
    configKeys: t.Array(t.String(), { description: 'Preference keys to retrieve' }),
  }),
  preferencesGetUserConfigValuesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ExAppConfigValueSchema) }),
  }),
  notificationsSendNotificationHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'authorization-app-api': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  notificationsSendNotificationBody: t.Object({
    params: t.Record(t.String(), t.Object({}), { description: 'Notification parameters' }),
  }),
  notificationsSendNotificationResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: NotificationSchema }),
  }),
  notificationsSendNotificationResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  occCommandGetCommandQuery: t.Object({ name: t.String() }),
  occCommandGetCommandHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  occCommandGetCommandResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: OccCommandSchema }),
  }),
  occCommandGetCommandResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  occCommandRegisterCommandHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  occCommandRegisterCommandBody: t.Object({
    name: t.String({ description: 'Name of the command' }),
    description: t.String({ description: 'Description of the command' }),
    execute_handler: t.String({ description: 'Handler route called when the command is executed' }),
    hidden: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Whether the command is hidden from the command list (1) or not (0)',
        default: 0,
      }),
    ),
    arguments: t.Optional(
      t.Array(t.Object({}), { description: 'Command argument definitions', default: [] }),
    ),
    options: t.Optional(
      t.Array(t.Object({}), { description: 'Command option definitions', default: [] }),
    ),
    usages: t.Optional(
      t.Array(t.Object({}), { description: 'Example usages of the command', default: [] }),
    ),
  }),
  occCommandRegisterCommandResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  occCommandRegisterCommandResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  occCommandUnregisterCommandQuery: t.Object({ name: t.String() }),
  occCommandUnregisterCommandHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  occCommandUnregisterCommandResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  occCommandUnregisterCommandResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  talkBotRegisterExAppTalkBotHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  talkBotRegisterExAppTalkBotBody: t.Object({
    name: t.String({ description: 'Bot display name' }),
    route: t.String({ description: 'ExApp route that receives bot messages' }),
    description: t.String({ description: 'Description of the bot' }),
  }),
  talkBotRegisterExAppTalkBotResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: TalkBotSchema }),
  }),
  talkBotRegisterExAppTalkBotResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  talkBotUnregisterExAppTalkBotQuery: t.Object({ route: t.String() }),
  talkBotUnregisterExAppTalkBotHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  talkBotUnregisterExAppTalkBotResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Boolean() }),
  }),
  talkBotUnregisterExAppTalkBotResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  talkBotProxyTalkMessageParams: t.Object({
    appId: t.String(),
    route: t.String({ pattern: '^.+$' }),
  }),
  talkBotProxyTalkMessageHeaders: t.Object({
    'x-nextcloud-talk-random': t.Optional(t.String()),
    'x-nextcloud-talk-signature': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  talkBotProxyTalkMessageResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  talkBotProxyTalkMessageResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  talkBotProxyTalkMessageResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiGetFileActionMenuQuery: t.Object({ name: t.String() }),
  ocsUiGetFileActionMenuHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsUiGetFileActionMenuResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: FileActionSchema }),
  }),
  ocsUiGetFileActionMenuResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiRegisterFileActionMenuHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsUiRegisterFileActionMenuBody: t.Object({
    name: t.String({ description: 'Unique name of the action' }),
    displayName: t.String({ description: 'Human-readable display name' }),
    actionHandler: t.String({ description: 'Handler route called when the action is triggered' }),
    icon: t.Optional(t.String({ description: 'Icon to display next to the action', default: '' })),
    mime: t.Optional(t.String({ description: 'Mimetype the action applies to', default: 'file' })),
    permissions: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Required permissions on the file',
        default: 31,
      }),
    ),
    order: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Ordering of the action in the menu',
        default: 0,
      }),
    ),
  }),
  ocsUiRegisterFileActionMenuResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiRegisterFileActionMenuResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiUnregisterFileActionMenuQuery: t.Object({ name: t.String() }),
  ocsUiUnregisterFileActionMenuHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsUiUnregisterFileActionMenuResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiUnregisterFileActionMenuResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiRegisterFileActionMenuV2Headers: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsUiRegisterFileActionMenuV2Body: t.Object({
    name: t.String({ description: 'Unique name of the action' }),
    displayName: t.String({ description: 'Human-readable display name' }),
    actionHandler: t.String({ description: 'Handler route called when the action is triggered' }),
    icon: t.Optional(t.String({ description: 'Icon to display next to the action', default: '' })),
    mime: t.Optional(t.String({ description: 'Mimetype the action applies to', default: 'file' })),
    permissions: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Required permissions on the file',
        default: 31,
      }),
    ),
    order: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Ordering of the action in the menu',
        default: 0,
      }),
    ),
    defaultAction: t.Optional(
      t.String({
        description: "Whether this is the default action: one of '', 'default' or 'hidden'",
        default: '',
      }),
    ),
  }),
  ocsUiRegisterFileActionMenuV2Response200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiRegisterFileActionMenuV2Response400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiGetExAppMenuEntryQuery: t.Object({ name: t.String() }),
  ocsUiGetExAppMenuEntryHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsUiGetExAppMenuEntryResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: TopMenuSchema }),
  }),
  ocsUiGetExAppMenuEntryResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiRegisterExAppMenuEntryHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsUiRegisterExAppMenuEntryBody: t.Object({
    name: t.String({ description: 'Unique name of the menu entry' }),
    displayName: t.String({ description: 'Human-readable display name' }),
    icon: t.Optional(t.String({ description: 'Icon to display for the menu entry', default: '' })),
    adminRequired: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Whether the entry is only visible to admins (1) or to everyone (0)',
        default: 0,
      }),
    ),
  }),
  ocsUiRegisterExAppMenuEntryResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiRegisterExAppMenuEntryResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiUnregisterExAppMenuEntryQuery: t.Object({ name: t.String() }),
  ocsUiUnregisterExAppMenuEntryHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsUiUnregisterExAppMenuEntryResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiUnregisterExAppMenuEntryResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiGetExAppInitialStateQuery: t.Object({ type: t.String(), name: t.String(), key: t.String() }),
  ocsUiGetExAppInitialStateHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsUiGetExAppInitialStateResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: InitialStateSchema }),
  }),
  ocsUiGetExAppInitialStateResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiSetExAppInitialStateHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsUiSetExAppInitialStateBody: t.Object({
    type: t.String({ description: 'Page type the initial state belongs to' }),
    name: t.String({ description: 'Name of the page' }),
    key: t.String({ description: 'Initial state key' }),
    value: t.Record(t.String(), t.Object({}), { description: 'Initial state value' }),
  }),
  ocsUiSetExAppInitialStateResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiSetExAppInitialStateResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiDeleteExAppInitialStateQuery: t.Object({
    type: t.String(),
    name: t.String(),
    key: t.String(),
  }),
  ocsUiDeleteExAppInitialStateHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsUiDeleteExAppInitialStateResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiDeleteExAppInitialStateResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiGetExAppScriptQuery: t.Object({ type: t.String(), name: t.String(), path: t.String() }),
  ocsUiGetExAppScriptHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsUiGetExAppScriptResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ScriptSchema }),
  }),
  ocsUiGetExAppScriptResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiSetExAppScriptHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsUiSetExAppScriptBody: t.Object({
    type: t.String({ description: 'Page type the script belongs to' }),
    name: t.String({ description: 'Name of the page' }),
    path: t.String({ description: 'Path to the script file inside the ExApp' }),
    afterAppId: t.Optional(
      t.String({ description: 'Load the script after the script of this app', default: '' }),
    ),
  }),
  ocsUiSetExAppScriptResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiSetExAppScriptResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiDeleteExAppScriptQuery: t.Object({ type: t.String(), name: t.String(), path: t.String() }),
  ocsUiDeleteExAppScriptHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsUiDeleteExAppScriptResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiDeleteExAppScriptResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiGetExAppStyleQuery: t.Object({ type: t.String(), name: t.String(), path: t.String() }),
  ocsUiGetExAppStyleHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsUiGetExAppStyleResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: StyleSchema }),
  }),
  ocsUiGetExAppStyleResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiSetExAppStyleHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsUiSetExAppStyleBody: t.Object({
    type: t.String({ description: 'Page type the style belongs to' }),
    name: t.String({ description: 'Name of the page' }),
    path: t.String({ description: 'Path to the style file inside the ExApp' }),
  }),
  ocsUiSetExAppStyleResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiSetExAppStyleResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiDeleteExAppStyleQuery: t.Object({ type: t.String(), name: t.String(), path: t.String() }),
  ocsUiDeleteExAppStyleHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsUiDeleteExAppStyleResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsUiDeleteExAppStyleResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsSettingsGetFormQuery: t.Object({ formId: t.String() }),
  ocsSettingsGetFormHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsSettingsGetFormResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), t.Object({})) }),
  }),
  ocsSettingsGetFormResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsSettingsRegisterFormHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsSettingsRegisterFormBody: t.Object({
    formScheme: t.Record(t.String(), t.Object({}), {
      description: 'Declarative settings form scheme',
    }),
  }),
  ocsSettingsRegisterFormResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsSettingsRegisterFormResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsSettingsUnregisterFormQuery: t.Object({ formId: t.String() }),
  ocsSettingsUnregisterFormHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsSettingsUnregisterFormResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsSettingsUnregisterFormResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingGetProviderQuery: t.Object({ name: t.String() }),
  taskProcessingGetProviderHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  taskProcessingGetProviderResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: TaskProcessingProviderSchema }),
  }),
  taskProcessingGetProviderResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingRegisterProviderHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  taskProcessingRegisterProviderBody: t.Object({
    provider: t.Record(t.String(), t.Object({}), {
      description: 'Task Processing provider definition',
    }),
    customTaskType: t.Optional(
      t.Union([
        t.Record(t.String(), t.Object({}), { description: 'Custom task type definition, or null' }),
        t.Null(),
      ]),
    ),
  }),
  taskProcessingRegisterProviderResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingRegisterProviderResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingUnregisterProviderQuery: t.Object({ name: t.String() }),
  taskProcessingUnregisterProviderHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  taskProcessingUnregisterProviderResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingUnregisterProviderResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  setupCheckRegisterChecksHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  setupCheckRegisterChecksResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  setupCheckUnregisterChecksHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  setupCheckUnregisterChecksResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
