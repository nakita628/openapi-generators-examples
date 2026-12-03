import * as v from 'valibot'

export const ApiInfoResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      current: v.nullable(v.string()),
      deprecated: v.nullable(v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'ApiInfoResource' }),
)

export type ApiInfoResource = v.InferOutput<typeof ApiInfoResourceSchema>

export const AppProfileResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AppProfileResource' }),
)

export type AppProfileResource = v.InferOutput<typeof AppProfileResourceSchema>

export const ApplyTagsSchema = v.pipe(
  v.picklist(['add', 'remove', 'replace']),
  v.metadata({ ref: 'ApplyTags' }),
)

export type ApplyTags = v.InferOutput<typeof ApplyTagsSchema>

export const ApplicationSyncLevelSchema = v.pipe(
  v.picklist(['disabled', 'addOnly', 'fullSync']),
  v.metadata({ ref: 'ApplicationSyncLevel' }),
)

export type ApplicationSyncLevel = v.InferOutput<typeof ApplicationSyncLevelSchema>

export const ApplicationBulkResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ApplicationBulkResource' }),
)

export type ApplicationBulkResource = v.InferOutput<typeof ApplicationBulkResourceSchema>

export const SelectOptionSchema = v.pipe(
  v.partial(
    v.strictObject({
      value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      hint: v.nullable(v.string()),
      parentValue: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'SelectOption' }),
)

export type SelectOption = v.InferOutput<typeof SelectOptionSchema>

export const PrivacyLevelSchema = v.pipe(
  v.picklist(['normal', 'password', 'apiKey', 'userName']),
  v.metadata({ ref: 'PrivacyLevel' }),
)

export type PrivacyLevel = v.InferOutput<typeof PrivacyLevelSchema>

export const FieldSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Field' }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const ProviderMessageTypeSchema = v.pipe(
  v.picklist(['info', 'warning', 'error']),
  v.metadata({ ref: 'ProviderMessageType' }),
)

export type ProviderMessageType = v.InferOutput<typeof ProviderMessageTypeSchema>

export const ProviderMessageSchema = v.pipe(
  v.partial(v.strictObject({ message: v.nullable(v.string()), type: ProviderMessageTypeSchema })),
  v.metadata({ ref: 'ProviderMessage' }),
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

export const ApplicationResourceSchema: v.GenericSchema<ApplicationResourceType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ApplicationResource' }),
)

export type ApplicationResource = v.InferOutput<typeof ApplicationResourceSchema>

export const AuthenticationRequiredTypeSchema = v.pipe(
  v.picklist(['enabled', 'disabledForLocalAddresses']),
  v.metadata({ ref: 'AuthenticationRequiredType' }),
)

export type AuthenticationRequiredType = v.InferOutput<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = v.pipe(
  v.picklist(['none', 'basic', 'forms', 'external']),
  v.metadata({ ref: 'AuthenticationType' }),
)

export type AuthenticationType = v.InferOutput<typeof AuthenticationTypeSchema>

export const BackupTypeSchema = v.pipe(
  v.picklist(['scheduled', 'manual', 'update']),
  v.metadata({ ref: 'BackupType' }),
)

export type BackupType = v.InferOutput<typeof BackupTypeSchema>

export const BackupResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BackupResource' }),
)

export type BackupResource = v.InferOutput<typeof BackupResourceSchema>

export const BookSearchParamSchema = v.pipe(
  v.picklist(['q', 'title', 'author', 'publisher', 'genre', 'year']),
  v.metadata({ ref: 'BookSearchParam' }),
)

export type BookSearchParam = v.InferOutput<typeof BookSearchParamSchema>

export const CertificateValidationTypeSchema = v.pipe(
  v.picklist(['enabled', 'disabledForLocalAddresses', 'disabled']),
  v.metadata({ ref: 'CertificateValidationType' }),
)

export type CertificateValidationType = v.InferOutput<typeof CertificateValidationTypeSchema>

export const CommandTriggerSchema = v.pipe(
  v.picklist(['unspecified', 'manual', 'scheduled']),
  v.metadata({ ref: 'CommandTrigger' }),
)

