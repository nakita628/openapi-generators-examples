import { type } from 'arktype'

export const CapabilitiesSchema = type({
  app_api: type({
    loglevel: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    version: 'string',
  }),
})

export type Capabilities = typeof CapabilitiesSchema.infer

export const ExAppConfigSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  appid: 'string',
  configkey: 'string',
  configvalue: 'string',
  sensitive: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ExAppConfig = typeof ExAppConfigSchema.infer

export const ExAppConfigValueSchema = type({ configkey: 'string', configvalue: 'string' })

export type ExAppConfigValue = typeof ExAppConfigValueSchema.infer

export const ExAppPreferenceSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  user_id: 'string',
  appid: 'string',
  configkey: 'string',
  configvalue: 'string',
  sensitive: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ExAppPreference = typeof ExAppPreferenceSchema.infer

export const FileActionSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  appid: 'string',
  name: 'string',
  display_name: 'string',
  mime: 'string',
  permissions: 'string',
  order: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  icon: 'string',
  action_handler: 'string',
  version: 'string',
  default_action: 'string | null',
})

export type FileAction = typeof FileActionSchema.infer

export const InitialStateSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  appid: 'string',
  type: 'string',
  name: 'string',
  key: 'string',
  value: type({}),
})

export type InitialState = typeof InitialStateSchema.infer

export const NotificationSchema = type({
  app: 'string',
  user: 'string',
  datetime: 'string',
  object_type: 'string',
  object_id: 'string',
  subject: 'string',
  message: 'string',
  link: 'string',
  icon: 'string',
})

export type Notification = typeof NotificationSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

export type OCSMeta = typeof OCSMetaSchema.infer

export const OccCommandSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  appid: 'string',
  name: 'string',
  description: 'string',
  hidden: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  arguments: type(type({})).array(),
  options: type(type({})).array(),
  usages: type(type({})).array(),
  execute_handler: 'string',
})

export type OccCommand = typeof OccCommandSchema.infer

export const PublicCapabilitiesSchema = type({ app_api: type({ version: 'string' }) })

export type PublicCapabilities = typeof PublicCapabilitiesSchema.infer

export const ScriptSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  appid: 'string',
  type: 'string',
  name: 'string',
  path: 'string',
  after_app_id: 'string',
})

export type Script = typeof ScriptSchema.infer

export const StyleSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  appid: 'string',
  type: 'string',
  name: 'string',
  path: 'string',
})

export type Style = typeof StyleSchema.infer

export const TalkBotSchema = type({ id: 'string', secret: 'string' })

export type TalkBot = typeof TalkBotSchema.infer

export const TaskProcessingProviderSchema = type({
  id: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  app_id: 'string | null',
  name: 'string | null',
  display_name: 'string | null',
  task_type: 'string | null',
  provider: 'string | null',
  custom_task_type: 'string | null',
})

export type TaskProcessingProvider = typeof TaskProcessingProviderSchema.infer

export const TopMenuSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  appid: 'string',
  name: 'string',
  display_name: 'string',
  icon: 'string',
  admin_required: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type TopMenu = typeof TopMenuSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
