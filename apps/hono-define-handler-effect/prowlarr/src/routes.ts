import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ApiInfoResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    current: Schema.optionalKey(Schema.NullOr(Schema.String)),
    deprecated: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['current', 'deprecated'].includes(key)),
  ),
)

export type ApiInfoResource = Schema.Schema.Type<typeof ApiInfoResourceSchema>

export const AppProfileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    enableRss: Schema.optionalKey(Schema.Boolean),
    enableAutomaticSearch: Schema.optionalKey(Schema.Boolean),
    enableInteractiveSearch: Schema.optionalKey(Schema.Boolean),
    minimumSeeders: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'enableRss',
        'enableAutomaticSearch',
        'enableInteractiveSearch',
        'minimumSeeders',
      ].includes(key),
    ),
  ),
)

export type AppProfileResource = Schema.Schema.Type<typeof AppProfileResourceSchema>

export const ApplyTagsSchema = Schema.Literals(['add', 'remove', 'replace'])

export type ApplyTags = Schema.Schema.Type<typeof ApplyTagsSchema>

export const ApplicationSyncLevelSchema = Schema.Literals(['disabled', 'addOnly', 'fullSync'])

export type ApplicationSyncLevel = Schema.Schema.Type<typeof ApplicationSyncLevelSchema>

export const ApplicationBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    applyTags: Schema.optionalKey(ApplyTagsSchema),
    syncLevel: Schema.optionalKey(ApplicationSyncLevelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['ids', 'tags', 'applyTags', 'syncLevel'].includes(key)),
  ),
)

export type ApplicationBulkResource = Schema.Schema.Type<typeof ApplicationBulkResourceSchema>

export const SelectOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    hint: Schema.optionalKey(Schema.NullOr(Schema.String)),
    parentValue: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['value', 'name', 'order', 'hint', 'parentValue'].includes(key),
    ),
  ),
)

export type SelectOption = Schema.Schema.Type<typeof SelectOptionSchema>

export const PrivacyLevelSchema = Schema.Literals(['normal', 'password', 'apiKey', 'userName'])

export type PrivacyLevel = Schema.Schema.Type<typeof PrivacyLevelSchema>

export const FieldSchema = Schema.StructWithRest(
  Schema.Struct({
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
    unit: Schema.optionalKey(Schema.NullOr(Schema.String)),
    helpText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    helpTextWarning: Schema.optionalKey(Schema.NullOr(Schema.String)),
    helpLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
    value: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    advanced: Schema.optionalKey(Schema.Boolean),
    selectOptions: Schema.optionalKey(Schema.NullOr(Schema.Array(SelectOptionSchema))),
    selectOptionsProviderAction: Schema.optionalKey(Schema.NullOr(Schema.String)),
    section: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hidden: Schema.optionalKey(Schema.NullOr(Schema.String)),
    privacy: Schema.optionalKey(PrivacyLevelSchema),
    placeholder: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isFloat: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'order',
        'name',
        'label',
        'unit',
        'helpText',
        'helpTextWarning',
        'helpLink',
        'value',
        'type',
        'advanced',
        'selectOptions',
        'selectOptionsProviderAction',
        'section',
        'hidden',
        'privacy',
        'placeholder',
        'isFloat',
      ].includes(key),
    ),
  ),
)

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const ProviderMessageTypeSchema = Schema.Literals(['info', 'warning', 'error'])

export type ProviderMessageType = Schema.Schema.Type<typeof ProviderMessageTypeSchema>

export const ProviderMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(ProviderMessageTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['message', 'type'].includes(key)),
  ),
)

export type ProviderMessage = Schema.Schema.Type<typeof ProviderMessageSchema>

type ApplicationResourceType = {
  id?: number
  name?: string | null
  fields?: readonly Schema.Schema.Type<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: Schema.Schema.Type<typeof ProviderMessageSchema>
  tags?: readonly number[] | null
  presets?: readonly ApplicationResourceType[] | null
  syncLevel?: Schema.Schema.Type<typeof ApplicationSyncLevelSchema>
  testCommand?: string | null
}

export const ApplicationResourceSchema: Schema.Codec<ApplicationResourceType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
      implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
      configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
      infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
      message: Schema.optionalKey(ProviderMessageSchema),
      tags: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
      ),
      presets: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => ApplicationResourceSchema))),
      ),
      syncLevel: Schema.optionalKey(ApplicationSyncLevelSchema),
      testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'fields',
          'implementationName',
          'implementation',
          'configContract',
          'infoLink',
          'message',
          'tags',
          'presets',
          'syncLevel',
          'testCommand',
        ].includes(key),
      ),
    ),
  )

export type ApplicationResource = Schema.Schema.Type<typeof ApplicationResourceSchema>

export const AuthenticationRequiredTypeSchema = Schema.Literals([
  'enabled',
  'disabledForLocalAddresses',
])

export type AuthenticationRequiredType = Schema.Schema.Type<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = Schema.Literals(['none', 'basic', 'forms', 'external'])

export type AuthenticationType = Schema.Schema.Type<typeof AuthenticationTypeSchema>

export const BackupTypeSchema = Schema.Literals(['scheduled', 'manual', 'update'])

export type BackupType = Schema.Schema.Type<typeof BackupTypeSchema>

export const BackupResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(BackupTypeSchema),
    size: Schema.optionalKey(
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
    time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'path', 'type', 'size', 'time'].includes(key)),
  ),
)

export type BackupResource = Schema.Schema.Type<typeof BackupResourceSchema>

export const BookSearchParamSchema = Schema.Literals([
  'q',
  'title',
  'author',
  'publisher',
  'genre',
  'year',
])

export type BookSearchParam = Schema.Schema.Type<typeof BookSearchParamSchema>

export const CertificateValidationTypeSchema = Schema.Literals([
  'enabled',
  'disabledForLocalAddresses',
  'disabled',
])

export type CertificateValidationType = Schema.Schema.Type<typeof CertificateValidationTypeSchema>

export const CommandTriggerSchema = Schema.Literals(['unspecified', 'manual', 'scheduled'])

export type CommandTrigger = Schema.Schema.Type<typeof CommandTriggerSchema>

