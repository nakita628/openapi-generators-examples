import * as z from 'zod'

export const ApiInfoResourceSchema = z
  .strictObject({
    current: z.string().nullable().exactOptional(),
    deprecated: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'ApiInfoResource' })

export type ApiInfoResource = z.infer<typeof ApiInfoResourceSchema>

export const AppProfileResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    enableRss: z.boolean().exactOptional(),
    enableAutomaticSearch: z.boolean().exactOptional(),
    enableInteractiveSearch: z.boolean().exactOptional(),
    minimumSeeders: z.int32().exactOptional(),
  })
  .meta({ ref: 'AppProfileResource' })

export type AppProfileResource = z.infer<typeof AppProfileResourceSchema>

export const ApplyTagsSchema = z.enum(['add', 'remove', 'replace']).meta({ ref: 'ApplyTags' })

export type ApplyTags = z.infer<typeof ApplyTagsSchema>

export const ApplicationSyncLevelSchema = z
  .enum(['disabled', 'addOnly', 'fullSync'])
  .meta({ ref: 'ApplicationSyncLevel' })

export type ApplicationSyncLevel = z.infer<typeof ApplicationSyncLevelSchema>

export const ApplicationBulkResourceSchema = z
  .strictObject({
    ids: z.array(z.int32()).nullable().exactOptional(),
    tags: z.array(z.int32()).nullable().exactOptional(),
    applyTags: ApplyTagsSchema.exactOptional(),
    syncLevel: ApplicationSyncLevelSchema.exactOptional(),
  })
  .meta({ ref: 'ApplicationBulkResource' })

export type ApplicationBulkResource = z.infer<typeof ApplicationBulkResourceSchema>

export const SelectOptionSchema = z
  .strictObject({
    value: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    order: z.int32().exactOptional(),
    hint: z.string().nullable().exactOptional(),
    parentValue: z.int32().nullable().exactOptional(),
  })
  .meta({ ref: 'SelectOption' })

export type SelectOption = z.infer<typeof SelectOptionSchema>

export const PrivacyLevelSchema = z
  .enum(['normal', 'password', 'apiKey', 'userName'])
  .meta({ ref: 'PrivacyLevel' })

export type PrivacyLevel = z.infer<typeof PrivacyLevelSchema>

export const FieldSchema = z
  .strictObject({
    order: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    label: z.string().nullable().exactOptional(),
    unit: z.string().nullable().exactOptional(),
    helpText: z.string().nullable().exactOptional(),
    helpTextWarning: z.string().nullable().exactOptional(),
    helpLink: z.string().nullable().exactOptional(),
    value: z.any().nullable().exactOptional(),
    type: z.string().nullable().exactOptional(),
    advanced: z.boolean().exactOptional(),
    selectOptions: z.array(SelectOptionSchema).nullable().exactOptional(),
    selectOptionsProviderAction: z.string().nullable().exactOptional(),
    section: z.string().nullable().exactOptional(),
    hidden: z.string().nullable().exactOptional(),
    privacy: PrivacyLevelSchema.exactOptional(),
    placeholder: z.string().nullable().exactOptional(),
    isFloat: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Field' })

export type Field = z.infer<typeof FieldSchema>

export const ProviderMessageTypeSchema = z
  .enum(['info', 'warning', 'error'])
  .meta({ ref: 'ProviderMessageType' })

export type ProviderMessageType = z.infer<typeof ProviderMessageTypeSchema>

export const ProviderMessageSchema = z
  .strictObject({
    message: z.string().nullable().exactOptional(),
    type: ProviderMessageTypeSchema.exactOptional(),
  })
  .meta({ ref: 'ProviderMessage' })

export type ProviderMessage = z.infer<typeof ProviderMessageSchema>

type ApplicationResourceType = {
  id?: number
  name?: string | null
  fields?: z.infer<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: z.infer<typeof ProviderMessageSchema>
  tags?: number[] | null
  presets?: ApplicationResourceType[] | null
  syncLevel?: z.infer<typeof ApplicationSyncLevelSchema>
  testCommand?: string | null
}

export const ApplicationResourceSchema: z.ZodType<ApplicationResourceType> = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    fields: z.array(FieldSchema).nullable().exactOptional(),
    implementationName: z.string().nullable().exactOptional(),
    implementation: z.string().nullable().exactOptional(),
    configContract: z.string().nullable().exactOptional(),
    infoLink: z.string().nullable().exactOptional(),
    message: ProviderMessageSchema.exactOptional(),
    tags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
    presets: z
      .array(z.lazy(() => ApplicationResourceSchema))
      .nullable()
      .exactOptional(),
    syncLevel: ApplicationSyncLevelSchema.exactOptional(),
    testCommand: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ApplicationResource' })

export type ApplicationResource = z.infer<typeof ApplicationResourceSchema>

export const AuthenticationRequiredTypeSchema = z
  .enum(['enabled', 'disabledForLocalAddresses'])
  .meta({ ref: 'AuthenticationRequiredType' })

export type AuthenticationRequiredType = z.infer<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = z
  .enum(['none', 'basic', 'forms', 'external'])
  .meta({ ref: 'AuthenticationType' })

export type AuthenticationType = z.infer<typeof AuthenticationTypeSchema>

export const BackupTypeSchema = z
  .enum(['scheduled', 'manual', 'update'])
  .meta({ ref: 'BackupType' })

export type BackupType = z.infer<typeof BackupTypeSchema>

export const BackupResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    path: z.string().nullable().exactOptional(),
    type: BackupTypeSchema.exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    time: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'BackupResource' })

