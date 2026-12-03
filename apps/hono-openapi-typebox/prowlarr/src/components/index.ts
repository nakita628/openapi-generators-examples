import { Type, type Static } from 'typebox'

export const ApiInfoResourceSchema = Type.Object(
  {
    current: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    deprecated: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'ApiInfoResource', additionalProperties: false },
)

export type ApiInfoResource = Static<typeof ApiInfoResourceSchema>

export const AppProfileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    enableRss: Type.Optional(Type.Boolean()),
    enableAutomaticSearch: Type.Optional(Type.Boolean()),
    enableInteractiveSearch: Type.Optional(Type.Boolean()),
    minimumSeeders: Type.Optional(Type.Integer()),
  },
  { ref: 'AppProfileResource', additionalProperties: false },
)

export type AppProfileResource = Static<typeof AppProfileResourceSchema>

export const ApplyTagsSchema = Type.Union(
  [Type.Literal('add'), Type.Literal('remove'), Type.Literal('replace')],
  { ref: 'ApplyTags' },
)

export type ApplyTags = Static<typeof ApplyTagsSchema>

export const ApplicationSyncLevelSchema = Type.Union(
  [Type.Literal('disabled'), Type.Literal('addOnly'), Type.Literal('fullSync')],
  { ref: 'ApplicationSyncLevel' },
)

export type ApplicationSyncLevel = Static<typeof ApplicationSyncLevelSchema>

export const ApplicationBulkResourceSchema = Type.Object(
  {
    ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    applyTags: Type.Optional(ApplyTagsSchema),
    syncLevel: Type.Optional(ApplicationSyncLevelSchema),
  },
  { ref: 'ApplicationBulkResource', additionalProperties: false },
)

export type ApplicationBulkResource = Static<typeof ApplicationBulkResourceSchema>

export const SelectOptionSchema = Type.Object(
  {
    value: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer()),
    hint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    parentValue: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'SelectOption', additionalProperties: false },
)

export type SelectOption = Static<typeof SelectOptionSchema>

export const PrivacyLevelSchema = Type.Union(
  [
    Type.Literal('normal'),
    Type.Literal('password'),
    Type.Literal('apiKey'),
    Type.Literal('userName'),
  ],
  { ref: 'PrivacyLevel' },
)

export type PrivacyLevel = Static<typeof PrivacyLevelSchema>

export const FieldSchema = Type.Object(
  {
    order: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    unit: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    helpText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    helpTextWarning: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    helpLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    advanced: Type.Optional(Type.Boolean()),
    selectOptions: Type.Optional(Type.Union([Type.Array(SelectOptionSchema), Type.Null()])),
    selectOptionsProviderAction: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    section: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hidden: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    privacy: Type.Optional(PrivacyLevelSchema),
    placeholder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isFloat: Type.Optional(Type.Boolean()),
  },
  { ref: 'Field', additionalProperties: false },
)

export type Field = Static<typeof FieldSchema>

export const ProviderMessageTypeSchema = Type.Union(
  [Type.Literal('info'), Type.Literal('warning'), Type.Literal('error')],
  { ref: 'ProviderMessageType' },
)

export type ProviderMessageType = Static<typeof ProviderMessageTypeSchema>

export const ProviderMessageSchema = Type.Object(
  {
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(ProviderMessageTypeSchema),
  },
  { ref: 'ProviderMessage', additionalProperties: false },
)

export type ProviderMessage = Static<typeof ProviderMessageSchema>

