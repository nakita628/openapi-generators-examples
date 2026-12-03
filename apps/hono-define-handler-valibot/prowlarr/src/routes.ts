import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApiInfoResourceSchema = v.partial(
  v.strictObject({ current: v.nullable(v.string()), deprecated: v.nullable(v.array(v.string())) }),
)

export type ApiInfoResource = v.InferOutput<typeof ApiInfoResourceSchema>

export const AppProfileResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    enableRss: v.boolean(),
    enableAutomaticSearch: v.boolean(),
    enableInteractiveSearch: v.boolean(),
    minimumSeeders: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type AppProfileResource = v.InferOutput<typeof AppProfileResourceSchema>

export const ApplyTagsSchema = v.picklist(['add', 'remove', 'replace'])

export type ApplyTags = v.InferOutput<typeof ApplyTagsSchema>

export const ApplicationSyncLevelSchema = v.picklist(['disabled', 'addOnly', 'fullSync'])

export type ApplicationSyncLevel = v.InferOutput<typeof ApplicationSyncLevelSchema>

export const ApplicationBulkResourceSchema = v.partial(
  v.strictObject({
    ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    tags: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    applyTags: ApplyTagsSchema,
    syncLevel: ApplicationSyncLevelSchema,
  }),
)

export type ApplicationBulkResource = v.InferOutput<typeof ApplicationBulkResourceSchema>

export const SelectOptionSchema = v.partial(
  v.strictObject({
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    hint: v.nullable(v.string()),
    parentValue: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type SelectOption = v.InferOutput<typeof SelectOptionSchema>

export const PrivacyLevelSchema = v.picklist(['normal', 'password', 'apiKey', 'userName'])

export type PrivacyLevel = v.InferOutput<typeof PrivacyLevelSchema>

export const FieldSchema = v.partial(
  v.strictObject({
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    label: v.nullable(v.string()),
    unit: v.nullable(v.string()),
    helpText: v.nullable(v.string()),
    helpTextWarning: v.nullable(v.string()),
    helpLink: v.nullable(v.string()),
    value: v.nullable(v.any()),
    type: v.nullable(v.string()),
    advanced: v.boolean(),
    selectOptions: v.nullable(v.array(SelectOptionSchema)),
    selectOptionsProviderAction: v.nullable(v.string()),
    section: v.nullable(v.string()),
    hidden: v.nullable(v.string()),
    privacy: PrivacyLevelSchema,
    placeholder: v.nullable(v.string()),
    isFloat: v.boolean(),
  }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const ProviderMessageTypeSchema = v.picklist(['info', 'warning', 'error'])

export type ProviderMessageType = v.InferOutput<typeof ProviderMessageTypeSchema>

export const ProviderMessageSchema = v.partial(
  v.strictObject({ message: v.nullable(v.string()), type: ProviderMessageTypeSchema }),
)

export type ProviderMessage = v.InferOutput<typeof ProviderMessageSchema>

type ApplicationResourceType = {
  id?: number | undefined
  name?: (string | null) | undefined
  fields?: (v.InferOutput<typeof FieldSchema>[] | null) | undefined
  implementationName?: (string | null) | undefined
  implementation?: (string | null) | undefined
  configContract?: (string | null) | undefined
  infoLink?: (string | null) | undefined
  message?: v.InferOutput<typeof ProviderMessageSchema> | undefined
  tags?: (number[] | null) | undefined
  presets?: (ApplicationResourceType[] | null) | undefined
  syncLevel?: v.InferOutput<typeof ApplicationSyncLevelSchema> | undefined
  testCommand?: (string | null) | undefined
}

export const ApplicationResourceSchema: v.GenericSchema<ApplicationResourceType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    fields: v.nullable(v.array(FieldSchema)),
    implementationName: v.nullable(v.string()),
    implementation: v.nullable(v.string()),
    configContract: v.nullable(v.string()),
    infoLink: v.nullable(v.string()),
    message: ProviderMessageSchema,
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    presets: v.nullable(v.array(v.lazy(() => ApplicationResourceSchema))),
    syncLevel: ApplicationSyncLevelSchema,
    testCommand: v.nullable(v.string()),
  }),
)

export type ApplicationResource = v.InferOutput<typeof ApplicationResourceSchema>

export const AuthenticationRequiredTypeSchema = v.picklist(['enabled', 'disabledForLocalAddresses'])

export type AuthenticationRequiredType = v.InferOutput<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = v.picklist(['none', 'basic', 'forms', 'external'])

export type AuthenticationType = v.InferOutput<typeof AuthenticationTypeSchema>

export const BackupTypeSchema = v.picklist(['scheduled', 'manual', 'update'])

export type BackupType = v.InferOutput<typeof BackupTypeSchema>

export const BackupResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    path: v.nullable(v.string()),
    type: BackupTypeSchema,
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type BackupResource = v.InferOutput<typeof BackupResourceSchema>

export const BookSearchParamSchema = v.picklist([
  'q',
  'title',
  'author',
  'publisher',
  'genre',
  'year',
])

export type BookSearchParam = v.InferOutput<typeof BookSearchParamSchema>

export const CertificateValidationTypeSchema = v.picklist([
  'enabled',
  'disabledForLocalAddresses',
  'disabled',
])

export type CertificateValidationType = v.InferOutput<typeof CertificateValidationTypeSchema>

export const CommandTriggerSchema = v.picklist(['unspecified', 'manual', 'scheduled'])

export type CommandTrigger = v.InferOutput<typeof CommandTriggerSchema>

export const CommandSchema = v.partial(
  v.strictObject({
    sendUpdatesToClient: v.boolean(),
    updateScheduledTask: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    completionMessage: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    requiresDiskAccess: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    isExclusive: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    isTypeExclusive: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    name: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    lastExecutionTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastStartTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    trigger: CommandTriggerSchema,
    suppressMessages: v.boolean(),
    clientUserAgent: v.nullable(v.string()),
  }),
)

export type Command = v.InferOutput<typeof CommandSchema>

export const CommandPrioritySchema = v.picklist(['normal', 'high', 'low'])

export type CommandPriority = v.InferOutput<typeof CommandPrioritySchema>

export const CommandStatusSchema = v.picklist([
  'queued',
  'started',
  'completed',
  'failed',
  'aborted',
  'cancelled',
  'orphaned',
])

export type CommandStatus = v.InferOutput<typeof CommandStatusSchema>

export const CommandResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    commandName: v.nullable(v.string()),
    message: v.nullable(v.string()),
    body: CommandSchema,
    priority: CommandPrioritySchema,
    status: CommandStatusSchema,
    queued: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    started: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ended: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    duration: v.nullable(v.string()),
    exception: v.nullable(v.string()),
    trigger: CommandTriggerSchema,
    clientUserAgent: v.nullable(v.string()),
    stateChangeTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    sendUpdatesToClient: v.boolean(),
    updateScheduledTask: v.boolean(),
    lastExecutionTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type CommandResource = v.InferOutput<typeof CommandResourceSchema>

export const CustomFilterResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    type: v.nullable(v.string()),
    label: v.nullable(v.string()),
    filters: v.nullable(v.array(v.record(v.string(), v.any()))),
  }),
)

