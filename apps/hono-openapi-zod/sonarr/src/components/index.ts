import * as z from 'zod'

export const MonitorTypesSchema = z
  .enum([
    'unknown',
    'all',
    'future',
    'missing',
    'existing',
    'firstSeason',
    'lastSeason',
    'latestSeason',
    'pilot',
    'recent',
    'monitorSpecials',
    'unmonitorSpecials',
    'none',
    'skip',
  ])
  .meta({ ref: 'MonitorTypes' })

export type MonitorTypes = z.infer<typeof MonitorTypesSchema>

export const AddSeriesOptionsSchema = z
  .strictObject({
    ignoreEpisodesWithFiles: z.boolean().exactOptional(),
    ignoreEpisodesWithoutFiles: z.boolean().exactOptional(),
    monitor: MonitorTypesSchema.exactOptional(),
    searchForMissingEpisodes: z.boolean().exactOptional(),
    searchForCutoffUnmetEpisodes: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AddSeriesOptions' })

export type AddSeriesOptions = z.infer<typeof AddSeriesOptionsSchema>

export const AlternateTitleResourceSchema = z
  .strictObject({
    title: z.string().nullable().exactOptional(),
    seasonNumber: z.int32().nullable().exactOptional(),
    sceneSeasonNumber: z.int32().nullable().exactOptional(),
    sceneOrigin: z.string().nullable().exactOptional(),
    comment: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'AlternateTitleResource' })

export type AlternateTitleResource = z.infer<typeof AlternateTitleResourceSchema>

export const ApiInfoResourceSchema = z
  .strictObject({
    current: z.string().nullable().exactOptional(),
    deprecated: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'ApiInfoResource' })

export type ApiInfoResource = z.infer<typeof ApiInfoResourceSchema>

export const ApplyTagsSchema = z.enum(['add', 'remove', 'replace']).meta({ ref: 'ApplyTags' })

export type ApplyTags = z.infer<typeof ApplyTagsSchema>

export const AuthenticationRequiredTypeSchema = z
  .enum(['enabled', 'disabledForLocalAddresses', 'disabledForLocalhost'])
  .meta({ ref: 'AuthenticationRequiredType' })

export type AuthenticationRequiredType = z.infer<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = z
  .enum(['none', 'basic', 'forms', 'external', 'oidc'])
  .meta({ ref: 'AuthenticationType' })

export type AuthenticationType = z.infer<typeof AuthenticationTypeSchema>

export const SelectOptionSchema = z
  .strictObject({
    value: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    order: z.int32().exactOptional(),
    hint: z.string().nullable().exactOptional(),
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
    value: z.any().exactOptional(),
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

export const AutoTaggingSpecificationSchemaSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    implementation: z.string().nullable().exactOptional(),
    implementationName: z.string().nullable().exactOptional(),
    negate: z.boolean().exactOptional(),
    required: z.boolean().exactOptional(),
    fields: z.array(FieldSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'AutoTaggingSpecificationSchema' })

export type AutoTaggingSpecificationSchema = z.infer<typeof AutoTaggingSpecificationSchemaSchema>

export const AutoTaggingResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    removeTagsAutomatically: z.boolean().exactOptional(),
    tags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
    specifications: z.array(AutoTaggingSpecificationSchemaSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'AutoTaggingResource' })

export type AutoTaggingResource = z.infer<typeof AutoTaggingResourceSchema>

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

export const BlocklistBulkResourceSchema = z
  .strictObject({ ids: z.array(z.int32()).nullable().exactOptional() })
  .meta({ ref: 'BlocklistBulkResource' })

export type BlocklistBulkResource = z.infer<typeof BlocklistBulkResourceSchema>

export const LanguageSchema = z
  .strictObject({ id: z.int32().exactOptional(), name: z.string().nullable().exactOptional() })
  .meta({ ref: 'Language' })

export type Language = z.infer<typeof LanguageSchema>

export const QualitySourceSchema = z
  .enum(['unknown', 'television', 'televisionRaw', 'web', 'webRip', 'dvd', 'bluray', 'blurayRaw'])
  .meta({ ref: 'QualitySource' })

export type QualitySource = z.infer<typeof QualitySourceSchema>

export const QualitySchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    source: QualitySourceSchema.exactOptional(),
    resolution: z.int32().exactOptional(),
  })
  .meta({ ref: 'Quality' })

export type Quality = z.infer<typeof QualitySchema>

