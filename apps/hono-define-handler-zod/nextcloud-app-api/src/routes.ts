import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CapabilitiesSchema = z.object({
  app_api: z.object({
    loglevel: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    version: z.string(),
  }),
})

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const ExAppConfigSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  appid: z.string(),
  configkey: z.string(),
  configvalue: z.string(),
  sensitive: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type ExAppConfig = z.infer<typeof ExAppConfigSchema>

export const ExAppConfigValueSchema = z.object({ configkey: z.string(), configvalue: z.string() })

export type ExAppConfigValue = z.infer<typeof ExAppConfigValueSchema>

export const ExAppPreferenceSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  user_id: z.string(),
  appid: z.string(),
  configkey: z.string(),
  configvalue: z.string(),
  sensitive: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type ExAppPreference = z.infer<typeof ExAppPreferenceSchema>

export const FileActionSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  appid: z.string(),
  name: z.string(),
  display_name: z.string(),
  mime: z.string(),
  permissions: z.string(),
  order: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  icon: z.string(),
  action_handler: z.string(),
  version: z.string(),
  default_action: z.string().nullable(),
})

export type FileAction = z.infer<typeof FileActionSchema>

export const InitialStateSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  appid: z.string(),
  type: z.string(),
  name: z.string(),
  key: z.string(),
  value: z.object({}),
})

export type InitialState = z.infer<typeof InitialStateSchema>

export const NotificationSchema = z.object({
  app: z.string(),
  user: z.string(),
  datetime: z.string(),
  object_type: z.string(),
  object_id: z.string(),
  subject: z.string(),
  message: z.string(),
  link: z.string(),
  icon: z.string(),
})

export type Notification = z.infer<typeof NotificationSchema>

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const OccCommandSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  appid: z.string(),
  name: z.string(),
  description: z.string(),
  hidden: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  arguments: z.array(z.object({})),
  options: z.array(z.object({})),
  usages: z.array(z.object({})),
  execute_handler: z.string(),
})

export type OccCommand = z.infer<typeof OccCommandSchema>

export const PublicCapabilitiesSchema = z.object({ app_api: z.object({ version: z.string() }) })

export type PublicCapabilities = z.infer<typeof PublicCapabilitiesSchema>

export const ScriptSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  appid: z.string(),
  type: z.string(),
  name: z.string(),
  path: z.string(),
  after_app_id: z.string(),
})

export type Script = z.infer<typeof ScriptSchema>

export const StyleSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  appid: z.string(),
  type: z.string(),
  name: z.string(),
  path: z.string(),
})

export type Style = z.infer<typeof StyleSchema>

export const TalkBotSchema = z.object({ id: z.string(), secret: z.string() })

export type TalkBot = z.infer<typeof TalkBotSchema>

export const TaskProcessingProviderSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable(),
  app_id: z.string().nullable(),
  name: z.string().nullable(),
  display_name: z.string().nullable(),
  task_type: z.string().nullable(),
  provider: z.string().nullable(),
  custom_task_type: z.string().nullable(),
})

export type TaskProcessingProvider = z.infer<typeof TaskProcessingProviderSchema>

export const TopMenuSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  appid: z.string(),
  name: z.string(),
  display_name: z.string(),
  icon: z.string(),
  admin_required: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type TopMenu = z.infer<typeof TopMenuSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const postOcsV2PhpAppsAppApiApiV1LogHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    level: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Log level (0 - debug, 1 - info, 2 - warning, 3 - error, 4 - fatal)' }),
    message: z.string().meta({ description: 'Message to log' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpAppsAppApiApiV1UsersHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }),
})

export const putOcsV2PhpAppsAppApiAppsStatusAppIdHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    progress: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Initialization progress in percent (0-100)' }),
    error: z
      .string()
      .default('')
      .meta({ description: 'Error message in case the initialization failed' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const putOcsV2PhpAppsAppApiExAppStatusHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    progress: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Initialization progress in percent (0-100)' }),
    error: z
      .string()
      .default('')
      .meta({ description: 'Error message in case the initialization failed' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpAppsAppApiExAppStateHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    }),
  }),
})

export const getOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsoluteHandler = defineHandler({
  query: z.object({ url: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ absolute_url: z.string() }) }),
  }),
})

