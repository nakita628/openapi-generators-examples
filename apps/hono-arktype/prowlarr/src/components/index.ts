import { type, scope } from 'arktype'

export const ApiInfoResourceSchema = type({
  'current?': 'string | null',
  'deprecated?': 'string[] | null',
  '+': 'reject',
})

export type ApiInfoResource = typeof ApiInfoResourceSchema.infer

export const AppProfileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'enableRss?': 'boolean',
  'enableAutomaticSearch?': 'boolean',
  'enableInteractiveSearch?': 'boolean',
  'minimumSeeders?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AppProfileResource = typeof AppProfileResourceSchema.infer

export const ApplyTagsSchema = type("'add' | 'remove' | 'replace'")

export type ApplyTags = typeof ApplyTagsSchema.infer

export const ApplicationSyncLevelSchema = type("'disabled' | 'addOnly' | 'fullSync'")

export type ApplicationSyncLevel = typeof ApplicationSyncLevelSchema.infer

export const ApplicationBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'tags?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'applyTags?': ApplyTagsSchema,
  'syncLevel?': ApplicationSyncLevelSchema,
  '+': 'reject',
})

export type ApplicationBulkResource = typeof ApplicationBulkResourceSchema.infer

export const SelectOptionSchema = type({
  'value?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hint?': 'string | null',
  'parentValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type SelectOption = typeof SelectOptionSchema.infer

export const PrivacyLevelSchema = type("'normal' | 'password' | 'apiKey' | 'userName'")

export type PrivacyLevel = typeof PrivacyLevelSchema.infer

export const FieldSchema = type({
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'label?': 'string | null',
  'unit?': 'string | null',
  'helpText?': 'string | null',
  'helpTextWarning?': 'string | null',
  'helpLink?': 'string | null',
  'value?': 'unknown | null',
  'type?': 'string | null',
  'advanced?': 'boolean',
  'selectOptions?': type(type(SelectOptionSchema).array()).or('null'),
  'selectOptionsProviderAction?': 'string | null',
  'section?': 'string | null',
  'hidden?': 'string | null',
  'privacy?': PrivacyLevelSchema,
  'placeholder?': 'string | null',
  'isFloat?': 'boolean',
  '+': 'reject',
})

export type Field = typeof FieldSchema.infer

export const ProviderMessageTypeSchema = type("'info' | 'warning' | 'error'")

export type ProviderMessageType = typeof ProviderMessageTypeSchema.infer

export const ProviderMessageSchema = type({
  'message?': 'string | null',
  'type?': ProviderMessageTypeSchema,
  '+': 'reject',
})

export type ProviderMessage = typeof ProviderMessageSchema.infer

export const ApplicationResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  ApplicationSyncLevelSchema: ApplicationSyncLevelSchema,
  ApplicationResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'ApplicationResourceSchema[] | null',
    'syncLevel?': 'ApplicationSyncLevelSchema',
    'testCommand?': 'string | null',
    '+': 'reject',
  },
}).export().ApplicationResourceSchema

export type ApplicationResource = typeof ApplicationResourceSchema.infer

export const AuthenticationRequiredTypeSchema = type("'enabled' | 'disabledForLocalAddresses'")

export type AuthenticationRequiredType = typeof AuthenticationRequiredTypeSchema.infer

export const AuthenticationTypeSchema = type("'none' | 'basic' | 'forms' | 'external'")

export type AuthenticationType = typeof AuthenticationTypeSchema.infer

export const BackupTypeSchema = type("'scheduled' | 'manual' | 'update'")

export type BackupType = typeof BackupTypeSchema.infer

export const BackupResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'path?': 'string | null',
  'type?': BackupTypeSchema,
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type BackupResource = typeof BackupResourceSchema.infer

export const BookSearchParamSchema = type(
  "'q' | 'title' | 'author' | 'publisher' | 'genre' | 'year'",
)

export type BookSearchParam = typeof BookSearchParamSchema.infer

export const CertificateValidationTypeSchema = type(
  "'enabled' | 'disabledForLocalAddresses' | 'disabled'",
)

export type CertificateValidationType = typeof CertificateValidationTypeSchema.infer

export const CommandTriggerSchema = type("'unspecified' | 'manual' | 'scheduled'")

export type CommandTrigger = typeof CommandTriggerSchema.infer