export const RevisionSchema = z
  .strictObject({
    version: z.int32().exactOptional(),
    real: z.int32().exactOptional(),
    isRepack: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Revision' })

export type Revision = z.infer<typeof RevisionSchema>

export const QualityModelSchema = z
  .strictObject({
    quality: QualitySchema.exactOptional(),
    revision: RevisionSchema.exactOptional(),
  })
  .meta({ ref: 'QualityModel' })

export type QualityModel = z.infer<typeof QualityModelSchema>

type CustomFormatSpecificationSchemaType = {
  id?: number
  name?: string | null
  implementation?: string | null
  implementationName?: string | null
  infoLink?: string | null
  negate?: boolean
  required?: boolean
  fields?: z.infer<typeof FieldSchema>[] | null
  presets?: CustomFormatSpecificationSchemaType[] | null
}

export const CustomFormatSpecificationSchemaSchema: z.ZodType<CustomFormatSpecificationSchemaType> =
  z
    .strictObject({
      id: z.int32().exactOptional(),
      name: z.string().nullable().exactOptional(),
      implementation: z.string().nullable().exactOptional(),
      implementationName: z.string().nullable().exactOptional(),
      infoLink: z.string().nullable().exactOptional(),
      negate: z.boolean().exactOptional(),
      required: z.boolean().exactOptional(),
      fields: z.array(FieldSchema).nullable().exactOptional(),
      presets: z
        .array(z.lazy(() => CustomFormatSpecificationSchemaSchema))
        .nullable()
        .exactOptional(),
    })
    .meta({ ref: 'CustomFormatSpecificationSchema' })

export type CustomFormatSpecificationSchema = z.infer<typeof CustomFormatSpecificationSchemaSchema>

export const CustomFormatResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    includeCustomFormatWhenRenaming: z.boolean().nullable().exactOptional(),
    specifications: z.array(CustomFormatSpecificationSchemaSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'CustomFormatResource' })

export type CustomFormatResource = z.infer<typeof CustomFormatResourceSchema>

export const DownloadProtocolSchema = z
  .enum(['unknown', 'usenet', 'torrent'])
  .meta({ ref: 'DownloadProtocol' })

export type DownloadProtocol = z.infer<typeof DownloadProtocolSchema>

export const SeriesStatusTypeSchema = z
  .enum(['continuing', 'ended', 'upcoming', 'deleted'])
  .meta({ ref: 'SeriesStatusType' })

export type SeriesStatusType = z.infer<typeof SeriesStatusTypeSchema>

export const MediaCoverTypesSchema = z
  .enum(['unknown', 'poster', 'banner', 'fanart', 'screenshot', 'headshot', 'clearlogo'])
  .meta({ ref: 'MediaCoverTypes' })

export type MediaCoverTypes = z.infer<typeof MediaCoverTypesSchema>

export const MediaCoverSchema = z
  .strictObject({
    coverType: MediaCoverTypesSchema.exactOptional(),
    url: z.string().nullable().exactOptional(),
    remoteUrl: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'MediaCover' })

export type MediaCover = z.infer<typeof MediaCoverSchema>

export const SeasonStatisticsResourceSchema = z
  .strictObject({
    nextAiring: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    previousAiring: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    episodeFileCount: z.int32().exactOptional(),
    episodeCount: z.int32().exactOptional(),
    totalEpisodeCount: z.int32().exactOptional(),
    sizeOnDisk: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    releaseGroups: z.array(z.string()).nullable().exactOptional(),
    percentOfEpisodes: z.number().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'SeasonStatisticsResource' })

export type SeasonStatisticsResource = z.infer<typeof SeasonStatisticsResourceSchema>

export const SeasonResourceSchema = z
  .strictObject({
    seasonNumber: z.int32().exactOptional(),
    monitored: z.boolean().exactOptional(),
    title: z.string().nullable().exactOptional(),
    statistics: SeasonStatisticsResourceSchema.exactOptional(),
    images: z.array(MediaCoverSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'SeasonResource' })

export type SeasonResource = z.infer<typeof SeasonResourceSchema>

export const SeasonTypeResourceSchema = z
  .strictObject({
    name: z.string().nullable().exactOptional(),
    type: z.string().nullable().exactOptional(),
    seasonNumbers: z.array(z.int32()).nullable().exactOptional(),
    episodeCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'SeasonTypeResource' })

export type SeasonTypeResource = z.infer<typeof SeasonTypeResourceSchema>

export const SeriesTranslationResourceSchema = z
  .strictObject({
    language: LanguageSchema.exactOptional(),
    title: z.string().nullable().exactOptional(),
    overview: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'SeriesTranslationResource' })

export type SeriesTranslationResource = z.infer<typeof SeriesTranslationResourceSchema>

export const NewItemMonitorTypesSchema = z
  .enum(['all', 'none'])
  .meta({ ref: 'NewItemMonitorTypes' })

export type NewItemMonitorTypes = z.infer<typeof NewItemMonitorTypesSchema>

export const SeriesTypesSchema = z.enum(['standard', 'daily', 'anime']).meta({ ref: 'SeriesTypes' })

export type SeriesTypes = z.infer<typeof SeriesTypesSchema>

export const SeriesFolderResourceSchema = z
  .strictObject({
    language: LanguageSchema.exactOptional(),
    folder: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'SeriesFolderResource' })

export type SeriesFolderResource = z.infer<typeof SeriesFolderResourceSchema>

export const RatingsSchema = z
  .strictObject({ votes: z.int32().exactOptional(), value: z.number().exactOptional() })
  .meta({ ref: 'Ratings' })

export type Ratings = z.infer<typeof RatingsSchema>

export const SeriesStatisticsResourceSchema = z
  .strictObject({
    seasonCount: z.int32().exactOptional(),
    episodeFileCount: z.int32().exactOptional(),
    episodeCount: z.int32().exactOptional(),
    totalEpisodeCount: z.int32().exactOptional(),
    sizeOnDisk: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    releaseGroups: z.array(z.string()).nullable().exactOptional(),
    percentOfEpisodes: z.number().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'SeriesStatisticsResource' })

export type SeriesStatisticsResource = z.infer<typeof SeriesStatisticsResourceSchema>

export const SeriesResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    title: z.string().nullable().exactOptional(),
    alternateTitles: z.array(AlternateTitleResourceSchema).nullable().exactOptional(),
    sortTitle: z.string().nullable().exactOptional(),
    status: SeriesStatusTypeSchema.exactOptional(),
    ended: z.boolean().meta({ readOnly: true }).exactOptional(),
    profileName: z.string().nullable().exactOptional(),
    overview: z.string().nullable().exactOptional(),
    nextAiring: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    previousAiring: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    network: z.string().nullable().exactOptional(),
    airTime: z.string().nullable().exactOptional(),
    images: z.array(MediaCoverSchema).nullable().exactOptional(),
    language: LanguageSchema.exactOptional(),
    originalLanguage: LanguageSchema.exactOptional(),
    remotePoster: z.string().nullable().exactOptional(),
    seasonType: z.string().nullable().exactOptional(),
    seasons: z.array(SeasonResourceSchema).nullable().exactOptional(),
    seasonTypes: z.array(SeasonTypeResourceSchema).nullable().exactOptional(),
    translations: z.array(SeriesTranslationResourceSchema).nullable().exactOptional(),
    year: z.int32().exactOptional(),
    path: z.string().nullable().exactOptional(),
    pendingPath: z.string().nullable().exactOptional(),
    qualityProfileId: z.int32().exactOptional(),
    seasonFolder: z.boolean().exactOptional(),
    monitored: z.boolean().exactOptional(),
    monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
    useSceneNumbering: z.boolean().exactOptional(),
    runtime: z.int32().exactOptional(),
    tvdbId: z.int32().exactOptional(),
    tvRageId: z.int32().exactOptional(),
    tvMazeId: z.int32().exactOptional(),
    tmdbId: z.int32().exactOptional(),
    firstAired: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    lastAired: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    seriesType: SeriesTypesSchema.exactOptional(),
    cleanTitle: z.string().nullable().exactOptional(),
    originalTitle: z.string().nullable().exactOptional(),
    cleanOriginalTitle: z.string().nullable().exactOptional(),
    imdbId: z.string().nullable().exactOptional(),
    titleSlug: z.string().nullable().exactOptional(),
    rootFolderPath: z.string().nullable().exactOptional(),
    folder: z.string().nullable().exactOptional(),
    folders: z.array(SeriesFolderResourceSchema).nullable().exactOptional(),
    certification: z.string().nullable().exactOptional(),
    genres: z.array(z.string()).nullable().exactOptional(),
    tags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
    added: z.iso.datetime({ offset: true }).exactOptional(),
    addOptions: AddSeriesOptionsSchema.exactOptional(),
    ratings: RatingsSchema.exactOptional(),
    statistics: SeriesStatisticsResourceSchema.exactOptional(),
    episodesChanged: z.boolean().nullable().exactOptional(),
    languageProfileId: z.int32().meta({ deprecated: true, readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'SeriesResource' })

export type SeriesResource = z.infer<typeof SeriesResourceSchema>

export const BlocklistResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    seriesId: z.int32().exactOptional(),
    episodeIds: z.array(z.int32()).nullable().exactOptional(),
    sourceTitle: z.string().nullable().exactOptional(),
    languages: z.array(LanguageSchema).nullable().exactOptional(),
    quality: QualityModelSchema.exactOptional(),
    customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
    date: z.iso.datetime({ offset: true }).exactOptional(),
    protocol: DownloadProtocolSchema.exactOptional(),
    indexer: z.string().nullable().exactOptional(),
    message: z.string().nullable().exactOptional(),
    series: SeriesResourceSchema.exactOptional(),
  })
  .meta({ ref: 'BlocklistResource' })

export type BlocklistResource = z.infer<typeof BlocklistResourceSchema>

export const SortDirectionSchema = z
  .enum(['default', 'ascending', 'descending'])
  .meta({ ref: 'SortDirection' })

export type SortDirection = z.infer<typeof SortDirectionSchema>

export const BlocklistResourcePagingResourceSchema = z
  .strictObject({
    page: z.int32().exactOptional(),
    pageSize: z.int32().exactOptional(),
    sortKey: z.string().nullable().exactOptional(),
    sortDirection: SortDirectionSchema.exactOptional(),
    totalRecords: z.int32().exactOptional(),
    records: z.array(BlocklistResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'BlocklistResourcePagingResource' })

export type BlocklistResourcePagingResource = z.infer<typeof BlocklistResourcePagingResourceSchema>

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
    isLongRunning: z.boolean().meta({ readOnly: true }).exactOptional(),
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

export const CommandResultSchema = z
  .enum(['unknown', 'successful', 'unsuccessful', 'indeterminate'])
  .meta({ ref: 'CommandResult' })

export type CommandResult = z.infer<typeof CommandResultSchema>

export const CommandResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    commandName: z.string().nullable().exactOptional(),
    message: z.string().nullable().exactOptional(),
    body: CommandSchema.exactOptional(),
    priority: CommandPrioritySchema.exactOptional(),
    status: CommandStatusSchema.exactOptional(),
    result: CommandResultSchema.exactOptional(),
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

export const CustomFormatBulkResourceSchema = z
  .strictObject({
    ids: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
    includeCustomFormatWhenRenaming: z.boolean().nullable().exactOptional(),
  })
  .meta({ ref: 'CustomFormatBulkResource' })

export type CustomFormatBulkResource = z.infer<typeof CustomFormatBulkResourceSchema>

export const DatabaseTypeSchema = z.enum(['sqLite', 'postgreSQL']).meta({ ref: 'DatabaseType' })

export type DatabaseType = z.infer<typeof DatabaseTypeSchema>

export const DelayProfileResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    enableUsenet: z.boolean().exactOptional(),
    enableTorrent: z.boolean().exactOptional(),
    preferredProtocol: DownloadProtocolSchema.exactOptional(),
    usenetDelay: z.int32().exactOptional(),
    torrentDelay: z.int32().exactOptional(),
    bypassIfHighestQuality: z.boolean().exactOptional(),
    bypassIfAboveCustomFormatScore: z.boolean().exactOptional(),
    minimumCustomFormatScore: z.int32().exactOptional(),
    order: z.int32().exactOptional(),
    tags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
  })
  .meta({ ref: 'DelayProfileResource' })