export const CommandSchema = Schema.StructWithRest(
  Schema.Struct({
    sendUpdatesToClient: Schema.optionalKey(Schema.Boolean),
    updateScheduledTask: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    completionMessage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ readOnly: true }),
    ),
    requiresDiskAccess: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    isExclusive: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    isTypeExclusive: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    lastExecutionTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    lastStartTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    trigger: Schema.optionalKey(CommandTriggerSchema),
    suppressMessages: Schema.optionalKey(Schema.Boolean),
    clientUserAgent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'sendUpdatesToClient',
        'updateScheduledTask',
        'completionMessage',
        'requiresDiskAccess',
        'isExclusive',
        'isTypeExclusive',
        'name',
        'lastExecutionTime',
        'lastStartTime',
        'trigger',
        'suppressMessages',
        'clientUserAgent',
      ].includes(key),
    ),
  ),
)

export type Command = Schema.Schema.Type<typeof CommandSchema>

export const CommandPrioritySchema = Schema.Literals(['normal', 'high', 'low'])

export type CommandPriority = Schema.Schema.Type<typeof CommandPrioritySchema>

export const CommandStatusSchema = Schema.Literals([
  'queued',
  'started',
  'completed',
  'failed',
  'aborted',
  'cancelled',
  'orphaned',
])

export type CommandStatus = Schema.Schema.Type<typeof CommandStatusSchema>

export const CommandResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    commandName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    body: Schema.optionalKey(CommandSchema),
    priority: Schema.optionalKey(CommandPrioritySchema),
    status: Schema.optionalKey(CommandStatusSchema),
    queued: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    started: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    ended: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    duration: Schema.optionalKey(Schema.NullOr(Schema.String)),
    exception: Schema.optionalKey(Schema.NullOr(Schema.String)),
    trigger: Schema.optionalKey(CommandTriggerSchema),
    clientUserAgent: Schema.optionalKey(Schema.NullOr(Schema.String)),
    stateChangeTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    sendUpdatesToClient: Schema.optionalKey(Schema.Boolean),
    updateScheduledTask: Schema.optionalKey(Schema.Boolean),
    lastExecutionTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'commandName',
        'message',
        'body',
        'priority',
        'status',
        'queued',
        'started',
        'ended',
        'duration',
        'exception',
        'trigger',
        'clientUserAgent',
        'stateChangeTime',
        'sendUpdatesToClient',
        'updateScheduledTask',
        'lastExecutionTime',
      ].includes(key),
    ),
  ),
)

export type CommandResource = Schema.Schema.Type<typeof CommandResourceSchema>

export const CustomFilterResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
    filters: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'type', 'label', 'filters'].includes(key)),
  ),
)

export type CustomFilterResource = Schema.Schema.Type<typeof CustomFilterResourceSchema>

export const DatabaseTypeSchema = Schema.Literals(['sqLite', 'postgreSQL'])

export type DatabaseType = Schema.Schema.Type<typeof DatabaseTypeSchema>

export const DevelopmentConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    consoleLogLevel: Schema.optionalKey(Schema.NullOr(Schema.String)),
    logSql: Schema.optionalKey(Schema.Boolean),
    logIndexerResponse: Schema.optionalKey(Schema.Boolean),
    logRotate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    filterSentryEvents: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'consoleLogLevel',
        'logSql',
        'logIndexerResponse',
        'logRotate',
        'filterSentryEvents',
      ].includes(key),
    ),
  ),
)

export type DevelopmentConfigResource = Schema.Schema.Type<typeof DevelopmentConfigResourceSchema>

export const DownloadClientBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    applyTags: Schema.optionalKey(ApplyTagsSchema),
    enable: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    priority: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['ids', 'tags', 'applyTags', 'enable', 'priority'].includes(key),
    ),
  ),
)

export type DownloadClientBulkResource = Schema.Schema.Type<typeof DownloadClientBulkResourceSchema>

export const DownloadClientCategorySchema = Schema.StructWithRest(
  Schema.Struct({
    clientCategory: Schema.optionalKey(Schema.NullOr(Schema.String)),
    categories: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['clientCategory', 'categories'].includes(key)),
  ),
)

export type DownloadClientCategory = Schema.Schema.Type<typeof DownloadClientCategorySchema>

export const DownloadClientConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))

export type DownloadClientConfigResource = Schema.Schema.Type<
  typeof DownloadClientConfigResourceSchema
>

export const DownloadProtocolSchema = Schema.Literals(['unknown', 'usenet', 'torrent'])

export type DownloadProtocol = Schema.Schema.Type<typeof DownloadProtocolSchema>

type DownloadClientResourceType = {
  id?: number
  name?: string | null
  fields?: readonly Schema.Schema.Type<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: Schema.Schema.Type<typeof ProviderMessageSchema>
  tags?: readonly number[] | null
  presets?: readonly DownloadClientResourceType[] | null
  enable?: boolean
  protocol?: Schema.Schema.Type<typeof DownloadProtocolSchema>
  priority?: number
  categories?: readonly Schema.Schema.Type<typeof DownloadClientCategorySchema>[] | null
  supportsCategories?: boolean
}

export const DownloadClientResourceSchema: Schema.Codec<DownloadClientResourceType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
      implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
      configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
      infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
      message: Schema.optionalKey(ProviderMessageSchema),
      tags: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
      ),
      presets: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => DownloadClientResourceSchema))),
      ),
      enable: Schema.optionalKey(Schema.Boolean),
      protocol: Schema.optionalKey(DownloadProtocolSchema),
      priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      categories: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadClientCategorySchema))),
      supportsCategories: Schema.optionalKey(Schema.Boolean),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'fields',
          'implementationName',
          'implementation',
          'configContract',
          'infoLink',
          'message',
          'tags',
          'presets',
          'enable',
          'protocol',
          'priority',
          'categories',
          'supportsCategories',
        ].includes(key),
      ),
    ),
  )

export type DownloadClientResource = Schema.Schema.Type<typeof DownloadClientResourceSchema>

export const HealthCheckResultSchema = Schema.Literals(['ok', 'notice', 'warning', 'error'])

export type HealthCheckResult = Schema.Schema.Type<typeof HealthCheckResultSchema>

export const HealthResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    source: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(HealthCheckResultSchema),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    wikiUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'source', 'type', 'message', 'wikiUrl'].includes(key)),
  ),
)

export type HealthResource = Schema.Schema.Type<typeof HealthResourceSchema>

export const HistoryEventTypeSchema = Schema.Literals([
  'unknown',
  'releaseGrabbed',
  'indexerQuery',
  'indexerRss',
  'indexerAuth',
  'indexerInfo',
])

export type HistoryEventType = Schema.Schema.Type<typeof HistoryEventTypeSchema>