export const CommandSchema = type({
  'sendUpdatesToClient?': 'boolean',
  'updateScheduledTask?': 'boolean',
  'completionMessage?': 'string | null',
  'requiresDiskAccess?': 'boolean',
  'isExclusive?': 'boolean',
  'isTypeExclusive?': 'boolean',
  'name?': 'string | null',
  'lastExecutionTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'lastStartTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'trigger?': CommandTriggerSchema,
  'suppressMessages?': 'boolean',
  'clientUserAgent?': 'string | null',
  '+': 'reject',
})

export type Command = typeof CommandSchema.infer

export const CommandPrioritySchema = type("'normal' | 'high' | 'low'")

export type CommandPriority = typeof CommandPrioritySchema.infer

export const CommandStatusSchema = type(
  "'queued' | 'started' | 'completed' | 'failed' | 'aborted' | 'cancelled' | 'orphaned'",
)

export type CommandStatus = typeof CommandStatusSchema.infer

export const CommandResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'commandName?': 'string | null',
  'message?': 'string | null',
  'body?': CommandSchema,
  'priority?': CommandPrioritySchema,
  'status?': CommandStatusSchema,
  'queued?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'started?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'ended?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'duration?': 'string | null',
  'exception?': 'string | null',
  'trigger?': CommandTriggerSchema,
  'clientUserAgent?': 'string | null',
  'stateChangeTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'sendUpdatesToClient?': 'boolean',
  'updateScheduledTask?': 'boolean',
  'lastExecutionTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type CommandResource = typeof CommandResourceSchema.infer

export const CustomFilterResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': 'string | null',
  'label?': 'string | null',
  'filters?': type(type(type({ '[string]': 'unknown' })).array()).or('null'),
  '+': 'reject',
})

export type CustomFilterResource = typeof CustomFilterResourceSchema.infer

export const DatabaseTypeSchema = type("'sqLite' | 'postgreSQL'")

export type DatabaseType = typeof DatabaseTypeSchema.infer

export const DevelopmentConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'consoleLogLevel?': 'string | null',
  'logSql?': 'boolean',
  'logIndexerResponse?': 'boolean',
  'logRotate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filterSentryEvents?': 'boolean',
  '+': 'reject',
})

export type DevelopmentConfigResource = typeof DevelopmentConfigResourceSchema.infer

export const DownloadClientBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'tags?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'applyTags?': ApplyTagsSchema,
  'enable?': 'boolean | null',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type DownloadClientBulkResource = typeof DownloadClientBulkResourceSchema.infer

export const DownloadClientCategorySchema = type({
  'clientCategory?': 'string | null',
  'categories?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type DownloadClientCategory = typeof DownloadClientCategorySchema.infer

export const DownloadClientConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type DownloadClientConfigResource = typeof DownloadClientConfigResourceSchema.infer

export const DownloadProtocolSchema = type("'unknown' | 'usenet' | 'torrent'")

export type DownloadProtocol = typeof DownloadProtocolSchema.infer

export const DownloadClientResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  DownloadProtocolSchema: DownloadProtocolSchema,
  DownloadClientCategorySchema: DownloadClientCategorySchema,
  DownloadClientResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'DownloadClientResourceSchema[] | null',
    'enable?': 'boolean',
    'protocol?': 'DownloadProtocolSchema',
    'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'categories?': 'DownloadClientCategorySchema[] | null',
    'supportsCategories?': 'boolean',
    '+': 'reject',
  },
}).export().DownloadClientResourceSchema

export type DownloadClientResource = typeof DownloadClientResourceSchema.infer

export const HealthCheckResultSchema = type("'ok' | 'notice' | 'warning' | 'error'")

export type HealthCheckResult = typeof HealthCheckResultSchema.infer

export const HealthResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'source?': 'string | null',
  'type?': HealthCheckResultSchema,
  'message?': 'string | null',
  'wikiUrl?': 'string | null',
  '+': 'reject',
})

export type HealthResource = typeof HealthResourceSchema.infer

export const HistoryEventTypeSchema = type(
  "'unknown' | 'releaseGrabbed' | 'indexerQuery' | 'indexerRss' | 'indexerAuth' | 'indexerInfo'",
)

export type HistoryEventType = typeof HistoryEventTypeSchema.infer

export const HistoryResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'indexerId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'downloadId?': 'string | null',
  'successful?': 'boolean',
  'eventType?': HistoryEventTypeSchema,
  'data?': type(type({ '[string]': 'string | null' })).or('null'),
  '+': 'reject',
})

export type HistoryResource = typeof HistoryResourceSchema.infer

export const SortDirectionSchema = type("'default' | 'ascending' | 'descending'")

export type SortDirection = typeof SortDirectionSchema.infer