export type DelayProfileResource = z.infer<typeof DelayProfileResourceSchema>

export const DiskSpaceResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    path: z.string().nullable().exactOptional(),
    label: z.string().nullable().exactOptional(),
    freeSpace: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totalSpace: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'DiskSpaceResource' })

export type DiskSpaceResource = z.infer<typeof DiskSpaceResourceSchema>

export const DownloadClientBulkResourceSchema = z
  .strictObject({
    ids: z.array(z.int32()).nullable().exactOptional(),
    tags: z.array(z.int32()).nullable().exactOptional(),
    applyTags: ApplyTagsSchema.exactOptional(),
    enable: z.boolean().nullable().exactOptional(),
    priority: z.int32().nullable().exactOptional(),
    removeCompletedDownloads: z.boolean().nullable().exactOptional(),
    removeFailedDownloads: z.boolean().nullable().exactOptional(),
  })
  .meta({ ref: 'DownloadClientBulkResource' })

export type DownloadClientBulkResource = z.infer<typeof DownloadClientBulkResourceSchema>

export const DownloadClientConfigResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    downloadClientWorkingFolders: z.string().nullable().exactOptional(),
    enableCompletedDownloadHandling: z.boolean().exactOptional(),
    autoRedownloadFailed: z.boolean().exactOptional(),
    autoRedownloadFailedFromInteractiveSearch: z.boolean().exactOptional(),
  })
  .meta({ ref: 'DownloadClientConfigResource' })

export type DownloadClientConfigResource = z.infer<typeof DownloadClientConfigResourceSchema>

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
  removeCompletedDownloads?: boolean
  removeFailedDownloads?: boolean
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
    removeCompletedDownloads: z.boolean().exactOptional(),
    removeFailedDownloads: z.boolean().exactOptional(),
  })
  .meta({ ref: 'DownloadClientResource' })

export type DownloadClientResource = z.infer<typeof DownloadClientResourceSchema>

export const EpisodeFileListResourceSchema = z
  .strictObject({
    episodeFileIds: z.array(z.int32()).nullable().exactOptional(),
    languages: z.array(LanguageSchema).nullable().exactOptional(),
    quality: QualityModelSchema.exactOptional(),
    sceneName: z.string().nullable().exactOptional(),
    releaseGroup: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'EpisodeFileListResource' })

export type EpisodeFileListResource = z.infer<typeof EpisodeFileListResourceSchema>

export const ReleaseTypeSchema = z
  .enum(['unknown', 'singleEpisode', 'multiEpisode', 'seasonPack', 'multiSeasonPack'])
  .meta({ ref: 'ReleaseType' })

export type ReleaseType = z.infer<typeof ReleaseTypeSchema>

export const MediaInfoResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    audioBitrate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    audioChannels: z.number().exactOptional(),
    audioCodec: z.string().nullable().exactOptional(),
    audioLanguages: z.string().nullable().exactOptional(),
    audioStreamCount: z.int32().exactOptional(),
    videoBitDepth: z.int32().exactOptional(),
    videoBitrate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    videoCodec: z.string().nullable().exactOptional(),
    videoFps: z.number().exactOptional(),
    videoDynamicRange: z.string().nullable().exactOptional(),
    videoDynamicRangeType: z.string().nullable().exactOptional(),
    resolution: z.string().nullable().exactOptional(),
    runTime: z.string().nullable().exactOptional(),
    scanType: z.string().nullable().exactOptional(),
    subtitles: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'MediaInfoResource' })

export type MediaInfoResource = z.infer<typeof MediaInfoResourceSchema>

export const EpisodeFileResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    seriesId: z.int32().exactOptional(),
    seasonNumber: z.int32().exactOptional(),
    relativePath: z.string().nullable().exactOptional(),
    path: z.string().nullable().exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    dateAdded: z.iso.datetime({ offset: true }).exactOptional(),
    sceneName: z.string().nullable().exactOptional(),
    releaseGroup: z.string().nullable().exactOptional(),
    languages: z.array(LanguageSchema).nullable().exactOptional(),
    quality: QualityModelSchema.exactOptional(),
    customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
    customFormatScore: z.int32().exactOptional(),
    indexerFlags: z.int32().nullable().exactOptional(),
    releaseType: ReleaseTypeSchema.exactOptional(),
    mediaInfo: MediaInfoResourceSchema.exactOptional(),
    qualityCutoffNotMet: z.boolean().exactOptional(),
  })
  .meta({ ref: 'EpisodeFileResource' })

export type EpisodeFileResource = z.infer<typeof EpisodeFileResourceSchema>

export const EpisodeHistoryEventTypeSchema = z
  .enum([
    'unknown',
    'grabbed',
    'seriesFolderImported',
    'downloadFolderImported',
    'downloadFailed',
    'episodeFileDeleted',
    'episodeFileRenamed',
    'downloadIgnored',
  ])
  .meta({ ref: 'EpisodeHistoryEventType' })

export type EpisodeHistoryEventType = z.infer<typeof EpisodeHistoryEventTypeSchema>

export const EpisodeResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    seriesId: z.int32().exactOptional(),
    tvdbId: z.int32().exactOptional(),
    episodeFileId: z.int32().exactOptional(),
    seasonNumber: z.int32().exactOptional(),
    episodeNumber: z.int32().exactOptional(),
    title: z.string().nullable().exactOptional(),
    airDate: z.string().nullable().exactOptional(),
    airDateUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    lastSearchTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    runtime: z.int32().exactOptional(),
    finaleType: z.string().nullable().exactOptional(),
    overview: z.string().nullable().exactOptional(),
    episodeFile: EpisodeFileResourceSchema.exactOptional(),
    hasFile: z.boolean().exactOptional(),
    monitored: z.boolean().exactOptional(),
    absoluteEpisodeNumber: z.int32().nullable().exactOptional(),
    sceneAbsoluteEpisodeNumber: z.int32().nullable().exactOptional(),
    sceneEpisodeNumber: z.int32().nullable().exactOptional(),
    sceneSeasonNumber: z.int32().nullable().exactOptional(),
    unverifiedSceneNumbering: z.boolean().exactOptional(),
    series: SeriesResourceSchema.exactOptional(),
    images: z.array(MediaCoverSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'EpisodeResource' })

export type EpisodeResource = z.infer<typeof EpisodeResourceSchema>

export const EpisodeResourcePagingResourceSchema = z
  .strictObject({
    page: z.int32().exactOptional(),
    pageSize: z.int32().exactOptional(),
    sortKey: z.string().nullable().exactOptional(),
    sortDirection: SortDirectionSchema.exactOptional(),
    totalRecords: z.int32().exactOptional(),
    records: z.array(EpisodeResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'EpisodeResourcePagingResource' })

export type EpisodeResourcePagingResource = z.infer<typeof EpisodeResourcePagingResourceSchema>

export const EpisodeTitleRequiredTypeSchema = z
  .enum(['always', 'bulkSeasonReleases', 'never'])
  .meta({ ref: 'EpisodeTitleRequiredType' })

export type EpisodeTitleRequiredType = z.infer<typeof EpisodeTitleRequiredTypeSchema>

export const EpisodesMonitoredResourceSchema = z
  .strictObject({
    episodeIds: z.array(z.int32()).nullable().exactOptional(),
    monitored: z.boolean().exactOptional(),
  })
  .meta({ ref: 'EpisodesMonitoredResource' })

export type EpisodesMonitoredResource = z.infer<typeof EpisodesMonitoredResourceSchema>

export const FileDateTypeSchema = z
  .enum(['none', 'localAirDate', 'utcAirDate'])
  .meta({ ref: 'FileDateType' })

export type FileDateType = z.infer<typeof FileDateTypeSchema>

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

export const HistoryResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    episodeId: z.int32().exactOptional(),
    seriesId: z.int32().exactOptional(),
    sourceTitle: z.string().nullable().exactOptional(),
    languages: z.array(LanguageSchema).nullable().exactOptional(),
    quality: QualityModelSchema.exactOptional(),
    customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
    customFormatScore: z.int32().exactOptional(),
    qualityCutoffNotMet: z.boolean().exactOptional(),
    date: z.iso.datetime({ offset: true }).exactOptional(),
    downloadId: z.string().nullable().exactOptional(),
    eventType: EpisodeHistoryEventTypeSchema.exactOptional(),
    data: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
    episode: EpisodeResourceSchema.exactOptional(),
    series: SeriesResourceSchema.exactOptional(),
  })
  .meta({ ref: 'HistoryResource' })