export const ApplicationResourceSchema = Type.Cyclic(
  {
    ApplicationResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
        implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        configContract: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        infoLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(ProviderMessageSchema),
        tags: Type.Optional(
          Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
        ),
        presets: Type.Optional(
          Type.Union([Type.Array(Type.Ref('ApplicationResourceSchema')), Type.Null()]),
        ),
        syncLevel: Type.Optional(ApplicationSyncLevelSchema),
        testCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  'ApplicationResourceSchema',
  { ref: 'ApplicationResource' },
)

export type ApplicationResource = Static<typeof ApplicationResourceSchema>

export const AuthenticationRequiredTypeSchema = Type.Union(
  [Type.Literal('enabled'), Type.Literal('disabledForLocalAddresses')],
  { ref: 'AuthenticationRequiredType' },
)

export type AuthenticationRequiredType = Static<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('basic'), Type.Literal('forms'), Type.Literal('external')],
  { ref: 'AuthenticationType' },
)

export type AuthenticationType = Static<typeof AuthenticationTypeSchema>

export const BackupTypeSchema = Type.Union(
  [Type.Literal('scheduled'), Type.Literal('manual'), Type.Literal('update')],
  { ref: 'BackupType' },
)

export type BackupType = Static<typeof BackupTypeSchema>

export const BackupResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(BackupTypeSchema),
    size: Type.Optional(Type.Integer()),
    time: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'BackupResource', additionalProperties: false },
)

export type BackupResource = Static<typeof BackupResourceSchema>

export const BookSearchParamSchema = Type.Union(
  [
    Type.Literal('q'),
    Type.Literal('title'),
    Type.Literal('author'),
    Type.Literal('publisher'),
    Type.Literal('genre'),
    Type.Literal('year'),
  ],
  { ref: 'BookSearchParam' },
)

export type BookSearchParam = Static<typeof BookSearchParamSchema>

export const CertificateValidationTypeSchema = Type.Union(
  [Type.Literal('enabled'), Type.Literal('disabledForLocalAddresses'), Type.Literal('disabled')],
  { ref: 'CertificateValidationType' },
)

export type CertificateValidationType = Static<typeof CertificateValidationTypeSchema>

export const CommandTriggerSchema = Type.Union(
  [Type.Literal('unspecified'), Type.Literal('manual'), Type.Literal('scheduled')],
  { ref: 'CommandTrigger' },
)

export type CommandTrigger = Static<typeof CommandTriggerSchema>

export const CommandSchema = Type.Object(
  {
    sendUpdatesToClient: Type.Optional(Type.Boolean()),
    updateScheduledTask: Type.Optional(Type.Boolean({ readOnly: true })),
    completionMessage: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    requiresDiskAccess: Type.Optional(Type.Boolean({ readOnly: true })),
    isExclusive: Type.Optional(Type.Boolean({ readOnly: true })),
    isTypeExclusive: Type.Optional(Type.Boolean({ readOnly: true })),
    name: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    lastExecutionTime: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    lastStartTime: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    trigger: Type.Optional(CommandTriggerSchema),
    suppressMessages: Type.Optional(Type.Boolean()),
    clientUserAgent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Command', additionalProperties: false },
)

export type Command = Static<typeof CommandSchema>

export const CommandPrioritySchema = Type.Union(
  [Type.Literal('normal'), Type.Literal('high'), Type.Literal('low')],
  { ref: 'CommandPriority' },
)

export type CommandPriority = Static<typeof CommandPrioritySchema>

export const CommandStatusSchema = Type.Union(
  [
    Type.Literal('queued'),
    Type.Literal('started'),
    Type.Literal('completed'),
    Type.Literal('failed'),
    Type.Literal('aborted'),
    Type.Literal('cancelled'),
    Type.Literal('orphaned'),
  ],
  { ref: 'CommandStatus' },
)

export type CommandStatus = Static<typeof CommandStatusSchema>

export const CommandResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    commandName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    body: Type.Optional(CommandSchema),
    priority: Type.Optional(CommandPrioritySchema),
    status: Type.Optional(CommandStatusSchema),
    queued: Type.Optional(Type.String({ format: 'date-time' })),
    started: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    ended: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    duration: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    exception: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    trigger: Type.Optional(CommandTriggerSchema),
    clientUserAgent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    stateChangeTime: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    sendUpdatesToClient: Type.Optional(Type.Boolean()),
    updateScheduledTask: Type.Optional(Type.Boolean()),
    lastExecutionTime: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
  },
  { ref: 'CommandResource', additionalProperties: false },
)