export const HistoryResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(HistoryResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type HistoryResourcePagingResource = typeof HistoryResourcePagingResourceSchema.infer

export const UpdateMechanismSchema = type("'builtIn' | 'script' | 'external' | 'apt' | 'docker'")

export type UpdateMechanism = typeof UpdateMechanismSchema.infer

export const ProxyTypeSchema = type("'http' | 'socks4' | 'socks5'")

export type ProxyType = typeof ProxyTypeSchema.infer

export const HostConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bindAddress?': 'string | null',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sslPort?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'enableSsl?': 'boolean',
  'launchBrowser?': 'boolean',
  'authenticationMethod?': AuthenticationTypeSchema,
  'authenticationRequired?': AuthenticationRequiredTypeSchema,
  'analyticsEnabled?': 'boolean',
  'username?': 'string | null',
  'password?': 'string | null',
  'passwordConfirmation?': 'string | null',
  'logLevel?': 'string | null',
  'logSizeLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'consoleLogLevel?': 'string | null',
  'branch?': 'string | null',
  'apiKey?': 'string | null',
  'sslCertPath?': 'string | null',
  'sslCertPassword?': 'string | null',
  'urlBase?': 'string | null',
  'instanceName?': 'string | null',
  'applicationUrl?': 'string | null',
  'updateAutomatically?': 'boolean',
  'updateMechanism?': UpdateMechanismSchema,
  'updateScriptPath?': 'string | null',
  'proxyEnabled?': 'boolean',
  'proxyType?': ProxyTypeSchema,
  'proxyHostname?': 'string | null',
  'proxyPort?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'proxyUsername?': 'string | null',
  'proxyPassword?': 'string | null',
  'proxyBypassFilter?': 'string | null',
  'proxyBypassLocalAddresses?': 'boolean',
  'certificateValidation?': CertificateValidationTypeSchema,
  'backupFolder?': 'string | null',
  'backupInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'backupRetention?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'historyCleanupDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'trustCgnatIpAddresses?': 'boolean',
  '+': 'reject',
})

export type HostConfigResource = typeof HostConfigResourceSchema.infer

export const HostStatisticsSchema = type({
  'host?': 'string | null',
  'numberOfQueries?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfGrabs?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type HostStatistics = typeof HostStatisticsSchema.infer

export const IActionResultSchema = type({ '+': 'reject' })

export type IActionResult = typeof IActionResultSchema.infer

export const IndexerBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'tags?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'applyTags?': ApplyTagsSchema,
  'enable?': 'boolean | null',
  'appProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'minimumSeeders?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'seedRatio?': 'number | null',
  'seedTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'packSeedTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'preferMagnetUrl?': 'boolean | null',
  '+': 'reject',
})

export type IndexerBulkResource = typeof IndexerBulkResourceSchema.infer

export const IndexerCategorySchema = scope({
  IndexerCategorySchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'description?': 'string | null',
    'subCategories?': 'IndexerCategorySchema[] | null',
    '+': 'reject',
  },
}).export().IndexerCategorySchema

export type IndexerCategory = typeof IndexerCategorySchema.infer

export const SearchParamSchema = type("'q'")

export type SearchParam = typeof SearchParamSchema.infer

export const TvSearchParamSchema = type(
  "'q' | 'season' | 'ep' | 'imdbId' | 'tvdbId' | 'rId' | 'tvMazeId' | 'traktId' | 'tmdbId' | 'doubanId' | 'genre' | 'year'",
)

export type TvSearchParam = typeof TvSearchParamSchema.infer

export const MovieSearchParamSchema = type(
  "'q' | 'imdbId' | 'tmdbId' | 'imdbTitle' | 'imdbYear' | 'traktId' | 'genre' | 'doubanId' | 'year'",
)

export type MovieSearchParam = typeof MovieSearchParamSchema.infer

export const MusicSearchParamSchema = type(
  "'q' | 'album' | 'artist' | 'label' | 'year' | 'genre' | 'track'",
)

export type MusicSearchParam = typeof MusicSearchParamSchema.infer

export const IndexerCapabilityResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'limitsMax?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'limitsDefault?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'categories?': type(type(IndexerCategorySchema).array()).or('null'),
  'supportsRawSearch?': 'boolean',
  'searchParams?': type(type(SearchParamSchema).array()).or('null'),
  'tvSearchParams?': type(type(TvSearchParamSchema).array()).or('null'),
  'movieSearchParams?': type(type(MovieSearchParamSchema).array()).or('null'),
  'musicSearchParams?': type(type(MusicSearchParamSchema).array()).or('null'),
  'bookSearchParams?': type(type(BookSearchParamSchema).array()).or('null'),
  '+': 'reject',
})