export type HistoryResource = z.infer<typeof HistoryResourceSchema>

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
    allowedHosts: z.string().nullable().exactOptional(),
    analyticsEnabled: z.boolean().exactOptional(),
    username: z.string().nullable().exactOptional(),
    password: z.string().nullable().exactOptional(),
    passwordConfirmation: z.string().nullable().exactOptional(),
    oidcAuthority: z.string().nullable().exactOptional(),
    oidcClientId: z.string().nullable().exactOptional(),
    oidcClientSecret: z.string().nullable().exactOptional(),
    oidcUserIdentifier: z.string().nullable().exactOptional(),
    oidcScopes: z.string().nullable().exactOptional(),
    logLevel: z.string().nullable().exactOptional(),
    logSizeLimit: z.int32().exactOptional(),
    consoleLogLevel: z.string().nullable().exactOptional(),
    branch: z.string().nullable().exactOptional(),
    apiKey: z.string().nullable().exactOptional(),
    sslCertPath: z.string().nullable().exactOptional(),
    sslKeyPath: z.string().nullable().exactOptional(),
    sslCertPassword: z.string().nullable().exactOptional(),
    urlBase: z.string().nullable().exactOptional(),
    trustedNetworks: z.string().nullable().exactOptional(),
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
    trustCgnatIpAddresses: z.boolean().exactOptional(),
  })
  .meta({ ref: 'HostConfigResource' })

export type HostConfigResource = z.infer<typeof HostConfigResourceSchema>

export const TagExistingTypeSchema = z
  .enum(['none', 'add', 'sync'])
  .meta({ ref: 'TagExistingType' })

export type TagExistingType = z.infer<typeof TagExistingTypeSchema>

export const ImportListBulkResourceSchema = z
  .strictObject({
    ids: z.array(z.int32()).nullable().exactOptional(),
    tags: z.array(z.int32()).nullable().exactOptional(),
    applyTags: ApplyTagsSchema.exactOptional(),
    enableAutomaticAdd: z.boolean().nullable().exactOptional(),
    rootFolderPath: z.string().nullable().exactOptional(),
    qualityProfileId: z.int32().nullable().exactOptional(),
    tagExisting: TagExistingTypeSchema.exactOptional(),
  })
  .meta({ ref: 'ImportListBulkResource' })

export type ImportListBulkResource = z.infer<typeof ImportListBulkResourceSchema>

export const ListSyncLevelTypeSchema = z
  .enum(['disabled', 'logOnly', 'keepAndUnmonitor', 'keepAndTag'])
  .meta({ ref: 'ListSyncLevelType' })

export type ListSyncLevelType = z.infer<typeof ListSyncLevelTypeSchema>

export const ImportListConfigResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    listSyncLevel: ListSyncLevelTypeSchema.exactOptional(),
    listSyncTag: z.int32().exactOptional(),
  })
  .meta({ ref: 'ImportListConfigResource' })

export type ImportListConfigResource = z.infer<typeof ImportListConfigResourceSchema>

export const ImportListExclusionBulkResourceSchema = z
  .strictObject({
    ids: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
  })
  .meta({ ref: 'ImportListExclusionBulkResource' })

export type ImportListExclusionBulkResource = z.infer<typeof ImportListExclusionBulkResourceSchema>

export const ImportListExclusionResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    tvdbId: z.int32().exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ImportListExclusionResource' })

export type ImportListExclusionResource = z.infer<typeof ImportListExclusionResourceSchema>

export const ImportListExclusionResourcePagingResourceSchema = z
  .strictObject({
    page: z.int32().exactOptional(),
    pageSize: z.int32().exactOptional(),
    sortKey: z.string().nullable().exactOptional(),
    sortDirection: SortDirectionSchema.exactOptional(),
    totalRecords: z.int32().exactOptional(),
    records: z.array(ImportListExclusionResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'ImportListExclusionResourcePagingResource' })

export type ImportListExclusionResourcePagingResource = z.infer<
  typeof ImportListExclusionResourcePagingResourceSchema
>

export const ImportListTypeSchema = z
  .enum(['program', 'plex', 'trakt', 'simkl', 'tmdb', 'other', 'advanced'])
  .meta({ ref: 'ImportListType' })

export type ImportListType = z.infer<typeof ImportListTypeSchema>

type ImportListResourceType = {
  id?: number
  name?: string | null
  fields?: z.infer<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: z.infer<typeof ProviderMessageSchema>
  tags?: number[] | null
  presets?: ImportListResourceType[] | null
  enableAutomaticAdd?: boolean
  searchForMissingEpisodes?: boolean
  shouldMonitor?: z.infer<typeof MonitorTypesSchema>
  monitorNewItems?: z.infer<typeof NewItemMonitorTypesSchema>
  rootFolderPath?: string | null
  qualityProfileId?: number
  seriesType?: z.infer<typeof SeriesTypesSchema>
  language?: z.infer<typeof LanguageSchema>
  seasonFolder?: boolean
  listType?: z.infer<typeof ImportListTypeSchema>
  listOrder?: number
  minRefreshInterval?: string
  tagExisting?: z.infer<typeof TagExistingTypeSchema>
}

export const ImportListResourceSchema: z.ZodType<ImportListResourceType> = z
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
      .array(z.lazy(() => ImportListResourceSchema))
      .nullable()
      .exactOptional(),
    enableAutomaticAdd: z.boolean().exactOptional(),
    searchForMissingEpisodes: z.boolean().exactOptional(),
    shouldMonitor: MonitorTypesSchema.exactOptional(),
    monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
    rootFolderPath: z.string().nullable().exactOptional(),
    qualityProfileId: z.int32().exactOptional(),
    seriesType: SeriesTypesSchema.exactOptional(),
    language: LanguageSchema.exactOptional(),
    seasonFolder: z.boolean().exactOptional(),
    listType: ImportListTypeSchema.exactOptional(),
    listOrder: z.int32().exactOptional(),
    minRefreshInterval: z.string().exactOptional(),
    tagExisting: TagExistingTypeSchema.exactOptional(),
  })
  .meta({ ref: 'ImportListResource' })

export type ImportListResource = z.infer<typeof ImportListResourceSchema>

export const RejectionTypeSchema = z.enum(['permanent', 'temporary']).meta({ ref: 'RejectionType' })

export type RejectionType = z.infer<typeof RejectionTypeSchema>

export const ImportRejectionResourceSchema = z
  .strictObject({
    reason: z.string().nullable().exactOptional(),
    type: RejectionTypeSchema.exactOptional(),
  })
  .meta({ ref: 'ImportRejectionResource' })

export type ImportRejectionResource = z.infer<typeof ImportRejectionResourceSchema>

export const IndexerBulkResourceSchema = z
  .strictObject({
    ids: z.array(z.int32()).nullable().exactOptional(),
    tags: z.array(z.int32()).nullable().exactOptional(),
    applyTags: ApplyTagsSchema.exactOptional(),
    enableRss: z.boolean().nullable().exactOptional(),
    enableAutomaticSearch: z.boolean().nullable().exactOptional(),
    enableInteractiveSearch: z.boolean().nullable().exactOptional(),
    priority: z.int32().nullable().exactOptional(),
    seasonSearchMaximumSingleEpisodeAge: z.int32().nullable().exactOptional(),
  })
  .meta({ ref: 'IndexerBulkResource' })