export type CustomFilterResource = v.InferOutput<typeof CustomFilterResourceSchema>

export const DatabaseTypeSchema = v.picklist(['sqLite', 'postgreSQL'])

export type DatabaseType = v.InferOutput<typeof DatabaseTypeSchema>

export const DevelopmentConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    consoleLogLevel: v.nullable(v.string()),
    logSql: v.boolean(),
    logIndexerResponse: v.boolean(),
    logRotate: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    filterSentryEvents: v.boolean(),
  }),
)

export type DevelopmentConfigResource = v.InferOutput<typeof DevelopmentConfigResourceSchema>

export const DownloadClientBulkResourceSchema = v.partial(
  v.strictObject({
    ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    tags: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    applyTags: ApplyTagsSchema,
    enable: v.nullable(v.boolean()),
    priority: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type DownloadClientBulkResource = v.InferOutput<typeof DownloadClientBulkResourceSchema>

export const DownloadClientCategorySchema = v.partial(
  v.strictObject({
    clientCategory: v.nullable(v.string()),
    categories: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type DownloadClientCategory = v.InferOutput<typeof DownloadClientCategorySchema>

export const DownloadClientConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type DownloadClientConfigResource = v.InferOutput<typeof DownloadClientConfigResourceSchema>

export const DownloadProtocolSchema = v.picklist(['unknown', 'usenet', 'torrent'])

export type DownloadProtocol = v.InferOutput<typeof DownloadProtocolSchema>

type DownloadClientResourceType = {
  id?: number | undefined
  name?: (string | null) | undefined
  fields?: (v.InferOutput<typeof FieldSchema>[] | null) | undefined
  implementationName?: (string | null) | undefined
  implementation?: (string | null) | undefined
  configContract?: (string | null) | undefined
  infoLink?: (string | null) | undefined
  message?: v.InferOutput<typeof ProviderMessageSchema> | undefined
  tags?: (number[] | null) | undefined
  presets?: (DownloadClientResourceType[] | null) | undefined
  enable?: boolean | undefined
  protocol?: v.InferOutput<typeof DownloadProtocolSchema> | undefined
  priority?: number | undefined
  categories?: (v.InferOutput<typeof DownloadClientCategorySchema>[] | null) | undefined
  supportsCategories?: boolean | undefined
}

export const DownloadClientResourceSchema: v.GenericSchema<DownloadClientResourceType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    fields: v.nullable(v.array(FieldSchema)),
    implementationName: v.nullable(v.string()),
    implementation: v.nullable(v.string()),
    configContract: v.nullable(v.string()),
    infoLink: v.nullable(v.string()),
    message: ProviderMessageSchema,
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    presets: v.nullable(v.array(v.lazy(() => DownloadClientResourceSchema))),
    enable: v.boolean(),
    protocol: DownloadProtocolSchema,
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    categories: v.nullable(v.array(DownloadClientCategorySchema)),
    supportsCategories: v.boolean(),
  }),
)

export type DownloadClientResource = v.InferOutput<typeof DownloadClientResourceSchema>

export const HealthCheckResultSchema = v.picklist(['ok', 'notice', 'warning', 'error'])

export type HealthCheckResult = v.InferOutput<typeof HealthCheckResultSchema>

export const HealthResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    source: v.nullable(v.string()),
    type: HealthCheckResultSchema,
    message: v.nullable(v.string()),
    wikiUrl: v.nullable(v.string()),
  }),
)

export type HealthResource = v.InferOutput<typeof HealthResourceSchema>

export const HistoryEventTypeSchema = v.picklist([
  'unknown',
  'releaseGrabbed',
  'indexerQuery',
  'indexerRss',
  'indexerAuth',
  'indexerInfo',
])

export type HistoryEventType = v.InferOutput<typeof HistoryEventTypeSchema>

export const HistoryResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    indexerId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    downloadId: v.nullable(v.string()),
    successful: v.boolean(),
    eventType: HistoryEventTypeSchema,
    data: v.nullable(v.record(v.string(), v.nullable(v.string()))),
  }),
)

export type HistoryResource = v.InferOutput<typeof HistoryResourceSchema>

export const SortDirectionSchema = v.picklist(['default', 'ascending', 'descending'])

