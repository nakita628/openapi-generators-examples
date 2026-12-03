import * as v from 'valibot'

export const CapabilitiesSchema = v.object({
  app_api: v.object({
    loglevel: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    version: v.string(),
  }),
})

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const ExAppConfigSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  appid: v.string(),
  configkey: v.string(),
  configvalue: v.string(),
  sensitive: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type ExAppConfig = v.InferOutput<typeof ExAppConfigSchema>

export const ExAppConfigValueSchema = v.object({ configkey: v.string(), configvalue: v.string() })

export type ExAppConfigValue = v.InferOutput<typeof ExAppConfigValueSchema>

export const ExAppPreferenceSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  user_id: v.string(),
  appid: v.string(),
  configkey: v.string(),
  configvalue: v.string(),
  sensitive: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type ExAppPreference = v.InferOutput<typeof ExAppPreferenceSchema>

export const FileActionSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  appid: v.string(),
  name: v.string(),
  display_name: v.string(),
  mime: v.string(),
  permissions: v.string(),
  order: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  icon: v.string(),
  action_handler: v.string(),
  version: v.string(),
  default_action: v.nullable(v.string()),
})

export type FileAction = v.InferOutput<typeof FileActionSchema>

export const InitialStateSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  appid: v.string(),
  type: v.string(),
  name: v.string(),
  key: v.string(),
  value: v.object({}),
})

export type InitialState = v.InferOutput<typeof InitialStateSchema>

export const NotificationSchema = v.object({
  app: v.string(),
  user: v.string(),
  datetime: v.string(),
  object_type: v.string(),
  object_id: v.string(),
  subject: v.string(),
  message: v.string(),
  link: v.string(),
  icon: v.string(),
})

export type Notification = v.InferOutput<typeof NotificationSchema>

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const OccCommandSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  appid: v.string(),
  name: v.string(),
  description: v.string(),
  hidden: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  arguments: v.array(v.object({})),
  options: v.array(v.object({})),
  usages: v.array(v.object({})),
  execute_handler: v.string(),
})

export type OccCommand = v.InferOutput<typeof OccCommandSchema>

export const PublicCapabilitiesSchema = v.object({ app_api: v.object({ version: v.string() }) })

export type PublicCapabilities = v.InferOutput<typeof PublicCapabilitiesSchema>

export const ScriptSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  appid: v.string(),
  type: v.string(),
  name: v.string(),
  path: v.string(),
  after_app_id: v.string(),
})

export type Script = v.InferOutput<typeof ScriptSchema>

export const StyleSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  appid: v.string(),
  type: v.string(),
  name: v.string(),
  path: v.string(),
})

export type Style = v.InferOutput<typeof StyleSchema>

export const TalkBotSchema = v.object({ id: v.string(), secret: v.string() })

export type TalkBot = v.InferOutput<typeof TalkBotSchema>

export const TaskProcessingProviderSchema = v.object({
  id: v.nullable(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  app_id: v.nullable(v.string()),
  name: v.nullable(v.string()),
  display_name: v.nullable(v.string()),
  task_type: v.nullable(v.string()),
  provider: v.nullable(v.string()),
  custom_task_type: v.nullable(v.string()),
})

export type TaskProcessingProvider = v.InferOutput<typeof TaskProcessingProviderSchema>

export const TopMenuSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  appid: v.string(),
  name: v.string(),
  display_name: v.string(),
  icon: v.string(),
  admin_required: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type TopMenu = v.InferOutput<typeof TopMenuSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