export type IndexerBulkResource = z.infer<typeof IndexerBulkResourceSchema>

export const IndexerConfigResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    minimumAge: z.int32().exactOptional(),
    retention: z.int32().exactOptional(),
    maximumSize: z.int32().exactOptional(),
    rssSyncInterval: z.int32().exactOptional(),
  })
  .meta({ ref: 'IndexerConfigResource' })

export type IndexerConfigResource = z.infer<typeof IndexerConfigResourceSchema>

export const IndexerFlagResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    nameLower: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'IndexerFlagResource' })

export type IndexerFlagResource = z.infer<typeof IndexerFlagResourceSchema>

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
  enableRss?: boolean
  enableAutomaticSearch?: boolean
  enableInteractiveSearch?: boolean
  supportsRss?: boolean
  supportsSearch?: boolean
  protocol?: z.infer<typeof DownloadProtocolSchema>
  priority?: number
  seasonSearchMaximumSingleEpisodeAge?: number
  downloadClientId?: number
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
    enableRss: z.boolean().exactOptional(),
    enableAutomaticSearch: z.boolean().exactOptional(),
    enableInteractiveSearch: z.boolean().exactOptional(),
    supportsRss: z.boolean().exactOptional(),
    supportsSearch: z.boolean().exactOptional(),
    protocol: DownloadProtocolSchema.exactOptional(),
    priority: z.int32().exactOptional(),
    seasonSearchMaximumSingleEpisodeAge: z.int32().exactOptional(),
    downloadClientId: z.int32().exactOptional(),
  })
  .meta({ ref: 'IndexerResource' })

export type IndexerResource = z.infer<typeof IndexerResourceSchema>

export const LanguageProfileItemResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    language: LanguageSchema.exactOptional(),
    allowed: z.boolean().exactOptional(),
  })
  .meta({ ref: 'LanguageProfileItemResource' })

export type LanguageProfileItemResource = z.infer<typeof LanguageProfileItemResourceSchema>

export const LanguageProfileResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    upgradeAllowed: z.boolean().exactOptional(),
    cutoff: LanguageSchema.exactOptional(),
    languages: z.array(LanguageProfileItemResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'LanguageProfileResource' })

export type LanguageProfileResource = z.infer<typeof LanguageProfileResourceSchema>

export const LanguageResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    nameLower: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'LanguageResource' })

export type LanguageResource = z.infer<typeof LanguageResourceSchema>

export const LocalizationLanguageResourceSchema = z
  .strictObject({ identifier: z.string().nullable().exactOptional() })
  .meta({ ref: 'LocalizationLanguageResource' })

export type LocalizationLanguageResource = z.infer<typeof LocalizationLanguageResourceSchema>

export const LocalizationResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    strings: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
  })
  .meta({ ref: 'LocalizationResource' })

export type LocalizationResource = z.infer<typeof LocalizationResourceSchema>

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

export const ManualImportReprocessResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    path: z.string().nullable().exactOptional(),
    seriesId: z.int32().exactOptional(),
    seasonNumber: z.int32().nullable().exactOptional(),
    episodes: z.array(EpisodeResourceSchema).nullable().exactOptional(),
    episodeIds: z.array(z.int32()).nullable().exactOptional(),
    quality: QualityModelSchema.exactOptional(),
    languages: z.array(LanguageSchema).nullable().exactOptional(),
    releaseGroup: z.string().nullable().exactOptional(),
    downloadId: z.string().nullable().exactOptional(),
    customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
    customFormatScore: z.int32().exactOptional(),
    indexerFlags: z.int32().exactOptional(),
    releaseType: ReleaseTypeSchema.exactOptional(),
    rejections: z.array(ImportRejectionResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'ManualImportReprocessResource' })

export type ManualImportReprocessResource = z.infer<typeof ManualImportReprocessResourceSchema>

export const ManualImportResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    path: z.string().nullable().exactOptional(),
    relativePath: z.string().nullable().exactOptional(),
    folderName: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    series: SeriesResourceSchema.exactOptional(),
    seasonNumber: z.int32().nullable().exactOptional(),
    episodes: z.array(EpisodeResourceSchema).nullable().exactOptional(),
    episodeFileId: z.int32().nullable().exactOptional(),
    releaseGroup: z.string().nullable().exactOptional(),
    quality: QualityModelSchema.exactOptional(),
    languages: z.array(LanguageSchema).nullable().exactOptional(),
    qualityWeight: z.int32().exactOptional(),
    downloadId: z.string().nullable().exactOptional(),
    customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
    customFormatScore: z.int32().exactOptional(),
    indexerFlags: z.int32().exactOptional(),
    releaseType: ReleaseTypeSchema.exactOptional(),
    rejections: z.array(ImportRejectionResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'ManualImportResource' })

export type ManualImportResource = z.infer<typeof ManualImportResourceSchema>

export const ProperDownloadTypesSchema = z
  .enum(['preferAndUpgrade', 'doNotUpgrade', 'doNotPrefer'])
  .meta({ ref: 'ProperDownloadTypes' })

export type ProperDownloadTypes = z.infer<typeof ProperDownloadTypesSchema>

export const RescanAfterRefreshTypeSchema = z
  .enum(['always', 'afterManual', 'never'])
  .meta({ ref: 'RescanAfterRefreshType' })

export type RescanAfterRefreshType = z.infer<typeof RescanAfterRefreshTypeSchema>

export const SeasonPackUpgradeTypeSchema = z
  .enum(['all', 'threshold', 'any'])
  .meta({ ref: 'SeasonPackUpgradeType' })

export type SeasonPackUpgradeType = z.infer<typeof SeasonPackUpgradeTypeSchema>

export const MediaManagementConfigResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    autoUnmonitorPreviouslyDownloadedEpisodes: z.boolean().exactOptional(),
    recycleBin: z.string().nullable().exactOptional(),
    recycleBinCleanupDays: z.int32().exactOptional(),
    downloadPropersAndRepacks: ProperDownloadTypesSchema.exactOptional(),
    createEmptySeriesFolders: z.boolean().exactOptional(),
    deleteEmptyFolders: z.boolean().exactOptional(),
    fileDate: FileDateTypeSchema.exactOptional(),
    rescanAfterRefresh: RescanAfterRefreshTypeSchema.exactOptional(),
    setPermissionsLinux: z.boolean().exactOptional(),
    chmodFolder: z.string().nullable().exactOptional(),
    chownGroup: z.string().nullable().exactOptional(),
    episodeTitleRequired: EpisodeTitleRequiredTypeSchema.exactOptional(),
    skipFreeSpaceCheckWhenGrabbing: z.boolean().exactOptional(),
    skipFreeSpaceCheckWhenImporting: z.boolean().exactOptional(),
    minimumFreeSpaceWhenImporting: z.int32().exactOptional(),
    copyUsingHardlinks: z.boolean().exactOptional(),
    useScriptImport: z.boolean().exactOptional(),
    scriptImportPath: z.string().nullable().exactOptional(),
    importExtraFiles: z.boolean().exactOptional(),
    extraFileExtensions: z.string().nullable().exactOptional(),
    enableMediaInfo: z.boolean().exactOptional(),
    userRejectedExtensions: z.string().nullable().exactOptional(),
    seasonPackUpgrade: SeasonPackUpgradeTypeSchema.exactOptional(),
    seasonPackUpgradeThreshold: z.number().exactOptional(),
  })
  .meta({ ref: 'MediaManagementConfigResource' })

export type MediaManagementConfigResource = z.infer<typeof MediaManagementConfigResourceSchema>

type MetadataResourceType = {
  id?: number
  name?: string | null
  fields?: z.infer<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: z.infer<typeof ProviderMessageSchema>
  tags?: number[] | null
  presets?: MetadataResourceType[] | null
  enable?: boolean
}

export const MetadataResourceSchema: z.ZodType<MetadataResourceType> = z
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
      .array(z.lazy(() => MetadataResourceSchema))
      .nullable()
      .exactOptional(),
    enable: z.boolean().exactOptional(),
  })
  .meta({ ref: 'MetadataResource' })

export type MetadataResource = z.infer<typeof MetadataResourceSchema>