export type SortDirection = v.InferOutput<typeof SortDirectionSchema>

export const HistoryResourcePagingResourceSchema = v.partial(
  v.strictObject({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sortKey: v.nullable(v.string()),
    sortDirection: SortDirectionSchema,
    totalRecords: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    records: v.nullable(v.array(HistoryResourceSchema)),
  }),
)

export type HistoryResourcePagingResource = v.InferOutput<
  typeof HistoryResourcePagingResourceSchema
>

export const UpdateMechanismSchema = v.picklist(['builtIn', 'script', 'external', 'apt', 'docker'])

export type UpdateMechanism = v.InferOutput<typeof UpdateMechanismSchema>

export const ProxyTypeSchema = v.picklist(['http', 'socks4', 'socks5'])

export type ProxyType = v.InferOutput<typeof ProxyTypeSchema>

export const HostConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bindAddress: v.nullable(v.string()),
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sslPort: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    enableSsl: v.boolean(),
    launchBrowser: v.boolean(),
    authenticationMethod: AuthenticationTypeSchema,
    authenticationRequired: AuthenticationRequiredTypeSchema,
    analyticsEnabled: v.boolean(),
    username: v.nullable(v.string()),
    password: v.nullable(v.string()),
    passwordConfirmation: v.nullable(v.string()),
    logLevel: v.nullable(v.string()),
    logSizeLimit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    consoleLogLevel: v.nullable(v.string()),
    branch: v.nullable(v.string()),
    apiKey: v.nullable(v.string()),
    sslCertPath: v.nullable(v.string()),
    sslCertPassword: v.nullable(v.string()),
    urlBase: v.nullable(v.string()),
    instanceName: v.nullable(v.string()),
    applicationUrl: v.nullable(v.string()),
    updateAutomatically: v.boolean(),
    updateMechanism: UpdateMechanismSchema,
    updateScriptPath: v.nullable(v.string()),
    proxyEnabled: v.boolean(),
    proxyType: ProxyTypeSchema,
    proxyHostname: v.nullable(v.string()),
    proxyPort: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    proxyUsername: v.nullable(v.string()),
    proxyPassword: v.nullable(v.string()),
    proxyBypassFilter: v.nullable(v.string()),
    proxyBypassLocalAddresses: v.boolean(),
    certificateValidation: CertificateValidationTypeSchema,
    backupFolder: v.nullable(v.string()),
    backupInterval: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    backupRetention: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    historyCleanupDays: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    trustCgnatIpAddresses: v.boolean(),
  }),
)

export type HostConfigResource = v.InferOutput<typeof HostConfigResourceSchema>