export type BackupResource = z.infer<typeof BackupResourceSchema>

export const BookSearchParamSchema = z
  .enum(['q', 'title', 'author', 'publisher', 'genre', 'year'])
  .meta({ ref: 'BookSearchParam' })

export type BookSearchParam = z.infer<typeof BookSearchParamSchema>

export const CertificateValidationTypeSchema = z
  .enum(['enabled', 'disabledForLocalAddresses', 'disabled'])
  .meta({ ref: 'CertificateValidationType' })

export type CertificateValidationType = z.infer<typeof CertificateValidationTypeSchema>

export const CommandTriggerSchema = z
  .enum(['unspecified', 'manual', 'scheduled'])
  .meta({ ref: 'CommandTrigger' })

export type CommandTrigger = z.infer<typeof CommandTriggerSchema>

export const CommandSchema = z
  .strictObject({
    sendUpdatesToClient: z.boolean().exactOptional(),
    updateScheduledTask: z.boolean().meta({ readOnly: true }).exactOptional(),
    completionMessage: z.string().nullable().meta({ readOnly: true }).exactOptional(),
    requiresDiskAccess: z.boolean().meta({ readOnly: true }).exactOptional(),
    isExclusive: z.boolean().meta({ readOnly: true }).exactOptional(),
    isTypeExclusive: z.boolean().meta({ readOnly: true }).exactOptional(),
    name: z.string().nullable().meta({ readOnly: true }).exactOptional(),
    lastExecutionTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    lastStartTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    trigger: CommandTriggerSchema.exactOptional(),
    suppressMessages: z.boolean().exactOptional(),
    clientUserAgent: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Command' })

export type Command = z.infer<typeof CommandSchema>

export const CommandPrioritySchema = z
  .enum(['normal', 'high', 'low'])
  .meta({ ref: 'CommandPriority' })

export type CommandPriority = z.infer<typeof CommandPrioritySchema>

export const CommandStatusSchema = z
  .enum(['queued', 'started', 'completed', 'failed', 'aborted', 'cancelled', 'orphaned'])
  .meta({ ref: 'CommandStatus' })

export type CommandStatus = z.infer<typeof CommandStatusSchema>

export const CommandResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    commandName: z.string().nullable().exactOptional(),
    message: z.string().nullable().exactOptional(),
    body: CommandSchema.exactOptional(),
    priority: CommandPrioritySchema.exactOptional(),
    status: CommandStatusSchema.exactOptional(),
    queued: z.iso.datetime({ offset: true }).exactOptional(),
    started: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    ended: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    duration: z.string().nullable().exactOptional(),
    exception: z.string().nullable().exactOptional(),
    trigger: CommandTriggerSchema.exactOptional(),
    clientUserAgent: z.string().nullable().exactOptional(),
    stateChangeTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    sendUpdatesToClient: z.boolean().exactOptional(),
    updateScheduledTask: z.boolean().exactOptional(),
    lastExecutionTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ ref: 'CommandResource' })

export type CommandResource = z.infer<typeof CommandResourceSchema>

export const CustomFilterResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    type: z.string().nullable().exactOptional(),
    label: z.string().nullable().exactOptional(),
    filters: z.array(z.record(z.string(), z.any())).nullable().exactOptional(),
  })
  .meta({ ref: 'CustomFilterResource' })

export type CustomFilterResource = z.infer<typeof CustomFilterResourceSchema>

export const DatabaseTypeSchema = z.enum(['sqLite', 'postgreSQL']).meta({ ref: 'DatabaseType' })

export type DatabaseType = z.infer<typeof DatabaseTypeSchema>