export const MonitoringOptionsSchema = z
  .strictObject({
    ignoreEpisodesWithFiles: z.boolean().exactOptional(),
    ignoreEpisodesWithoutFiles: z.boolean().exactOptional(),
    monitor: MonitorTypesSchema.exactOptional(),
  })
  .meta({ ref: 'MonitoringOptions' })

export type MonitoringOptions = z.infer<typeof MonitoringOptionsSchema>

export const NamingConfigResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    renameEpisodes: z.boolean().exactOptional(),
    replaceIllegalCharacters: z.boolean().exactOptional(),
    colonReplacementFormat: z.int32().exactOptional(),
    customColonReplacementFormat: z.string().nullable().exactOptional(),
    multiEpisodeStyle: z.int32().exactOptional(),
    standardEpisodeFormat: z.string().nullable().exactOptional(),
    dailyEpisodeFormat: z.string().nullable().exactOptional(),
    animeEpisodeFormat: z.string().nullable().exactOptional(),
    seriesFolderFormat: z.string().nullable().exactOptional(),
    seasonFolderFormat: z.string().nullable().exactOptional(),
    specialsFolderFormat: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'NamingConfigResource' })

export type NamingConfigResource = z.infer<typeof NamingConfigResourceSchema>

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
  onDownload?: boolean
  onUpgrade?: boolean
  onImportComplete?: boolean
  onRename?: boolean
  onSeriesAdd?: boolean
  onSeriesDelete?: boolean
  onEpisodeFileDelete?: boolean
  onEpisodeFileDeleteForUpgrade?: boolean
  onHealthIssue?: boolean
  includeHealthWarnings?: boolean
  onHealthRestored?: boolean
  onApplicationUpdate?: boolean
  onManualInteractionRequired?: boolean
  supportsOnGrab?: boolean
  supportsOnDownload?: boolean
  supportsOnUpgrade?: boolean
  supportsOnImportComplete?: boolean
  supportsOnRename?: boolean
  supportsOnSeriesAdd?: boolean
  supportsOnSeriesDelete?: boolean
  supportsOnEpisodeFileDelete?: boolean
  supportsOnEpisodeFileDeleteForUpgrade?: boolean
  supportsOnHealthIssue?: boolean
  supportsOnHealthRestored?: boolean
  supportsOnApplicationUpdate?: boolean
  supportsOnManualInteractionRequired?: boolean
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
    onDownload: z.boolean().exactOptional(),
    onUpgrade: z.boolean().exactOptional(),
    onImportComplete: z.boolean().exactOptional(),
    onRename: z.boolean().exactOptional(),
    onSeriesAdd: z.boolean().exactOptional(),
    onSeriesDelete: z.boolean().exactOptional(),
    onEpisodeFileDelete: z.boolean().exactOptional(),
    onEpisodeFileDeleteForUpgrade: z.boolean().exactOptional(),
    onHealthIssue: z.boolean().exactOptional(),
    includeHealthWarnings: z.boolean().exactOptional(),
    onHealthRestored: z.boolean().exactOptional(),
    onApplicationUpdate: z.boolean().exactOptional(),
    onManualInteractionRequired: z.boolean().exactOptional(),
    supportsOnGrab: z.boolean().exactOptional(),
    supportsOnDownload: z.boolean().exactOptional(),
    supportsOnUpgrade: z.boolean().exactOptional(),
    supportsOnImportComplete: z.boolean().exactOptional(),
    supportsOnRename: z.boolean().exactOptional(),
    supportsOnSeriesAdd: z.boolean().exactOptional(),
    supportsOnSeriesDelete: z.boolean().exactOptional(),
    supportsOnEpisodeFileDelete: z.boolean().exactOptional(),
    supportsOnEpisodeFileDeleteForUpgrade: z.boolean().exactOptional(),
    supportsOnHealthIssue: z.boolean().exactOptional(),
    supportsOnHealthRestored: z.boolean().exactOptional(),
    supportsOnApplicationUpdate: z.boolean().exactOptional(),
    supportsOnManualInteractionRequired: z.boolean().exactOptional(),
    testCommand: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'NotificationResource' })

export type NotificationResource = z.infer<typeof NotificationResourceSchema>

export const SeriesTitleInfoSchema = z
  .strictObject({
    title: z.string().nullable().exactOptional(),
    titleWithoutYear: z.string().nullable().exactOptional(),
    year: z.int32().exactOptional(),
    allTitles: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'SeriesTitleInfo' })

export type SeriesTitleInfo = z.infer<typeof SeriesTitleInfoSchema>

export const ParsedEpisodeInfoResourceSchema = z
  .strictObject({
    releaseTitle: z.string().nullable().exactOptional(),
    seriesTitle: z.string().nullable().exactOptional(),
    seriesTitleInfo: SeriesTitleInfoSchema.exactOptional(),
    quality: QualityModelSchema.exactOptional(),
    seasonNumbers: z.array(z.int32()).nullable().exactOptional(),
    seasonNumber: z.int32().exactOptional(),
    episodeNumbers: z.array(z.int32()).nullable().exactOptional(),
    absoluteEpisodeNumbers: z.array(z.int32()).nullable().exactOptional(),
    specialAbsoluteEpisodeNumbers: z.array(z.number()).nullable().exactOptional(),
    airDate: z.string().nullable().exactOptional(),
    languages: z.array(LanguageSchema).nullable().exactOptional(),
    fullSeason: z.boolean().exactOptional(),
    isPartialSeason: z.boolean().exactOptional(),
    isMultiSeason: z.boolean().exactOptional(),
    isSeasonExtra: z.boolean().exactOptional(),
    isSplitEpisode: z.boolean().exactOptional(),
    isMiniSeries: z.boolean().exactOptional(),
    special: z.boolean().exactOptional(),
    releaseGroup: z.string().nullable().exactOptional(),
    releaseHash: z.string().nullable().exactOptional(),
    seasonPart: z.int32().exactOptional(),
    releaseTokens: z.string().nullable().exactOptional(),
    dailyPart: z.int32().nullable().exactOptional(),
    isDaily: z.boolean().exactOptional(),
    isAbsoluteNumbering: z.boolean().exactOptional(),
    isPossibleSpecialEpisode: z.boolean().exactOptional(),
    isPossibleSceneSeasonSpecial: z.boolean().exactOptional(),
    releaseType: ReleaseTypeSchema.exactOptional(),
  })
  .meta({ ref: 'ParsedEpisodeInfoResource' })

export type ParsedEpisodeInfoResource = z.infer<typeof ParsedEpisodeInfoResourceSchema>

export const ParseResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    title: z.string().nullable().exactOptional(),
    parsedEpisodeInfo: ParsedEpisodeInfoResourceSchema.exactOptional(),
    series: SeriesResourceSchema.exactOptional(),
    episodes: z.array(EpisodeResourceSchema).nullable().exactOptional(),
    languages: z.array(LanguageSchema).nullable().exactOptional(),
    customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
    customFormatScore: z.int32().exactOptional(),
  })
  .meta({ ref: 'ParseResource' })

export type ParseResource = z.infer<typeof ParseResourceSchema>

export const PingResourceSchema = z
  .strictObject({ status: z.string().nullable().exactOptional() })
  .meta({ ref: 'PingResource' })

export type PingResource = z.infer<typeof PingResourceSchema>

export const ProblemDetailsSchema = z
  .looseObject({
    type: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    status: z.int32().nullable().exactOptional(),
    detail: z.string().nullable().exactOptional(),
    instance: z.string().nullable().exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['type', 'title', 'status', 'detail', 'instance'].includes(key) ||
        z.any().safeParse(value).success,
    ),
  )
  .meta({ ref: 'ProblemDetails' })

export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>

export const ProfileFormatItemResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    format: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    score: z.int32().exactOptional(),
  })
  .meta({ ref: 'ProfileFormatItemResource' })

export type ProfileFormatItemResource = z.infer<typeof ProfileFormatItemResourceSchema>

export const QualityDefinitionLimitsResourceSchema = z
  .strictObject({ min: z.int32().exactOptional(), max: z.int32().exactOptional() })
  .meta({ ref: 'QualityDefinitionLimitsResource' })