export type CommandResource = Static<typeof CommandResourceSchema>

export const CustomFilterResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filters: Type.Optional(
      Type.Union([Type.Array(Type.Record(Type.String(), Type.Any())), Type.Null()]),
    ),
  },
  { ref: 'CustomFilterResource', additionalProperties: false },
)

export type CustomFilterResource = Static<typeof CustomFilterResourceSchema>

export const DatabaseTypeSchema = Type.Union([Type.Literal('sqLite'), Type.Literal('postgreSQL')], {
  ref: 'DatabaseType',
})

export type DatabaseType = Static<typeof DatabaseTypeSchema>

export const DevelopmentConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    consoleLogLevel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    logSql: Type.Optional(Type.Boolean()),
    logIndexerResponse: Type.Optional(Type.Boolean()),
    logRotate: Type.Optional(Type.Integer()),
    filterSentryEvents: Type.Optional(Type.Boolean()),
  },
  { ref: 'DevelopmentConfigResource', additionalProperties: false },
)

export type DevelopmentConfigResource = Static<typeof DevelopmentConfigResourceSchema>

export const DownloadClientBulkResourceSchema = Type.Object(
  {
    ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    applyTags: Type.Optional(ApplyTagsSchema),
    enable: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    priority: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'DownloadClientBulkResource', additionalProperties: false },
)

export type DownloadClientBulkResource = Static<typeof DownloadClientBulkResourceSchema>

export const DownloadClientCategorySchema = Type.Object(
  {
    clientCategory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    categories: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
  },
  { ref: 'DownloadClientCategory', additionalProperties: false },
)

export type DownloadClientCategory = Static<typeof DownloadClientCategorySchema>

export const DownloadClientConfigResourceSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DownloadClientConfigResource', additionalProperties: false },
)

export type DownloadClientConfigResource = Static<typeof DownloadClientConfigResourceSchema>

export const DownloadProtocolSchema = Type.Union(
  [Type.Literal('unknown'), Type.Literal('usenet'), Type.Literal('torrent')],
  { ref: 'DownloadProtocol' },
)

export type DownloadProtocol = Static<typeof DownloadProtocolSchema>

export const DownloadClientResourceSchema = Type.Cyclic(
  {
    DownloadClientResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
        implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        configContract: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        infoLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(ProviderMessageSchema),
        tags: Type.Optional(
          Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
        ),
        presets: Type.Optional(
          Type.Union([Type.Array(Type.Ref('DownloadClientResourceSchema')), Type.Null()]),
        ),
        enable: Type.Optional(Type.Boolean()),
        protocol: Type.Optional(DownloadProtocolSchema),
        priority: Type.Optional(Type.Integer()),
        categories: Type.Optional(
          Type.Union([Type.Array(DownloadClientCategorySchema), Type.Null()]),
        ),
        supportsCategories: Type.Optional(Type.Boolean()),
      },
      { additionalProperties: false },
    ),
  },
  'DownloadClientResourceSchema',
  { ref: 'DownloadClientResource' },
)

export type DownloadClientResource = Static<typeof DownloadClientResourceSchema>

export const HealthCheckResultSchema = Type.Union(
  [Type.Literal('ok'), Type.Literal('notice'), Type.Literal('warning'), Type.Literal('error')],
  { ref: 'HealthCheckResult' },
)

export type HealthCheckResult = Static<typeof HealthCheckResultSchema>

export const HealthResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    source: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(HealthCheckResultSchema),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    wikiUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'HealthResource', additionalProperties: false },
)

export type HealthResource = Static<typeof HealthResourceSchema>