export const DevelopmentConfigResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    consoleLogLevel: z.string().nullable().exactOptional(),
    logSql: z.boolean().exactOptional(),
    logIndexerResponse: z.boolean().exactOptional(),
    logRotate: z.int32().exactOptional(),
    filterSentryEvents: z.boolean().exactOptional(),
  })
  .meta({ ref: 'DevelopmentConfigResource' })

export type DevelopmentConfigResource = z.infer<typeof DevelopmentConfigResourceSchema>

export const DownloadClientBulkResourceSchema = z
  .strictObject({
    ids: z.array(z.int32()).nullable().exactOptional(),
    tags: z.array(z.int32()).nullable().exactOptional(),
    applyTags: ApplyTagsSchema.exactOptional(),
    enable: z.boolean().nullable().exactOptional(),
    priority: z.int32().nullable().exactOptional(),
  })
  .meta({ ref: 'DownloadClientBulkResource' })

export type DownloadClientBulkResource = z.infer<typeof DownloadClientBulkResourceSchema>

export const DownloadClientCategorySchema = z
  .strictObject({
    clientCategory: z.string().nullable().exactOptional(),
    categories: z.array(z.int32()).nullable().exactOptional(),
  })
  .meta({ ref: 'DownloadClientCategory' })

export type DownloadClientCategory = z.infer<typeof DownloadClientCategorySchema>

export const DownloadClientConfigResourceSchema = z
  .strictObject({ id: z.int32().exactOptional() })
  .meta({ ref: 'DownloadClientConfigResource' })

export type DownloadClientConfigResource = z.infer<typeof DownloadClientConfigResourceSchema>

export const DownloadProtocolSchema = z
  .enum(['unknown', 'usenet', 'torrent'])
  .meta({ ref: 'DownloadProtocol' })

export type DownloadProtocol = z.infer<typeof DownloadProtocolSchema>

type DownloadClientResourceType = {
  id?: number
  name?: string | null
  fields?: z.infer<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: z.infer<typeof ProviderMessageSchema>
  tags?: number[] | null
  presets?: DownloadClientResourceType[] | null
  enable?: boolean
  protocol?: z.infer<typeof DownloadProtocolSchema>
  priority?: number
  categories?: z.infer<typeof DownloadClientCategorySchema>[] | null
  supportsCategories?: boolean
}

export const DownloadClientResourceSchema: z.ZodType<DownloadClientResourceType> = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    fields: z.array(FieldSchema).nullable().exactOptional(),
    implementationName: z.string().nullable().exactOptional(),
    implementation: z.string().nullable().exactOptional(),
    configContract: z.string().nullable().exactOptional(),
    infoLink: z.string().nullable().exactOptional(),
    message: ProviderMessageSchema.exactOptional(),
    tags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
    presets: z
      .array(z.lazy(() => DownloadClientResourceSchema))
      .nullable()
      .exactOptional(),
    enable: z.boolean().exactOptional(),
    protocol: DownloadProtocolSchema.exactOptional(),
    priority: z.int32().exactOptional(),
    categories: z.array(DownloadClientCategorySchema).nullable().exactOptional(),
    supportsCategories: z.boolean().exactOptional(),
  })
  .meta({ ref: 'DownloadClientResource' })

export type DownloadClientResource = z.infer<typeof DownloadClientResourceSchema>

export const HealthCheckResultSchema = z
  .enum(['ok', 'notice', 'warning', 'error'])
  .meta({ ref: 'HealthCheckResult' })

export type HealthCheckResult = z.infer<typeof HealthCheckResultSchema>

export const HealthResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    source: z.string().nullable().exactOptional(),
    type: HealthCheckResultSchema.exactOptional(),
    message: z.string().nullable().exactOptional(),
    wikiUrl: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'HealthResource' })

export type HealthResource = z.infer<typeof HealthResourceSchema>

export const HistoryEventTypeSchema = z
  .enum(['unknown', 'releaseGrabbed', 'indexerQuery', 'indexerRss', 'indexerAuth', 'indexerInfo'])
  .meta({ ref: 'HistoryEventType' })

export type HistoryEventType = z.infer<typeof HistoryEventTypeSchema>

export const HistoryResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    indexerId: z.int32().exactOptional(),
    date: z.iso.datetime({ offset: true }).exactOptional(),
    downloadId: z.string().nullable().exactOptional(),
    successful: z.boolean().exactOptional(),
    eventType: HistoryEventTypeSchema.exactOptional(),
    data: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
  })
  .meta({ ref: 'HistoryResource' })

export type HistoryResource = z.infer<typeof HistoryResourceSchema>