export type IndexerCapabilityResource = typeof IndexerCapabilityResourceSchema.infer

export const IndexerPrivacySchema = type("'public' | 'semiPrivate' | 'private'")

export type IndexerPrivacy = typeof IndexerPrivacySchema.infer

export const IndexerProxyResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  IndexerProxyResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'IndexerProxyResourceSchema[] | null',
    'link?': 'string | null',
    'onHealthIssue?': 'boolean',
    'supportsOnHealthIssue?': 'boolean',
    'includeHealthWarnings?': 'boolean',
    'testCommand?': 'string | null',
    '+': 'reject',
  },
}).export().IndexerProxyResourceSchema

export type IndexerProxyResource = typeof IndexerProxyResourceSchema.infer

export const IndexerStatusResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'indexerId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'disabledTill?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'mostRecentFailure?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'initialFailure?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type IndexerStatusResource = typeof IndexerStatusResourceSchema.infer

export const IndexerResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  DownloadProtocolSchema: DownloadProtocolSchema,
  IndexerPrivacySchema: IndexerPrivacySchema,
  IndexerCapabilityResourceSchema: IndexerCapabilityResourceSchema,
  IndexerStatusResourceSchema: IndexerStatusResourceSchema,
  IndexerResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'IndexerResourceSchema[] | null',
    'indexerUrls?': 'string[] | null',
    'legacyUrls?': 'string[] | null',
    'definitionName?': 'string | null',
    'description?': 'string | null',
    'language?': 'string | null',
    'encoding?': 'string | null',
    'enable?': 'boolean',
    'redirect?': 'boolean',
    'supportsRss?': 'boolean',
    'supportsSearch?': 'boolean',
    'supportsRedirect?': 'boolean',
    'supportsPagination?': 'boolean',
    'appProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'protocol?': 'DownloadProtocolSchema',
    'privacy?': 'IndexerPrivacySchema',
    'capabilities?': 'IndexerCapabilityResourceSchema',
    'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'downloadClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'status?': 'IndexerStatusResourceSchema',
    'sortName?': 'string | null',
    '+': 'reject',
  },
}).export().IndexerResourceSchema

export type IndexerResource = typeof IndexerResourceSchema.infer

export const IndexerStatisticsSchema = type({
  'indexerId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'indexerName?': 'string | null',
  'averageResponseTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'averageGrabResponseTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfQueries?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfGrabs?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfRssQueries?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfAuthQueries?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfFailedQueries?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfFailedGrabs?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfFailedRssQueries?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfFailedAuthQueries?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type IndexerStatistics = typeof IndexerStatisticsSchema.infer

export const UserAgentStatisticsSchema = type({
  'userAgent?': 'string | null',
  'numberOfQueries?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfGrabs?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type UserAgentStatistics = typeof UserAgentStatisticsSchema.infer

export const IndexerStatsResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'indexers?': type(type(IndexerStatisticsSchema).array()).or('null'),
  'userAgents?': type(type(UserAgentStatisticsSchema).array()).or('null'),
  'hosts?': type(type(HostStatisticsSchema).array()).or('null'),
  '+': 'reject',
})

export type IndexerStatsResource = typeof IndexerStatsResourceSchema.infer

export const LocalizationOptionSchema = type({
  'name?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
})

export type LocalizationOption = typeof LocalizationOptionSchema.infer

export const LogFileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filename?': 'string | null',
  'lastWriteTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'contentsUrl?': 'string | null',
  'downloadUrl?': 'string | null',
  '+': 'reject',
})

export type LogFileResource = typeof LogFileResourceSchema.infer

export const LogResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'exception?': 'string | null',
  'exceptionType?': 'string | null',
  'level?': 'string | null',
  'logger?': 'string | null',
  'message?': 'string | null',
  'method?': 'string | null',
  '+': 'reject',
})

export type LogResource = typeof LogResourceSchema.infer

export const LogResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(LogResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type LogResourcePagingResource = typeof LogResourcePagingResourceSchema.infer

export const NotificationResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  NotificationResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'NotificationResourceSchema[] | null',
    'link?': 'string | null',
    'onGrab?': 'boolean',
    'onHealthIssue?': 'boolean',
    'onHealthRestored?': 'boolean',
    'onApplicationUpdate?': 'boolean',
    'supportsOnGrab?': 'boolean',
    'includeManualGrabs?': 'boolean',
    'supportsOnHealthIssue?': 'boolean',
    'supportsOnHealthRestored?': 'boolean',
    'includeHealthWarnings?': 'boolean',
    'supportsOnApplicationUpdate?': 'boolean',
    'testCommand?': 'string | null',
    '+': 'reject',
  },
}).export().NotificationResourceSchema