export const HistoryEventTypeSchema = Type.Union(
  [
    Type.Literal('unknown'),
    Type.Literal('releaseGrabbed'),
    Type.Literal('indexerQuery'),
    Type.Literal('indexerRss'),
    Type.Literal('indexerAuth'),
    Type.Literal('indexerInfo'),
  ],
  { ref: 'HistoryEventType' },
)

export type HistoryEventType = Static<typeof HistoryEventTypeSchema>

export const HistoryResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    indexerId: Type.Optional(Type.Integer()),
    date: Type.Optional(Type.String({ format: 'date-time' })),
    downloadId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    successful: Type.Optional(Type.Boolean()),
    eventType: Type.Optional(HistoryEventTypeSchema),
    data: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'HistoryResource', additionalProperties: false },
)

export type HistoryResource = Static<typeof HistoryResourceSchema>

export const SortDirectionSchema = Type.Union(
  [Type.Literal('default'), Type.Literal('ascending'), Type.Literal('descending')],
  { ref: 'SortDirection' },
)

export type SortDirection = Static<typeof SortDirectionSchema>

export const HistoryResourcePagingResourceSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    pageSize: Type.Optional(Type.Integer()),
    sortKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortDirection: Type.Optional(SortDirectionSchema),
    totalRecords: Type.Optional(Type.Integer()),
    records: Type.Optional(Type.Union([Type.Array(HistoryResourceSchema), Type.Null()])),
  },
  { ref: 'HistoryResourcePagingResource', additionalProperties: false },
)

export type HistoryResourcePagingResource = Static<typeof HistoryResourcePagingResourceSchema>

export const UpdateMechanismSchema = Type.Union(
  [
    Type.Literal('builtIn'),
    Type.Literal('script'),
    Type.Literal('external'),
    Type.Literal('apt'),
    Type.Literal('docker'),
  ],
  { ref: 'UpdateMechanism' },
)

export type UpdateMechanism = Static<typeof UpdateMechanismSchema>

export const ProxyTypeSchema = Type.Union(
  [Type.Literal('http'), Type.Literal('socks4'), Type.Literal('socks5')],
  { ref: 'ProxyType' },
)

export type ProxyType = Static<typeof ProxyTypeSchema>

export const HostConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    bindAddress: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    port: Type.Optional(Type.Integer()),
    sslPort: Type.Optional(Type.Integer()),
    enableSsl: Type.Optional(Type.Boolean()),
    launchBrowser: Type.Optional(Type.Boolean()),
    authenticationMethod: Type.Optional(AuthenticationTypeSchema),
    authenticationRequired: Type.Optional(AuthenticationRequiredTypeSchema),
    analyticsEnabled: Type.Optional(Type.Boolean()),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    password: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    passwordConfirmation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    logLevel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    logSizeLimit: Type.Optional(Type.Integer()),
    consoleLogLevel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    branch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    apiKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sslCertPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sslCertPassword: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    urlBase: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    instanceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    applicationUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    updateAutomatically: Type.Optional(Type.Boolean()),
    updateMechanism: Type.Optional(UpdateMechanismSchema),
    updateScriptPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proxyEnabled: Type.Optional(Type.Boolean()),
    proxyType: Type.Optional(ProxyTypeSchema),
    proxyHostname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proxyPort: Type.Optional(Type.Integer()),
    proxyUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proxyPassword: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proxyBypassFilter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proxyBypassLocalAddresses: Type.Optional(Type.Boolean()),
    certificateValidation: Type.Optional(CertificateValidationTypeSchema),
    backupFolder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    backupInterval: Type.Optional(Type.Integer()),
    backupRetention: Type.Optional(Type.Integer()),
    historyCleanupDays: Type.Optional(Type.Integer()),
    trustCgnatIpAddresses: Type.Optional(Type.Boolean()),
  },
  { ref: 'HostConfigResource', additionalProperties: false },
)

export type HostConfigResource = Static<typeof HostConfigResourceSchema>

export const HostStatisticsSchema = Type.Object(
  {
    host: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    numberOfQueries: Type.Optional(Type.Integer()),
    numberOfGrabs: Type.Optional(Type.Integer()),
  },
  { ref: 'HostStatistics', additionalProperties: false },
)