export const postOcsV2PhpAppsAppApiApiV1ExAppConfigHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    configKey: z.string().meta({ description: 'Configuration key' }),
    configValue: z.object({}).meta({ description: 'Configuration value' }),
    sensitive: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .default(null)
      .meta({
        description: 'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
      })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ExAppConfigSchema }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1ExAppConfigHandler = defineHandler({
  query: z.object({
    'configKeys[]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    }),
  }),
})

export const postOcsV2PhpAppsAppApiApiV1ExAppConfigGetValuesHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    configKeys: z.array(z.string()).meta({ description: 'Configuration keys to retrieve' }),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(ExAppConfigValueSchema) }),
  }),
})

export const postOcsV2PhpAppsAppApiApiV1ExAppPreferenceHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    configKey: z.string().meta({ description: 'Preference key' }),
    configValue: z.object({}).meta({ description: 'Preference value' }),
    sensitive: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .default(null)
      .meta({
        description: 'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
      })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ExAppPreferenceSchema }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1ExAppPreferenceHandler = defineHandler({
  query: z.object({
    'configKeys[]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    }),
  }),
})

export const postOcsV2PhpAppsAppApiApiV1ExAppPreferenceGetValuesHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    configKeys: z.array(z.string()).meta({ description: 'Preference keys to retrieve' }),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(ExAppConfigValueSchema) }),
  }),
})

export const postOcsV2PhpAppsAppApiApiV1NotificationHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'authorization-app-api': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    params: z.record(z.string(), z.object({})).meta({ description: 'Notification parameters' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: NotificationSchema }) }),
})

export const getOcsV2PhpAppsAppApiApiV1OccCommandHandler = defineHandler({
  query: z.object({ name: z.string() }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: OccCommandSchema }) }),
})