export const HostStatisticsSchema = v.partial(
  v.strictObject({
    host: v.nullable(v.string()),
    numberOfQueries: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    numberOfGrabs: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type HostStatistics = v.InferOutput<typeof HostStatisticsSchema>

export const IActionResultSchema = v.partial(v.strictObject({}))

export type IActionResult = v.InferOutput<typeof IActionResultSchema>

export const IndexerBulkResourceSchema = v.partial(
  v.strictObject({
    ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    tags: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    applyTags: ApplyTagsSchema,
    enable: v.nullable(v.boolean()),
    appProfileId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    priority: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    minimumSeeders: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    seedRatio: v.nullable(v.number()),
    seedTime: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    packSeedTime: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    preferMagnetUrl: v.nullable(v.boolean()),
  }),
)

export type IndexerBulkResource = v.InferOutput<typeof IndexerBulkResourceSchema>

type IndexerCategoryType = {
  id?: number | undefined
  name?: (string | null) | undefined
  description?: (string | null) | undefined
  subCategories?: (IndexerCategoryType[] | null) | undefined
}

export const IndexerCategorySchema: v.GenericSchema<IndexerCategoryType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    description: v.nullable(v.string()),
    subCategories: v.pipe(
      v.nullable(v.array(v.lazy(() => IndexerCategorySchema))),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type IndexerCategory = v.InferOutput<typeof IndexerCategorySchema>

export const SearchParamSchema = v.literal('q')

export type SearchParam = v.InferOutput<typeof SearchParamSchema>

export const TvSearchParamSchema = v.picklist([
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

export type TvSearchParam = v.InferOutput<typeof TvSearchParamSchema>

export const MovieSearchParamSchema = v.picklist([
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

export type MovieSearchParam = v.InferOutput<typeof MovieSearchParamSchema>

export const MusicSearchParamSchema = v.picklist([
  'q',
  'album',
  'artist',
  'label',
  'year',
  'genre',
  'track',
])

export type MusicSearchParam = v.InferOutput<typeof MusicSearchParamSchema>

export const IndexerCapabilityResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    limitsMax: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    limitsDefault: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    categories: v.nullable(v.array(IndexerCategorySchema)),
    supportsRawSearch: v.boolean(),
    searchParams: v.nullable(v.array(SearchParamSchema)),
    tvSearchParams: v.nullable(v.array(TvSearchParamSchema)),
    movieSearchParams: v.nullable(v.array(MovieSearchParamSchema)),
    musicSearchParams: v.nullable(v.array(MusicSearchParamSchema)),
    bookSearchParams: v.nullable(v.array(BookSearchParamSchema)),
  }),
)

export type IndexerCapabilityResource = v.InferOutput<typeof IndexerCapabilityResourceSchema>

export const IndexerPrivacySchema = v.picklist(['public', 'semiPrivate', 'private'])

export type IndexerPrivacy = v.InferOutput<typeof IndexerPrivacySchema>

type IndexerProxyResourceType = {
  id?: number | undefined
  name?: (string | null) | undefined
  fields?: (v.InferOutput<typeof FieldSchema>[] | null) | undefined
  implementationName?: (string | null) | undefined
  implementation?: (string | null) | undefined
  configContract?: (string | null) | undefined
  infoLink?: (string | null) | undefined
  message?: v.InferOutput<typeof ProviderMessageSchema> | undefined
  tags?: (number[] | null) | undefined
  presets?: (IndexerProxyResourceType[] | null) | undefined
  link?: (string | null) | undefined
  onHealthIssue?: boolean | undefined
  supportsOnHealthIssue?: boolean | undefined
  includeHealthWarnings?: boolean | undefined
  testCommand?: (string | null) | undefined
}

export const IndexerProxyResourceSchema: v.GenericSchema<IndexerProxyResourceType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    fields: v.nullable(v.array(FieldSchema)),
    implementationName: v.nullable(v.string()),
    implementation: v.nullable(v.string()),
    configContract: v.nullable(v.string()),
    infoLink: v.nullable(v.string()),
    message: ProviderMessageSchema,
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    presets: v.nullable(v.array(v.lazy(() => IndexerProxyResourceSchema))),
    link: v.nullable(v.string()),
    onHealthIssue: v.boolean(),
    supportsOnHealthIssue: v.boolean(),
    includeHealthWarnings: v.boolean(),
    testCommand: v.nullable(v.string()),
  }),
)

export type IndexerProxyResource = v.InferOutput<typeof IndexerProxyResourceSchema>

export const IndexerStatusResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    indexerId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    disabledTill: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    mostRecentFailure: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    initialFailure: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type IndexerStatusResource = v.InferOutput<typeof IndexerStatusResourceSchema>

type IndexerResourceType = {
  id?: number | undefined
  name?: (string | null) | undefined
  fields?: (v.InferOutput<typeof FieldSchema>[] | null) | undefined
  implementationName?: (string | null) | undefined
  implementation?: (string | null) | undefined
  configContract?: (string | null) | undefined
  infoLink?: (string | null) | undefined
  message?: v.InferOutput<typeof ProviderMessageSchema> | undefined
  tags?: (number[] | null) | undefined
  presets?: (IndexerResourceType[] | null) | undefined
  indexerUrls?: (string[] | null) | undefined
  legacyUrls?: (string[] | null) | undefined
  definitionName?: (string | null) | undefined
  description?: (string | null) | undefined
  language?: (string | null) | undefined
  encoding?: (string | null) | undefined
  enable?: boolean | undefined
  redirect?: boolean | undefined
  supportsRss?: boolean | undefined
  supportsSearch?: boolean | undefined
  supportsRedirect?: boolean | undefined
  supportsPagination?: boolean | undefined
  appProfileId?: number | undefined
  protocol?: v.InferOutput<typeof DownloadProtocolSchema> | undefined
  privacy?: v.InferOutput<typeof IndexerPrivacySchema> | undefined
  capabilities?: v.InferOutput<typeof IndexerCapabilityResourceSchema> | undefined
  priority?: number | undefined
  downloadClientId?: number | undefined
  added?: string | undefined
  status?: v.InferOutput<typeof IndexerStatusResourceSchema> | undefined
  sortName?: (string | null) | undefined
}

export const IndexerResourceSchema: v.GenericSchema<IndexerResourceType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    fields: v.nullable(v.array(FieldSchema)),
    implementationName: v.nullable(v.string()),
    implementation: v.nullable(v.string()),
    configContract: v.nullable(v.string()),
    infoLink: v.nullable(v.string()),
    message: ProviderMessageSchema,
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    presets: v.nullable(v.array(v.lazy(() => IndexerResourceSchema))),
    indexerUrls: v.nullable(v.array(v.string())),
    legacyUrls: v.nullable(v.array(v.string())),
    definitionName: v.nullable(v.string()),
    description: v.nullable(v.string()),
    language: v.nullable(v.string()),
    encoding: v.nullable(v.string()),
    enable: v.boolean(),
    redirect: v.boolean(),
    supportsRss: v.boolean(),
    supportsSearch: v.boolean(),
    supportsRedirect: v.boolean(),
    supportsPagination: v.boolean(),
    appProfileId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    protocol: DownloadProtocolSchema,
    privacy: IndexerPrivacySchema,
    capabilities: IndexerCapabilityResourceSchema,
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    downloadClientId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    added: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    status: IndexerStatusResourceSchema,
    sortName: v.nullable(v.string()),
  }),
)

export type IndexerResource = v.InferOutput<typeof IndexerResourceSchema>

export const IndexerStatisticsSchema = v.partial(
  v.strictObject({
    indexerId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    indexerName: v.nullable(v.string()),
    averageResponseTime: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    averageGrabResponseTime: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    numberOfQueries: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    numberOfGrabs: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    numberOfRssQueries: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    numberOfAuthQueries: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    numberOfFailedQueries: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    numberOfFailedGrabs: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    numberOfFailedRssQueries: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    numberOfFailedAuthQueries: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type IndexerStatistics = v.InferOutput<typeof IndexerStatisticsSchema>

export const UserAgentStatisticsSchema = v.partial(
  v.strictObject({
    userAgent: v.nullable(v.string()),
    numberOfQueries: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    numberOfGrabs: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type UserAgentStatistics = v.InferOutput<typeof UserAgentStatisticsSchema>

export const IndexerStatsResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    indexers: v.nullable(v.array(IndexerStatisticsSchema)),
    userAgents: v.nullable(v.array(UserAgentStatisticsSchema)),
    hosts: v.nullable(v.array(HostStatisticsSchema)),
  }),
)

export type IndexerStatsResource = v.InferOutput<typeof IndexerStatsResourceSchema>

export const LocalizationOptionSchema = v.partial(
  v.strictObject({ name: v.nullable(v.string()), value: v.nullable(v.string()) }),
)

export type LocalizationOption = v.InferOutput<typeof LocalizationOptionSchema>

export const LogFileResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    filename: v.nullable(v.string()),
    lastWriteTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    contentsUrl: v.nullable(v.string()),
    downloadUrl: v.nullable(v.string()),
  }),
)