export const SortDirectionSchema = z
  .enum(['default', 'ascending', 'descending'])
  .meta({ ref: 'SortDirection' })

export type SortDirection = z.infer<typeof SortDirectionSchema>

export const HistoryResourcePagingResourceSchema = z
  .strictObject({
    page: z.int32().exactOptional(),
    pageSize: z.int32().exactOptional(),
    sortKey: z.string().nullable().exactOptional(),
    sortDirection: SortDirectionSchema.exactOptional(),
    totalRecords: z.int32().exactOptional(),
    records: z.array(HistoryResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'HistoryResourcePagingResource' })

export type HistoryResourcePagingResource = z.infer<typeof HistoryResourcePagingResourceSchema>

export const UpdateMechanismSchema = z
  .enum(['builtIn', 'script', 'external', 'apt', 'docker'])
  .meta({ ref: 'UpdateMechanism' })

export type UpdateMechanism = z.infer<typeof UpdateMechanismSchema>

export const ProxyTypeSchema = z.enum(['http', 'socks4', 'socks5']).meta({ ref: 'ProxyType' })

export type ProxyType = z.infer<typeof ProxyTypeSchema>

export const HostConfigResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    bindAddress: z.string().nullable().exactOptional(),
    port: z.int32().exactOptional(),
    sslPort: z.int32().exactOptional(),
    enableSsl: z.boolean().exactOptional(),
    launchBrowser: z.boolean().exactOptional(),
    authenticationMethod: AuthenticationTypeSchema.exactOptional(),
    authenticationRequired: AuthenticationRequiredTypeSchema.exactOptional(),
    analyticsEnabled: z.boolean().exactOptional(),
    username: z.string().nullable().exactOptional(),
    password: z.string().nullable().exactOptional(),
    passwordConfirmation: z.string().nullable().exactOptional(),
    logLevel: z.string().nullable().exactOptional(),
    logSizeLimit: z.int32().exactOptional(),
    consoleLogLevel: z.string().nullable().exactOptional(),
    branch: z.string().nullable().exactOptional(),
    apiKey: z.string().nullable().exactOptional(),
    sslCertPath: z.string().nullable().exactOptional(),
    sslCertPassword: z.string().nullable().exactOptional(),
    urlBase: z.string().nullable().exactOptional(),
    instanceName: z.string().nullable().exactOptional(),
    applicationUrl: z.string().nullable().exactOptional(),
    updateAutomatically: z.boolean().exactOptional(),
    updateMechanism: UpdateMechanismSchema.exactOptional(),
    updateScriptPath: z.string().nullable().exactOptional(),
    proxyEnabled: z.boolean().exactOptional(),
    proxyType: ProxyTypeSchema.exactOptional(),
    proxyHostname: z.string().nullable().exactOptional(),
    proxyPort: z.int32().exactOptional(),
    proxyUsername: z.string().nullable().exactOptional(),
    proxyPassword: z.string().nullable().exactOptional(),
    proxyBypassFilter: z.string().nullable().exactOptional(),
    proxyBypassLocalAddresses: z.boolean().exactOptional(),
    certificateValidation: CertificateValidationTypeSchema.exactOptional(),
    backupFolder: z.string().nullable().exactOptional(),
    backupInterval: z.int32().exactOptional(),
    backupRetention: z.int32().exactOptional(),
    historyCleanupDays: z.int32().exactOptional(),
    trustCgnatIpAddresses: z.boolean().exactOptional(),
  })
  .meta({ ref: 'HostConfigResource' })

export type HostConfigResource = z.infer<typeof HostConfigResourceSchema>

export const HostStatisticsSchema = z
  .strictObject({
    host: z.string().nullable().exactOptional(),
    numberOfQueries: z.int32().exactOptional(),
    numberOfGrabs: z.int32().exactOptional(),
  })
  .meta({ ref: 'HostStatistics' })

export type HostStatistics = z.infer<typeof HostStatisticsSchema>

export const IActionResultSchema = z.strictObject({}).meta({ ref: 'IActionResult' })

export type IActionResult = z.infer<typeof IActionResultSchema>

export const IndexerBulkResourceSchema = z
  .strictObject({
    ids: z.array(z.int32()).nullable().exactOptional(),
    tags: z.array(z.int32()).nullable().exactOptional(),
    applyTags: ApplyTagsSchema.exactOptional(),
    enable: z.boolean().nullable().exactOptional(),
    appProfileId: z.int32().nullable().exactOptional(),
    priority: z.int32().nullable().exactOptional(),
    minimumSeeders: z.int32().nullable().exactOptional(),
    seedRatio: z.number().nullable().exactOptional(),
    seedTime: z.int32().nullable().exactOptional(),
    packSeedTime: z.int32().nullable().exactOptional(),
    preferMagnetUrl: z.boolean().nullable().exactOptional(),
  })
  .meta({ ref: 'IndexerBulkResource' })

