import { Type, type Static } from 'typebox'

export const CapabilitiesSchema = Type.Object(
  { app_api: Type.Object({ loglevel: Type.Integer(), version: Type.String() }) },
  { ref: 'Capabilities' },
)

export type Capabilities = Static<typeof CapabilitiesSchema>

export const ExAppConfigSchema = Type.Object(
  {
    id: Type.Integer(),
    appid: Type.String(),
    configkey: Type.String(),
    configvalue: Type.String(),
    sensitive: Type.Integer(),
  },
  { ref: 'ExAppConfig' },
)

export type ExAppConfig = Static<typeof ExAppConfigSchema>

export const ExAppConfigValueSchema = Type.Object(
  { configkey: Type.String(), configvalue: Type.String() },
  { ref: 'ExAppConfigValue' },
)

export type ExAppConfigValue = Static<typeof ExAppConfigValueSchema>

export const ExAppPreferenceSchema = Type.Object(
  {
    id: Type.Integer(),
    user_id: Type.String(),
    appid: Type.String(),
    configkey: Type.String(),
    configvalue: Type.String(),
    sensitive: Type.Integer(),
  },
  { ref: 'ExAppPreference' },
)

export type ExAppPreference = Static<typeof ExAppPreferenceSchema>

export const FileActionSchema = Type.Object(
  {
    id: Type.Integer(),
    appid: Type.String(),
    name: Type.String(),
    display_name: Type.String(),
    mime: Type.String(),
    permissions: Type.String(),
    order: Type.Integer(),
    icon: Type.String(),
    action_handler: Type.String(),
    version: Type.String(),
    default_action: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'FileAction' },
)

export type FileAction = Static<typeof FileActionSchema>

export const InitialStateSchema = Type.Object(
  {
    id: Type.Integer(),
    appid: Type.String(),
    type: Type.String(),
    name: Type.String(),
    key: Type.String(),
    value: Type.Object({}),
  },
  { ref: 'InitialState' },
)

export type InitialState = Static<typeof InitialStateSchema>

export const NotificationSchema = Type.Object(
  {
    app: Type.String(),
    user: Type.String(),
    datetime: Type.String(),
    object_type: Type.String(),
    object_id: Type.String(),
    subject: Type.String(),
    message: Type.String(),
    link: Type.String(),
    icon: Type.String(),
  },
  { ref: 'Notification' },
)

export type Notification = Static<typeof NotificationSchema>

export const OCSMetaSchema = Type.Object(
  {
    status: Type.String(),
    statuscode: Type.Integer(),
    message: Type.Optional(Type.String()),
    totalitems: Type.Optional(Type.String()),
    itemsperpage: Type.Optional(Type.String()),
  },
  { ref: 'OCSMeta' },
)

export type OCSMeta = Static<typeof OCSMetaSchema>

export const OccCommandSchema = Type.Object(
  {
    id: Type.Integer(),
    appid: Type.String(),
    name: Type.String(),
    description: Type.String(),
    hidden: Type.Integer(),
    arguments: Type.Array(Type.Object({})),
    options: Type.Array(Type.Object({})),
    usages: Type.Array(Type.Object({})),
    execute_handler: Type.String(),
  },
  { ref: 'OccCommand' },
)

export type OccCommand = Static<typeof OccCommandSchema>

export const PublicCapabilitiesSchema = Type.Object(
  { app_api: Type.Object({ version: Type.String() }) },
  { ref: 'PublicCapabilities' },
)

export type PublicCapabilities = Static<typeof PublicCapabilitiesSchema>

export const ScriptSchema = Type.Object(
  {
    id: Type.Integer(),
    appid: Type.String(),
    type: Type.String(),
    name: Type.String(),
    path: Type.String(),
    after_app_id: Type.String(),
  },
  { ref: 'Script' },
)

export type Script = Static<typeof ScriptSchema>

export const StyleSchema = Type.Object(
  {
    id: Type.Integer(),
    appid: Type.String(),
    type: Type.String(),
    name: Type.String(),
    path: Type.String(),
  },
  { ref: 'Style' },
)

export type Style = Static<typeof StyleSchema>

export const TalkBotSchema = Type.Object(
  { id: Type.String(), secret: Type.String() },
  { ref: 'TalkBot' },
)

export type TalkBot = Static<typeof TalkBotSchema>

export const TaskProcessingProviderSchema = Type.Object(
  {
    id: Type.Union([Type.Integer(), Type.Null()]),
    app_id: Type.Union([Type.String(), Type.Null()]),
    name: Type.Union([Type.String(), Type.Null()]),
    display_name: Type.Union([Type.String(), Type.Null()]),
    task_type: Type.Union([Type.String(), Type.Null()]),
    provider: Type.Union([Type.String(), Type.Null()]),
    custom_task_type: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'TaskProcessingProvider' },
)

export type TaskProcessingProvider = Static<typeof TaskProcessingProviderSchema>

export const TopMenuSchema = Type.Object(
  {
    id: Type.Integer(),
    appid: Type.String(),
    name: Type.String(),
    display_name: Type.String(),
    icon: Type.String(),
    admin_required: Type.Integer(),
  },
  { ref: 'TopMenu' },
)

export type TopMenu = Static<typeof TopMenuSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