export type QualityDefinitionLimitsResource = z.infer<typeof QualityDefinitionLimitsResourceSchema>

export const QualityDefinitionResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    quality: QualitySchema.exactOptional(),
    title: z.string().nullable().exactOptional(),
    weight: z.int32().exactOptional(),
    minSize: z.number().nullable().exactOptional(),
    maxSize: z.number().nullable().exactOptional(),
    preferredSize: z.number().nullable().exactOptional(),
  })
  .meta({ ref: 'QualityDefinitionResource' })

export type QualityDefinitionResource = z.infer<typeof QualityDefinitionResourceSchema>

type QualityProfileQualityItemResourceType = {
  id?: number
  name?: string | null
  quality?: z.infer<typeof QualitySchema>
  items?: QualityProfileQualityItemResourceType[] | null
  allowed?: boolean
  minSize?: number | null
  maxSize?: number | null
  preferredSize?: number | null
}

export const QualityProfileQualityItemResourceSchema: z.ZodType<QualityProfileQualityItemResourceType> =
  z
    .strictObject({
      id: z.int32().exactOptional(),
      name: z.string().nullable().exactOptional(),
      quality: QualitySchema.exactOptional(),
      items: z
        .array(z.lazy(() => QualityProfileQualityItemResourceSchema))
        .nullable()
        .exactOptional(),
      allowed: z.boolean().exactOptional(),
      minSize: z.number().nullable().exactOptional(),
      maxSize: z.number().nullable().exactOptional(),
      preferredSize: z.number().nullable().exactOptional(),
    })
    .meta({ ref: 'QualityProfileQualityItemResource' })

export type QualityProfileQualityItemResource = z.infer<
  typeof QualityProfileQualityItemResourceSchema
>

export const QualityProfileResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    upgradeAllowed: z.boolean().exactOptional(),
    cutoff: z.int32().exactOptional(),
    items: z.array(QualityProfileQualityItemResourceSchema).nullable().exactOptional(),
    minFormatScore: z.int32().exactOptional(),
    cutoffFormatScore: z.int32().exactOptional(),
    minUpgradeFormatScore: z.int32().exactOptional(),
    formatItems: z.array(ProfileFormatItemResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'QualityProfileResource' })

export type QualityProfileResource = z.infer<typeof QualityProfileResourceSchema>

export const QueueBulkResourceSchema = z
  .strictObject({ ids: z.array(z.int32()).nullable().exactOptional() })
  .meta({ ref: 'QueueBulkResource' })

export type QueueBulkResource = z.infer<typeof QueueBulkResourceSchema>

export const QueueStatusSchema = z
  .enum([
    'unknown',
    'queued',
    'paused',
    'downloading',
    'completed',
    'failed',
    'warning',
    'delay',
    'downloadClientUnavailable',
    'fallback',
  ])
  .meta({ ref: 'QueueStatus' })

export type QueueStatus = z.infer<typeof QueueStatusSchema>

export const TrackedDownloadStatusSchema = z
  .enum(['ok', 'warning', 'error'])
  .meta({ ref: 'TrackedDownloadStatus' })

export type TrackedDownloadStatus = z.infer<typeof TrackedDownloadStatusSchema>

export const TrackedDownloadStateSchema = z
  .enum([
    'downloading',
    'importBlocked',
    'importPending',
    'importing',
    'imported',
    'failedPending',
    'failed',
    'ignored',
  ])
  .meta({ ref: 'TrackedDownloadState' })

export type TrackedDownloadState = z.infer<typeof TrackedDownloadStateSchema>

export const TrackedDownloadStatusMessageSchema = z
  .strictObject({
    title: z.string().nullable().exactOptional(),
    messages: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'TrackedDownloadStatusMessage' })

export type TrackedDownloadStatusMessage = z.infer<typeof TrackedDownloadStatusMessageSchema>

export const QueueResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    seriesId: z.int32().nullable().exactOptional(),
    episodeId: z.int32().nullable().exactOptional(),
    seasonNumber: z.int32().nullable().exactOptional(),
    series: SeriesResourceSchema.exactOptional(),
    episode: EpisodeResourceSchema.exactOptional(),
    languages: z.array(LanguageSchema).nullable().exactOptional(),
    quality: QualityModelSchema.exactOptional(),
    customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
    customFormatScore: z.int32().exactOptional(),
    size: z.number().exactOptional(),
    title: z.string().nullable().exactOptional(),
    estimatedCompletionTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    added: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    status: QueueStatusSchema.exactOptional(),
    trackedDownloadStatus: TrackedDownloadStatusSchema.exactOptional(),
    trackedDownloadState: TrackedDownloadStateSchema.exactOptional(),
    statusMessages: z.array(TrackedDownloadStatusMessageSchema).nullable().exactOptional(),
    errorMessage: z.string().nullable().exactOptional(),
    downloadId: z.string().nullable().exactOptional(),
    protocol: DownloadProtocolSchema.exactOptional(),
    downloadClient: z.string().nullable().exactOptional(),
    downloadClientHasPostImportCategory: z.boolean().exactOptional(),
    indexer: z.string().nullable().exactOptional(),
    outputPath: z.string().nullable().exactOptional(),
    episodeHasFile: z.boolean().exactOptional(),
    sizeleft: z.number().meta({ deprecated: true }).exactOptional(),
    timeleft: z.string().nullable().meta({ deprecated: true }).exactOptional(),
  })
  .meta({ ref: 'QueueResource' })

export type QueueResource = z.infer<typeof QueueResourceSchema>

export const QueueResourcePagingResourceSchema = z
  .strictObject({
    page: z.int32().exactOptional(),
    pageSize: z.int32().exactOptional(),
    sortKey: z.string().nullable().exactOptional(),
    sortDirection: SortDirectionSchema.exactOptional(),
    totalRecords: z.int32().exactOptional(),
    records: z.array(QueueResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'QueueResourcePagingResource' })

export type QueueResourcePagingResource = z.infer<typeof QueueResourcePagingResourceSchema>

export const QueueStatusResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    totalCount: z.int32().exactOptional(),
    count: z.int32().exactOptional(),
    unknownCount: z.int32().exactOptional(),
    errors: z.boolean().exactOptional(),
    warnings: z.boolean().exactOptional(),
    unknownErrors: z.boolean().exactOptional(),
    unknownWarnings: z.boolean().exactOptional(),
  })
  .meta({ ref: 'QueueStatusResource' })

export type QueueStatusResource = z.infer<typeof QueueStatusResourceSchema>

export const ReleaseEpisodeResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    seasonNumber: z.int32().exactOptional(),
    episodeNumber: z.int32().exactOptional(),
    absoluteEpisodeNumber: z.int32().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ReleaseEpisodeResource' })

export type ReleaseEpisodeResource = z.infer<typeof ReleaseEpisodeResourceSchema>

export const ReleaseProfileResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    enabled: z.boolean().exactOptional(),
    required: z.any().exactOptional(),
    ignored: z.any().exactOptional(),
    airDateRestriction: z.boolean().exactOptional(),
    airDateGracePeriod: z.int32().exactOptional(),
    allowSeasonPackWithoutAllEpisodesAired: z.boolean().exactOptional(),
    indexerId: z.int32().exactOptional(),
    tags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
    excludedTags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
  })
  .meta({ ref: 'ReleaseProfileResource' })

export type ReleaseProfileResource = z.infer<typeof ReleaseProfileResourceSchema>