export type LogFileResource = v.InferOutput<typeof LogFileResourceSchema>

export const LogResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    exception: v.nullable(v.string()),
    exceptionType: v.nullable(v.string()),
    level: v.nullable(v.string()),
    logger: v.nullable(v.string()),
    message: v.nullable(v.string()),
    method: v.nullable(v.string()),
  }),
)

export type LogResource = v.InferOutput<typeof LogResourceSchema>

export const LogResourcePagingResourceSchema = v.partial(
  v.strictObject({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sortKey: v.nullable(v.string()),
    sortDirection: SortDirectionSchema,
    totalRecords: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    records: v.nullable(v.array(LogResourceSchema)),
  }),
)

export type LogResourcePagingResource = v.InferOutput<typeof LogResourcePagingResourceSchema>

type NotificationResourceType = {
  id?: number | undefined
  name?: (string | null) | undefined
  fields?: (v.InferOutput<typeof FieldSchema>[] | null) | undefined
  implementationName?: (string | null) | undefined
  implementation?: (string | null) | undefined
  configContract?: (string | null) | undefined
  infoLink?: (string | null) | undefined
  message?: v.InferOutput<typeof ProviderMessageSchema> | undefined
  tags?: (number[] | null) | undefined
  presets?: (NotificationResourceType[] | null) | undefined
  link?: (string | null) | undefined
  onGrab?: boolean | undefined
  onHealthIssue?: boolean | undefined
  onHealthRestored?: boolean | undefined
  onApplicationUpdate?: boolean | undefined
  supportsOnGrab?: boolean | undefined
  includeManualGrabs?: boolean | undefined
  supportsOnHealthIssue?: boolean | undefined
  supportsOnHealthRestored?: boolean | undefined
  includeHealthWarnings?: boolean | undefined
  supportsOnApplicationUpdate?: boolean | undefined
  testCommand?: (string | null) | undefined
}

export const NotificationResourceSchema: v.GenericSchema<NotificationResourceType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    fields: v.nullable(v.array(FieldSchema)),
    implementationName: v.nullable(v.string()),
    implementation: v.nullable(v.string()),
    configContract: v.nullable(v.string()),
    infoLink: v.nullable(v.string()),
    message: ProviderMessageSchema,
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    presets: v.nullable(v.array(v.lazy(() => NotificationResourceSchema))),
    link: v.nullable(v.string()),
    onGrab: v.boolean(),
    onHealthIssue: v.boolean(),
    onHealthRestored: v.boolean(),
    onApplicationUpdate: v.boolean(),
    supportsOnGrab: v.boolean(),
    includeManualGrabs: v.boolean(),
    supportsOnHealthIssue: v.boolean(),
    supportsOnHealthRestored: v.boolean(),
    includeHealthWarnings: v.boolean(),
    supportsOnApplicationUpdate: v.boolean(),
    testCommand: v.nullable(v.string()),
  }),
)

export type NotificationResource = v.InferOutput<typeof NotificationResourceSchema>

export const PingResourceSchema = v.partial(v.strictObject({ status: v.nullable(v.string()) }))

export type PingResource = v.InferOutput<typeof PingResourceSchema>

export const ReleaseResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    guid: v.nullable(v.string()),
    age: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ageHours: v.number(),
    ageMinutes: v.number(),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    files: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    grabs: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    indexerId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    indexer: v.nullable(v.string()),
    subGroup: v.nullable(v.string()),
    releaseHash: v.nullable(v.string()),
    title: v.nullable(v.string()),
    sortTitle: v.nullable(v.string()),
    imdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    tmdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    tvdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    tvMazeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    publishDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    commentUrl: v.nullable(v.string()),
    downloadUrl: v.nullable(v.string()),
    infoUrl: v.nullable(v.string()),
    posterUrl: v.nullable(v.string()),
    indexerFlags: v.nullable(v.array(v.string())),
    categories: v.nullable(v.array(IndexerCategorySchema)),
    magnetUrl: v.nullable(v.string()),
    infoHash: v.nullable(v.string()),
    seeders: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    leechers: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    protocol: DownloadProtocolSchema,
    fileName: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    downloadClientId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type ReleaseResource = v.InferOutput<typeof ReleaseResourceSchema>

export const RuntimeModeSchema = v.picklist(['console', 'service', 'tray'])

export type RuntimeMode = v.InferOutput<typeof RuntimeModeSchema>

export const SystemResourceSchema = v.partial(
  v.strictObject({
    appName: v.nullable(v.string()),
    instanceName: v.nullable(v.string()),
    version: v.nullable(v.string()),
    buildTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    isDebug: v.boolean(),
    isProduction: v.boolean(),
    isAdmin: v.boolean(),
    isUserInteractive: v.boolean(),
    startupPath: v.nullable(v.string()),
    appData: v.nullable(v.string()),
    osName: v.nullable(v.string()),
    osVersion: v.nullable(v.string()),
    isNetCore: v.boolean(),
    isLinux: v.boolean(),
    isOsx: v.boolean(),
    isWindows: v.boolean(),
    isDocker: v.boolean(),
    mode: RuntimeModeSchema,
    branch: v.nullable(v.string()),
    databaseType: DatabaseTypeSchema,
    databaseVersion: v.nullable(v.string()),
    authentication: AuthenticationTypeSchema,
    migrationVersion: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    urlBase: v.nullable(v.string()),
    runtimeVersion: v.nullable(v.string()),
    runtimeName: v.nullable(v.string()),
    startTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    packageVersion: v.nullable(v.string()),
    packageAuthor: v.nullable(v.string()),
    packageUpdateMechanism: UpdateMechanismSchema,
    packageUpdateMechanismMessage: v.nullable(v.string()),
  }),
)