export type HostStatistics = Static<typeof HostStatisticsSchema>

export const IActionResultSchema = Type.Object(
  {},
  { ref: 'IActionResult', additionalProperties: false },
)

export type IActionResult = Static<typeof IActionResultSchema>

export const IndexerBulkResourceSchema = Type.Object(
  {
    ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    applyTags: Type.Optional(ApplyTagsSchema),
    enable: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    appProfileId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    priority: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    minimumSeeders: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    seedRatio: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    seedTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    packSeedTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    preferMagnetUrl: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'IndexerBulkResource', additionalProperties: false },
)

export type IndexerBulkResource = Static<typeof IndexerBulkResourceSchema>

export const IndexerCategorySchema = Type.Cyclic(
  {
    IndexerCategorySchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        subCategories: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('IndexerCategorySchema'), { readOnly: true }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  },
  'IndexerCategorySchema',
  { ref: 'IndexerCategory' },
)

export type IndexerCategory = Static<typeof IndexerCategorySchema>

export const SearchParamSchema = Type.Literal('q', { ref: 'SearchParam' })

export type SearchParam = Static<typeof SearchParamSchema>

export const TvSearchParamSchema = Type.Union(
  [
    Type.Literal('q'),
    Type.Literal('season'),
    Type.Literal('ep'),
    Type.Literal('imdbId'),
    Type.Literal('tvdbId'),
    Type.Literal('rId'),
    Type.Literal('tvMazeId'),
    Type.Literal('traktId'),
    Type.Literal('tmdbId'),
    Type.Literal('doubanId'),
    Type.Literal('genre'),
    Type.Literal('year'),
  ],
  { ref: 'TvSearchParam' },
)

export type TvSearchParam = Static<typeof TvSearchParamSchema>

export const MovieSearchParamSchema = Type.Union(
  [
    Type.Literal('q'),
    Type.Literal('imdbId'),
    Type.Literal('tmdbId'),
    Type.Literal('imdbTitle'),
    Type.Literal('imdbYear'),
    Type.Literal('traktId'),
    Type.Literal('genre'),
    Type.Literal('doubanId'),
    Type.Literal('year'),
  ],
  { ref: 'MovieSearchParam' },
)

export type MovieSearchParam = Static<typeof MovieSearchParamSchema>

export const MusicSearchParamSchema = Type.Union(
  [
    Type.Literal('q'),
    Type.Literal('album'),
    Type.Literal('artist'),
    Type.Literal('label'),
    Type.Literal('year'),
    Type.Literal('genre'),
    Type.Literal('track'),
  ],
  { ref: 'MusicSearchParam' },
)

export type MusicSearchParam = Static<typeof MusicSearchParamSchema>

export const IndexerCapabilityResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    limitsMax: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    limitsDefault: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    categories: Type.Optional(Type.Union([Type.Array(IndexerCategorySchema), Type.Null()])),
    supportsRawSearch: Type.Optional(Type.Boolean()),
    searchParams: Type.Optional(Type.Union([Type.Array(SearchParamSchema), Type.Null()])),
    tvSearchParams: Type.Optional(Type.Union([Type.Array(TvSearchParamSchema), Type.Null()])),
    movieSearchParams: Type.Optional(Type.Union([Type.Array(MovieSearchParamSchema), Type.Null()])),
    musicSearchParams: Type.Optional(Type.Union([Type.Array(MusicSearchParamSchema), Type.Null()])),
    bookSearchParams: Type.Optional(Type.Union([Type.Array(BookSearchParamSchema), Type.Null()])),
  },
  { ref: 'IndexerCapabilityResource', additionalProperties: false },
)

export type IndexerCapabilityResource = Static<typeof IndexerCapabilityResourceSchema>