export const HistoryResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    indexerId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    downloadId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    successful: Schema.optionalKey(Schema.Boolean),
    eventType: Schema.optionalKey(HistoryEventTypeSchema),
    data: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'indexerId', 'date', 'downloadId', 'successful', 'eventType', 'data'].includes(key),
    ),
  ),
)

export type HistoryResource = Schema.Schema.Type<typeof HistoryResourceSchema>

export const SortDirectionSchema = Schema.Literals(['default', 'ascending', 'descending'])

export type SortDirection = Schema.Schema.Type<typeof SortDirectionSchema>

export const HistoryResourcePagingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortDirection: Schema.optionalKey(SortDirectionSchema),
    totalRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    records: Schema.optionalKey(Schema.NullOr(Schema.Array(HistoryResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['page', 'pageSize', 'sortKey', 'sortDirection', 'totalRecords', 'records'].includes(key),
    ),
  ),
)

export type HistoryResourcePagingResource = Schema.Schema.Type<
  typeof HistoryResourcePagingResourceSchema
>

export const UpdateMechanismSchema = Schema.Literals([
  'builtIn',
  'script',
  'external',
  'apt',
  'docker',
])

export type UpdateMechanism = Schema.Schema.Type<typeof UpdateMechanismSchema>

export const ProxyTypeSchema = Schema.Literals(['http', 'socks4', 'socks5'])

export type ProxyType = Schema.Schema.Type<typeof ProxyTypeSchema>

export const HostConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bindAddress: Schema.optionalKey(Schema.NullOr(Schema.String)),
    port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sslPort: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    enableSsl: Schema.optionalKey(Schema.Boolean),
    launchBrowser: Schema.optionalKey(Schema.Boolean),
    authenticationMethod: Schema.optionalKey(AuthenticationTypeSchema),
    authenticationRequired: Schema.optionalKey(AuthenticationRequiredTypeSchema),
    analyticsEnabled: Schema.optionalKey(Schema.Boolean),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    password: Schema.optionalKey(Schema.NullOr(Schema.String)),
    passwordConfirmation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    logLevel: Schema.optionalKey(Schema.NullOr(Schema.String)),
    logSizeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    consoleLogLevel: Schema.optionalKey(Schema.NullOr(Schema.String)),
    branch: Schema.optionalKey(Schema.NullOr(Schema.String)),
    apiKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sslCertPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sslCertPassword: Schema.optionalKey(Schema.NullOr(Schema.String)),
    urlBase: Schema.optionalKey(Schema.NullOr(Schema.String)),
    instanceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    applicationUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    updateAutomatically: Schema.optionalKey(Schema.Boolean),
    updateMechanism: Schema.optionalKey(UpdateMechanismSchema),
    updateScriptPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proxyEnabled: Schema.optionalKey(Schema.Boolean),
    proxyType: Schema.optionalKey(ProxyTypeSchema),
    proxyHostname: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proxyPort: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    proxyUsername: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proxyPassword: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proxyBypassFilter: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proxyBypassLocalAddresses: Schema.optionalKey(Schema.Boolean),
    certificateValidation: Schema.optionalKey(CertificateValidationTypeSchema),
    backupFolder: Schema.optionalKey(Schema.NullOr(Schema.String)),
    backupInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    backupRetention: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    historyCleanupDays: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    trustCgnatIpAddresses: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'bindAddress',
        'port',
        'sslPort',
        'enableSsl',
        'launchBrowser',
        'authenticationMethod',
        'authenticationRequired',
        'analyticsEnabled',
        'username',
        'password',
        'passwordConfirmation',
        'logLevel',
        'logSizeLimit',
        'consoleLogLevel',
        'branch',
        'apiKey',
        'sslCertPath',
        'sslCertPassword',
        'urlBase',
        'instanceName',
        'applicationUrl',
        'updateAutomatically',
        'updateMechanism',
        'updateScriptPath',
        'proxyEnabled',
        'proxyType',
        'proxyHostname',
        'proxyPort',
        'proxyUsername',
        'proxyPassword',
        'proxyBypassFilter',
        'proxyBypassLocalAddresses',
        'certificateValidation',
        'backupFolder',
        'backupInterval',
        'backupRetention',
        'historyCleanupDays',
        'trustCgnatIpAddresses',
      ].includes(key),
    ),
  ),
)

export type HostConfigResource = Schema.Schema.Type<typeof HostConfigResourceSchema>

export const HostStatisticsSchema = Schema.StructWithRest(
  Schema.Struct({
    host: Schema.optionalKey(Schema.NullOr(Schema.String)),
    numberOfQueries: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    numberOfGrabs: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['host', 'numberOfQueries', 'numberOfGrabs'].includes(key)),
  ),
)

export type HostStatistics = Schema.Schema.Type<typeof HostStatisticsSchema>

export const IActionResultSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type IActionResult = Schema.Schema.Type<typeof IActionResultSchema>

export const IndexerBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    applyTags: Schema.optionalKey(ApplyTagsSchema),
    enable: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    appProfileId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    priority: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    minimumSeeders: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    seedRatio: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    seedTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    packSeedTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    preferMagnetUrl: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'ids',
        'tags',
        'applyTags',
        'enable',
        'appProfileId',
        'priority',
        'minimumSeeders',
        'seedRatio',
        'seedTime',
        'packSeedTime',
        'preferMagnetUrl',
      ].includes(key),
    ),
  ),
)

export type IndexerBulkResource = Schema.Schema.Type<typeof IndexerBulkResourceSchema>

type IndexerCategoryType = {
  id?: number
  name?: string | null
  description?: string | null
  subCategories?: readonly IndexerCategoryType[] | null
}

export const IndexerCategorySchema: Schema.Codec<IndexerCategoryType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      description: Schema.optionalKey(Schema.NullOr(Schema.String)),
      subCategories: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => IndexerCategorySchema))).annotate({
          readOnly: true,
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'description', 'subCategories'].includes(key),
      ),
    ),
  )

export type IndexerCategory = Schema.Schema.Type<typeof IndexerCategorySchema>

export const SearchParamSchema = Schema.Literal('q')

export type SearchParam = Schema.Schema.Type<typeof SearchParamSchema>

export const TvSearchParamSchema = Schema.Literals([
  'q',
  'season',
  'ep',
  'imdbId',
  'tvdbId',
  'rId',
  'tvMazeId',
  'traktId',
  'tmdbId',
  'doubanId',
  'genre',
  'year',
])

export type TvSearchParam = Schema.Schema.Type<typeof TvSearchParamSchema>

