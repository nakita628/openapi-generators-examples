import { t } from 'elysia'

export const ApiInfoResourceSchema = t.Object(
  {
    current: t.Optional(t.Union([t.String(), t.Null()])),
    deprecated: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const AppProfileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    enableRss: t.Optional(t.Boolean()),
    enableAutomaticSearch: t.Optional(t.Boolean()),
    enableInteractiveSearch: t.Optional(t.Boolean()),
    minimumSeeders: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ApplyTagsSchema = t.UnionEnum(['add', 'remove', 'replace'], { default: undefined })

export const ApplicationSyncLevelSchema = t.UnionEnum(['disabled', 'addOnly', 'fullSync'], {
  default: undefined,
})

export const ApplicationBulkResourceSchema = t.Object(
  {
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    applyTags: t.Optional(ApplyTagsSchema),
    syncLevel: t.Optional(ApplicationSyncLevelSchema),
  },
  { additionalProperties: false },
)

export const SelectOptionSchema = t.Object(
  {
    value: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    hint: t.Optional(t.Union([t.String(), t.Null()])),
    parentValue: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const PrivacyLevelSchema = t.UnionEnum(['normal', 'password', 'apiKey', 'userName'], {
  default: undefined,
})

export const FieldSchema = t.Object(
  {
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    unit: t.Optional(t.Union([t.String(), t.Null()])),
    helpText: t.Optional(t.Union([t.String(), t.Null()])),
    helpTextWarning: t.Optional(t.Union([t.String(), t.Null()])),
    helpLink: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.Optional(t.Unknown()),
    type: t.Optional(t.Union([t.String(), t.Null()])),
    advanced: t.Optional(t.Boolean()),
    selectOptions: t.Optional(t.Union([t.Array(SelectOptionSchema), t.Null()])),
    selectOptionsProviderAction: t.Optional(t.Union([t.String(), t.Null()])),
    section: t.Optional(t.Union([t.String(), t.Null()])),
    hidden: t.Optional(t.Union([t.String(), t.Null()])),
    privacy: t.Optional(PrivacyLevelSchema),
    placeholder: t.Optional(t.Union([t.String(), t.Null()])),
    isFloat: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ProviderMessageTypeSchema = t.UnionEnum(['info', 'warning', 'error'], {
  default: undefined,
})

export const ProviderMessageSchema = t.Object(
  {
    message: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(ProviderMessageTypeSchema),
  },
  { additionalProperties: false },
)

export const ApplicationResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
      implementationName: t.Optional(t.Union([t.String(), t.Null()])),
      implementation: t.Optional(t.Union([t.String(), t.Null()])),
      configContract: t.Optional(t.Union([t.String(), t.Null()])),
      infoLink: t.Optional(t.Union([t.String(), t.Null()])),
      message: t.Optional(ProviderMessageSchema),
      tags: t.Optional(
        t.Union([
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            uniqueItems: true,
          }),
          t.Null(),
        ]),
      ),
      presets: t.Optional(t.Union([t.Array(Self), t.Null()])),
      syncLevel: t.Optional(ApplicationSyncLevelSchema),
      testCommand: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const AuthenticationRequiredTypeSchema = t.UnionEnum(
  ['enabled', 'disabledForLocalAddresses'],
  { default: undefined },
)

export const AuthenticationTypeSchema = t.UnionEnum(['none', 'basic', 'forms', 'external'], {
  default: undefined,
})

export const BackupTypeSchema = t.UnionEnum(['scheduled', 'manual', 'update'], {
  default: undefined,
})

export const BackupResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(BackupTypeSchema),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    time: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const BookSearchParamSchema = t.UnionEnum(
  ['q', 'title', 'author', 'publisher', 'genre', 'year'],
  { default: undefined },
)

export const CertificateValidationTypeSchema = t.UnionEnum(
  ['enabled', 'disabledForLocalAddresses', 'disabled'],
  { default: undefined },
)

export const CommandTriggerSchema = t.UnionEnum(['unspecified', 'manual', 'scheduled'], {
  default: undefined,
})

export const CommandSchema = t.Object(
  {
    sendUpdatesToClient: t.Optional(t.Boolean()),
    updateScheduledTask: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    completionMessage: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    requiresDiskAccess: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    isExclusive: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    isTypeExclusive: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    name: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    lastExecutionTime: t.Optional(t.Union([t.Date(), t.Null()])),
    lastStartTime: t.Optional(t.Union([t.Date(), t.Null()])),
    trigger: t.Optional(CommandTriggerSchema),
    suppressMessages: t.Optional(t.Boolean()),
    clientUserAgent: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CommandPrioritySchema = t.UnionEnum(['normal', 'high', 'low'], { default: undefined })

export const CommandStatusSchema = t.UnionEnum(
  ['queued', 'started', 'completed', 'failed', 'aborted', 'cancelled', 'orphaned'],
  { default: undefined },
)

export const CommandResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    commandName: t.Optional(t.Union([t.String(), t.Null()])),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    body: t.Optional(CommandSchema),
    priority: t.Optional(CommandPrioritySchema),
    status: t.Optional(CommandStatusSchema),
    queued: t.Optional(t.Date()),
    started: t.Optional(t.Union([t.Date(), t.Null()])),
    ended: t.Optional(t.Union([t.Date(), t.Null()])),
    duration: t.Optional(t.Union([t.String(), t.Null()])),
    exception: t.Optional(t.Union([t.String(), t.Null()])),
    trigger: t.Optional(CommandTriggerSchema),
    clientUserAgent: t.Optional(t.Union([t.String(), t.Null()])),
    stateChangeTime: t.Optional(t.Union([t.Date(), t.Null()])),
    sendUpdatesToClient: t.Optional(t.Boolean()),
    updateScheduledTask: t.Optional(t.Boolean()),
    lastExecutionTime: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CustomFilterResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    type: t.Optional(t.Union([t.String(), t.Null()])),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    filters: t.Optional(t.Union([t.Array(t.Record(t.String(), t.Unknown())), t.Null()])),
  },
  { additionalProperties: false },
)

export const DatabaseTypeSchema = t.UnionEnum(['sqLite', 'postgreSQL'], { default: undefined })

export const DevelopmentConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    consoleLogLevel: t.Optional(t.Union([t.String(), t.Null()])),
    logSql: t.Optional(t.Boolean()),
    logIndexerResponse: t.Optional(t.Boolean()),
    logRotate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    filterSentryEvents: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const DownloadClientBulkResourceSchema = t.Object(
  {
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    applyTags: t.Optional(ApplyTagsSchema),
    enable: t.Optional(t.Union([t.Boolean(), t.Null()])),
    priority: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const DownloadClientCategorySchema = t.Object(
  {
    clientCategory: t.Optional(t.Union([t.String(), t.Null()])),
    categories: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const DownloadClientConfigResourceSchema = t.Object(
  { id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })) },
  { additionalProperties: false },
)

export const DownloadProtocolSchema = t.UnionEnum(['unknown', 'usenet', 'torrent'], {
  default: undefined,
})

export const DownloadClientResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
      implementationName: t.Optional(t.Union([t.String(), t.Null()])),
      implementation: t.Optional(t.Union([t.String(), t.Null()])),
      configContract: t.Optional(t.Union([t.String(), t.Null()])),
      infoLink: t.Optional(t.Union([t.String(), t.Null()])),
      message: t.Optional(ProviderMessageSchema),
      tags: t.Optional(
        t.Union([
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            uniqueItems: true,
          }),
          t.Null(),
        ]),
      ),
      presets: t.Optional(t.Union([t.Array(Self), t.Null()])),
      enable: t.Optional(t.Boolean()),
      protocol: t.Optional(DownloadProtocolSchema),
      priority: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      categories: t.Optional(t.Union([t.Array(DownloadClientCategorySchema), t.Null()])),
      supportsCategories: t.Optional(t.Boolean()),
    },
    { additionalProperties: false },
  ),
)