export type SystemResource = v.InferOutput<typeof SystemResourceSchema>

export const TagDetailsResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    label: v.nullable(v.string()),
    notificationIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    indexerIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    indexerProxyIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    applicationIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type TagDetailsResource = v.InferOutput<typeof TagDetailsResourceSchema>

export const TagResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    label: v.nullable(v.string()),
  }),
)

export type TagResource = v.InferOutput<typeof TagResourceSchema>

export const TaskResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    taskName: v.nullable(v.string()),
    interval: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastExecution: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastStartTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    nextExecution: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastDuration: v.pipe(v.string(), v.metadata({ readOnly: true })),
  }),
)

export type TaskResource = v.InferOutput<typeof TaskResourceSchema>

export const UiConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    firstDayOfWeek: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    calendarWeekColumnHeader: v.nullable(v.string()),
    shortDateFormat: v.nullable(v.string()),
    longDateFormat: v.nullable(v.string()),
    timeFormat: v.nullable(v.string()),
    showRelativeDates: v.boolean(),
    enableColorImpairedMode: v.boolean(),
    uiLanguage: v.nullable(v.string()),
    theme: v.nullable(v.string()),
  }),
)

export type UiConfigResource = v.InferOutput<typeof UiConfigResourceSchema>

export const UpdateChangesSchema = v.partial(
  v.strictObject({ new: v.nullable(v.array(v.string())), fixed: v.nullable(v.array(v.string())) }),
)

export type UpdateChanges = v.InferOutput<typeof UpdateChangesSchema>

export const UpdateResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    version: v.nullable(v.string()),
    branch: v.nullable(v.string()),
    releaseDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    fileName: v.nullable(v.string()),
    url: v.nullable(v.string()),
    installed: v.boolean(),
    installedOn: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    installable: v.boolean(),
    latest: v.boolean(),
    changes: UpdateChangesSchema,
    hash: v.nullable(v.string()),
  }),
)

export type UpdateResource = v.InferOutput<typeof UpdateResourceSchema>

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

export const getApiHandler = defineHandler({ response: ApiInfoResourceSchema })

export const getApiV1ApplicationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ApplicationResourceSchema,
})

export const putApiV1ApplicationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ApplicationResourceSchema,
  response: ApplicationResourceSchema,
})

export const deleteApiV1ApplicationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1ApplicationsHandler = defineHandler({
  response: v.array(ApplicationResourceSchema),
})

export const postApiV1ApplicationsHandler = defineHandler({
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ApplicationResourceSchema,
  response: ApplicationResourceSchema,
})

export const putApiV1ApplicationsBulkHandler = defineHandler({
  json: ApplicationBulkResourceSchema,
  response: ApplicationResourceSchema,
})

export const deleteApiV1ApplicationsBulkHandler = defineHandler({
  json: ApplicationBulkResourceSchema,
})

export const getApiV1ApplicationsSchemaHandler = defineHandler({
  response: v.array(ApplicationResourceSchema),
})

export const postApiV1ApplicationsTestHandler = defineHandler({
  query: v.object({
    forceTest: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ApplicationResourceSchema,
})

export const postApiV1ApplicationsTestallHandler = defineHandler({})

export const postApiV1ApplicationsActionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: ApplicationResourceSchema,
})

export const getApiV1AppprofileHandler = defineHandler({
  response: v.array(AppProfileResourceSchema),
})

export const postApiV1AppprofileHandler = defineHandler({
  json: AppProfileResourceSchema,
  response: AppProfileResourceSchema,
})

export const getApiV1AppprofileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: AppProfileResourceSchema,
})

export const putApiV1AppprofileIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppProfileResourceSchema,
  response: AppProfileResourceSchema,
})

export const deleteApiV1AppprofileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1AppprofileSchemaHandler = defineHandler({ response: AppProfileResourceSchema })

export const getApiV1SystemBackupHandler = defineHandler({
  response: v.array(BackupResourceSchema),
})

export const deleteApiV1SystemBackupIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postApiV1SystemBackupRestoreIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postApiV1SystemBackupRestoreUploadHandler = defineHandler({})

export const getApiV1CommandIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: CommandResourceSchema,
})

export const deleteApiV1CommandIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1CommandHandler = defineHandler({ response: v.array(CommandResourceSchema) })

export const postApiV1CommandHandler = defineHandler({
  json: CommandResourceSchema,
  response: CommandResourceSchema,
})

export const getApiV1CustomfilterIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: CustomFilterResourceSchema,
})

export const putApiV1CustomfilterIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CustomFilterResourceSchema,
  response: CustomFilterResourceSchema,
})

export const deleteApiV1CustomfilterIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1CustomfilterHandler = defineHandler({
  response: v.array(CustomFilterResourceSchema),
})

export const postApiV1CustomfilterHandler = defineHandler({
  json: CustomFilterResourceSchema,
  response: CustomFilterResourceSchema,
})

export const getApiV1ConfigDevelopmentIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: DevelopmentConfigResourceSchema,
})

export const putApiV1ConfigDevelopmentIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: DevelopmentConfigResourceSchema,
  response: DevelopmentConfigResourceSchema,
})

export const getApiV1ConfigDevelopmentHandler = defineHandler({
  response: DevelopmentConfigResourceSchema,
})

export const getApiV1DownloadclientIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: DownloadClientResourceSchema,
})

