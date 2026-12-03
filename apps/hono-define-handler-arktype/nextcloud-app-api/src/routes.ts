import { defineHandler } from 'hono/factory'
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

export const postOcsV2PhpAppsAppApiApiV1LogHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      level: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Log level (0 - debug, 1 - info, 2 - warning, 3 - error, 4 - fatal)'),
      message: type('string').describe('Message to log'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsAppApiApiV1UsersHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) })['~standard'],
  },
})

export const putOcsV2PhpAppsAppApiAppsStatusAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      progress: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Initialization progress in percent (0-100)'),
      'error?': type('string').describe('Error message in case the initialization failed'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const putOcsV2PhpAppsAppApiExAppStatusHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      progress: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Initialization progress in percent (0-100)'),
      'error?': type('string').describe('Error message in case the initialization failed'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsAppApiExAppStateHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    })['~standard'],
  },
})

export const getOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsoluteHandler = defineHandler({
  query: { '~standard': type({ url: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ absolute_url: 'string' }) }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsAppApiApiV1ExAppConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      configKey: type('string').describe('Configuration key'),
      configValue: type({}).describe('Configuration value'),
      'sensitive?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('Whether the value is sensitive and should be stored encrypted (1) or not (0)'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ExAppConfigSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsAppApiApiV1ExAppConfigHandler = defineHandler({
  query: {
    '~standard': type({
      'configKeys[]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsAppApiApiV1ExAppConfigGetValuesHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ configKeys: type('string[]').describe('Configuration keys to retrieve') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(ExAppConfigValueSchema).array() }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsAppApiApiV1ExAppPreferenceHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      configKey: type('string').describe('Preference key'),
      configValue: type({}).describe('Preference value'),
      'sensitive?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('Whether the value is sensitive and should be stored encrypted (1) or not (0)'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ExAppPreferenceSchema }) })[
      '~standard'
    ],
  },
})

export const deleteOcsV2PhpAppsAppApiApiV1ExAppPreferenceHandler = defineHandler({
  query: {
    '~standard': type({
      'configKeys[]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsAppApiApiV1ExAppPreferenceGetValuesHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ configKeys: type('string[]').describe('Preference keys to retrieve') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type(ExAppConfigValueSchema).array() }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsAppApiApiV1NotificationHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'authorization-app-api?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      params: type({ '[string]': type({}) }).describe('Notification parameters'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: NotificationSchema }) })[
      '~standard'
    ],
  },
})