export const HealthCheckResultSchema = t.UnionEnum(['ok', 'notice', 'warning', 'error'], {
  default: undefined,
})

export const HealthResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    source: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(HealthCheckResultSchema),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    wikiUrl: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const HistoryEventTypeSchema = t.UnionEnum(
  ['unknown', 'releaseGrabbed', 'indexerQuery', 'indexerRss', 'indexerAuth', 'indexerInfo'],
  { default: undefined },
)

export const HistoryResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    indexerId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    date: t.Optional(t.Date()),
    downloadId: t.Optional(t.Union([t.String(), t.Null()])),
    successful: t.Optional(t.Boolean()),
    eventType: t.Optional(HistoryEventTypeSchema),
    data: t.Optional(t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()])),
  },
  { additionalProperties: false },
)

export const SortDirectionSchema = t.UnionEnum(['default', 'ascending', 'descending'], {
  default: undefined,
})

export const HistoryResourcePagingResourceSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sortKey: t.Optional(t.Union([t.String(), t.Null()])),
    sortDirection: t.Optional(SortDirectionSchema),
    totalRecords: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    records: t.Optional(t.Union([t.Array(HistoryResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateMechanismSchema = t.UnionEnum(
  ['builtIn', 'script', 'external', 'apt', 'docker'],
  { default: undefined },
)

export const ProxyTypeSchema = t.UnionEnum(['http', 'socks4', 'socks5'], { default: undefined })

export const HostConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    bindAddress: t.Optional(t.Union([t.String(), t.Null()])),
    port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sslPort: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    enableSsl: t.Optional(t.Boolean()),
    launchBrowser: t.Optional(t.Boolean()),
    authenticationMethod: t.Optional(AuthenticationTypeSchema),
    authenticationRequired: t.Optional(AuthenticationRequiredTypeSchema),
    analyticsEnabled: t.Optional(t.Boolean()),
    username: t.Optional(t.Union([t.String(), t.Null()])),
    password: t.Optional(t.Union([t.String(), t.Null()])),
    passwordConfirmation: t.Optional(t.Union([t.String(), t.Null()])),
    logLevel: t.Optional(t.Union([t.String(), t.Null()])),
    logSizeLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    consoleLogLevel: t.Optional(t.Union([t.String(), t.Null()])),
    branch: t.Optional(t.Union([t.String(), t.Null()])),
    apiKey: t.Optional(t.Union([t.String(), t.Null()])),
    sslCertPath: t.Optional(t.Union([t.String(), t.Null()])),
    sslCertPassword: t.Optional(t.Union([t.String(), t.Null()])),
    urlBase: t.Optional(t.Union([t.String(), t.Null()])),
    instanceName: t.Optional(t.Union([t.String(), t.Null()])),
    applicationUrl: t.Optional(t.Union([t.String(), t.Null()])),
    updateAutomatically: t.Optional(t.Boolean()),
    updateMechanism: t.Optional(UpdateMechanismSchema),
    updateScriptPath: t.Optional(t.Union([t.String(), t.Null()])),
    proxyEnabled: t.Optional(t.Boolean()),
    proxyType: t.Optional(ProxyTypeSchema),
    proxyHostname: t.Optional(t.Union([t.String(), t.Null()])),
    proxyPort: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    proxyUsername: t.Optional(t.Union([t.String(), t.Null()])),
    proxyPassword: t.Optional(t.Union([t.String(), t.Null()])),
    proxyBypassFilter: t.Optional(t.Union([t.String(), t.Null()])),
    proxyBypassLocalAddresses: t.Optional(t.Boolean()),
    certificateValidation: t.Optional(CertificateValidationTypeSchema),
    backupFolder: t.Optional(t.Union([t.String(), t.Null()])),
    backupInterval: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    backupRetention: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    historyCleanupDays: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    trustCgnatIpAddresses: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const HostStatisticsSchema = t.Object(
  {
    host: t.Optional(t.Union([t.String(), t.Null()])),
    numberOfQueries: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    numberOfGrabs: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const IActionResultSchema = t.Object({}, { additionalProperties: false })

export const IndexerBulkResourceSchema = t.Object(
  {
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    applyTags: t.Optional(ApplyTagsSchema),
    enable: t.Optional(t.Union([t.Boolean(), t.Null()])),
    appProfileId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    priority: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    minimumSeeders: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    seedRatio: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    seedTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    packSeedTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    preferMagnetUrl: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const IndexerCategorySchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      description: t.Optional(t.Union([t.String(), t.Null()])),
      subCategories: t.ReadonlyOptional(t.Union([t.Array(Self, { readOnly: true }), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const SearchParamSchema = t.Literal('q')

export const TvSearchParamSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const MovieSearchParamSchema = t.UnionEnum(
  ['q', 'imdbId', 'tmdbId', 'imdbTitle', 'imdbYear', 'traktId', 'genre', 'doubanId', 'year'],
  { default: undefined },
)

export const MusicSearchParamSchema = t.UnionEnum(
  ['q', 'album', 'artist', 'label', 'year', 'genre', 'track'],
  { default: undefined },
)

export const IndexerCapabilityResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limitsMax: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    limitsDefault: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    categories: t.Optional(t.Union([t.Array(IndexerCategorySchema), t.Null()])),
    supportsRawSearch: t.Optional(t.Boolean()),
    searchParams: t.Optional(t.Union([t.Array(SearchParamSchema), t.Null()])),
    tvSearchParams: t.Optional(t.Union([t.Array(TvSearchParamSchema), t.Null()])),
    movieSearchParams: t.Optional(t.Union([t.Array(MovieSearchParamSchema), t.Null()])),
    musicSearchParams: t.Optional(t.Union([t.Array(MusicSearchParamSchema), t.Null()])),
    bookSearchParams: t.Optional(t.Union([t.Array(BookSearchParamSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const IndexerPrivacySchema = t.UnionEnum(['public', 'semiPrivate', 'private'], {
  default: undefined,
})

export const IndexerProxyResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
      implementationName: t.Optional(t.Union([t.String(), t.Null()])),
      implementation: t.Optional(t.Union([t.String(), t.Null()])),
      configContract: t.Optional(t.Union([t.String(), t.Null()])),
      infoLink: t.Optional(t.Union([t.String(), t.Null()])),
      message: t.Optional(ProviderMessageSchema),
      tags: t.Optional(
        t.Union([
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            uniqueItems: true,
          }),
          t.Null(),
        ]),
      ),
      presets: t.Optional(t.Union([t.Array(Self), t.Null()])),
      link: t.Optional(t.Union([t.String(), t.Null()])),
      onHealthIssue: t.Optional(t.Boolean()),
      supportsOnHealthIssue: t.Optional(t.Boolean()),
      includeHealthWarnings: t.Optional(t.Boolean()),
      testCommand: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const IndexerStatusResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    indexerId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    disabledTill: t.Optional(t.Union([t.Date(), t.Null()])),
    mostRecentFailure: t.Optional(t.Union([t.Date(), t.Null()])),
    initialFailure: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  { additionalProperties: false },
)

export const IndexerResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
      implementationName: t.Optional(t.Union([t.String(), t.Null()])),
      implementation: t.Optional(t.Union([t.String(), t.Null()])),
      configContract: t.Optional(t.Union([t.String(), t.Null()])),
      infoLink: t.Optional(t.Union([t.String(), t.Null()])),
      message: t.Optional(ProviderMessageSchema),
      tags: t.Optional(
        t.Union([
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            uniqueItems: true,
          }),
          t.Null(),
        ]),
      ),
      presets: t.Optional(t.Union([t.Array(Self), t.Null()])),
      indexerUrls: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
      legacyUrls: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
      definitionName: t.Optional(t.Union([t.String(), t.Null()])),
      description: t.Optional(t.Union([t.String(), t.Null()])),
      language: t.Optional(t.Union([t.String(), t.Null()])),
      encoding: t.Optional(t.Union([t.String(), t.Null()])),
      enable: t.Optional(t.Boolean()),
      redirect: t.Optional(t.Boolean()),
      supportsRss: t.Optional(t.Boolean()),
      supportsSearch: t.Optional(t.Boolean()),
      supportsRedirect: t.Optional(t.Boolean()),
      supportsPagination: t.Optional(t.Boolean()),
      appProfileId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      protocol: t.Optional(DownloadProtocolSchema),
      privacy: t.Optional(IndexerPrivacySchema),
      capabilities: t.Optional(IndexerCapabilityResourceSchema),
      priority: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      downloadClientId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      added: t.Optional(t.Date()),
      status: t.Optional(IndexerStatusResourceSchema),
      sortName: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const IndexerStatisticsSchema = t.Object(
  {
    indexerId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    indexerName: t.Optional(t.Union([t.String(), t.Null()])),
    averageResponseTime: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    averageGrabResponseTime: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    numberOfQueries: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    numberOfGrabs: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    numberOfRssQueries: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    numberOfAuthQueries: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    numberOfFailedQueries: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    numberOfFailedGrabs: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    numberOfFailedRssQueries: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    numberOfFailedAuthQueries: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const UserAgentStatisticsSchema = t.Object(
  {
    userAgent: t.Optional(t.Union([t.String(), t.Null()])),
    numberOfQueries: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    numberOfGrabs: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const IndexerStatsResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    indexers: t.Optional(t.Union([t.Array(IndexerStatisticsSchema), t.Null()])),
    userAgents: t.Optional(t.Union([t.Array(UserAgentStatisticsSchema), t.Null()])),
    hosts: t.Optional(t.Union([t.Array(HostStatisticsSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const LocalizationOptionSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LogFileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filename: t.Optional(t.Union([t.String(), t.Null()])),
    lastWriteTime: t.Optional(t.Date()),
    contentsUrl: t.Optional(t.Union([t.String(), t.Null()])),
    downloadUrl: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LogResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    time: t.Optional(t.Date()),
    exception: t.Optional(t.Union([t.String(), t.Null()])),
    exceptionType: t.Optional(t.Union([t.String(), t.Null()])),
    level: t.Optional(t.Union([t.String(), t.Null()])),
    logger: t.Optional(t.Union([t.String(), t.Null()])),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    method: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LogResourcePagingResourceSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sortKey: t.Optional(t.Union([t.String(), t.Null()])),
    sortDirection: t.Optional(SortDirectionSchema),
    totalRecords: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    records: t.Optional(t.Union([t.Array(LogResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const NotificationResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
      implementationName: t.Optional(t.Union([t.String(), t.Null()])),
      implementation: t.Optional(t.Union([t.String(), t.Null()])),
      configContract: t.Optional(t.Union([t.String(), t.Null()])),
      infoLink: t.Optional(t.Union([t.String(), t.Null()])),
      message: t.Optional(ProviderMessageSchema),
      tags: t.Optional(
        t.Union([
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            uniqueItems: true,
          }),
          t.Null(),
        ]),
      ),
      presets: t.Optional(t.Union([t.Array(Self), t.Null()])),
      link: t.Optional(t.Union([t.String(), t.Null()])),
      onGrab: t.Optional(t.Boolean()),
      onHealthIssue: t.Optional(t.Boolean()),
      onHealthRestored: t.Optional(t.Boolean()),
      onApplicationUpdate: t.Optional(t.Boolean()),
      supportsOnGrab: t.Optional(t.Boolean()),
      includeManualGrabs: t.Optional(t.Boolean()),
      supportsOnHealthIssue: t.Optional(t.Boolean()),
      supportsOnHealthRestored: t.Optional(t.Boolean()),
      includeHealthWarnings: t.Optional(t.Boolean()),
      supportsOnApplicationUpdate: t.Optional(t.Boolean()),
      testCommand: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const PingResourceSchema = t.Object(
  { status: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const ReleaseResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    guid: t.Optional(t.Union([t.String(), t.Null()])),
    age: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ageHours: t.Optional(t.Number({ format: 'double' })),
    ageMinutes: t.Optional(t.Number({ format: 'double' })),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    files: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    grabs: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    indexerId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    indexer: t.Optional(t.Union([t.String(), t.Null()])),
    subGroup: t.Optional(t.Union([t.String(), t.Null()])),
    releaseHash: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    sortTitle: t.Optional(t.Union([t.String(), t.Null()])),
    imdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tmdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tvdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tvMazeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    publishDate: t.Optional(t.Date()),
    commentUrl: t.Optional(t.Union([t.String(), t.Null()])),
    downloadUrl: t.Optional(t.Union([t.String(), t.Null()])),
    infoUrl: t.Optional(t.Union([t.String(), t.Null()])),
    posterUrl: t.Optional(t.Union([t.String(), t.Null()])),
    indexerFlags: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    categories: t.Optional(t.Union([t.Array(IndexerCategorySchema), t.Null()])),
    magnetUrl: t.Optional(t.Union([t.String(), t.Null()])),
    infoHash: t.Optional(t.Union([t.String(), t.Null()])),
    seeders: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    leechers: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    protocol: t.Optional(DownloadProtocolSchema),
    fileName: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    downloadClientId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const RuntimeModeSchema = t.UnionEnum(['console', 'service', 'tray'], { default: undefined })

export const SystemResourceSchema = t.Object(
  {
    appName: t.Optional(t.Union([t.String(), t.Null()])),
    instanceName: t.Optional(t.Union([t.String(), t.Null()])),
    version: t.Optional(t.Union([t.String(), t.Null()])),
    buildTime: t.Optional(t.Date()),
    isDebug: t.Optional(t.Boolean()),
    isProduction: t.Optional(t.Boolean()),
    isAdmin: t.Optional(t.Boolean()),
    isUserInteractive: t.Optional(t.Boolean()),
    startupPath: t.Optional(t.Union([t.String(), t.Null()])),
    appData: t.Optional(t.Union([t.String(), t.Null()])),
    osName: t.Optional(t.Union([t.String(), t.Null()])),
    osVersion: t.Optional(t.Union([t.String(), t.Null()])),
    isNetCore: t.Optional(t.Boolean()),
    isLinux: t.Optional(t.Boolean()),
    isOsx: t.Optional(t.Boolean()),
    isWindows: t.Optional(t.Boolean()),
    isDocker: t.Optional(t.Boolean()),
    mode: t.Optional(RuntimeModeSchema),
    branch: t.Optional(t.Union([t.String(), t.Null()])),
    databaseType: t.Optional(DatabaseTypeSchema),
    databaseVersion: t.Optional(t.Union([t.String(), t.Null()])),
    authentication: t.Optional(AuthenticationTypeSchema),
    migrationVersion: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    urlBase: t.Optional(t.Union([t.String(), t.Null()])),
    runtimeVersion: t.Optional(t.Union([t.String(), t.Null()])),
    runtimeName: t.Optional(t.Union([t.String(), t.Null()])),
    startTime: t.Optional(t.Date()),
    packageVersion: t.Optional(t.Union([t.String(), t.Null()])),
    packageAuthor: t.Optional(t.Union([t.String(), t.Null()])),
    packageUpdateMechanism: t.Optional(UpdateMechanismSchema),
    packageUpdateMechanismMessage: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TagDetailsResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    notificationIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    indexerIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    indexerProxyIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    applicationIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const TagResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    label: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TaskResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    taskName: t.Optional(t.Union([t.String(), t.Null()])),
    interval: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    lastExecution: t.Optional(t.Date()),
    lastStartTime: t.Optional(t.Date()),
    nextExecution: t.Optional(t.Date()),
    lastDuration: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const UiConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    firstDayOfWeek: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    calendarWeekColumnHeader: t.Optional(t.Union([t.String(), t.Null()])),
    shortDateFormat: t.Optional(t.Union([t.String(), t.Null()])),
    longDateFormat: t.Optional(t.Union([t.String(), t.Null()])),
    timeFormat: t.Optional(t.Union([t.String(), t.Null()])),
    showRelativeDates: t.Optional(t.Boolean()),
    enableColorImpairedMode: t.Optional(t.Boolean()),
    uiLanguage: t.Optional(t.Union([t.String(), t.Null()])),
    theme: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateChangesSchema = t.Object(
  {
    new: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    fixed: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    version: t.Optional(t.Union([t.String(), t.Null()])),
    branch: t.Optional(t.Union([t.String(), t.Null()])),
    releaseDate: t.Optional(t.Date()),
    fileName: t.Optional(t.Union([t.String(), t.Null()])),
    url: t.Optional(t.Union([t.String(), t.Null()])),
    installed: t.Optional(t.Boolean()),
    installedOn: t.Optional(t.Union([t.Date(), t.Null()])),
    installable: t.Optional(t.Boolean()),
    latest: t.Optional(t.Boolean()),
    changes: t.Optional(UpdateChangesSchema),
    hash: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)
