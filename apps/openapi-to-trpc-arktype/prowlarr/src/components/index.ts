import { type, scope } from 'arktype'

export const ApiInfoResourceSchema = type({
  'current?': 'string | null',
  'deprecated?': 'string[] | null',
  '+': 'reject',
})

export type ApiInfoResourceSchema = typeof ApiInfoResourceSchema.infer

export const AppProfileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'enableRss?': 'boolean',
  'enableAutomaticSearch?': 'boolean',
  'enableInteractiveSearch?': 'boolean',
  'minimumSeeders?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AppProfileResourceSchema = typeof AppProfileResourceSchema.infer

export const ApplyTagsSchema = type("'add' | 'remove' | 'replace'")

export type ApplyTagsSchema = typeof ApplyTagsSchema.infer

export const ApplicationSyncLevelSchema = type("'disabled' | 'addOnly' | 'fullSync'")

export type ApplicationSyncLevelSchema = typeof ApplicationSyncLevelSchema.infer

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

export type ApplicationBulkResourceSchema = typeof ApplicationBulkResourceSchema.infer

export const SelectOptionSchema = type({
  'value?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hint?': 'string | null',
  'parentValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type SelectOptionSchema = typeof SelectOptionSchema.infer

export const PrivacyLevelSchema = type("'normal' | 'password' | 'apiKey' | 'userName'")

export type PrivacyLevelSchema = typeof PrivacyLevelSchema.infer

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

export type FieldSchema = typeof FieldSchema.infer

export const ProviderMessageTypeSchema = type("'info' | 'warning' | 'error'")

export type ProviderMessageTypeSchema = typeof ProviderMessageTypeSchema.infer

export const ProviderMessageSchema = type({
  'message?': 'string | null',
  'type?': ProviderMessageTypeSchema,
  '+': 'reject',
})

export type ProviderMessageSchema = typeof ProviderMessageSchema.infer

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

export type ApplicationResourceSchema = typeof ApplicationResourceSchema.infer

export const AuthenticationRequiredTypeSchema = type("'enabled' | 'disabledForLocalAddresses'")

export type AuthenticationRequiredTypeSchema = typeof AuthenticationRequiredTypeSchema.infer

export const AuthenticationTypeSchema = type("'none' | 'basic' | 'forms' | 'external'")

export type AuthenticationTypeSchema = typeof AuthenticationTypeSchema.infer

export const BackupTypeSchema = type("'scheduled' | 'manual' | 'update'")

export type BackupTypeSchema = typeof BackupTypeSchema.infer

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

export type BackupResourceSchema = typeof BackupResourceSchema.infer

export const BookSearchParamSchema = type(
  "'q' | 'title' | 'author' | 'publisher' | 'genre' | 'year'",
)

export type BookSearchParamSchema = typeof BookSearchParamSchema.infer

export const CertificateValidationTypeSchema = type(
  "'enabled' | 'disabledForLocalAddresses' | 'disabled'",
)

export type CertificateValidationTypeSchema = typeof CertificateValidationTypeSchema.infer

export const CommandTriggerSchema = type("'unspecified' | 'manual' | 'scheduled'")

export type CommandTriggerSchema = typeof CommandTriggerSchema.infer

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

export type CommandSchema = typeof CommandSchema.infer

export const CommandPrioritySchema = type("'normal' | 'high' | 'low'")

export type CommandPrioritySchema = typeof CommandPrioritySchema.infer

export const CommandStatusSchema = type(
  "'queued' | 'started' | 'completed' | 'failed' | 'aborted' | 'cancelled' | 'orphaned'",
)

export type CommandStatusSchema = typeof CommandStatusSchema.infer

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

export type CommandResourceSchema = typeof CommandResourceSchema.infer

export const CustomFilterResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': 'string | null',
  'label?': 'string | null',
  'filters?': type(type(type({ '[string]': 'unknown' })).array()).or('null'),
  '+': 'reject',
})

export type CustomFilterResourceSchema = typeof CustomFilterResourceSchema.infer

export const DatabaseTypeSchema = type("'sqLite' | 'postgreSQL'")

export type DatabaseTypeSchema = typeof DatabaseTypeSchema.infer

export const DevelopmentConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'consoleLogLevel?': 'string | null',
  'logSql?': 'boolean',
  'logIndexerResponse?': 'boolean',
  'logRotate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filterSentryEvents?': 'boolean',
  '+': 'reject',
})

export type DevelopmentConfigResourceSchema = typeof DevelopmentConfigResourceSchema.infer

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

export type DownloadClientBulkResourceSchema = typeof DownloadClientBulkResourceSchema.infer

export const DownloadClientCategorySchema = type({
  'clientCategory?': 'string | null',
  'categories?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type DownloadClientCategorySchema = typeof DownloadClientCategorySchema.infer

export const DownloadClientConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type DownloadClientConfigResourceSchema = typeof DownloadClientConfigResourceSchema.infer

export const DownloadProtocolSchema = type("'unknown' | 'usenet' | 'torrent'")

export type DownloadProtocolSchema = typeof DownloadProtocolSchema.infer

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

export type DownloadClientResourceSchema = typeof DownloadClientResourceSchema.infer

export const HealthCheckResultSchema = type("'ok' | 'notice' | 'warning' | 'error'")

export type HealthCheckResultSchema = typeof HealthCheckResultSchema.infer

export const HealthResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'source?': 'string | null',
  'type?': HealthCheckResultSchema,
  'message?': 'string | null',
  'wikiUrl?': 'string | null',
  '+': 'reject',
})

export type HealthResourceSchema = typeof HealthResourceSchema.infer