export type IndexerBulkResource = z.infer<typeof IndexerBulkResourceSchema>

type IndexerCategoryType = {
  id?: number
  name?: string | null
  description?: string | null
  subCategories?: IndexerCategoryType[] | null
}

export const IndexerCategorySchema: z.ZodType<IndexerCategoryType> = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
    subCategories: z
      .array(z.lazy(() => IndexerCategorySchema))
      .nullable()
      .meta({ readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'IndexerCategory' })

export type IndexerCategory = z.infer<typeof IndexerCategorySchema>

export const SearchParamSchema = z.literal('q').meta({ ref: 'SearchParam' })

export type SearchParam = z.infer<typeof SearchParamSchema>

export const TvSearchParamSchema = z
  .enum([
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
  .meta({ ref: 'TvSearchParam' })

export type TvSearchParam = z.infer<typeof TvSearchParamSchema>

export const MovieSearchParamSchema = z
  .enum(['q', 'imdbId', 'tmdbId', 'imdbTitle', 'imdbYear', 'traktId', 'genre', 'doubanId', 'year'])
  .meta({ ref: 'MovieSearchParam' })

export type MovieSearchParam = z.infer<typeof MovieSearchParamSchema>

export const MusicSearchParamSchema = z
  .enum(['q', 'album', 'artist', 'label', 'year', 'genre', 'track'])
  .meta({ ref: 'MusicSearchParam' })

export type MusicSearchParam = z.infer<typeof MusicSearchParamSchema>

export const IndexerCapabilityResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    limitsMax: z.int32().nullable().exactOptional(),
    limitsDefault: z.int32().nullable().exactOptional(),
    categories: z.array(IndexerCategorySchema).nullable().exactOptional(),
    supportsRawSearch: z.boolean().exactOptional(),
    searchParams: z.array(SearchParamSchema).nullable().exactOptional(),
    tvSearchParams: z.array(TvSearchParamSchema).nullable().exactOptional(),
    movieSearchParams: z.array(MovieSearchParamSchema).nullable().exactOptional(),
    musicSearchParams: z.array(MusicSearchParamSchema).nullable().exactOptional(),
    bookSearchParams: z.array(BookSearchParamSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'IndexerCapabilityResource' })

export type IndexerCapabilityResource = z.infer<typeof IndexerCapabilityResourceSchema>

export const IndexerPrivacySchema = z
  .enum(['public', 'semiPrivate', 'private'])
  .meta({ ref: 'IndexerPrivacy' })

export type IndexerPrivacy = z.infer<typeof IndexerPrivacySchema>

type IndexerProxyResourceType = {
  id?: number
  name?: string | null
  fields?: z.infer<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: z.infer<typeof ProviderMessageSchema>
  tags?: number[] | null
  presets?: IndexerProxyResourceType[] | null
  link?: string | null
  onHealthIssue?: boolean
  supportsOnHealthIssue?: boolean
  includeHealthWarnings?: boolean
  testCommand?: string | null
}

export const IndexerProxyResourceSchema: z.ZodType<IndexerProxyResourceType> = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    fields: z.array(FieldSchema).nullable().exactOptional(),
    implementationName: z.string().nullable().exactOptional(),
    implementation: z.string().nullable().exactOptional(),
    configContract: z.string().nullable().exactOptional(),
    infoLink: z.string().nullable().exactOptional(),
    message: ProviderMessageSchema.exactOptional(),
    tags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
    presets: z
      .array(z.lazy(() => IndexerProxyResourceSchema))
      .nullable()
      .exactOptional(),
    link: z.string().nullable().exactOptional(),
    onHealthIssue: z.boolean().exactOptional(),
    supportsOnHealthIssue: z.boolean().exactOptional(),
    includeHealthWarnings: z.boolean().exactOptional(),
    testCommand: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'IndexerProxyResource' })

export type IndexerProxyResource = z.infer<typeof IndexerProxyResourceSchema>

export const IndexerStatusResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    indexerId: z.int32().exactOptional(),
    disabledTill: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    mostRecentFailure: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    initialFailure: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ ref: 'IndexerStatusResource' })

export type IndexerStatusResource = z.infer<typeof IndexerStatusResourceSchema>