export const IndexerPrivacySchema = Type.Union(
  [Type.Literal('public'), Type.Literal('semiPrivate'), Type.Literal('private')],
  { ref: 'IndexerPrivacy' },
)

export type IndexerPrivacy = Static<typeof IndexerPrivacySchema>

export const IndexerProxyResourceSchema = Type.Cyclic(
  {
    IndexerProxyResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
        implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        configContract: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        infoLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(ProviderMessageSchema),
        tags: Type.Optional(
          Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
        ),
        presets: Type.Optional(
          Type.Union([Type.Array(Type.Ref('IndexerProxyResourceSchema')), Type.Null()]),
        ),
        link: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        onHealthIssue: Type.Optional(Type.Boolean()),
        supportsOnHealthIssue: Type.Optional(Type.Boolean()),
        includeHealthWarnings: Type.Optional(Type.Boolean()),
        testCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  'IndexerProxyResourceSchema',
  { ref: 'IndexerProxyResource' },
)

export type IndexerProxyResource = Static<typeof IndexerProxyResourceSchema>

export const IndexerStatusResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    indexerId: Type.Optional(Type.Integer()),
    disabledTill: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    mostRecentFailure: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    initialFailure: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'IndexerStatusResource', additionalProperties: false },
)

export type IndexerStatusResource = Static<typeof IndexerStatusResourceSchema>

export const IndexerResourceSchema = Type.Cyclic(
  {
    IndexerResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
        implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        configContract: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        infoLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(ProviderMessageSchema),
        tags: Type.Optional(
          Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
        ),
        presets: Type.Optional(
          Type.Union([Type.Array(Type.Ref('IndexerResourceSchema')), Type.Null()]),
        ),
        indexerUrls: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        legacyUrls: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        definitionName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        encoding: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        enable: Type.Optional(Type.Boolean()),
        redirect: Type.Optional(Type.Boolean()),
        supportsRss: Type.Optional(Type.Boolean()),
        supportsSearch: Type.Optional(Type.Boolean()),
        supportsRedirect: Type.Optional(Type.Boolean()),
        supportsPagination: Type.Optional(Type.Boolean()),
        appProfileId: Type.Optional(Type.Integer()),
        protocol: Type.Optional(DownloadProtocolSchema),
        privacy: Type.Optional(IndexerPrivacySchema),
        capabilities: Type.Optional(IndexerCapabilityResourceSchema),
        priority: Type.Optional(Type.Integer()),
        downloadClientId: Type.Optional(Type.Integer()),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        status: Type.Optional(IndexerStatusResourceSchema),
        sortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  'IndexerResourceSchema',
  { ref: 'IndexerResource' },
)

export type IndexerResource = Static<typeof IndexerResourceSchema>

export const IndexerStatisticsSchema = Type.Object(
  {
    indexerId: Type.Optional(Type.Integer()),
    indexerName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    averageResponseTime: Type.Optional(Type.Integer()),
    averageGrabResponseTime: Type.Optional(Type.Integer()),
    numberOfQueries: Type.Optional(Type.Integer()),
    numberOfGrabs: Type.Optional(Type.Integer()),
    numberOfRssQueries: Type.Optional(Type.Integer()),
    numberOfAuthQueries: Type.Optional(Type.Integer()),
    numberOfFailedQueries: Type.Optional(Type.Integer()),
    numberOfFailedGrabs: Type.Optional(Type.Integer()),
    numberOfFailedRssQueries: Type.Optional(Type.Integer()),
    numberOfFailedAuthQueries: Type.Optional(Type.Integer()),
  },
  { ref: 'IndexerStatistics', additionalProperties: false },
)

export type IndexerStatistics = Static<typeof IndexerStatisticsSchema>

export const UserAgentStatisticsSchema = Type.Object(
  {
    userAgent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    numberOfQueries: Type.Optional(Type.Integer()),
    numberOfGrabs: Type.Optional(Type.Integer()),
  },
  { ref: 'UserAgentStatistics', additionalProperties: false },
)

export type UserAgentStatistics = Static<typeof UserAgentStatisticsSchema>

export const IndexerStatsResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    indexers: Type.Optional(Type.Union([Type.Array(IndexerStatisticsSchema), Type.Null()])),
    userAgents: Type.Optional(Type.Union([Type.Array(UserAgentStatisticsSchema), Type.Null()])),
    hosts: Type.Optional(Type.Union([Type.Array(HostStatisticsSchema), Type.Null()])),
  },
  { ref: 'IndexerStatsResource', additionalProperties: false },
)