export const MovieSearchParamSchema = Schema.Literals([
  'q',
  'imdbId',
  'tmdbId',
  'imdbTitle',
  'imdbYear',
  'traktId',
  'genre',
  'doubanId',
  'year',
])

export type MovieSearchParam = Schema.Schema.Type<typeof MovieSearchParamSchema>

export const MusicSearchParamSchema = Schema.Literals([
  'q',
  'album',
  'artist',
  'label',
  'year',
  'genre',
  'track',
])

export type MusicSearchParam = Schema.Schema.Type<typeof MusicSearchParamSchema>

export const IndexerCapabilityResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    limitsMax: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    limitsDefault: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    categories: Schema.optionalKey(Schema.NullOr(Schema.Array(IndexerCategorySchema))),
    supportsRawSearch: Schema.optionalKey(Schema.Boolean),
    searchParams: Schema.optionalKey(Schema.NullOr(Schema.Array(SearchParamSchema))),
    tvSearchParams: Schema.optionalKey(Schema.NullOr(Schema.Array(TvSearchParamSchema))),
    movieSearchParams: Schema.optionalKey(Schema.NullOr(Schema.Array(MovieSearchParamSchema))),
    musicSearchParams: Schema.optionalKey(Schema.NullOr(Schema.Array(MusicSearchParamSchema))),
    bookSearchParams: Schema.optionalKey(Schema.NullOr(Schema.Array(BookSearchParamSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'limitsMax',
        'limitsDefault',
        'categories',
        'supportsRawSearch',
        'searchParams',
        'tvSearchParams',
        'movieSearchParams',
        'musicSearchParams',
        'bookSearchParams',
      ].includes(key),
    ),
  ),
)

export type IndexerCapabilityResource = Schema.Schema.Type<typeof IndexerCapabilityResourceSchema>

export const IndexerPrivacySchema = Schema.Literals(['public', 'semiPrivate', 'private'])

export type IndexerPrivacy = Schema.Schema.Type<typeof IndexerPrivacySchema>

type IndexerProxyResourceType = {
  id?: number
  name?: string | null
  fields?: readonly Schema.Schema.Type<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: Schema.Schema.Type<typeof ProviderMessageSchema>
  tags?: readonly number[] | null
  presets?: readonly IndexerProxyResourceType[] | null
  link?: string | null
  onHealthIssue?: boolean
  supportsOnHealthIssue?: boolean
  includeHealthWarnings?: boolean
  testCommand?: string | null
}

export const IndexerProxyResourceSchema: Schema.Codec<IndexerProxyResourceType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
      implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
      configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
      infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
      message: Schema.optionalKey(ProviderMessageSchema),
      tags: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
      ),
      presets: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => IndexerProxyResourceSchema))),
      ),
      link: Schema.optionalKey(Schema.NullOr(Schema.String)),
      onHealthIssue: Schema.optionalKey(Schema.Boolean),
      supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
      includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
      testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'fields',
          'implementationName',
          'implementation',
          'configContract',
          'infoLink',
          'message',
          'tags',
          'presets',
          'link',
          'onHealthIssue',
          'supportsOnHealthIssue',
          'includeHealthWarnings',
          'testCommand',
        ].includes(key),
      ),
    ),
  )

export type IndexerProxyResource = Schema.Schema.Type<typeof IndexerProxyResourceSchema>

export const IndexerStatusResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    indexerId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    disabledTill: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    mostRecentFailure: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    initialFailure: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'indexerId', 'disabledTill', 'mostRecentFailure', 'initialFailure'].includes(key),
    ),
  ),
)

export type IndexerStatusResource = Schema.Schema.Type<typeof IndexerStatusResourceSchema>

type IndexerResourceType = {
  id?: number
  name?: string | null
  fields?: readonly Schema.Schema.Type<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: Schema.Schema.Type<typeof ProviderMessageSchema>
  tags?: readonly number[] | null
  presets?: readonly IndexerResourceType[] | null
  indexerUrls?: readonly string[] | null
  legacyUrls?: readonly string[] | null
  definitionName?: string | null
  description?: string | null
  language?: string | null
  encoding?: string | null
  enable?: boolean
  redirect?: boolean
  supportsRss?: boolean
  supportsSearch?: boolean
  supportsRedirect?: boolean
  supportsPagination?: boolean
  appProfileId?: number
  protocol?: Schema.Schema.Type<typeof DownloadProtocolSchema>
  privacy?: Schema.Schema.Type<typeof IndexerPrivacySchema>
  capabilities?: Schema.Schema.Type<typeof IndexerCapabilityResourceSchema>
  priority?: number
  downloadClientId?: number
  added?: string
  status?: Schema.Schema.Type<typeof IndexerStatusResourceSchema>
  sortName?: string | null
}

export const IndexerResourceSchema: Schema.Codec<IndexerResourceType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
      implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
      configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
      infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
      message: Schema.optionalKey(ProviderMessageSchema),
      tags: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
      ),
      presets: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => IndexerResourceSchema))),
      ),
      indexerUrls: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
      legacyUrls: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
      definitionName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      description: Schema.optionalKey(Schema.NullOr(Schema.String)),
      language: Schema.optionalKey(Schema.NullOr(Schema.String)),
      encoding: Schema.optionalKey(Schema.NullOr(Schema.String)),
      enable: Schema.optionalKey(Schema.Boolean),
      redirect: Schema.optionalKey(Schema.Boolean),
      supportsRss: Schema.optionalKey(Schema.Boolean),
      supportsSearch: Schema.optionalKey(Schema.Boolean),
      supportsRedirect: Schema.optionalKey(Schema.Boolean),
      supportsPagination: Schema.optionalKey(Schema.Boolean),
      appProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      protocol: Schema.optionalKey(DownloadProtocolSchema),
      privacy: Schema.optionalKey(IndexerPrivacySchema),
      capabilities: Schema.optionalKey(IndexerCapabilityResourceSchema),
      priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      downloadClientId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      added: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      status: Schema.optionalKey(IndexerStatusResourceSchema),
      sortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'fields',
          'implementationName',
          'implementation',
          'configContract',
          'infoLink',
          'message',
          'tags',
          'presets',
          'indexerUrls',
          'legacyUrls',
          'definitionName',
          'description',
          'language',
          'encoding',
          'enable',
          'redirect',
          'supportsRss',
          'supportsSearch',
          'supportsRedirect',
          'supportsPagination',
          'appProfileId',
          'protocol',
          'privacy',
          'capabilities',
          'priority',
          'downloadClientId',
          'added',
          'status',
          'sortName',
        ].includes(key),
      ),
    ),
  )