type IndexerResourceType = {
  id?: number
  name?: string | null
  fields?: z.infer<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: z.infer<typeof ProviderMessageSchema>
  tags?: number[] | null
  presets?: IndexerResourceType[] | null
  indexerUrls?: string[] | null
  legacyUrls?: string[] | null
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
  protocol?: z.infer<typeof DownloadProtocolSchema>
  privacy?: z.infer<typeof IndexerPrivacySchema>
  capabilities?: z.infer<typeof IndexerCapabilityResourceSchema>
  priority?: number
  downloadClientId?: number
  added?: string
  status?: z.infer<typeof IndexerStatusResourceSchema>
  sortName?: string | null
}

export const IndexerResourceSchema: z.ZodType<IndexerResourceType> = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    fields: z.array(FieldSchema).nullable().exactOptional(),
    implementationName: z.string().nullable().exactOptional(),
    implementation: z.string().nullable().exactOptional(),
    configContract: z.string().nullable().exactOptional(),
    infoLink: z.string().nullable().exactOptional(),
    message: ProviderMessageSchema.exactOptional(),
    tags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
    presets: z
      .array(z.lazy(() => IndexerResourceSchema))
      .nullable()
      .exactOptional(),
    indexerUrls: z.array(z.string()).nullable().exactOptional(),
    legacyUrls: z.array(z.string()).nullable().exactOptional(),
    definitionName: z.string().nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
    language: z.string().nullable().exactOptional(),
    encoding: z.string().nullable().exactOptional(),
    enable: z.boolean().exactOptional(),
    redirect: z.boolean().exactOptional(),
    supportsRss: z.boolean().exactOptional(),
    supportsSearch: z.boolean().exactOptional(),
    supportsRedirect: z.boolean().exactOptional(),
    supportsPagination: z.boolean().exactOptional(),
    appProfileId: z.int32().exactOptional(),
    protocol: DownloadProtocolSchema.exactOptional(),
    privacy: IndexerPrivacySchema.exactOptional(),
    capabilities: IndexerCapabilityResourceSchema.exactOptional(),
    priority: z.int32().exactOptional(),
    downloadClientId: z.int32().exactOptional(),
    added: z.iso.datetime({ offset: true }).exactOptional(),
    status: IndexerStatusResourceSchema.exactOptional(),
    sortName: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'IndexerResource' })

export type IndexerResource = z.infer<typeof IndexerResourceSchema>

export const IndexerStatisticsSchema = z
  .strictObject({
    indexerId: z.int32().exactOptional(),
    indexerName: z.string().nullable().exactOptional(),
    averageResponseTime: z.int32().exactOptional(),
    averageGrabResponseTime: z.int32().exactOptional(),
    numberOfQueries: z.int32().exactOptional(),
    numberOfGrabs: z.int32().exactOptional(),
    numberOfRssQueries: z.int32().exactOptional(),
    numberOfAuthQueries: z.int32().exactOptional(),
    numberOfFailedQueries: z.int32().exactOptional(),
    numberOfFailedGrabs: z.int32().exactOptional(),
    numberOfFailedRssQueries: z.int32().exactOptional(),
    numberOfFailedAuthQueries: z.int32().exactOptional(),
  })
  .meta({ ref: 'IndexerStatistics' })

export type IndexerStatistics = z.infer<typeof IndexerStatisticsSchema>

export const UserAgentStatisticsSchema = z
  .strictObject({
    userAgent: z.string().nullable().exactOptional(),
    numberOfQueries: z.int32().exactOptional(),
    numberOfGrabs: z.int32().exactOptional(),
  })
  .meta({ ref: 'UserAgentStatistics' })

export type UserAgentStatistics = z.infer<typeof UserAgentStatisticsSchema>

export const IndexerStatsResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    indexers: z.array(IndexerStatisticsSchema).nullable().exactOptional(),
    userAgents: z.array(UserAgentStatisticsSchema).nullable().exactOptional(),
    hosts: z.array(HostStatisticsSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'IndexerStatsResource' })

export type IndexerStatsResource = z.infer<typeof IndexerStatsResourceSchema>

export const LocalizationOptionSchema = z
  .strictObject({
    name: z.string().nullable().exactOptional(),
    value: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'LocalizationOption' })

export type LocalizationOption = z.infer<typeof LocalizationOptionSchema>

export const LogFileResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    filename: z.string().nullable().exactOptional(),
    lastWriteTime: z.iso.datetime({ offset: true }).exactOptional(),
    contentsUrl: z.string().nullable().exactOptional(),
    downloadUrl: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'LogFileResource' })

export type LogFileResource = z.infer<typeof LogFileResourceSchema>

