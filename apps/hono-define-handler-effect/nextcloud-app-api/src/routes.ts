import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CapabilitiesSchema = Schema.Struct({
  app_api: Schema.Struct({
    loglevel: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    version: Schema.String,
  }),
})

export type Capabilities = Schema.Schema.Type<typeof CapabilitiesSchema>

export const ExAppConfigSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  appid: Schema.String,
  configkey: Schema.String,
  configvalue: Schema.String,
  sensitive: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type ExAppConfig = Schema.Schema.Type<typeof ExAppConfigSchema>

export const ExAppConfigValueSchema = Schema.Struct({
  configkey: Schema.String,
  configvalue: Schema.String,
})

export type ExAppConfigValue = Schema.Schema.Type<typeof ExAppConfigValueSchema>

export const ExAppPreferenceSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  user_id: Schema.String,
  appid: Schema.String,
  configkey: Schema.String,
  configvalue: Schema.String,
  sensitive: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type ExAppPreference = Schema.Schema.Type<typeof ExAppPreferenceSchema>

export const FileActionSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  appid: Schema.String,
  name: Schema.String,
  display_name: Schema.String,
  mime: Schema.String,
  permissions: Schema.String,
  order: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  icon: Schema.String,
  action_handler: Schema.String,
  version: Schema.String,
  default_action: Schema.NullOr(Schema.String),
})

export type FileAction = Schema.Schema.Type<typeof FileActionSchema>

export const InitialStateSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  appid: Schema.String,
  type: Schema.String,
  name: Schema.String,
  key: Schema.String,
  value: Schema.Struct({}),
})

export type InitialState = Schema.Schema.Type<typeof InitialStateSchema>

export const NotificationSchema = Schema.Struct({
  app: Schema.String,
  user: Schema.String,
  datetime: Schema.String,
  object_type: Schema.String,
  object_id: Schema.String,
  subject: Schema.String,
  message: Schema.String,
  link: Schema.String,
  icon: Schema.String,
})

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const OCSMetaSchema = Schema.Struct({
  status: Schema.String,
  statuscode: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
  totalitems: Schema.optionalKey(Schema.String),
  itemsperpage: Schema.optionalKey(Schema.String),
})

export type OCSMeta = Schema.Schema.Type<typeof OCSMetaSchema>

export const OccCommandSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  appid: Schema.String,
  name: Schema.String,
  description: Schema.String,
  hidden: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  arguments: Schema.Array(Schema.Struct({})),
  options: Schema.Array(Schema.Struct({})),
  usages: Schema.Array(Schema.Struct({})),
  execute_handler: Schema.String,
})

export type OccCommand = Schema.Schema.Type<typeof OccCommandSchema>

export const PublicCapabilitiesSchema = Schema.Struct({
  app_api: Schema.Struct({ version: Schema.String }),
})

export type PublicCapabilities = Schema.Schema.Type<typeof PublicCapabilitiesSchema>

export const ScriptSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  appid: Schema.String,
  type: Schema.String,
  name: Schema.String,
  path: Schema.String,
  after_app_id: Schema.String,
})

export type Script = Schema.Schema.Type<typeof ScriptSchema>

export const StyleSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  appid: Schema.String,
  type: Schema.String,
  name: Schema.String,
  path: Schema.String,
})

export type Style = Schema.Schema.Type<typeof StyleSchema>

export const TalkBotSchema = Schema.Struct({ id: Schema.String, secret: Schema.String })

export type TalkBot = Schema.Schema.Type<typeof TalkBotSchema>

export const TaskProcessingProviderSchema = Schema.Struct({
  id: Schema.NullOr(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  app_id: Schema.NullOr(Schema.String),
  name: Schema.NullOr(Schema.String),
  display_name: Schema.NullOr(Schema.String),
  task_type: Schema.NullOr(Schema.String),
  provider: Schema.NullOr(Schema.String),
  custom_task_type: Schema.NullOr(Schema.String),
})

export type TaskProcessingProvider = Schema.Schema.Type<typeof TaskProcessingProviderSchema>

export const TopMenuSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  appid: Schema.String,
  name: Schema.String,
  display_name: Schema.String,
  icon: Schema.String,
  admin_required: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type TopMenu = Schema.Schema.Type<typeof TopMenuSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const postOcsV2PhpAppsAppApiApiV1LogHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      level: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'Log level (0 - debug, 1 - info, 2 - warning, 3 - error, 4 - fatal)',
        }),
      message: Schema.String.annotate({ description: 'Message to log' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const getOcsV2PhpAppsAppApiApiV1UsersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(Schema.String) }),
    }),
  ),
})