export const postOcsV2PhpAppsAppApiApiV1OccCommandHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    name: z.string().meta({ description: 'Name of the command' }),
    description: z.string().meta({ description: 'Description of the command' }),
    execute_handler: z
      .string()
      .meta({ description: 'Handler route called when the command is executed' }),
    hidden: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(0n)
      .meta({ description: 'Whether the command is hidden from the command list (1) or not (0)' })
      .exactOptional(),
    arguments: z
      .array(z.object({}))
      .default([])
      .meta({ description: 'Command argument definitions' })
      .exactOptional(),
    options: z
      .array(z.object({}))
      .default([])
      .meta({ description: 'Command option definitions' })
      .exactOptional(),
    usages: z
      .array(z.object({}))
      .default([])
      .meta({ description: 'Example usages of the command' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1OccCommandHandler = defineHandler({
  query: z.object({ name: z.string() }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const postOcsV2PhpAppsAppApiApiV1TalkBotHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    name: z.string().meta({ description: 'Bot display name' }),
    route: z.string().meta({ description: 'ExApp route that receives bot messages' }),
    description: z.string().meta({ description: 'Description of the bot' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: TalkBotSchema }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1TalkBotHandler = defineHandler({
  query: z.object({ route: z.string() }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }),
})

export const postOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRouteHandler = defineHandler({
  param: z.object({ appId: z.string(), route: z.string().regex(/^.+$/) }),
  header: z.object({
    'x-nextcloud-talk-random': z.string().exactOptional(),
    'x-nextcloud-talk-signature': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuHandler = defineHandler({
  query: z.object({ name: z.string() }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: FileActionSchema }) }),
})

export const postOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    name: z.string().meta({ description: 'Unique name of the action' }),
    displayName: z.string().meta({ description: 'Human-readable display name' }),
    actionHandler: z
      .string()
      .meta({ description: 'Handler route called when the action is triggered' }),
    icon: z
      .string()
      .default('')
      .meta({ description: 'Icon to display next to the action' })
      .exactOptional(),
    mime: z
      .string()
      .default('file')
      .meta({ description: 'Mimetype the action applies to' })
      .exactOptional(),
    permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(31n)
      .meta({ description: 'Required permissions on the file' })
      .exactOptional(),
    order: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(0n)
      .meta({ description: 'Ordering of the action in the menu' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuHandler = defineHandler({
  query: z.object({ name: z.string() }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const postOcsV2PhpAppsAppApiApiV2UiFilesActionsMenuHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    name: z.string().meta({ description: 'Unique name of the action' }),
    displayName: z.string().meta({ description: 'Human-readable display name' }),
    actionHandler: z
      .string()
      .meta({ description: 'Handler route called when the action is triggered' }),
    icon: z
      .string()
      .default('')
      .meta({ description: 'Icon to display next to the action' })
      .exactOptional(),
    mime: z
      .string()
      .default('file')
      .meta({ description: 'Mimetype the action applies to' })
      .exactOptional(),
    permissions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(31n)
      .meta({ description: 'Required permissions on the file' })
      .exactOptional(),
    order: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(0n)
      .meta({ description: 'Ordering of the action in the menu' })
      .exactOptional(),
    defaultAction: z
      .string()
      .default('')
      .meta({ description: "Whether this is the default action: one of '', 'default' or 'hidden'" })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpAppsAppApiApiV1UiTopMenuHandler = defineHandler({
  query: z.object({ name: z.string() }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: TopMenuSchema }) }),
})

export const postOcsV2PhpAppsAppApiApiV1UiTopMenuHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    name: z.string().meta({ description: 'Unique name of the menu entry' }),
    displayName: z.string().meta({ description: 'Human-readable display name' }),
    icon: z
      .string()
      .default('')
      .meta({ description: 'Icon to display for the menu entry' })
      .exactOptional(),
    adminRequired: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(0n)
      .meta({ description: 'Whether the entry is only visible to admins (1) or to everyone (0)' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1UiTopMenuHandler = defineHandler({
  query: z.object({ name: z.string() }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpAppsAppApiApiV1UiInitialStateHandler = defineHandler({
  query: z.object({ type: z.string(), name: z.string(), key: z.string() }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: InitialStateSchema }) }),
})

export const postOcsV2PhpAppsAppApiApiV1UiInitialStateHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    type: z.string().meta({ description: 'Page type the initial state belongs to' }),
    name: z.string().meta({ description: 'Name of the page' }),
    key: z.string().meta({ description: 'Initial state key' }),
    value: z.record(z.string(), z.object({})).meta({ description: 'Initial state value' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1UiInitialStateHandler = defineHandler({
  query: z.object({ type: z.string(), name: z.string(), key: z.string() }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpAppsAppApiApiV1UiScriptHandler = defineHandler({
  query: z.object({ type: z.string(), name: z.string(), path: z.string() }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ScriptSchema }) }),
})

export const postOcsV2PhpAppsAppApiApiV1UiScriptHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    type: z.string().meta({ description: 'Page type the script belongs to' }),
    name: z.string().meta({ description: 'Name of the page' }),
    path: z.string().meta({ description: 'Path to the script file inside the ExApp' }),
    afterAppId: z
      .string()
      .default('')
      .meta({ description: 'Load the script after the script of this app' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1UiScriptHandler = defineHandler({
  query: z.object({ type: z.string(), name: z.string(), path: z.string() }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpAppsAppApiApiV1UiStyleHandler = defineHandler({
  query: z.object({ type: z.string(), name: z.string(), path: z.string() }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: StyleSchema }) }),
})

export const postOcsV2PhpAppsAppApiApiV1UiStyleHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    type: z.string().meta({ description: 'Page type the style belongs to' }),
    name: z.string().meta({ description: 'Name of the page' }),
    path: z.string().meta({ description: 'Path to the style file inside the ExApp' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1UiStyleHandler = defineHandler({
  query: z.object({ type: z.string(), name: z.string(), path: z.string() }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpAppsAppApiApiV1UiSettingsHandler = defineHandler({
  query: z.object({ formId: z.string() }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.object({})) }),
  }),
})

export const postOcsV2PhpAppsAppApiApiV1UiSettingsHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    formScheme: z
      .record(z.string(), z.object({}))
      .meta({ description: 'Declarative settings form scheme' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1UiSettingsHandler = defineHandler({
  query: z.object({ formId: z.string() }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingHandler = defineHandler({
  query: z.object({ name: z.string() }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: TaskProcessingProviderSchema }),
  }),
})

export const postOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  json: z.object({
    provider: z
      .record(z.string(), z.object({}))
      .meta({ description: 'Task Processing provider definition' }),
    customTaskType: z
      .record(z.string(), z.object({}))
      .nullable()
      .meta({ description: 'Custom task type definition, or null' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingHandler = defineHandler({
  query: z.object({ name: z.string() }),
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const postOcsV2PhpAppsAppApiApiV1SetupCheckHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1SetupCheckHandler = defineHandler({
  header: z.object({
    'ex-app-id': z.string().exactOptional(),
    'ocs-apirequest': z.stringbool().default(true),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})