export const putApiV1DownloadclientIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: DownloadClientResourceSchema,
  response: DownloadClientResourceSchema,
})

export const deleteApiV1DownloadclientIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1DownloadclientHandler = defineHandler({
  response: v.array(DownloadClientResourceSchema),
})

export const postApiV1DownloadclientHandler = defineHandler({
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: DownloadClientResourceSchema,
  response: DownloadClientResourceSchema,
})

export const putApiV1DownloadclientBulkHandler = defineHandler({
  json: DownloadClientBulkResourceSchema,
  response: DownloadClientResourceSchema,
})

export const deleteApiV1DownloadclientBulkHandler = defineHandler({
  json: DownloadClientBulkResourceSchema,
})

export const getApiV1DownloadclientSchemaHandler = defineHandler({
  response: v.array(DownloadClientResourceSchema),
})

export const postApiV1DownloadclientTestHandler = defineHandler({
  query: v.object({
    forceTest: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: DownloadClientResourceSchema,
})

export const postApiV1DownloadclientTestallHandler = defineHandler({})

export const postApiV1DownloadclientActionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: DownloadClientResourceSchema,
})

export const getApiV1ConfigDownloadclientIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: DownloadClientConfigResourceSchema,
})

export const putApiV1ConfigDownloadclientIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: DownloadClientConfigResourceSchema,
  response: DownloadClientConfigResourceSchema,
})

export const getApiV1ConfigDownloadclientHandler = defineHandler({
  response: DownloadClientConfigResourceSchema,
})

export const getApiV1FilesystemHandler = defineHandler({
  query: v.object({
    path: v.optional(v.string()),
    includeFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    allowFoldersWithoutTrailingSlashes: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getApiV1FilesystemTypeHandler = defineHandler({
  query: v.partial(v.object({ path: v.string() })),
})

export const getApiV1HealthHandler = defineHandler({ response: v.array(HealthResourceSchema) })

export const getApiV1HistoryHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    sortKey: v.optional(v.string()),
    sortDirection: v.optional(SortDirectionSchema),
    eventType: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    successful: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    downloadId: v.optional(v.string()),
    indexerIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
  }),
  response: HistoryResourcePagingResourceSchema,
})

export const getApiV1HistorySinceHandler = defineHandler({
  query: v.partial(
    v.object({
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      eventType: HistoryEventTypeSchema,
    }),
  ),
  response: v.array(HistoryResourceSchema),
})

export const getApiV1HistoryIndexerHandler = defineHandler({
  query: v.partial(
    v.object({
      indexerId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      eventType: HistoryEventTypeSchema,
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(HistoryResourceSchema),
})

export const getApiV1ConfigHostIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: HostConfigResourceSchema,
})

export const putApiV1ConfigHostIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: HostConfigResourceSchema,
  response: HostConfigResourceSchema,
})

export const getApiV1ConfigHostHandler = defineHandler({ response: HostConfigResourceSchema })

export const getApiV1IndexerIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: IndexerResourceSchema,
})

export const putApiV1IndexerIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: IndexerResourceSchema,
  response: IndexerResourceSchema,
})

export const deleteApiV1IndexerIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1IndexerHandler = defineHandler({ response: v.array(IndexerResourceSchema) })

export const postApiV1IndexerHandler = defineHandler({
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: IndexerResourceSchema,
  response: IndexerResourceSchema,
})

export const putApiV1IndexerBulkHandler = defineHandler({
  json: IndexerBulkResourceSchema,
  response: IndexerResourceSchema,
})

export const deleteApiV1IndexerBulkHandler = defineHandler({ json: IndexerBulkResourceSchema })

export const getApiV1IndexerSchemaHandler = defineHandler({
  response: v.array(IndexerResourceSchema),
})

export const postApiV1IndexerTestHandler = defineHandler({
  query: v.object({
    forceTest: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: IndexerResourceSchema,
})

export const postApiV1IndexerTestallHandler = defineHandler({})

export const postApiV1IndexerActionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: IndexerResourceSchema,
})

export const getApiV1IndexerCategoriesHandler = defineHandler({
  response: v.array(IndexerCategorySchema),
})

export const getApiV1IndexerproxyIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: IndexerProxyResourceSchema,
})

export const putApiV1IndexerproxyIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: IndexerProxyResourceSchema,
  response: IndexerProxyResourceSchema,
})

export const deleteApiV1IndexerproxyIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1IndexerproxyHandler = defineHandler({
  response: v.array(IndexerProxyResourceSchema),
})

export const postApiV1IndexerproxyHandler = defineHandler({
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: IndexerProxyResourceSchema,
  response: IndexerProxyResourceSchema,
})

export const getApiV1IndexerproxySchemaHandler = defineHandler({
  response: v.array(IndexerProxyResourceSchema),
})

export const postApiV1IndexerproxyTestHandler = defineHandler({
  query: v.object({
    forceTest: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: IndexerProxyResourceSchema,
})

export const postApiV1IndexerproxyTestallHandler = defineHandler({})

export const postApiV1IndexerproxyActionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: IndexerProxyResourceSchema,
})

export const getApiV1IndexerstatsHandler = defineHandler({
  query: v.partial(
    v.object({
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      indexers: v.string(),
      protocols: v.string(),
      tags: v.string(),
    }),
  ),
  response: IndexerStatsResourceSchema,
})

export const getApiV1IndexerstatusHandler = defineHandler({
  response: v.array(IndexerStatusResourceSchema),
})

export const getApiV1LocalizationHandler = defineHandler({})

export const getApiV1LocalizationOptionsHandler = defineHandler({
  response: v.array(LocalizationOptionSchema),
})