export const putOcsV2PhpAppsAppApiAppsStatusAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      progress: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Initialization progress in percent (0-100)' }),
      error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'Error message in case the initialization failed',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const putOcsV2PhpAppsAppApiExAppStatusHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      progress: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Initialization progress in percent (0-100)' }),
      error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'Error message in case the initialization failed',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const getOcsV2PhpAppsAppApiExAppStateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      }),
    }),
  ),
})

export const getOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsoluteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({ absolute_url: Schema.String }),
      }),
    }),
  ),
})

export const postOcsV2PhpAppsAppApiApiV1ExAppConfigHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      configKey: Schema.String.annotate({ description: 'Configuration key' }),
      configValue: Schema.Struct({}).annotate({ description: 'Configuration value' }),
      sensitive: Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({
          description:
            'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ExAppConfigSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsAppApiApiV1ExAppConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'configKeys[]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      }),
    }),
  ),
})

export const postOcsV2PhpAppsAppApiApiV1ExAppConfigGetValuesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      configKeys: Schema.Array(Schema.String).annotate({
        description: 'Configuration keys to retrieve',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ExAppConfigValueSchema) }),
    }),
  ),
})

export const postOcsV2PhpAppsAppApiApiV1ExAppPreferenceHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      configKey: Schema.String.annotate({ description: 'Preference key' }),
      configValue: Schema.Struct({}).annotate({ description: 'Preference value' }),
      sensitive: Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({
          description:
            'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ExAppPreferenceSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsAppApiApiV1ExAppPreferenceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'configKeys[]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      }),
    }),
  ),
})

export const postOcsV2PhpAppsAppApiApiV1ExAppPreferenceGetValuesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      configKeys: Schema.Array(Schema.String).annotate({
        description: 'Preference keys to retrieve',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ExAppConfigValueSchema) }),
    }),
  ),
})

export const postOcsV2PhpAppsAppApiApiV1NotificationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'authorization-app-api': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      params: Schema.Record(Schema.String, Schema.Struct({})).annotate({
        description: 'Notification parameters',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: NotificationSchema }) }),
  ),
})

export const getOcsV2PhpAppsAppApiApiV1OccCommandHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: OccCommandSchema }) }),
  ),
})

export const postOcsV2PhpAppsAppApiApiV1OccCommandHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'Name of the command' }),
      description: Schema.String.annotate({ description: 'Description of the command' }),
      execute_handler: Schema.String.annotate({
        description: 'Handler route called when the command is executed',
      }),
      hidden: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
        .annotate({
          description: 'Whether the command is hidden from the command list (1) or not (0)',
        }),
      arguments: Schema.Array(Schema.Struct({}))
        .pipe(Schema.withDecodingDefault(Effect.succeed([])))
        .annotate({ description: 'Command argument definitions' }),
      options: Schema.Array(Schema.Struct({}))
        .pipe(Schema.withDecodingDefault(Effect.succeed([])))
        .annotate({ description: 'Command option definitions' }),
      usages: Schema.Array(Schema.Struct({}))
        .pipe(Schema.withDecodingDefault(Effect.succeed([])))
        .annotate({ description: 'Example usages of the command' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const deleteOcsV2PhpAppsAppApiApiV1OccCommandHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const postOcsV2PhpAppsAppApiApiV1TalkBotHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'Bot display name' }),
      route: Schema.String.annotate({ description: 'ExApp route that receives bot messages' }),
      description: Schema.String.annotate({ description: 'Description of the bot' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: TalkBotSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsAppApiApiV1TalkBotHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ route: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Boolean }) }),
  ),
})

export const postOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRouteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ appId: Schema.String, route: Schema.String.check(Schema.isPattern(/^.+$/)) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nextcloud-talk-random': Schema.optionalKey(Schema.String),
      'x-nextcloud-talk-signature': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: FileActionSchema }) }),
  ),
})