export type NotificationResource = typeof NotificationResourceSchema.infer

export const PingResourceSchema = type({ 'status?': 'string | null', '+': 'reject' })

export type PingResource = typeof PingResourceSchema.infer

export const ReleaseResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'guid?': 'string | null',
  'age?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ageHours?': 'number',
  'ageMinutes?': 'number',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'files?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'grabs?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'indexerId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'indexer?': 'string | null',
  'subGroup?': 'string | null',
  'releaseHash?': 'string | null',
  'title?': 'string | null',
  'sortTitle?': 'string | null',
  'imdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tvdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tvMazeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'publishDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'commentUrl?': 'string | null',
  'downloadUrl?': 'string | null',
  'infoUrl?': 'string | null',
  'posterUrl?': 'string | null',
  'indexerFlags?': 'string[] | null',
  'categories?': type(type(IndexerCategorySchema).array()).or('null'),
  'magnetUrl?': 'string | null',
  'infoHash?': 'string | null',
  'seeders?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'leechers?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'protocol?': DownloadProtocolSchema,
  'fileName?': 'string | null',
  'downloadClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ReleaseResource = typeof ReleaseResourceSchema.infer

export const RuntimeModeSchema = type("'console' | 'service' | 'tray'")

export type RuntimeMode = typeof RuntimeModeSchema.infer

export const SystemResourceSchema = type({
  'appName?': 'string | null',
  'instanceName?': 'string | null',
  'version?': 'string | null',
  'buildTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'isDebug?': 'boolean',
  'isProduction?': 'boolean',
  'isAdmin?': 'boolean',
  'isUserInteractive?': 'boolean',
  'startupPath?': 'string | null',
  'appData?': 'string | null',
  'osName?': 'string | null',
  'osVersion?': 'string | null',
  'isNetCore?': 'boolean',
  'isLinux?': 'boolean',
  'isOsx?': 'boolean',
  'isWindows?': 'boolean',
  'isDocker?': 'boolean',
  'mode?': RuntimeModeSchema,
  'branch?': 'string | null',
  'databaseType?': DatabaseTypeSchema,
  'databaseVersion?': 'string | null',
  'authentication?': AuthenticationTypeSchema,
  'migrationVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'urlBase?': 'string | null',
  'runtimeVersion?': 'string | null',
  'runtimeName?': 'string | null',
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'packageVersion?': 'string | null',
  'packageAuthor?': 'string | null',
  'packageUpdateMechanism?': UpdateMechanismSchema,
  'packageUpdateMechanismMessage?': 'string | null',
  '+': 'reject',
})

export type SystemResource = typeof SystemResourceSchema.infer

export const TagDetailsResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'label?': 'string | null',
  'notificationIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'indexerIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'indexerProxyIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'applicationIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type TagDetailsResource = typeof TagDetailsResourceSchema.infer

export const TagResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'label?': 'string | null',
  '+': 'reject',
})

export type TagResource = typeof TagResourceSchema.infer

export const TaskResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'taskName?': 'string | null',
  'interval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastExecution?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastStartTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'nextExecution?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastDuration?': 'string',
  '+': 'reject',
})

export type TaskResource = typeof TaskResourceSchema.infer

export const UiConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'firstDayOfWeek?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'calendarWeekColumnHeader?': 'string | null',
  'shortDateFormat?': 'string | null',
  'longDateFormat?': 'string | null',
  'timeFormat?': 'string | null',
  'showRelativeDates?': 'boolean',
  'enableColorImpairedMode?': 'boolean',
  'uiLanguage?': 'string | null',
  'theme?': 'string | null',
  '+': 'reject',
})

export type UiConfigResource = typeof UiConfigResourceSchema.infer

export const UpdateChangesSchema = type({
  'new?': 'string[] | null',
  'fixed?': 'string[] | null',
  '+': 'reject',
})

export type UpdateChanges = typeof UpdateChangesSchema.infer

export const UpdateResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'version?': 'string | null',
  'branch?': 'string | null',
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'fileName?': 'string | null',
  'url?': 'string | null',
  'installed?': 'boolean',
  'installedOn?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'installable?': 'boolean',
  'latest?': 'boolean',
  'changes?': UpdateChangesSchema,
  'hash?': 'string | null',
  '+': 'reject',
})

export type UpdateResource = typeof UpdateResourceSchema.infer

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