export const HistoryEventTypeSchema = type(
  "'unknown' | 'releaseGrabbed' | 'indexerQuery' | 'indexerRss' | 'indexerAuth' | 'indexerInfo'",
)

export type HistoryEventTypeSchema = typeof HistoryEventTypeSchema.infer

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

export type HistoryResourceSchema = typeof HistoryResourceSchema.infer

export const SortDirectionSchema = type("'default' | 'ascending' | 'descending'")

export type SortDirectionSchema = typeof SortDirectionSchema.infer

export const HistoryResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(HistoryResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type HistoryResourcePagingResourceSchema = typeof HistoryResourcePagingResourceSchema.infer

export const UpdateMechanismSchema = type("'builtIn' | 'script' | 'external' | 'apt' | 'docker'")

export type UpdateMechanismSchema = typeof UpdateMechanismSchema.infer

export const ProxyTypeSchema = type("'http' | 'socks4' | 'socks5'")

export type ProxyTypeSchema = typeof ProxyTypeSchema.infer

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

export type HostConfigResourceSchema = typeof HostConfigResourceSchema.infer

export const HostStatisticsSchema = type({
  'host?': 'string | null',
  'numberOfQueries?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfGrabs?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type HostStatisticsSchema = typeof HostStatisticsSchema.infer

export const IActionResultSchema = type({ '+': 'reject' })

export type IActionResultSchema = typeof IActionResultSchema.infer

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

export type IndexerBulkResourceSchema = typeof IndexerBulkResourceSchema.infer

export const IndexerCategorySchema = scope({
  IndexerCategorySchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'description?': 'string | null',
    'subCategories?': 'IndexerCategorySchema[] | null',
    '+': 'reject',
  },
}).export().IndexerCategorySchema

export type IndexerCategorySchema = typeof IndexerCategorySchema.infer

export const SearchParamSchema = type("'q'")

export type SearchParamSchema = typeof SearchParamSchema.infer

export const TvSearchParamSchema = type(
  "'q' | 'season' | 'ep' | 'imdbId' | 'tvdbId' | 'rId' | 'tvMazeId' | 'traktId' | 'tmdbId' | 'doubanId' | 'genre' | 'year'",
)

export type TvSearchParamSchema = typeof TvSearchParamSchema.infer

export const MovieSearchParamSchema = type(
  "'q' | 'imdbId' | 'tmdbId' | 'imdbTitle' | 'imdbYear' | 'traktId' | 'genre' | 'doubanId' | 'year'",
)

export type MovieSearchParamSchema = typeof MovieSearchParamSchema.infer

export const MusicSearchParamSchema = type(
  "'q' | 'album' | 'artist' | 'label' | 'year' | 'genre' | 'track'",
)

export type MusicSearchParamSchema = typeof MusicSearchParamSchema.infer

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

export type IndexerCapabilityResourceSchema = typeof IndexerCapabilityResourceSchema.infer

export const IndexerPrivacySchema = type("'public' | 'semiPrivate' | 'private'")

export type IndexerPrivacySchema = typeof IndexerPrivacySchema.infer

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

export type IndexerProxyResourceSchema = typeof IndexerProxyResourceSchema.infer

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

export type IndexerStatusResourceSchema = typeof IndexerStatusResourceSchema.infer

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

export type IndexerResourceSchema = typeof IndexerResourceSchema.infer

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

export type IndexerStatisticsSchema = typeof IndexerStatisticsSchema.infer

export const UserAgentStatisticsSchema = type({
  'userAgent?': 'string | null',
  'numberOfQueries?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfGrabs?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type UserAgentStatisticsSchema = typeof UserAgentStatisticsSchema.infer

export const IndexerStatsResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'indexers?': type(type(IndexerStatisticsSchema).array()).or('null'),
  'userAgents?': type(type(UserAgentStatisticsSchema).array()).or('null'),
  'hosts?': type(type(HostStatisticsSchema).array()).or('null'),
  '+': 'reject',
})

export type IndexerStatsResourceSchema = typeof IndexerStatsResourceSchema.infer

export const LocalizationOptionSchema = type({
  'name?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
})

export type LocalizationOptionSchema = typeof LocalizationOptionSchema.infer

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

export type LogFileResourceSchema = typeof LogFileResourceSchema.infer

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

export type LogResourceSchema = typeof LogResourceSchema.infer

export const LogResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(LogResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type LogResourcePagingResourceSchema = typeof LogResourcePagingResourceSchema.infer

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

export type NotificationResourceSchema = typeof NotificationResourceSchema.infer

export const PingResourceSchema = type({ 'status?': 'string | null', '+': 'reject' })

export type PingResourceSchema = typeof PingResourceSchema.infer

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

export type ReleaseResourceSchema = typeof ReleaseResourceSchema.infer

export const RuntimeModeSchema = type("'console' | 'service' | 'tray'")

export type RuntimeModeSchema = typeof RuntimeModeSchema.infer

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

export type SystemResourceSchema = typeof SystemResourceSchema.infer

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

export type TagDetailsResourceSchema = typeof TagDetailsResourceSchema.infer

export const TagResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'label?': 'string | null',
  '+': 'reject',
})

export type TagResourceSchema = typeof TagResourceSchema.infer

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

export type TaskResourceSchema = typeof TaskResourceSchema.infer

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

export type UiConfigResourceSchema = typeof UiConfigResourceSchema.infer

export const UpdateChangesSchema = type({
  'new?': 'string[] | null',
  'fixed?': 'string[] | null',
  '+': 'reject',
})

export type UpdateChangesSchema = typeof UpdateChangesSchema.infer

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

export type UpdateResourceSchema = typeof UpdateResourceSchema.infer