export const LogResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    time: z.iso.datetime({ offset: true }).exactOptional(),
    exception: z.string().nullable().exactOptional(),
    exceptionType: z.string().nullable().exactOptional(),
    level: z.string().nullable().exactOptional(),
    logger: z.string().nullable().exactOptional(),
    message: z.string().nullable().exactOptional(),
    method: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'LogResource' })

export type LogResource = z.infer<typeof LogResourceSchema>

export const LogResourcePagingResourceSchema = z
  .strictObject({
    page: z.int32().exactOptional(),
    pageSize: z.int32().exactOptional(),
    sortKey: z.string().nullable().exactOptional(),
    sortDirection: SortDirectionSchema.exactOptional(),
    totalRecords: z.int32().exactOptional(),
    records: z.array(LogResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'LogResourcePagingResource' })

export type LogResourcePagingResource = z.infer<typeof LogResourcePagingResourceSchema>

type NotificationResourceType = {
  id?: number
  name?: string | null
  fields?: z.infer<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: z.infer<typeof ProviderMessageSchema>
  tags?: number[] | null
  presets?: NotificationResourceType[] | null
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

export const NotificationResourceSchema: z.ZodType<NotificationResourceType> = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    fields: z.array(FieldSchema).nullable().exactOptional(),
    implementationName: z.string().nullable().exactOptional(),
    implementation: z.string().nullable().exactOptional(),
    configContract: z.string().nullable().exactOptional(),
    infoLink: z.string().nullable().exactOptional(),
    message: ProviderMessageSchema.exactOptional(),
    tags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
    presets: z
      .array(z.lazy(() => NotificationResourceSchema))
      .nullable()
      .exactOptional(),
    link: z.string().nullable().exactOptional(),
    onGrab: z.boolean().exactOptional(),
    onHealthIssue: z.boolean().exactOptional(),
    onHealthRestored: z.boolean().exactOptional(),
    onApplicationUpdate: z.boolean().exactOptional(),
    supportsOnGrab: z.boolean().exactOptional(),
    includeManualGrabs: z.boolean().exactOptional(),
    supportsOnHealthIssue: z.boolean().exactOptional(),
    supportsOnHealthRestored: z.boolean().exactOptional(),
    includeHealthWarnings: z.boolean().exactOptional(),
    supportsOnApplicationUpdate: z.boolean().exactOptional(),
    testCommand: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'NotificationResource' })

export type NotificationResource = z.infer<typeof NotificationResourceSchema>

export const PingResourceSchema = z
  .strictObject({ status: z.string().nullable().exactOptional() })
  .meta({ ref: 'PingResource' })

export type PingResource = z.infer<typeof PingResourceSchema>

export const ReleaseResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    guid: z.string().nullable().exactOptional(),
    age: z.int32().exactOptional(),
    ageHours: z.number().exactOptional(),
    ageMinutes: z.number().exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    files: z.int32().nullable().exactOptional(),
    grabs: z.int32().nullable().exactOptional(),
    indexerId: z.int32().exactOptional(),
    indexer: z.string().nullable().exactOptional(),
    subGroup: z.string().nullable().exactOptional(),
    releaseHash: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    sortTitle: z.string().nullable().exactOptional(),
    imdbId: z.int32().exactOptional(),
    tmdbId: z.int32().exactOptional(),
    tvdbId: z.int32().exactOptional(),
    tvMazeId: z.int32().exactOptional(),
    publishDate: z.iso.datetime({ offset: true }).exactOptional(),
    commentUrl: z.string().nullable().exactOptional(),
    downloadUrl: z.string().nullable().exactOptional(),
    infoUrl: z.string().nullable().exactOptional(),
    posterUrl: z.string().nullable().exactOptional(),
    indexerFlags: z.array(z.string()).nullable().exactOptional(),
    categories: z.array(IndexerCategorySchema).nullable().exactOptional(),
    magnetUrl: z.string().nullable().exactOptional(),
    infoHash: z.string().nullable().exactOptional(),
    seeders: z.int32().nullable().exactOptional(),
    leechers: z.int32().nullable().exactOptional(),
    protocol: DownloadProtocolSchema.exactOptional(),
    fileName: z.string().nullable().meta({ readOnly: true }).exactOptional(),
    downloadClientId: z.int32().nullable().exactOptional(),
  })
  .meta({ ref: 'ReleaseResource' })

export type ReleaseResource = z.infer<typeof ReleaseResourceSchema>

export const RuntimeModeSchema = z.enum(['console', 'service', 'tray']).meta({ ref: 'RuntimeMode' })

export type RuntimeMode = z.infer<typeof RuntimeModeSchema>

