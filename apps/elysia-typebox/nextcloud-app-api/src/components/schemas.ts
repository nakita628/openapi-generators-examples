import { t } from 'elysia'

export const CapabilitiesSchema = t.Object({
  app_api: t.Object({
    loglevel: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    version: t.String(),
  }),
})

export const ExAppConfigSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  appid: t.String(),
  configkey: t.String(),
  configvalue: t.String(),
  sensitive: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const ExAppConfigValueSchema = t.Object({ configkey: t.String(), configvalue: t.String() })

export const ExAppPreferenceSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  user_id: t.String(),
  appid: t.String(),
  configkey: t.String(),
  configvalue: t.String(),
  sensitive: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const FileActionSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  appid: t.String(),
  name: t.String(),
  display_name: t.String(),
  mime: t.String(),
  permissions: t.String(),
  order: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  icon: t.String(),
  action_handler: t.String(),
  version: t.String(),
  default_action: t.Union([t.String(), t.Null()]),
})

export const InitialStateSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  appid: t.String(),
  type: t.String(),
  name: t.String(),
  key: t.String(),
  value: t.Object({}),
})

export const NotificationSchema = t.Object({
  app: t.String(),
  user: t.String(),
  datetime: t.String(),
  object_type: t.String(),
  object_id: t.String(),
  subject: t.String(),
  message: t.String(),
  link: t.String(),
  icon: t.String(),
})

export const OCSMetaSchema = t.Object({
  status: t.String(),
  statuscode: t.Integer({ maximum: 9007199254740991 }),
  message: t.Optional(t.String()),
  totalitems: t.Optional(t.String()),
  itemsperpage: t.Optional(t.String()),
})

export const OccCommandSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  appid: t.String(),
  name: t.String(),
  description: t.String(),
  hidden: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  arguments: t.Array(t.Object({})),
  options: t.Array(t.Object({})),
  usages: t.Array(t.Object({})),
  execute_handler: t.String(),
})

export const PublicCapabilitiesSchema = t.Object({ app_api: t.Object({ version: t.String() }) })

export const ScriptSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  appid: t.String(),
  type: t.String(),
  name: t.String(),
  path: t.String(),
  after_app_id: t.String(),
})

export const StyleSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  appid: t.String(),
  type: t.String(),
  name: t.String(),
  path: t.String(),
})

export const TalkBotSchema = t.Object({ id: t.String(), secret: t.String() })

export const TaskProcessingProviderSchema = t.Object({
  id: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  app_id: t.Union([t.String(), t.Null()]),
  name: t.Union([t.String(), t.Null()]),
  display_name: t.Union([t.String(), t.Null()]),
  task_type: t.Union([t.String(), t.Null()]),
  provider: t.Union([t.String(), t.Null()]),
  custom_task_type: t.Union([t.String(), t.Null()]),
})

export const TopMenuSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  appid: t.String(),
  name: t.String(),
  display_name: t.String(),
  icon: t.String(),
  admin_required: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})
