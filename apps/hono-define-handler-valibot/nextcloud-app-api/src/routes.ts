import { defineHandler } from 'hono/factory'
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

export const postOcsV2PhpAppsAppApiApiV1LogHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    level: v.pipe(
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
      v.description('Log level (0 - debug, 1 - info, 2 - warning, 3 - error, 4 - fatal)'),
    ),
    message: v.pipe(v.string(), v.description('Message to log')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const getOcsV2PhpAppsAppApiApiV1UsersHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(v.string()) }) }),
})

export const putOcsV2PhpAppsAppApiAppsStatusAppIdHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    progress: v.pipe(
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
      v.description('Initialization progress in percent (0-100)'),
    ),
    error: v.pipe(
      v.optional(v.string(), ''),
      v.description('Error message in case the initialization failed'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const putOcsV2PhpAppsAppApiExAppStatusHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    progress: v.pipe(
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
      v.description('Initialization progress in percent (0-100)'),
    ),
    error: v.pipe(
      v.optional(v.string(), ''),
      v.description('Error message in case the initialization failed'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const getOcsV2PhpAppsAppApiExAppStateHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  }),
})

export const getOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsoluteHandler = defineHandler({
  query: v.object({ url: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ absolute_url: v.string() }) }),
  }),
})

export const postOcsV2PhpAppsAppApiApiV1ExAppConfigHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    configKey: v.pipe(v.string(), v.description('Configuration key')),
    configValue: v.pipe(v.object({}), v.description('Configuration value')),
    sensitive: v.pipe(
      v.optional(
        v.nullable(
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
        null,
      ),
      v.description('Whether the value is sensitive and should be stored encrypted (1) or not (0)'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ExAppConfigSchema }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1ExAppConfigHandler = defineHandler({
  query: v.object({
    'configKeys[]': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  }),
})

export const postOcsV2PhpAppsAppApiApiV1ExAppConfigGetValuesHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    configKeys: v.pipe(v.array(v.string()), v.description('Configuration keys to retrieve')),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(ExAppConfigValueSchema) }),
  }),
})

export const postOcsV2PhpAppsAppApiApiV1ExAppPreferenceHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    configKey: v.pipe(v.string(), v.description('Preference key')),
    configValue: v.pipe(v.object({}), v.description('Preference value')),
    sensitive: v.pipe(
      v.optional(
        v.nullable(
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
        null,
      ),
      v.description('Whether the value is sensitive and should be stored encrypted (1) or not (0)'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ExAppPreferenceSchema }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1ExAppPreferenceHandler = defineHandler({
  query: v.object({
    'configKeys[]': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  }),
})

export const postOcsV2PhpAppsAppApiApiV1ExAppPreferenceGetValuesHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    configKeys: v.pipe(v.array(v.string()), v.description('Preference keys to retrieve')),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(ExAppConfigValueSchema) }),
  }),
})

export const postOcsV2PhpAppsAppApiApiV1NotificationHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'authorization-app-api': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    params: v.pipe(v.record(v.string(), v.object({})), v.description('Notification parameters')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: NotificationSchema }) }),
})

export const getOcsV2PhpAppsAppApiApiV1OccCommandHandler = defineHandler({
  query: v.object({ name: v.string() }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: OccCommandSchema }) }),
})