export type CommandTrigger = v.InferOutput<typeof CommandTriggerSchema>

export const CommandSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Command' }),
)

export type Command = v.InferOutput<typeof CommandSchema>

export const CommandPrioritySchema = v.pipe(
  v.picklist(['normal', 'high', 'low']),
  v.metadata({ ref: 'CommandPriority' }),
)

export type CommandPriority = v.InferOutput<typeof CommandPrioritySchema>

export const CommandStatusSchema = v.pipe(
  v.picklist(['queued', 'started', 'completed', 'failed', 'aborted', 'cancelled', 'orphaned']),
  v.metadata({ ref: 'CommandStatus' }),
)

export type CommandStatus = v.InferOutput<typeof CommandStatusSchema>

export const CommandResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CommandResource' }),
)

export type CommandResource = v.InferOutput<typeof CommandResourceSchema>

export const CustomFilterResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      type: v.nullable(v.string()),
      label: v.nullable(v.string()),
      filters: v.nullable(v.array(v.record(v.string(), v.any()))),
    }),
  ),
  v.metadata({ ref: 'CustomFilterResource' }),
)

export type CustomFilterResource = v.InferOutput<typeof CustomFilterResourceSchema>

export const DatabaseTypeSchema = v.pipe(
  v.picklist(['sqLite', 'postgreSQL']),
  v.metadata({ ref: 'DatabaseType' }),
)

export type DatabaseType = v.InferOutput<typeof DatabaseTypeSchema>

export const DevelopmentConfigResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      consoleLogLevel: v.nullable(v.string()),
      logSql: v.boolean(),
      logIndexerResponse: v.boolean(),
      logRotate: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      filterSentryEvents: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'DevelopmentConfigResource' }),
)

export type DevelopmentConfigResource = v.InferOutput<typeof DevelopmentConfigResourceSchema>

export const DownloadClientBulkResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DownloadClientBulkResource' }),
)

export type DownloadClientBulkResource = v.InferOutput<typeof DownloadClientBulkResourceSchema>

export const DownloadClientCategorySchema = v.pipe(
  v.partial(
    v.strictObject({
      clientCategory: v.nullable(v.string()),
      categories: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
    }),
  ),
  v.metadata({ ref: 'DownloadClientCategory' }),
)

export type DownloadClientCategory = v.InferOutput<typeof DownloadClientCategorySchema>

export const DownloadClientConfigResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'DownloadClientConfigResource' }),
)

export type DownloadClientConfigResource = v.InferOutput<typeof DownloadClientConfigResourceSchema>

export const DownloadProtocolSchema = v.pipe(
  v.picklist(['unknown', 'usenet', 'torrent']),
  v.metadata({ ref: 'DownloadProtocol' }),
)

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

export const DownloadClientResourceSchema: v.GenericSchema<DownloadClientResourceType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DownloadClientResource' }),
)

export type DownloadClientResource = v.InferOutput<typeof DownloadClientResourceSchema>

export const HealthCheckResultSchema = v.pipe(
  v.picklist(['ok', 'notice', 'warning', 'error']),
  v.metadata({ ref: 'HealthCheckResult' }),
)

export type HealthCheckResult = v.InferOutput<typeof HealthCheckResultSchema>

export const HealthResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      source: v.nullable(v.string()),
      type: HealthCheckResultSchema,
      message: v.nullable(v.string()),
      wikiUrl: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'HealthResource' }),
)

export type HealthResource = v.InferOutput<typeof HealthResourceSchema>

export const HistoryEventTypeSchema = v.pipe(
  v.picklist([
    'unknown',
    'releaseGrabbed',
    'indexerQuery',
    'indexerRss',
    'indexerAuth',
    'indexerInfo',
  ]),
  v.metadata({ ref: 'HistoryEventType' }),
)

export type HistoryEventType = v.InferOutput<typeof HistoryEventTypeSchema>

export const HistoryResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'HistoryResource' }),
)

export type HistoryResource = v.InferOutput<typeof HistoryResourceSchema>