export const getApiV1LogHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    sortKey: v.optional(v.string()),
    sortDirection: v.optional(SortDirectionSchema),
    level: v.optional(v.string()),
  }),
  response: LogResourcePagingResourceSchema,
})

export const getApiV1LogFileHandler = defineHandler({ response: v.array(LogFileResourceSchema) })

export const getApiV1LogFileFilenameHandler = defineHandler({
  param: v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) }),
})

export const getApiV1IndexerIdNewznabHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      t: v.string(),
      q: v.string(),
      cat: v.string(),
      imdbid: v.string(),
      tmdbid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      extended: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      minage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      minsize: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maxsize: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      rid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      tvmazeid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      traktid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      tvdbid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      doubanid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      season: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ep: v.string(),
      album: v.string(),
      artist: v.string(),
      label: v.string(),
      track: v.string(),
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      genre: v.string(),
      author: v.string(),
      title: v.string(),
      publisher: v.string(),
      configured: v.string(),
      source: v.string(),
      host: v.string(),
      server: v.string(),
    }),
  ),
})

export const getApiV1IndexerIdDownloadHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(v.object({ link: v.string(), file: v.string() })),
})

export const getApiV1NotificationIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: NotificationResourceSchema,
})

export const putApiV1NotificationIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: NotificationResourceSchema,
  response: NotificationResourceSchema,
})

export const deleteApiV1NotificationIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1NotificationHandler = defineHandler({
  response: v.array(NotificationResourceSchema),
})

export const postApiV1NotificationHandler = defineHandler({
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: NotificationResourceSchema,
  response: NotificationResourceSchema,
})

export const getApiV1NotificationSchemaHandler = defineHandler({
  response: v.array(NotificationResourceSchema),
})

export const postApiV1NotificationTestHandler = defineHandler({
  query: v.object({
    forceTest: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: NotificationResourceSchema,
})

export const postApiV1NotificationTestallHandler = defineHandler({})

export const postApiV1NotificationActionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: NotificationResourceSchema,
})

export const getApiV1SearchHandler = defineHandler({
  query: v.partial(
    v.object({
      query: v.string(),
      type: v.string(),
      indexerIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      categories: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(ReleaseResourceSchema),
})

export const postApiV1SearchHandler = defineHandler({
  json: ReleaseResourceSchema,
  response: ReleaseResourceSchema,
})

export const postApiV1SearchBulkHandler = defineHandler({
  json: v.array(ReleaseResourceSchema),
  response: ReleaseResourceSchema,
})

export const getApiV1SystemStatusHandler = defineHandler({ response: SystemResourceSchema })

export const getApiV1SystemRoutesHandler = defineHandler({})

export const getApiV1SystemRoutesDuplicateHandler = defineHandler({})

export const postApiV1SystemShutdownHandler = defineHandler({})

export const postApiV1SystemRestartHandler = defineHandler({})

export const getApiV1TagIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: TagResourceSchema,
})

export const putApiV1TagIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: TagResourceSchema,
  response: TagResourceSchema,
})

export const deleteApiV1TagIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1TagHandler = defineHandler({ response: v.array(TagResourceSchema) })

export const postApiV1TagHandler = defineHandler({
  json: TagResourceSchema,
  response: TagResourceSchema,
})

export const getApiV1TagDetailIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: TagDetailsResourceSchema,
})

export const getApiV1TagDetailHandler = defineHandler({
  response: v.array(TagDetailsResourceSchema),
})

export const getApiV1SystemTaskHandler = defineHandler({ response: v.array(TaskResourceSchema) })

export const getApiV1SystemTaskIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: TaskResourceSchema,
})

export const getApiV1ConfigUiIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: UiConfigResourceSchema,
})

export const putApiV1ConfigUiIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: UiConfigResourceSchema,
  response: UiConfigResourceSchema,
})

export const getApiV1ConfigUiHandler = defineHandler({ response: UiConfigResourceSchema })

export const getApiV1UpdateHandler = defineHandler({ response: v.array(UpdateResourceSchema) })

export const getApiV1LogFileUpdateHandler = defineHandler({
  response: v.array(LogFileResourceSchema),
})

export const getApiV1LogFileUpdateFilenameHandler = defineHandler({
  param: v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) }),
})

export const getLoginHandler = defineHandler({})

export const postLoginHandler = defineHandler({
  query: v.partial(v.object({ returnUrl: v.string() })),
  form: v.partial(v.object({ username: v.string(), password: v.string(), rememberMe: v.string() })),
})

export const getLogoutHandler = defineHandler({})

export const getIdApiHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      t: v.string(),
      q: v.string(),
      cat: v.string(),
      imdbid: v.string(),
      tmdbid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      extended: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      minage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      minsize: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maxsize: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      rid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      tvmazeid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      traktid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      tvdbid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      doubanid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      season: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ep: v.string(),
      album: v.string(),
      artist: v.string(),
      label: v.string(),
      track: v.string(),
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      genre: v.string(),
      author: v.string(),
      title: v.string(),
      publisher: v.string(),
      configured: v.string(),
      source: v.string(),
      host: v.string(),
      server: v.string(),
    }),
  ),
})

export const getIdDownloadHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(v.object({ link: v.string(), file: v.string() })),
})

export const getPingHandler = defineHandler({ response: PingResourceSchema })

export const headPingHandler = defineHandler({ response: PingResourceSchema })

export const getContentPathHandler = defineHandler({
  param: v.object({ path: v.pipe(v.string(), v.regex(/^(?!api\/).*/)) }),
})

export const getHandler = defineHandler({ param: v.object({ path: v.string() }) })

export const getPathHandler = defineHandler({
  param: v.object({ path: v.pipe(v.string(), v.regex(/^(?!api\/).*/)) }),
})