export const postOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'Unique name of the action' }),
      displayName: Schema.String.annotate({ description: 'Human-readable display name' }),
      actionHandler: Schema.String.annotate({
        description: 'Handler route called when the action is triggered',
      }),
      icon: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'Icon to display next to the action',
      }),
      mime: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('file'))).annotate({
        description: 'Mimetype the action applies to',
      }),
      permissions: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .pipe(Schema.withDecodingDefault(Effect.succeed(31n)))
        .annotate({ description: 'Required permissions on the file' }),
      order: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
        .annotate({ description: 'Ordering of the action in the menu' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const deleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const postOcsV2PhpAppsAppApiApiV2UiFilesActionsMenuHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'Unique name of the action' }),
      displayName: Schema.String.annotate({ description: 'Human-readable display name' }),
      actionHandler: Schema.String.annotate({
        description: 'Handler route called when the action is triggered',
      }),
      icon: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'Icon to display next to the action',
      }),
      mime: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('file'))).annotate({
        description: 'Mimetype the action applies to',
      }),
      permissions: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .pipe(Schema.withDecodingDefault(Effect.succeed(31n)))
        .annotate({ description: 'Required permissions on the file' }),
      order: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
        .annotate({ description: 'Ordering of the action in the menu' }),
      defaultAction: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: "Whether this is the default action: one of '', 'default' or 'hidden'",
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const getOcsV2PhpAppsAppApiApiV1UiTopMenuHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: TopMenuSchema }) }),
  ),
})

export const postOcsV2PhpAppsAppApiApiV1UiTopMenuHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'Unique name of the menu entry' }),
      displayName: Schema.String.annotate({ description: 'Human-readable display name' }),
      icon: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'Icon to display for the menu entry',
      }),
      adminRequired: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
        .annotate({
          description: 'Whether the entry is only visible to admins (1) or to everyone (0)',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const deleteOcsV2PhpAppsAppApiApiV1UiTopMenuHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const getOcsV2PhpAppsAppApiApiV1UiInitialStateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.String, name: Schema.String, key: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: InitialStateSchema }) }),
  ),
})

export const postOcsV2PhpAppsAppApiApiV1UiInitialStateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.String.annotate({ description: 'Page type the initial state belongs to' }),
      name: Schema.String.annotate({ description: 'Name of the page' }),
      key: Schema.String.annotate({ description: 'Initial state key' }),
      value: Schema.Record(Schema.String, Schema.Struct({})).annotate({
        description: 'Initial state value',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const deleteOcsV2PhpAppsAppApiApiV1UiInitialStateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.String, name: Schema.String, key: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const getOcsV2PhpAppsAppApiApiV1UiScriptHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.String, name: Schema.String, path: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ScriptSchema }) }),
  ),
})

export const postOcsV2PhpAppsAppApiApiV1UiScriptHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.String.annotate({ description: 'Page type the script belongs to' }),
      name: Schema.String.annotate({ description: 'Name of the page' }),
      path: Schema.String.annotate({ description: 'Path to the script file inside the ExApp' }),
      afterAppId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'Load the script after the script of this app',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const deleteOcsV2PhpAppsAppApiApiV1UiScriptHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.String, name: Schema.String, path: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const getOcsV2PhpAppsAppApiApiV1UiStyleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.String, name: Schema.String, path: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: StyleSchema }) }),
  ),
})

export const postOcsV2PhpAppsAppApiApiV1UiStyleHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.String.annotate({ description: 'Page type the style belongs to' }),
      name: Schema.String.annotate({ description: 'Name of the page' }),
      path: Schema.String.annotate({ description: 'Path to the style file inside the ExApp' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const deleteOcsV2PhpAppsAppApiApiV1UiStyleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.String, name: Schema.String, path: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const getOcsV2PhpAppsAppApiApiV1UiSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ formId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Record(Schema.String, Schema.Struct({})),
      }),
    }),
  ),
})

export const postOcsV2PhpAppsAppApiApiV1UiSettingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      formScheme: Schema.Record(Schema.String, Schema.Struct({})).annotate({
        description: 'Declarative settings form scheme',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const deleteOcsV2PhpAppsAppApiApiV1UiSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ formId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: TaskProcessingProviderSchema }),
    }),
  ),
})

export const postOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.Record(Schema.String, Schema.Struct({})).annotate({
        description: 'Task Processing provider definition',
      }),
      customTaskType: Schema.optionalKey(
        Schema.NullOr(Schema.Record(Schema.String, Schema.Struct({}))).annotate({
          description: 'Custom task type definition, or null',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const deleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const postOcsV2PhpAppsAppApiApiV1SetupCheckHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const deleteOcsV2PhpAppsAppApiApiV1SetupCheckHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})