export type IndexerResource = Schema.Schema.Type<typeof IndexerResourceSchema>

export const IndexerStatisticsSchema = Schema.StructWithRest(
  Schema.Struct({
    indexerId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    indexerName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    averageResponseTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    averageGrabResponseTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    numberOfQueries: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    numberOfGrabs: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    numberOfRssQueries: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    numberOfAuthQueries: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    numberOfFailedQueries: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    numberOfFailedGrabs: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    numberOfFailedRssQueries: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    numberOfFailedAuthQueries: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'indexerId',
        'indexerName',
        'averageResponseTime',
        'averageGrabResponseTime',
        'numberOfQueries',
        'numberOfGrabs',
        'numberOfRssQueries',
        'numberOfAuthQueries',
        'numberOfFailedQueries',
        'numberOfFailedGrabs',
        'numberOfFailedRssQueries',
        'numberOfFailedAuthQueries',
      ].includes(key),
    ),
  ),
)

export type IndexerStatistics = Schema.Schema.Type<typeof IndexerStatisticsSchema>

export const UserAgentStatisticsSchema = Schema.StructWithRest(
  Schema.Struct({
    userAgent: Schema.optionalKey(Schema.NullOr(Schema.String)),
    numberOfQueries: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    numberOfGrabs: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['userAgent', 'numberOfQueries', 'numberOfGrabs'].includes(key),
    ),
  ),
)

export type UserAgentStatistics = Schema.Schema.Type<typeof UserAgentStatisticsSchema>

export const IndexerStatsResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    indexers: Schema.optionalKey(Schema.NullOr(Schema.Array(IndexerStatisticsSchema))),
    userAgents: Schema.optionalKey(Schema.NullOr(Schema.Array(UserAgentStatisticsSchema))),
    hosts: Schema.optionalKey(Schema.NullOr(Schema.Array(HostStatisticsSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'indexers', 'userAgents', 'hosts'].includes(key)),
  ),
)

export type IndexerStatsResource = Schema.Schema.Type<typeof IndexerStatsResourceSchema>

export const LocalizationOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['name', 'value'].includes(key))),
)

export type LocalizationOption = Schema.Schema.Type<typeof LocalizationOptionSchema>

export const LogFileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    filename: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastWriteTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    contentsUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    downloadUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'filename', 'lastWriteTime', 'contentsUrl', 'downloadUrl'].includes(key),
    ),
  ),
)

export type LogFileResource = Schema.Schema.Type<typeof LogFileResourceSchema>

export const LogResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    exception: Schema.optionalKey(Schema.NullOr(Schema.String)),
    exceptionType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    level: Schema.optionalKey(Schema.NullOr(Schema.String)),
    logger: Schema.optionalKey(Schema.NullOr(Schema.String)),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    method: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'time', 'exception', 'exceptionType', 'level', 'logger', 'message', 'method'].includes(
        key,
      ),
    ),
  ),
)

export type LogResource = Schema.Schema.Type<typeof LogResourceSchema>

export const LogResourcePagingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortDirection: Schema.optionalKey(SortDirectionSchema),
    totalRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    records: Schema.optionalKey(Schema.NullOr(Schema.Array(LogResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['page', 'pageSize', 'sortKey', 'sortDirection', 'totalRecords', 'records'].includes(key),
    ),
  ),
)

export type LogResourcePagingResource = Schema.Schema.Type<typeof LogResourcePagingResourceSchema>

type NotificationResourceType = {
  id?: number
  name?: string | null
  fields?: readonly Schema.Schema.Type<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: Schema.Schema.Type<typeof ProviderMessageSchema>
  tags?: readonly number[] | null
  presets?: readonly NotificationResourceType[] | null
  link?: string | null
  onGrab?: boolean
  onHealthIssue?: boolean
  onHealthRestored?: boolean
  onApplicationUpdate?: boolean
  supportsOnGrab?: boolean
  includeManualGrabs?: boolean
  supportsOnHealthIssue?: boolean
  supportsOnHealthRestored?: boolean
  includeHealthWarnings?: boolean
  supportsOnApplicationUpdate?: boolean
  testCommand?: string | null
}

export const NotificationResourceSchema: Schema.Codec<NotificationResourceType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
      implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
      configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
      infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
      message: Schema.optionalKey(ProviderMessageSchema),
      tags: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
      ),
      presets: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => NotificationResourceSchema))),
      ),
      link: Schema.optionalKey(Schema.NullOr(Schema.String)),
      onGrab: Schema.optionalKey(Schema.Boolean),
      onHealthIssue: Schema.optionalKey(Schema.Boolean),
      onHealthRestored: Schema.optionalKey(Schema.Boolean),
      onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
      supportsOnGrab: Schema.optionalKey(Schema.Boolean),
      includeManualGrabs: Schema.optionalKey(Schema.Boolean),
      supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
      supportsOnHealthRestored: Schema.optionalKey(Schema.Boolean),
      includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
      supportsOnApplicationUpdate: Schema.optionalKey(Schema.Boolean),
      testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'fields',
          'implementationName',
          'implementation',
          'configContract',
          'infoLink',
          'message',
          'tags',
          'presets',
          'link',
          'onGrab',
          'onHealthIssue',
          'onHealthRestored',
          'onApplicationUpdate',
          'supportsOnGrab',
          'includeManualGrabs',
          'supportsOnHealthIssue',
          'supportsOnHealthRestored',
          'includeHealthWarnings',
          'supportsOnApplicationUpdate',
          'testCommand',
        ].includes(key),
      ),
    ),
  )

export type NotificationResource = Schema.Schema.Type<typeof NotificationResourceSchema>

export const PingResourceSchema = Schema.StructWithRest(
  Schema.Struct({ status: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['status'].includes(key))))

export type PingResource = Schema.Schema.Type<typeof PingResourceSchema>