export const SortDirectionSchema = v.pipe(
  v.picklist(['default', 'ascending', 'descending']),
  v.metadata({ ref: 'SortDirection' }),
)

export type SortDirection = v.InferOutput<typeof SortDirectionSchema>

export const HistoryResourcePagingResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sortKey: v.nullable(v.string()),
      sortDirection: SortDirectionSchema,
      totalRecords: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      records: v.nullable(v.array(HistoryResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'HistoryResourcePagingResource' }),
)

export type HistoryResourcePagingResource = v.InferOutput<
  typeof HistoryResourcePagingResourceSchema
>

export const UpdateMechanismSchema = v.pipe(
  v.picklist(['builtIn', 'script', 'external', 'apt', 'docker']),
  v.metadata({ ref: 'UpdateMechanism' }),
)

export type UpdateMechanism = v.InferOutput<typeof UpdateMechanismSchema>

export const ProxyTypeSchema = v.pipe(
  v.picklist(['http', 'socks4', 'socks5']),
  v.metadata({ ref: 'ProxyType' }),
)

export type ProxyType = v.InferOutput<typeof ProxyTypeSchema>

export const HostConfigResourceSchema = v.pipe(
  v.partial(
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
      logSizeLimit: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'HostConfigResource' }),
)

export type HostConfigResource = v.InferOutput<typeof HostConfigResourceSchema>

export const HostStatisticsSchema = v.pipe(
  v.partial(
    v.strictObject({
      host: v.nullable(v.string()),
      numberOfQueries: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      numberOfGrabs: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'HostStatistics' }),
)

export type HostStatistics = v.InferOutput<typeof HostStatisticsSchema>

export const IActionResultSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.metadata({ ref: 'IActionResult' }),
)

export type IActionResult = v.InferOutput<typeof IActionResultSchema>

export const IndexerBulkResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'IndexerBulkResource' }),
)

export type IndexerBulkResource = v.InferOutput<typeof IndexerBulkResourceSchema>

type IndexerCategoryType = {
  id?: number | undefined
  name?: (string | null) | undefined
  description?: (string | null) | undefined
  subCategories?: (IndexerCategoryType[] | null) | undefined
}

export const IndexerCategorySchema: v.GenericSchema<IndexerCategoryType> = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      description: v.nullable(v.string()),
      subCategories: v.pipe(
        v.nullable(v.array(v.lazy(() => IndexerCategorySchema))),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'IndexerCategory' }),
)

export type IndexerCategory = v.InferOutput<typeof IndexerCategorySchema>

export const SearchParamSchema = v.pipe(v.literal('q'), v.metadata({ ref: 'SearchParam' }))

export type SearchParam = v.InferOutput<typeof SearchParamSchema>

export const TvSearchParamSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'TvSearchParam' }),
)

export type TvSearchParam = v.InferOutput<typeof TvSearchParamSchema>

export const MovieSearchParamSchema = v.pipe(
  v.picklist([
    'q',
    'imdbId',
    'tmdbId',
    'imdbTitle',
    'imdbYear',
    'traktId',
    'genre',
    'doubanId',
    'year',
  ]),
  v.metadata({ ref: 'MovieSearchParam' }),
)

export type MovieSearchParam = v.InferOutput<typeof MovieSearchParamSchema>

export const MusicSearchParamSchema = v.pipe(
  v.picklist(['q', 'album', 'artist', 'label', 'year', 'genre', 'track']),
  v.metadata({ ref: 'MusicSearchParam' }),
)

export type MusicSearchParam = v.InferOutput<typeof MusicSearchParamSchema>

export const IndexerCapabilityResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'IndexerCapabilityResource' }),
)

export type IndexerCapabilityResource = v.InferOutput<typeof IndexerCapabilityResourceSchema>

export const IndexerPrivacySchema = v.pipe(
  v.picklist(['public', 'semiPrivate', 'private']),
  v.metadata({ ref: 'IndexerPrivacy' }),
)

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

export const IndexerProxyResourceSchema: v.GenericSchema<IndexerProxyResourceType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'IndexerProxyResource' }),
)