export const postOcsV2PhpAppsAppApiApiV1OccCommandHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    name: v.pipe(v.string(), v.description('Name of the command')),
    description: v.pipe(v.string(), v.description('Description of the command')),
    execute_handler: v.pipe(
      v.string(),
      v.description('Handler route called when the command is executed'),
    ),
    hidden: v.pipe(
      v.optional(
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
        0n,
      ),
      v.description('Whether the command is hidden from the command list (1) or not (0)'),
    ),
    arguments: v.pipe(
      v.optional(v.array(v.object({})), []),
      v.description('Command argument definitions'),
    ),
    options: v.pipe(
      v.optional(v.array(v.object({})), []),
      v.description('Command option definitions'),
    ),
    usages: v.pipe(
      v.optional(v.array(v.object({})), []),
      v.description('Example usages of the command'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1OccCommandHandler = defineHandler({
  query: v.object({ name: v.string() }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const postOcsV2PhpAppsAppApiApiV1TalkBotHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    name: v.pipe(v.string(), v.description('Bot display name')),
    route: v.pipe(v.string(), v.description('ExApp route that receives bot messages')),
    description: v.pipe(v.string(), v.description('Description of the bot')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: TalkBotSchema }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1TalkBotHandler = defineHandler({
  query: v.object({ route: v.string() }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }),
})

export const postOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRouteHandler = defineHandler({
  param: v.object({ appId: v.string(), route: v.pipe(v.string(), v.regex(/^.+$/)) }),
  header: v.object({
    'x-nextcloud-talk-random': v.optional(v.string()),
    'x-nextcloud-talk-signature': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuHandler = defineHandler({
  query: v.object({ name: v.string() }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: FileActionSchema }) }),
})

export const postOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    name: v.pipe(v.string(), v.description('Unique name of the action')),
    displayName: v.pipe(v.string(), v.description('Human-readable display name')),
    actionHandler: v.pipe(
      v.string(),
      v.description('Handler route called when the action is triggered'),
    ),
    icon: v.pipe(v.optional(v.string(), ''), v.description('Icon to display next to the action')),
    mime: v.pipe(v.optional(v.string(), 'file'), v.description('Mimetype the action applies to')),
    permissions: v.pipe(
      v.optional(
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
        31n,
      ),
      v.description('Required permissions on the file'),
    ),
    order: v.pipe(
      v.optional(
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
        0n,
      ),
      v.description('Ordering of the action in the menu'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuHandler = defineHandler({
  query: v.object({ name: v.string() }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const postOcsV2PhpAppsAppApiApiV2UiFilesActionsMenuHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    name: v.pipe(v.string(), v.description('Unique name of the action')),
    displayName: v.pipe(v.string(), v.description('Human-readable display name')),
    actionHandler: v.pipe(
      v.string(),
      v.description('Handler route called when the action is triggered'),
    ),
    icon: v.pipe(v.optional(v.string(), ''), v.description('Icon to display next to the action')),
    mime: v.pipe(v.optional(v.string(), 'file'), v.description('Mimetype the action applies to')),
    permissions: v.pipe(
      v.optional(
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
        31n,
      ),
      v.description('Required permissions on the file'),
    ),
    order: v.pipe(
      v.optional(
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
        0n,
      ),
      v.description('Ordering of the action in the menu'),
    ),
    defaultAction: v.pipe(
      v.optional(v.string(), ''),
      v.description("Whether this is the default action: one of '', 'default' or 'hidden'"),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const getOcsV2PhpAppsAppApiApiV1UiTopMenuHandler = defineHandler({
  query: v.object({ name: v.string() }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: TopMenuSchema }) }),
})

export const postOcsV2PhpAppsAppApiApiV1UiTopMenuHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    name: v.pipe(v.string(), v.description('Unique name of the menu entry')),
    displayName: v.pipe(v.string(), v.description('Human-readable display name')),
    icon: v.pipe(v.optional(v.string(), ''), v.description('Icon to display for the menu entry')),
    adminRequired: v.pipe(
      v.optional(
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
        0n,
      ),
      v.description('Whether the entry is only visible to admins (1) or to everyone (0)'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1UiTopMenuHandler = defineHandler({
  query: v.object({ name: v.string() }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const getOcsV2PhpAppsAppApiApiV1UiInitialStateHandler = defineHandler({
  query: v.object({ type: v.string(), name: v.string(), key: v.string() }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: InitialStateSchema }) }),
})

export const postOcsV2PhpAppsAppApiApiV1UiInitialStateHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    type: v.pipe(v.string(), v.description('Page type the initial state belongs to')),
    name: v.pipe(v.string(), v.description('Name of the page')),
    key: v.pipe(v.string(), v.description('Initial state key')),
    value: v.pipe(v.record(v.string(), v.object({})), v.description('Initial state value')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1UiInitialStateHandler = defineHandler({
  query: v.object({ type: v.string(), name: v.string(), key: v.string() }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const getOcsV2PhpAppsAppApiApiV1UiScriptHandler = defineHandler({
  query: v.object({ type: v.string(), name: v.string(), path: v.string() }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ScriptSchema }) }),
})

export const postOcsV2PhpAppsAppApiApiV1UiScriptHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    type: v.pipe(v.string(), v.description('Page type the script belongs to')),
    name: v.pipe(v.string(), v.description('Name of the page')),
    path: v.pipe(v.string(), v.description('Path to the script file inside the ExApp')),
    afterAppId: v.pipe(
      v.optional(v.string(), ''),
      v.description('Load the script after the script of this app'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1UiScriptHandler = defineHandler({
  query: v.object({ type: v.string(), name: v.string(), path: v.string() }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const getOcsV2PhpAppsAppApiApiV1UiStyleHandler = defineHandler({
  query: v.object({ type: v.string(), name: v.string(), path: v.string() }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: StyleSchema }) }),
})

export const postOcsV2PhpAppsAppApiApiV1UiStyleHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    type: v.pipe(v.string(), v.description('Page type the style belongs to')),
    name: v.pipe(v.string(), v.description('Name of the page')),
    path: v.pipe(v.string(), v.description('Path to the style file inside the ExApp')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1UiStyleHandler = defineHandler({
  query: v.object({ type: v.string(), name: v.string(), path: v.string() }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const getOcsV2PhpAppsAppApiApiV1UiSettingsHandler = defineHandler({
  query: v.object({ formId: v.string() }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.object({})) }),
  }),
})

export const postOcsV2PhpAppsAppApiApiV1UiSettingsHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    formScheme: v.pipe(
      v.record(v.string(), v.object({})),
      v.description('Declarative settings form scheme'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1UiSettingsHandler = defineHandler({
  query: v.object({ formId: v.string() }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingHandler = defineHandler({
  query: v.object({ name: v.string() }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: TaskProcessingProviderSchema }),
  }),
})

export const postOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    provider: v.pipe(
      v.record(v.string(), v.object({})),
      v.description('Task Processing provider definition'),
    ),
    customTaskType: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.object({}))),
        v.description('Custom task type definition, or null'),
      ),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingHandler = defineHandler({
  query: v.object({ name: v.string() }),
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const postOcsV2PhpAppsAppApiApiV1SetupCheckHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpAppsAppApiApiV1SetupCheckHandler = defineHandler({
  header: v.object({
    'ex-app-id': v.optional(v.string()),
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})