export const ReleaseResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    guid: Schema.optionalKey(Schema.NullOr(Schema.String)),
    age: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    ageHours: Schema.optionalKey(Schema.Number),
    ageMinutes: Schema.optionalKey(Schema.Number),
    size: Schema.optionalKey(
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
    files: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    grabs: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    indexerId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    indexer: Schema.optionalKey(Schema.NullOr(Schema.String)),
    subGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    imdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tvdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tvMazeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    publishDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    commentUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    downloadUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    infoUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    posterUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    indexerFlags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    categories: Schema.optionalKey(Schema.NullOr(Schema.Array(IndexerCategorySchema))),
    magnetUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    infoHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seeders: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    leechers: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    protocol: Schema.optionalKey(DownloadProtocolSchema),
    fileName: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    downloadClientId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'guid',
        'age',
        'ageHours',
        'ageMinutes',
        'size',
        'files',
        'grabs',
        'indexerId',
        'indexer',
        'subGroup',
        'releaseHash',
        'title',
        'sortTitle',
        'imdbId',
        'tmdbId',
        'tvdbId',
        'tvMazeId',
        'publishDate',
        'commentUrl',
        'downloadUrl',
        'infoUrl',
        'posterUrl',
        'indexerFlags',
        'categories',
        'magnetUrl',
        'infoHash',
        'seeders',
        'leechers',
        'protocol',
        'fileName',
        'downloadClientId',
      ].includes(key),
    ),
  ),
)

export type ReleaseResource = Schema.Schema.Type<typeof ReleaseResourceSchema>

export const RuntimeModeSchema = Schema.Literals(['console', 'service', 'tray'])

export type RuntimeMode = Schema.Schema.Type<typeof RuntimeModeSchema>

export const SystemResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    appName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    instanceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    version: Schema.optionalKey(Schema.NullOr(Schema.String)),
    buildTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    isDebug: Schema.optionalKey(Schema.Boolean),
    isProduction: Schema.optionalKey(Schema.Boolean),
    isAdmin: Schema.optionalKey(Schema.Boolean),
    isUserInteractive: Schema.optionalKey(Schema.Boolean),
    startupPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    appData: Schema.optionalKey(Schema.NullOr(Schema.String)),
    osName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    osVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isNetCore: Schema.optionalKey(Schema.Boolean),
    isLinux: Schema.optionalKey(Schema.Boolean),
    isOsx: Schema.optionalKey(Schema.Boolean),
    isWindows: Schema.optionalKey(Schema.Boolean),
    isDocker: Schema.optionalKey(Schema.Boolean),
    mode: Schema.optionalKey(RuntimeModeSchema),
    branch: Schema.optionalKey(Schema.NullOr(Schema.String)),
    databaseType: Schema.optionalKey(DatabaseTypeSchema),
    databaseVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authentication: Schema.optionalKey(AuthenticationTypeSchema),
    migrationVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    urlBase: Schema.optionalKey(Schema.NullOr(Schema.String)),
    runtimeVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    runtimeName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    packageVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    packageAuthor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    packageUpdateMechanism: Schema.optionalKey(UpdateMechanismSchema),
    packageUpdateMechanismMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'appName',
        'instanceName',
        'version',
        'buildTime',
        'isDebug',
        'isProduction',
        'isAdmin',
        'isUserInteractive',
        'startupPath',
        'appData',
        'osName',
        'osVersion',
        'isNetCore',
        'isLinux',
        'isOsx',
        'isWindows',
        'isDocker',
        'mode',
        'branch',
        'databaseType',
        'databaseVersion',
        'authentication',
        'migrationVersion',
        'urlBase',
        'runtimeVersion',
        'runtimeName',
        'startTime',
        'packageVersion',
        'packageAuthor',
        'packageUpdateMechanism',
        'packageUpdateMechanismMessage',
      ].includes(key),
    ),
  ),
)

export type SystemResource = Schema.Schema.Type<typeof SystemResourceSchema>

export const TagDetailsResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notificationIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    indexerIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    indexerProxyIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    applicationIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'label',
        'notificationIds',
        'indexerIds',
        'indexerProxyIds',
        'applicationIds',
      ].includes(key),
    ),
  ),
)

export type TagDetailsResource = Schema.Schema.Type<typeof TagDetailsResourceSchema>

export const TagResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'label'].includes(key))),
)

export type TagResource = Schema.Schema.Type<typeof TagResourceSchema>

export const TaskResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    taskName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    interval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lastExecution: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastStartTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    nextExecution: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastDuration: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'taskName',
        'interval',
        'lastExecution',
        'lastStartTime',
        'nextExecution',
        'lastDuration',
      ].includes(key),
    ),
  ),
)

export type TaskResource = Schema.Schema.Type<typeof TaskResourceSchema>

export const UiConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    firstDayOfWeek: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    calendarWeekColumnHeader: Schema.optionalKey(Schema.NullOr(Schema.String)),
    shortDateFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    longDateFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timeFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    showRelativeDates: Schema.optionalKey(Schema.Boolean),
    enableColorImpairedMode: Schema.optionalKey(Schema.Boolean),
    uiLanguage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    theme: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'firstDayOfWeek',
        'calendarWeekColumnHeader',
        'shortDateFormat',
        'longDateFormat',
        'timeFormat',
        'showRelativeDates',
        'enableColorImpairedMode',
        'uiLanguage',
        'theme',
      ].includes(key),
    ),
  ),
)

export type UiConfigResource = Schema.Schema.Type<typeof UiConfigResourceSchema>

export const UpdateChangesSchema = Schema.StructWithRest(
  Schema.Struct({
    new: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    fixed: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['new', 'fixed'].includes(key))),
)

export type UpdateChanges = Schema.Schema.Type<typeof UpdateChangesSchema>

export const UpdateResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    version: Schema.optionalKey(Schema.NullOr(Schema.String)),
    branch: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    fileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    installed: Schema.optionalKey(Schema.Boolean),
    installedOn: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    installable: Schema.optionalKey(Schema.Boolean),
    latest: Schema.optionalKey(Schema.Boolean),
    changes: Schema.optionalKey(UpdateChangesSchema),
    hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'version',
        'branch',
        'releaseDate',
        'fileName',
        'url',
        'installed',
        'installedOn',
        'installable',
        'latest',
        'changes',
        'hash',
      ].includes(key),
    ),
  ),
)

export type UpdateResource = Schema.Schema.Type<typeof UpdateResourceSchema>

export const XApiKeySecurityScheme = {
  type: 'apiKey',
  description: 'Apikey passed as header',
  name: 'X-Api-Key',
  in: 'header',
}
export const ApikeySecurityScheme = {
  type: 'apiKey',
  description: 'Apikey passed as query parameter',
  name: 'apikey',
  in: 'query',
}

export const getApiHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ApiInfoResourceSchema),
})

export const getApiV1ApplicationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApplicationResourceSchema),
})

export const putApiV1ApplicationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApplicationResourceSchema),
  response: Schema.toStandardSchemaV1(ApplicationResourceSchema),
})

export const deleteApiV1ApplicationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiV1ApplicationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ApplicationResourceSchema)),
})