export type IndexerStatsResource = Static<typeof IndexerStatsResourceSchema>

export const LocalizationOptionSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LocalizationOption', additionalProperties: false },
)

export type LocalizationOption = Static<typeof LocalizationOptionSchema>

export const LogFileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    filename: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastWriteTime: Type.Optional(Type.String({ format: 'date-time' })),
    contentsUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LogFileResource', additionalProperties: false },
)

export type LogFileResource = Static<typeof LogFileResourceSchema>

export const LogResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    time: Type.Optional(Type.String({ format: 'date-time' })),
    exception: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    exceptionType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    level: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    logger: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    method: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LogResource', additionalProperties: false },
)

export type LogResource = Static<typeof LogResourceSchema>

export const LogResourcePagingResourceSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    pageSize: Type.Optional(Type.Integer()),
    sortKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortDirection: Type.Optional(SortDirectionSchema),
    totalRecords: Type.Optional(Type.Integer()),
    records: Type.Optional(Type.Union([Type.Array(LogResourceSchema), Type.Null()])),
  },
  { ref: 'LogResourcePagingResource', additionalProperties: false },
)

export type LogResourcePagingResource = Static<typeof LogResourcePagingResourceSchema>

export const NotificationResourceSchema = Type.Cyclic(
  {
    NotificationResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
        implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        configContract: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        infoLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(ProviderMessageSchema),
        tags: Type.Optional(
          Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
        ),
        presets: Type.Optional(
          Type.Union([Type.Array(Type.Ref('NotificationResourceSchema')), Type.Null()]),
        ),
        link: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        onGrab: Type.Optional(Type.Boolean()),
        onHealthIssue: Type.Optional(Type.Boolean()),
        onHealthRestored: Type.Optional(Type.Boolean()),
        onApplicationUpdate: Type.Optional(Type.Boolean()),
        supportsOnGrab: Type.Optional(Type.Boolean()),
        includeManualGrabs: Type.Optional(Type.Boolean()),
        supportsOnHealthIssue: Type.Optional(Type.Boolean()),
        supportsOnHealthRestored: Type.Optional(Type.Boolean()),
        includeHealthWarnings: Type.Optional(Type.Boolean()),
        supportsOnApplicationUpdate: Type.Optional(Type.Boolean()),
        testCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  'NotificationResourceSchema',
  { ref: 'NotificationResource' },
)

export type NotificationResource = Static<typeof NotificationResourceSchema>

export const PingResourceSchema = Type.Object(
  { status: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'PingResource', additionalProperties: false },
)

export type PingResource = Static<typeof PingResourceSchema>

export const ReleaseResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    guid: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    age: Type.Optional(Type.Integer()),
    ageHours: Type.Optional(Type.Number()),
    ageMinutes: Type.Optional(Type.Number()),
    size: Type.Optional(Type.Integer()),
    files: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    grabs: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    indexerId: Type.Optional(Type.Integer()),
    indexer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    imdbId: Type.Optional(Type.Integer()),
    tmdbId: Type.Optional(Type.Integer()),
    tvdbId: Type.Optional(Type.Integer()),
    tvMazeId: Type.Optional(Type.Integer()),
    publishDate: Type.Optional(Type.String({ format: 'date-time' })),
    commentUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    infoUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    posterUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    indexerFlags: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    categories: Type.Optional(Type.Union([Type.Array(IndexerCategorySchema), Type.Null()])),
    magnetUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    infoHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seeders: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    leechers: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    protocol: Type.Optional(DownloadProtocolSchema),
    fileName: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    downloadClientId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ReleaseResource', additionalProperties: false },
)