export const SystemResourceSchema = z
  .strictObject({
    appName: z.string().nullable().exactOptional(),
    instanceName: z.string().nullable().exactOptional(),
    version: z.string().nullable().exactOptional(),
    buildTime: z.iso.datetime({ offset: true }).exactOptional(),
    isDebug: z.boolean().exactOptional(),
    isProduction: z.boolean().exactOptional(),
    isAdmin: z.boolean().exactOptional(),
    isUserInteractive: z.boolean().exactOptional(),
    startupPath: z.string().nullable().exactOptional(),
    appData: z.string().nullable().exactOptional(),
    osName: z.string().nullable().exactOptional(),
    osVersion: z.string().nullable().exactOptional(),
    isNetCore: z.boolean().exactOptional(),
    isLinux: z.boolean().exactOptional(),
    isOsx: z.boolean().exactOptional(),
    isWindows: z.boolean().exactOptional(),
    isDocker: z.boolean().exactOptional(),
    mode: RuntimeModeSchema.exactOptional(),
    branch: z.string().nullable().exactOptional(),
    databaseType: DatabaseTypeSchema.exactOptional(),
    databaseVersion: z.string().nullable().exactOptional(),
    authentication: AuthenticationTypeSchema.exactOptional(),
    migrationVersion: z.int32().exactOptional(),
    urlBase: z.string().nullable().exactOptional(),
    runtimeVersion: z.string().nullable().exactOptional(),
    runtimeName: z.string().nullable().exactOptional(),
    startTime: z.iso.datetime({ offset: true }).exactOptional(),
    packageVersion: z.string().nullable().exactOptional(),
    packageAuthor: z.string().nullable().exactOptional(),
    packageUpdateMechanism: UpdateMechanismSchema.exactOptional(),
    packageUpdateMechanismMessage: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'SystemResource' })

export type SystemResource = z.infer<typeof SystemResourceSchema>

export const TagDetailsResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    label: z.string().nullable().exactOptional(),
    notificationIds: z.array(z.int32()).nullable().exactOptional(),
    indexerIds: z.array(z.int32()).nullable().exactOptional(),
    indexerProxyIds: z.array(z.int32()).nullable().exactOptional(),
    applicationIds: z.array(z.int32()).nullable().exactOptional(),
  })
  .meta({ ref: 'TagDetailsResource' })

export type TagDetailsResource = z.infer<typeof TagDetailsResourceSchema>

export const TagResourceSchema = z
  .strictObject({ id: z.int32().exactOptional(), label: z.string().nullable().exactOptional() })
  .meta({ ref: 'TagResource' })

export type TagResource = z.infer<typeof TagResourceSchema>

export const TaskResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    taskName: z.string().nullable().exactOptional(),
    interval: z.int32().exactOptional(),
    lastExecution: z.iso.datetime({ offset: true }).exactOptional(),
    lastStartTime: z.iso.datetime({ offset: true }).exactOptional(),
    nextExecution: z.iso.datetime({ offset: true }).exactOptional(),
    lastDuration: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'TaskResource' })

export type TaskResource = z.infer<typeof TaskResourceSchema>

export const UiConfigResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    firstDayOfWeek: z.int32().exactOptional(),
    calendarWeekColumnHeader: z.string().nullable().exactOptional(),
    shortDateFormat: z.string().nullable().exactOptional(),
    longDateFormat: z.string().nullable().exactOptional(),
    timeFormat: z.string().nullable().exactOptional(),
    showRelativeDates: z.boolean().exactOptional(),
    enableColorImpairedMode: z.boolean().exactOptional(),
    uiLanguage: z.string().nullable().exactOptional(),
    theme: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UiConfigResource' })

export type UiConfigResource = z.infer<typeof UiConfigResourceSchema>

export const UpdateChangesSchema = z
  .strictObject({
    new: z.array(z.string()).nullable().exactOptional(),
    fixed: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateChanges' })

export type UpdateChanges = z.infer<typeof UpdateChangesSchema>

export const UpdateResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    version: z.string().nullable().exactOptional(),
    branch: z.string().nullable().exactOptional(),
    releaseDate: z.iso.datetime({ offset: true }).exactOptional(),
    fileName: z.string().nullable().exactOptional(),
    url: z.string().nullable().exactOptional(),
    installed: z.boolean().exactOptional(),
    installedOn: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    installable: z.boolean().exactOptional(),
    latest: z.boolean().exactOptional(),
    changes: UpdateChangesSchema.exactOptional(),
    hash: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateResource' })

export type UpdateResource = z.infer<typeof UpdateResourceSchema>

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