export const ReleaseResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    guid: z.string().nullable().exactOptional(),
    quality: QualityModelSchema.exactOptional(),
    qualityWeight: z.int32().exactOptional(),
    age: z.int32().exactOptional(),
    ageHours: z.number().exactOptional(),
    ageMinutes: z.number().exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    indexerId: z.int32().exactOptional(),
    indexer: z.string().nullable().exactOptional(),
    releaseGroup: z.string().nullable().exactOptional(),
    subGroup: z.string().nullable().exactOptional(),
    releaseHash: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    fullSeason: z.boolean().exactOptional(),
    sceneSource: z.boolean().exactOptional(),
    seasonNumber: z.int32().exactOptional(),
    seasonNumbers: z.array(z.int32()).nullable().exactOptional(),
    languages: z.array(LanguageSchema).nullable().exactOptional(),
    languageWeight: z.int32().exactOptional(),
    airDate: z.string().nullable().exactOptional(),
    seriesTitle: z.string().nullable().exactOptional(),
    episodeNumbers: z.array(z.int32()).nullable().exactOptional(),
    absoluteEpisodeNumbers: z.array(z.int32()).nullable().exactOptional(),
    mappedSeasonNumber: z.int32().nullable().exactOptional(),
    mappedEpisodeNumbers: z.array(z.int32()).nullable().exactOptional(),
    mappedAbsoluteEpisodeNumbers: z.array(z.int32()).nullable().exactOptional(),
    mappedSeriesId: z.int32().nullable().exactOptional(),
    mappedEpisodeInfo: z.array(ReleaseEpisodeResourceSchema).nullable().exactOptional(),
    approved: z.boolean().exactOptional(),
    temporarilyRejected: z.boolean().exactOptional(),
    rejected: z.boolean().exactOptional(),
    tvdbId: z.int32().exactOptional(),
    tvRageId: z.int32().exactOptional(),
    imdbId: z.string().nullable().exactOptional(),
    rejections: z.array(z.string()).nullable().exactOptional(),
    publishDate: z.iso.datetime({ offset: true }).exactOptional(),
    commentUrl: z.string().nullable().exactOptional(),
    downloadUrl: z.string().nullable().exactOptional(),
    infoUrl: z.string().nullable().exactOptional(),
    episodeRequested: z.boolean().exactOptional(),
    downloadAllowed: z.boolean().exactOptional(),
    releaseWeight: z.int32().exactOptional(),
    customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
    customFormatScore: z.int32().exactOptional(),
    sceneMapping: AlternateTitleResourceSchema.exactOptional(),
    magnetUrl: z.string().nullable().exactOptional(),
    infoHash: z.string().nullable().exactOptional(),
    seeders: z.int32().nullable().exactOptional(),
    leechers: z.int32().nullable().exactOptional(),
    protocol: DownloadProtocolSchema.exactOptional(),
    indexerFlags: z.int32().exactOptional(),
    isDaily: z.boolean().exactOptional(),
    isAbsoluteNumbering: z.boolean().exactOptional(),
    isPossibleSpecialEpisode: z.boolean().exactOptional(),
    special: z.boolean().exactOptional(),
    seriesId: z.int32().nullable().exactOptional(),
    episodeId: z.int32().nullable().exactOptional(),
    episodeIds: z.array(z.int32()).nullable().exactOptional(),
    downloadClientId: z.int32().nullable().exactOptional(),
    downloadClient: z.string().nullable().exactOptional(),
    shouldOverride: z.boolean().nullable().exactOptional(),
  })
  .meta({ ref: 'ReleaseResource' })

export type ReleaseResource = z.infer<typeof ReleaseResourceSchema>

export const RemotePathMappingResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    host: z.string().nullable().exactOptional(),
    remotePath: z.string().nullable().exactOptional(),
    localPath: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'RemotePathMappingResource' })

export type RemotePathMappingResource = z.infer<typeof RemotePathMappingResourceSchema>

export const RenameEpisodeResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    seriesId: z.int32().exactOptional(),
    seasonNumber: z.int32().exactOptional(),
    episodeNumbers: z.array(z.int32()).nullable().exactOptional(),
    episodeFileId: z.int32().exactOptional(),
    existingPath: z.string().nullable().exactOptional(),
    newPath: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'RenameEpisodeResource' })

export type RenameEpisodeResource = z.infer<typeof RenameEpisodeResourceSchema>

export const UnmappedFolderSchema = z
  .strictObject({
    name: z.string().nullable().exactOptional(),
    path: z.string().nullable().exactOptional(),
    relativePath: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UnmappedFolder' })

export type UnmappedFolder = z.infer<typeof UnmappedFolderSchema>

export const RootFolderResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    path: z.string().nullable().exactOptional(),
    accessible: z.boolean().exactOptional(),
    freeSpace: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    totalSpace: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    unmappedFolders: z.array(UnmappedFolderSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'RootFolderResource' })

export type RootFolderResource = z.infer<typeof RootFolderResourceSchema>

export const RuntimeModeSchema = z.enum(['console', 'service', 'tray']).meta({ ref: 'RuntimeMode' })

export type RuntimeMode = z.infer<typeof RuntimeModeSchema>

export const SeasonPassSeriesResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    monitored: z.boolean().nullable().exactOptional(),
    seasons: z.array(SeasonResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'SeasonPassSeriesResource' })

export type SeasonPassSeriesResource = z.infer<typeof SeasonPassSeriesResourceSchema>

export const SeasonPassResourceSchema = z
  .strictObject({
    series: z.array(SeasonPassSeriesResourceSchema).nullable().exactOptional(),
    monitoringOptions: MonitoringOptionsSchema.exactOptional(),
  })
  .meta({ ref: 'SeasonPassResource' })

export type SeasonPassResource = z.infer<typeof SeasonPassResourceSchema>

export const SeriesEditorResourceSchema = z
  .strictObject({
    seriesIds: z.array(z.int32()).nullable().exactOptional(),
    monitored: z.boolean().nullable().exactOptional(),
    monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
    qualityProfileId: z.int32().nullable().exactOptional(),
    language: LanguageSchema.exactOptional(),
    seriesType: SeriesTypesSchema.exactOptional(),
    seasonFolder: z.boolean().nullable().exactOptional(),
    rootFolderPath: z.string().nullable().exactOptional(),
    tags: z.array(z.int32()).nullable().exactOptional(),
    applyTags: ApplyTagsSchema.exactOptional(),
    moveFiles: z.boolean().exactOptional(),
    deleteFiles: z.boolean().exactOptional(),
    addImportListExclusion: z.boolean().exactOptional(),
  })
  .meta({ ref: 'SeriesEditorResource' })

export type SeriesEditorResource = z.infer<typeof SeriesEditorResourceSchema>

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
    isContainerized: z.boolean().exactOptional(),
    mode: RuntimeModeSchema.exactOptional(),
    branch: z.string().nullable().exactOptional(),
    authentication: AuthenticationTypeSchema.exactOptional(),
    sqliteVersion: z.string().nullable().exactOptional(),
    migrationVersion: z.int32().exactOptional(),
    urlBase: z.string().nullable().exactOptional(),
    runtimeVersion: z.string().nullable().exactOptional(),
    runtimeName: z.string().nullable().exactOptional(),
    startTime: z.iso.datetime({ offset: true }).exactOptional(),
    packageVersion: z.string().nullable().exactOptional(),
    packageAuthor: z.string().nullable().exactOptional(),
    packageUpdateMechanism: UpdateMechanismSchema.exactOptional(),
    packageUpdateMechanismMessage: z.string().nullable().exactOptional(),
    databaseVersion: z.string().nullable().exactOptional(),
    databaseType: DatabaseTypeSchema.exactOptional(),
  })
  .meta({ ref: 'SystemResource' })

export type SystemResource = z.infer<typeof SystemResourceSchema>

export const TagDetailsResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    label: z.string().nullable().exactOptional(),
    delayProfileIds: z.array(z.int32()).nullable().exactOptional(),
    importListIds: z.array(z.int32()).nullable().exactOptional(),
    notificationIds: z.array(z.int32()).nullable().exactOptional(),
    restrictionIds: z.array(z.int32()).nullable().exactOptional(),
    excludedReleaseProfileIds: z.array(z.int32()).nullable().exactOptional(),
    indexerIds: z.array(z.int32()).nullable().exactOptional(),
    downloadClientIds: z.array(z.int32()).nullable().exactOptional(),
    autoTagIds: z.array(z.int32()).nullable().exactOptional(),
    seriesIds: z.array(z.int32()).nullable().exactOptional(),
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
    timeZone: z.string().nullable().exactOptional(),
    showRelativeDates: z.boolean().exactOptional(),
    enableColorImpairedMode: z.boolean().exactOptional(),
    theme: z.string().nullable().exactOptional(),
    uiLanguage: z.int32().exactOptional(),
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