export type ReleaseResource = Static<typeof ReleaseResourceSchema>

export const RuntimeModeSchema = Type.Union(
  [Type.Literal('console'), Type.Literal('service'), Type.Literal('tray')],
  { ref: 'RuntimeMode' },
)

export type RuntimeMode = Static<typeof RuntimeModeSchema>

export const SystemResourceSchema = Type.Object(
  {
    appName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    instanceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    version: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    buildTime: Type.Optional(Type.String({ format: 'date-time' })),
    isDebug: Type.Optional(Type.Boolean()),
    isProduction: Type.Optional(Type.Boolean()),
    isAdmin: Type.Optional(Type.Boolean()),
    isUserInteractive: Type.Optional(Type.Boolean()),
    startupPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    appData: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    osName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    osVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isNetCore: Type.Optional(Type.Boolean()),
    isLinux: Type.Optional(Type.Boolean()),
    isOsx: Type.Optional(Type.Boolean()),
    isWindows: Type.Optional(Type.Boolean()),
    isDocker: Type.Optional(Type.Boolean()),
    mode: Type.Optional(RuntimeModeSchema),
    branch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    databaseType: Type.Optional(DatabaseTypeSchema),
    databaseVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authentication: Type.Optional(AuthenticationTypeSchema),
    migrationVersion: Type.Optional(Type.Integer()),
    urlBase: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    runtimeVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    runtimeName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startTime: Type.Optional(Type.String({ format: 'date-time' })),
    packageVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    packageAuthor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    packageUpdateMechanism: Type.Optional(UpdateMechanismSchema),
    packageUpdateMechanismMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SystemResource', additionalProperties: false },
)

export type SystemResource = Static<typeof SystemResourceSchema>

export const TagDetailsResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notificationIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    indexerIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    indexerProxyIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    applicationIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
  },
  { ref: 'TagDetailsResource', additionalProperties: false },
)

export type TagDetailsResource = Static<typeof TagDetailsResourceSchema>

export const TagResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TagResource', additionalProperties: false },
)

export type TagResource = Static<typeof TagResourceSchema>

export const TaskResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    taskName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    interval: Type.Optional(Type.Integer()),
    lastExecution: Type.Optional(Type.String({ format: 'date-time' })),
    lastStartTime: Type.Optional(Type.String({ format: 'date-time' })),
    nextExecution: Type.Optional(Type.String({ format: 'date-time' })),
    lastDuration: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'TaskResource', additionalProperties: false },
)

export type TaskResource = Static<typeof TaskResourceSchema>

export const UiConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    firstDayOfWeek: Type.Optional(Type.Integer()),
    calendarWeekColumnHeader: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    shortDateFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    longDateFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timeFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    showRelativeDates: Type.Optional(Type.Boolean()),
    enableColorImpairedMode: Type.Optional(Type.Boolean()),
    uiLanguage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    theme: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UiConfigResource', additionalProperties: false },
)

export type UiConfigResource = Static<typeof UiConfigResourceSchema>

export const UpdateChangesSchema = Type.Object(
  {
    new: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    fixed: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'UpdateChanges', additionalProperties: false },
)

export type UpdateChanges = Static<typeof UpdateChangesSchema>

export const UpdateResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    version: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    branch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseDate: Type.Optional(Type.String({ format: 'date-time' })),
    fileName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    installed: Type.Optional(Type.Boolean()),
    installedOn: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    installable: Type.Optional(Type.Boolean()),
    latest: Type.Optional(Type.Boolean()),
    changes: Type.Optional(UpdateChangesSchema),
    hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UpdateResource', additionalProperties: false },
)

export type UpdateResource = Static<typeof UpdateResourceSchema>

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