export type IndexerProxyResource = v.InferOutput<typeof IndexerProxyResourceSchema>

export const IndexerStatusResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'IndexerStatusResource' }),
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

export const IndexerResourceSchema: v.GenericSchema<IndexerResourceType> = v.pipe(
  v.partial(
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
      appProfileId: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'IndexerResource' }),
)

export type IndexerResource = v.InferOutput<typeof IndexerResourceSchema>

export const IndexerStatisticsSchema = v.pipe(
  v.partial(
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
      numberOfGrabs: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'IndexerStatistics' }),
)

export type IndexerStatistics = v.InferOutput<typeof IndexerStatisticsSchema>

export const UserAgentStatisticsSchema = v.pipe(
  v.partial(
    v.strictObject({
      userAgent: v.nullable(v.string()),
      numberOfQueries: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      numberOfGrabs: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'UserAgentStatistics' }),
)

export type UserAgentStatistics = v.InferOutput<typeof UserAgentStatisticsSchema>

export const IndexerStatsResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      indexers: v.nullable(v.array(IndexerStatisticsSchema)),
      userAgents: v.nullable(v.array(UserAgentStatisticsSchema)),
      hosts: v.nullable(v.array(HostStatisticsSchema)),
    }),
  ),
  v.metadata({ ref: 'IndexerStatsResource' }),
)

export type IndexerStatsResource = v.InferOutput<typeof IndexerStatsResourceSchema>

export const LocalizationOptionSchema = v.pipe(
  v.partial(v.strictObject({ name: v.nullable(v.string()), value: v.nullable(v.string()) })),
  v.metadata({ ref: 'LocalizationOption' }),
)

export type LocalizationOption = v.InferOutput<typeof LocalizationOptionSchema>

export const LogFileResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LogFileResource' }),
)

export type LogFileResource = v.InferOutput<typeof LogFileResourceSchema>

export const LogResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LogResource' }),
)

export type LogResource = v.InferOutput<typeof LogResourceSchema>

export const LogResourcePagingResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sortKey: v.nullable(v.string()),
      sortDirection: SortDirectionSchema,
      totalRecords: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      records: v.nullable(v.array(LogResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'LogResourcePagingResource' }),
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

export const NotificationResourceSchema: v.GenericSchema<NotificationResourceType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'NotificationResource' }),
)

export type NotificationResource = v.InferOutput<typeof NotificationResourceSchema>

export const PingResourceSchema = v.pipe(
  v.partial(v.strictObject({ status: v.nullable(v.string()) })),
  v.metadata({ ref: 'PingResource' }),
)

export type PingResource = v.InferOutput<typeof PingResourceSchema>

export const ReleaseResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ReleaseResource' }),
)

export type ReleaseResource = v.InferOutput<typeof ReleaseResourceSchema>

export const RuntimeModeSchema = v.pipe(
  v.picklist(['console', 'service', 'tray']),
  v.metadata({ ref: 'RuntimeMode' }),
)

export type RuntimeMode = v.InferOutput<typeof RuntimeModeSchema>

export const SystemResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SystemResource' }),
)

export type SystemResource = v.InferOutput<typeof SystemResourceSchema>

export const TagDetailsResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TagDetailsResource' }),
)

export type TagDetailsResource = v.InferOutput<typeof TagDetailsResourceSchema>

export const TagResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      label: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'TagResource' }),
)

export type TagResource = v.InferOutput<typeof TagResourceSchema>

export const TaskResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TaskResource' }),
)

export type TaskResource = v.InferOutput<typeof TaskResourceSchema>

export const UiConfigResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UiConfigResource' }),
)

export type UiConfigResource = v.InferOutput<typeof UiConfigResourceSchema>

export const UpdateChangesSchema = v.pipe(
  v.partial(
    v.strictObject({
      new: v.nullable(v.array(v.string())),
      fixed: v.nullable(v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'UpdateChanges' }),
)

export type UpdateChanges = v.InferOutput<typeof UpdateChangesSchema>

export const UpdateResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateResource' }),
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