export const postApiV1ApplicationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApplicationResourceSchema),
  response: Schema.toStandardSchemaV1(ApplicationResourceSchema),
})

export const putApiV1ApplicationsBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ApplicationBulkResourceSchema),
  response: Schema.toStandardSchemaV1(ApplicationResourceSchema),
})

export const deleteApiV1ApplicationsBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ApplicationBulkResourceSchema),
})

export const getApiV1ApplicationsSchemaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ApplicationResourceSchema)),
})

export const postApiV1ApplicationsTestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceTest: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApplicationResourceSchema),
})

export const postApiV1ApplicationsTestallHandler = defineHandler({})

export const postApiV1ApplicationsActionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(ApplicationResourceSchema),
})

export const getApiV1AppprofileHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(AppProfileResourceSchema)),
})

export const postApiV1AppprofileHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppProfileResourceSchema),
  response: Schema.toStandardSchemaV1(AppProfileResourceSchema),
})

export const getApiV1AppprofileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppProfileResourceSchema),
})

export const putApiV1AppprofileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppProfileResourceSchema),
  response: Schema.toStandardSchemaV1(AppProfileResourceSchema),
})

export const deleteApiV1AppprofileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiV1AppprofileSchemaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AppProfileResourceSchema),
})

export const getApiV1SystemBackupHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(BackupResourceSchema)),
})

export const deleteApiV1SystemBackupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const postApiV1SystemBackupRestoreIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const postApiV1SystemBackupRestoreUploadHandler = defineHandler({})

export const getApiV1CommandIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommandResourceSchema),
})

export const deleteApiV1CommandIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiV1CommandHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CommandResourceSchema)),
})

export const postApiV1CommandHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CommandResourceSchema),
  response: Schema.toStandardSchemaV1(CommandResourceSchema),
})

export const getApiV1CustomfilterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomFilterResourceSchema),
})

export const putApiV1CustomfilterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CustomFilterResourceSchema),
  response: Schema.toStandardSchemaV1(CustomFilterResourceSchema),
})

export const deleteApiV1CustomfilterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiV1CustomfilterHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CustomFilterResourceSchema)),
})

export const postApiV1CustomfilterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CustomFilterResourceSchema),
  response: Schema.toStandardSchemaV1(CustomFilterResourceSchema),
})

export const getApiV1ConfigDevelopmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(DevelopmentConfigResourceSchema),
})

export const putApiV1ConfigDevelopmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(DevelopmentConfigResourceSchema),
  response: Schema.toStandardSchemaV1(DevelopmentConfigResourceSchema),
})

export const getApiV1ConfigDevelopmentHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DevelopmentConfigResourceSchema),
})

export const getApiV1DownloadclientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(DownloadClientResourceSchema),
})

export const putApiV1DownloadclientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(DownloadClientResourceSchema),
  response: Schema.toStandardSchemaV1(DownloadClientResourceSchema),
})

export const deleteApiV1DownloadclientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiV1DownloadclientHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(DownloadClientResourceSchema)),
})

export const postApiV1DownloadclientHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(DownloadClientResourceSchema),
  response: Schema.toStandardSchemaV1(DownloadClientResourceSchema),
})

export const putApiV1DownloadclientBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DownloadClientBulkResourceSchema),
  response: Schema.toStandardSchemaV1(DownloadClientResourceSchema),
})

export const deleteApiV1DownloadclientBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DownloadClientBulkResourceSchema),
})

export const getApiV1DownloadclientSchemaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(DownloadClientResourceSchema)),
})

export const postApiV1DownloadclientTestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceTest: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(DownloadClientResourceSchema),
})

export const postApiV1DownloadclientTestallHandler = defineHandler({})

export const postApiV1DownloadclientActionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(DownloadClientResourceSchema),
})

export const getApiV1ConfigDownloadclientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema),
})

export const putApiV1ConfigDownloadclientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema),
  response: Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema),
})

export const getApiV1ConfigDownloadclientHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema),
})

export const getApiV1FilesystemHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      path: Schema.optionalKey(Schema.String),
      includeFiles: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      allowFoldersWithoutTrailingSlashes: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getApiV1FilesystemTypeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
})

export const getApiV1HealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(HealthResourceSchema)),
})

export const getApiV1HistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      sortKey: Schema.optionalKey(Schema.String),
      sortDirection: Schema.optionalKey(SortDirectionSchema),
      eventType: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      successful: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      downloadId: Schema.optionalKey(Schema.String),
      indexerIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HistoryResourcePagingResourceSchema),
})

export const getApiV1HistorySinceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      eventType: Schema.optionalKey(HistoryEventTypeSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(HistoryResourceSchema)),
})

export const getApiV1HistoryIndexerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      indexerId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      eventType: Schema.optionalKey(HistoryEventTypeSchema),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(HistoryResourceSchema)),
})

export const getApiV1ConfigHostIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(HostConfigResourceSchema),
})

export const putApiV1ConfigHostIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(HostConfigResourceSchema),
  response: Schema.toStandardSchemaV1(HostConfigResourceSchema),
})

export const getApiV1ConfigHostHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HostConfigResourceSchema),
})

export const getApiV1IndexerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(IndexerResourceSchema),
})

export const putApiV1IndexerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(IndexerResourceSchema),
  response: Schema.toStandardSchemaV1(IndexerResourceSchema),
})

export const deleteApiV1IndexerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiV1IndexerHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(IndexerResourceSchema)),
})

export const postApiV1IndexerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(IndexerResourceSchema),
  response: Schema.toStandardSchemaV1(IndexerResourceSchema),
})

export const putApiV1IndexerBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(IndexerBulkResourceSchema),
  response: Schema.toStandardSchemaV1(IndexerResourceSchema),
})

export const deleteApiV1IndexerBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(IndexerBulkResourceSchema),
})

export const getApiV1IndexerSchemaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(IndexerResourceSchema)),
})

export const postApiV1IndexerTestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceTest: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(IndexerResourceSchema),
})

export const postApiV1IndexerTestallHandler = defineHandler({})

export const postApiV1IndexerActionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(IndexerResourceSchema),
})

export const getApiV1IndexerCategoriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(IndexerCategorySchema)),
})

export const getApiV1IndexerproxyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(IndexerProxyResourceSchema),
})

export const putApiV1IndexerproxyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(IndexerProxyResourceSchema),
  response: Schema.toStandardSchemaV1(IndexerProxyResourceSchema),
})

export const deleteApiV1IndexerproxyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiV1IndexerproxyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(IndexerProxyResourceSchema)),
})