export const getOcsV2PhpAppsAppApiApiV1OccCommandHandler = defineHandler({
  query: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: OccCommandSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsAppApiApiV1OccCommandHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string').describe('Name of the command'),
      description: type('string').describe('Description of the command'),
      execute_handler: type('string').describe('Handler route called when the command is executed'),
      'hidden?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Whether the command is hidden from the command list (1) or not (0)'),
      'arguments?': type(type({})).array().describe('Command argument definitions'),
      'options?': type(type({})).array().describe('Command option definitions'),
      'usages?': type(type({})).array().describe('Example usages of the command'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsAppApiApiV1OccCommandHandler = defineHandler({
  query: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsAppApiApiV1TalkBotHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string').describe('Bot display name'),
      route: type('string').describe('ExApp route that receives bot messages'),
      description: type('string').describe('Description of the bot'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: TalkBotSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsAppApiApiV1TalkBotHandler = defineHandler({
  query: { '~standard': type({ route: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'boolean' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRouteHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', route: type('string').and(/^.+$/) })['~standard'] },
  header: {
    '~standard': type({
      'x-nextcloud-talk-random?': 'string',
      'x-nextcloud-talk-signature?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuHandler = defineHandler({
  query: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: FileActionSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string').describe('Unique name of the action'),
      displayName: type('string').describe('Human-readable display name'),
      actionHandler: type('string').describe('Handler route called when the action is triggered'),
      'icon?': type('string').describe('Icon to display next to the action'),
      'mime?': type('string').describe('Mimetype the action applies to'),
      'permissions?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Required permissions on the file'),
      'order?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Ordering of the action in the menu'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuHandler = defineHandler({
  query: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsAppApiApiV2UiFilesActionsMenuHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string').describe('Unique name of the action'),
      displayName: type('string').describe('Human-readable display name'),
      actionHandler: type('string').describe('Handler route called when the action is triggered'),
      'icon?': type('string').describe('Icon to display next to the action'),
      'mime?': type('string').describe('Mimetype the action applies to'),
      'permissions?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Required permissions on the file'),
      'order?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Ordering of the action in the menu'),
      'defaultAction?': type('string').describe(
        "Whether this is the default action: one of '', 'default' or 'hidden'",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsAppApiApiV1UiTopMenuHandler = defineHandler({
  query: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: TopMenuSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsAppApiApiV1UiTopMenuHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string').describe('Unique name of the menu entry'),
      displayName: type('string').describe('Human-readable display name'),
      'icon?': type('string').describe('Icon to display for the menu entry'),
      'adminRequired?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Whether the entry is only visible to admins (1) or to everyone (0)'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsAppApiApiV1UiTopMenuHandler = defineHandler({
  query: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsAppApiApiV1UiInitialStateHandler = defineHandler({
  query: { '~standard': type({ type: 'string', name: 'string', key: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: InitialStateSchema }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsAppApiApiV1UiInitialStateHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      type: type('string').describe('Page type the initial state belongs to'),
      name: type('string').describe('Name of the page'),
      key: type('string').describe('Initial state key'),
      value: type({ '[string]': type({}) }).describe('Initial state value'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsAppApiApiV1UiInitialStateHandler = defineHandler({
  query: { '~standard': type({ type: 'string', name: 'string', key: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsAppApiApiV1UiScriptHandler = defineHandler({
  query: { '~standard': type({ type: 'string', name: 'string', path: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: ScriptSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsAppApiApiV1UiScriptHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      type: type('string').describe('Page type the script belongs to'),
      name: type('string').describe('Name of the page'),
      path: type('string').describe('Path to the script file inside the ExApp'),
      'afterAppId?': type('string').describe('Load the script after the script of this app'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsAppApiApiV1UiScriptHandler = defineHandler({
  query: { '~standard': type({ type: 'string', name: 'string', path: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsAppApiApiV1UiStyleHandler = defineHandler({
  query: { '~standard': type({ type: 'string', name: 'string', path: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: StyleSchema }) })['~standard'],
  },
})

export const postOcsV2PhpAppsAppApiApiV1UiStyleHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      type: type('string').describe('Page type the style belongs to'),
      name: type('string').describe('Name of the page'),
      path: type('string').describe('Path to the style file inside the ExApp'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsAppApiApiV1UiStyleHandler = defineHandler({
  query: { '~standard': type({ type: 'string', name: 'string', path: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsAppApiApiV1UiSettingsHandler = defineHandler({
  query: { '~standard': type({ formId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type({}) }) }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsAppApiApiV1UiSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      formScheme: type({ '[string]': type({}) }).describe('Declarative settings form scheme'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsAppApiApiV1UiSettingsHandler = defineHandler({
  query: { '~standard': type({ formId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingHandler = defineHandler({
  query: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: TaskProcessingProviderSchema }) })[
      '~standard'
    ],
  },
})

export const postOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      provider: type({ '[string]': type({}) }).describe('Task Processing provider definition'),
      'customTaskType?': type(type({ '[string]': type({}) }))
        .or('null')
        .describe('Custom task type definition, or null'),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingHandler = defineHandler({
  query: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const postOcsV2PhpAppsAppApiApiV1SetupCheckHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsAppApiApiV1SetupCheckHandler = defineHandler({
  header: {
    '~standard': type({
      'ex-app-id?': 'string',
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})