export const postApiV1IndexerproxyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(IndexerProxyResourceSchema),
  response: Schema.toStandardSchemaV1(IndexerProxyResourceSchema),
})

export const getApiV1IndexerproxySchemaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(IndexerProxyResourceSchema)),
})

export const postApiV1IndexerproxyTestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceTest: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(IndexerProxyResourceSchema),
})

export const postApiV1IndexerproxyTestallHandler = defineHandler({})

export const postApiV1IndexerproxyActionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(IndexerProxyResourceSchema),
})

export const getApiV1IndexerstatsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      indexers: Schema.optionalKey(Schema.String),
      protocols: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IndexerStatsResourceSchema),
})

export const getApiV1IndexerstatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(IndexerStatusResourceSchema)),
})

export const getApiV1LocalizationHandler = defineHandler({})

export const getApiV1LocalizationOptionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LocalizationOptionSchema)),
})

export const getApiV1LogHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      sortKey: Schema.optionalKey(Schema.String),
      sortDirection: Schema.optionalKey(SortDirectionSchema),
      level: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LogResourcePagingResourceSchema),
})

export const getApiV1LogFileHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LogFileResourceSchema)),
})

export const getApiV1LogFileFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ filename: Schema.String.check(Schema.isPattern(/[-.a-zA-Z0-9]+?\.txt/)) }),
  ),
})

export const getApiV1IndexerIdNewznabHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      cat: Schema.optionalKey(Schema.String),
      imdbid: Schema.optionalKey(Schema.String),
      tmdbid: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      extended: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      minage: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      maxage: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      minsize: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      maxsize: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      rid: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      tvmazeid: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      traktid: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      tvdbid: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      doubanid: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      season: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      ep: Schema.optionalKey(Schema.String),
      album: Schema.optionalKey(Schema.String),
      artist: Schema.optionalKey(Schema.String),
      label: Schema.optionalKey(Schema.String),
      track: Schema.optionalKey(Schema.String),
      year: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      genre: Schema.optionalKey(Schema.String),
      author: Schema.optionalKey(Schema.String),
      title: Schema.optionalKey(Schema.String),
      publisher: Schema.optionalKey(Schema.String),
      configured: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
      host: Schema.optionalKey(Schema.String),
      server: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiV1IndexerIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      link: Schema.optionalKey(Schema.String),
      file: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiV1NotificationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(NotificationResourceSchema),
})

export const putApiV1NotificationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(NotificationResourceSchema),
  response: Schema.toStandardSchemaV1(NotificationResourceSchema),
})

export const deleteApiV1NotificationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiV1NotificationHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(NotificationResourceSchema)),
})

export const postApiV1NotificationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(NotificationResourceSchema),
  response: Schema.toStandardSchemaV1(NotificationResourceSchema),
})

export const getApiV1NotificationSchemaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(NotificationResourceSchema)),
})

export const postApiV1NotificationTestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceTest: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(NotificationResourceSchema),
})

export const postApiV1NotificationTestallHandler = defineHandler({})

export const postApiV1NotificationActionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(NotificationResourceSchema),
})

export const getApiV1SearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      indexerIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      categories: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ReleaseResourceSchema)),
})

export const postApiV1SearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReleaseResourceSchema),
  response: Schema.toStandardSchemaV1(ReleaseResourceSchema),
})

export const postApiV1SearchBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(ReleaseResourceSchema)),
  response: Schema.toStandardSchemaV1(ReleaseResourceSchema),
})

export const getApiV1SystemStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SystemResourceSchema),
})

export const getApiV1SystemRoutesHandler = defineHandler({})

export const getApiV1SystemRoutesDuplicateHandler = defineHandler({})

export const postApiV1SystemShutdownHandler = defineHandler({})

export const postApiV1SystemRestartHandler = defineHandler({})

export const getApiV1TagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagResourceSchema),
})

export const putApiV1TagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(TagResourceSchema),
  response: Schema.toStandardSchemaV1(TagResourceSchema),
})

export const deleteApiV1TagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiV1TagHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TagResourceSchema)),
})

export const postApiV1TagHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TagResourceSchema),
  response: Schema.toStandardSchemaV1(TagResourceSchema),
})

export const getApiV1TagDetailIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagDetailsResourceSchema),
})

export const getApiV1TagDetailHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TagDetailsResourceSchema)),
})

export const getApiV1SystemTaskHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TaskResourceSchema)),
})

export const getApiV1SystemTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskResourceSchema),
})

export const getApiV1ConfigUiIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(UiConfigResourceSchema),
})

export const putApiV1ConfigUiIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UiConfigResourceSchema),
  response: Schema.toStandardSchemaV1(UiConfigResourceSchema),
})

export const getApiV1ConfigUiHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UiConfigResourceSchema),
})

export const getApiV1UpdateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(UpdateResourceSchema)),
})

export const getApiV1LogFileUpdateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LogFileResourceSchema)),
})

export const getApiV1LogFileUpdateFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ filename: Schema.String.check(Schema.isPattern(/[-.a-zA-Z0-9]+?\.txt/)) }),
  ),
})

export const getLoginHandler = defineHandler({})

export const postLoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ returnUrl: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.optionalKey(Schema.String),
      password: Schema.optionalKey(Schema.String),
      rememberMe: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getLogoutHandler = defineHandler({})

export const getIdApiHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      t: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      cat: Schema.optionalKey(Schema.String),
      imdbid: Schema.optionalKey(Schema.String),
      tmdbid: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      extended: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      minage: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      maxage: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      minsize: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      maxsize: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      rid: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      tvmazeid: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      traktid: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      tvdbid: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      doubanid: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      season: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      ep: Schema.optionalKey(Schema.String),
      album: Schema.optionalKey(Schema.String),
      artist: Schema.optionalKey(Schema.String),
      label: Schema.optionalKey(Schema.String),
      track: Schema.optionalKey(Schema.String),
      year: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      genre: Schema.optionalKey(Schema.String),
      author: Schema.optionalKey(Schema.String),
      title: Schema.optionalKey(Schema.String),
      publisher: Schema.optionalKey(Schema.String),
      configured: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
      host: Schema.optionalKey(Schema.String),
      server: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      link: Schema.optionalKey(Schema.String),
      file: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PingResourceSchema),
})

export const headPingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PingResourceSchema),
})

export const getContentPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ path: Schema.String.check(Schema.isPattern(/^(?!api\/).*/)) }),
  ),
})

export const getHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
})

export const getPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ path: Schema.String.check(Schema.isPattern(/^(?!api\/).*/)) }),
  ),
})
