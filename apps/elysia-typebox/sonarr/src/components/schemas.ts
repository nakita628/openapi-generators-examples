import { t } from 'elysia'

export const MonitorTypesSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const AddSeriesOptionsSchema = t.Object(
  {
    ignoreEpisodesWithFiles: t.Optional(t.Boolean()),
    ignoreEpisodesWithoutFiles: t.Optional(t.Boolean()),
    monitor: t.Optional(MonitorTypesSchema),
    searchForMissingEpisodes: t.Optional(t.Boolean()),
    searchForCutoffUnmetEpisodes: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const AlternateTitleResourceSchema = t.Object(
  {
    title: t.Optional(t.Union([t.String(), t.Null()])),
    seasonNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    sceneSeasonNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    sceneOrigin: t.Optional(t.Union([t.String(), t.Null()])),
    comment: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ApiInfoResourceSchema = t.Object(
  {
    current: t.Optional(t.Union([t.String(), t.Null()])),
    deprecated: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const ApplyTagsSchema = t.UnionEnum(['add', 'remove', 'replace'], { default: undefined })

export const AuthenticationRequiredTypeSchema = t.UnionEnum(
  ['enabled', 'disabledForLocalAddresses', 'disabledForLocalhost'],
  { default: undefined },
)

export const AuthenticationTypeSchema = t.UnionEnum(
  ['none', 'basic', 'forms', 'external', 'oidc'],
  { default: undefined },
)

export const SelectOptionSchema = t.Object(
  {
    value: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    hint: t.Optional(t.Union([t.String(), t.Null()])),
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

export const AutoTaggingSpecificationSchemaSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    implementation: t.Optional(t.Union([t.String(), t.Null()])),
    implementationName: t.Optional(t.Union([t.String(), t.Null()])),
    negate: t.Optional(t.Boolean()),
    required: t.Optional(t.Boolean()),
    fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const AutoTaggingResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    removeTagsAutomatically: t.Optional(t.Boolean()),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        t.Null(),
      ]),
    ),
    specifications: t.Optional(t.Union([t.Array(AutoTaggingSpecificationSchemaSchema), t.Null()])),
  },
  { additionalProperties: false },
)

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

export const BlocklistBulkResourceSchema = t.Object(
  {
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const LanguageSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const QualitySourceSchema = t.UnionEnum(
  ['unknown', 'television', 'televisionRaw', 'web', 'webRip', 'dvd', 'bluray', 'blurayRaw'],
  { default: undefined },
)

export const QualitySchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    source: t.Optional(QualitySourceSchema),
    resolution: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const RevisionSchema = t.Object(
  {
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    real: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isRepack: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const QualityModelSchema = t.Object(
  { quality: t.Optional(QualitySchema), revision: t.Optional(RevisionSchema) },
  { additionalProperties: false },
)

export const CustomFormatSpecificationSchemaSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      implementation: t.Optional(t.Union([t.String(), t.Null()])),
      implementationName: t.Optional(t.Union([t.String(), t.Null()])),
      infoLink: t.Optional(t.Union([t.String(), t.Null()])),
      negate: t.Optional(t.Boolean()),
      required: t.Optional(t.Boolean()),
      fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
      presets: t.Optional(t.Union([t.Array(Self), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const CustomFormatResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    includeCustomFormatWhenRenaming: t.Optional(t.Union([t.Boolean(), t.Null()])),
    specifications: t.Optional(t.Union([t.Array(CustomFormatSpecificationSchemaSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const DownloadProtocolSchema = t.UnionEnum(['unknown', 'usenet', 'torrent'], {
  default: undefined,
})

export const SeriesStatusTypeSchema = t.UnionEnum(['continuing', 'ended', 'upcoming', 'deleted'], {
  default: undefined,
})

export const MediaCoverTypesSchema = t.UnionEnum(
  ['unknown', 'poster', 'banner', 'fanart', 'screenshot', 'headshot', 'clearlogo'],
  { default: undefined },
)

export const MediaCoverSchema = t.Object(
  {
    coverType: t.Optional(MediaCoverTypesSchema),
    url: t.Optional(t.Union([t.String(), t.Null()])),
    remoteUrl: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SeasonStatisticsResourceSchema = t.Object(
  {
    nextAiring: t.Optional(t.Union([t.Date(), t.Null()])),
    previousAiring: t.Optional(t.Union([t.Date(), t.Null()])),
    episodeFileCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    episodeCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalEpisodeCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sizeOnDisk: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    releaseGroups: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    percentOfEpisodes: t.ReadonlyOptional(t.Number({ format: 'double', readOnly: true })),
  },
  { additionalProperties: false },
)

export const SeasonResourceSchema = t.Object(
  {
    seasonNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    monitored: t.Optional(t.Boolean()),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    statistics: t.Optional(SeasonStatisticsResourceSchema),
    images: t.Optional(t.Union([t.Array(MediaCoverSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const SeasonTypeResourceSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
    seasonNumbers: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    episodeCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const SeriesTranslationResourceSchema = t.Object(
  {
    language: t.Optional(LanguageSchema),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    overview: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const NewItemMonitorTypesSchema = t.UnionEnum(['all', 'none'], { default: undefined })

export const SeriesTypesSchema = t.UnionEnum(['standard', 'daily', 'anime'], { default: undefined })

export const SeriesFolderResourceSchema = t.Object(
  { language: t.Optional(LanguageSchema), folder: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const RatingsSchema = t.Object(
  {
    votes: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    value: t.Optional(t.Number({ format: 'double' })),
  },
  { additionalProperties: false },
)

export const SeriesStatisticsResourceSchema = t.Object(
  {
    seasonCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    episodeFileCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    episodeCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalEpisodeCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sizeOnDisk: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    releaseGroups: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    percentOfEpisodes: t.ReadonlyOptional(t.Number({ format: 'double', readOnly: true })),
  },
  { additionalProperties: false },
)

export const SeriesResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    alternateTitles: t.Optional(t.Union([t.Array(AlternateTitleResourceSchema), t.Null()])),
    sortTitle: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(SeriesStatusTypeSchema),
    ended: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    profileName: t.Optional(t.Union([t.String(), t.Null()])),
    overview: t.Optional(t.Union([t.String(), t.Null()])),
    nextAiring: t.Optional(t.Union([t.Date(), t.Null()])),
    previousAiring: t.Optional(t.Union([t.Date(), t.Null()])),
    network: t.Optional(t.Union([t.String(), t.Null()])),
    airTime: t.Optional(t.Union([t.String(), t.Null()])),
    images: t.Optional(t.Union([t.Array(MediaCoverSchema), t.Null()])),
    language: t.Optional(LanguageSchema),
    originalLanguage: t.Optional(LanguageSchema),
    remotePoster: t.Optional(t.Union([t.String(), t.Null()])),
    seasonType: t.Optional(t.Union([t.String(), t.Null()])),
    seasons: t.Optional(t.Union([t.Array(SeasonResourceSchema), t.Null()])),
    seasonTypes: t.Optional(t.Union([t.Array(SeasonTypeResourceSchema), t.Null()])),
    translations: t.Optional(t.Union([t.Array(SeriesTranslationResourceSchema), t.Null()])),
    year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    pendingPath: t.Optional(t.Union([t.String(), t.Null()])),
    qualityProfileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seasonFolder: t.Optional(t.Boolean()),
    monitored: t.Optional(t.Boolean()),
    monitorNewItems: t.Optional(NewItemMonitorTypesSchema),
    useSceneNumbering: t.Optional(t.Boolean()),
    runtime: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tvdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tvRageId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tvMazeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tmdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    firstAired: t.Optional(t.Union([t.Date(), t.Null()])),
    lastAired: t.Optional(t.Union([t.Date(), t.Null()])),
    seriesType: t.Optional(SeriesTypesSchema),
    cleanTitle: t.Optional(t.Union([t.String(), t.Null()])),
    originalTitle: t.Optional(t.Union([t.String(), t.Null()])),
    cleanOriginalTitle: t.Optional(t.Union([t.String(), t.Null()])),
    imdbId: t.Optional(t.Union([t.String(), t.Null()])),
    titleSlug: t.Optional(t.Union([t.String(), t.Null()])),
    rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
    folder: t.Optional(t.Union([t.String(), t.Null()])),
    folders: t.Optional(t.Union([t.Array(SeriesFolderResourceSchema), t.Null()])),
    certification: t.Optional(t.Union([t.String(), t.Null()])),
    genres: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        t.Null(),
      ]),
    ),
    added: t.Optional(t.Date()),
    addOptions: t.Optional(AddSeriesOptionsSchema),
    ratings: t.Optional(RatingsSchema),
    statistics: t.Optional(SeriesStatisticsResourceSchema),
    episodesChanged: t.Optional(t.Union([t.Boolean(), t.Null()])),
    languageProfileId: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        readOnly: true,
        deprecated: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const BlocklistResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    episodeIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    sourceTitle: t.Optional(t.Union([t.String(), t.Null()])),
    languages: t.Optional(t.Union([t.Array(LanguageSchema), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    date: t.Optional(t.Date()),
    protocol: t.Optional(DownloadProtocolSchema),
    indexer: t.Optional(t.Union([t.String(), t.Null()])),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    series: t.Optional(SeriesResourceSchema),
  },
  { additionalProperties: false },
)

export const SortDirectionSchema = t.UnionEnum(['default', 'ascending', 'descending'], {
  default: undefined,
})

export const BlocklistResourcePagingResourceSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sortKey: t.Optional(t.Union([t.String(), t.Null()])),
    sortDirection: t.Optional(SortDirectionSchema),
    totalRecords: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    records: t.Optional(t.Union([t.Array(BlocklistResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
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
    isLongRunning: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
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

export const CommandResultSchema = t.UnionEnum(
  ['unknown', 'successful', 'unsuccessful', 'indeterminate'],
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
    result: t.Optional(CommandResultSchema),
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

export const CustomFormatBulkResourceSchema = t.Object(
  {
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        t.Null(),
      ]),
    ),
    includeCustomFormatWhenRenaming: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const DatabaseTypeSchema = t.UnionEnum(['sqLite', 'postgreSQL'], { default: undefined })

export const DelayProfileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    enableUsenet: t.Optional(t.Boolean()),
    enableTorrent: t.Optional(t.Boolean()),
    preferredProtocol: t.Optional(DownloadProtocolSchema),
    usenetDelay: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    torrentDelay: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bypassIfHighestQuality: t.Optional(t.Boolean()),
    bypassIfAboveCustomFormatScore: t.Optional(t.Boolean()),
    minimumCustomFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const DiskSpaceResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    freeSpace: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    totalSpace: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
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
    removeCompletedDownloads: t.Optional(t.Union([t.Boolean(), t.Null()])),
    removeFailedDownloads: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const DownloadClientConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    downloadClientWorkingFolders: t.Optional(t.Union([t.String(), t.Null()])),
    enableCompletedDownloadHandling: t.Optional(t.Boolean()),
    autoRedownloadFailed: t.Optional(t.Boolean()),
    autoRedownloadFailedFromInteractiveSearch: t.Optional(t.Boolean()),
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
      removeCompletedDownloads: t.Optional(t.Boolean()),
      removeFailedDownloads: t.Optional(t.Boolean()),
    },
    { additionalProperties: false },
  ),
)

export const EpisodeFileListResourceSchema = t.Object(
  {
    episodeFileIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    languages: t.Optional(t.Union([t.Array(LanguageSchema), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    sceneName: t.Optional(t.Union([t.String(), t.Null()])),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ReleaseTypeSchema = t.UnionEnum(
  ['unknown', 'singleEpisode', 'multiEpisode', 'seasonPack', 'multiSeasonPack'],
  { default: undefined },
)

export const MediaInfoResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    audioBitrate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    audioChannels: t.Optional(t.Number({ format: 'double' })),
    audioCodec: t.Optional(t.Union([t.String(), t.Null()])),
    audioLanguages: t.Optional(t.Union([t.String(), t.Null()])),
    audioStreamCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    videoBitDepth: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    videoBitrate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    videoCodec: t.Optional(t.Union([t.String(), t.Null()])),
    videoFps: t.Optional(t.Number({ format: 'double' })),
    videoDynamicRange: t.Optional(t.Union([t.String(), t.Null()])),
    videoDynamicRangeType: t.Optional(t.Union([t.String(), t.Null()])),
    resolution: t.Optional(t.Union([t.String(), t.Null()])),
    runTime: t.Optional(t.Union([t.String(), t.Null()])),
    scanType: t.Optional(t.Union([t.String(), t.Null()])),
    subtitles: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EpisodeFileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seasonNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    relativePath: t.Optional(t.Union([t.String(), t.Null()])),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    dateAdded: t.Optional(t.Date()),
    sceneName: t.Optional(t.Union([t.String(), t.Null()])),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
    languages: t.Optional(t.Union([t.Array(LanguageSchema), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    customFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    indexerFlags: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    releaseType: t.Optional(ReleaseTypeSchema),
    mediaInfo: t.Optional(MediaInfoResourceSchema),
    qualityCutoffNotMet: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const EpisodeHistoryEventTypeSchema = t.UnionEnum(
  [
    'unknown',
    'grabbed',
    'seriesFolderImported',
    'downloadFolderImported',
    'downloadFailed',
    'episodeFileDeleted',
    'episodeFileRenamed',
    'downloadIgnored',
  ],
  { default: undefined },
)

export const EpisodeResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tvdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    episodeFileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seasonNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    episodeNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    airDate: t.Optional(t.Union([t.String(), t.Null()])),
    airDateUtc: t.Optional(t.Union([t.Date(), t.Null()])),
    lastSearchTime: t.Optional(t.Union([t.Date(), t.Null()])),
    runtime: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    finaleType: t.Optional(t.Union([t.String(), t.Null()])),
    overview: t.Optional(t.Union([t.String(), t.Null()])),
    episodeFile: t.Optional(EpisodeFileResourceSchema),
    hasFile: t.Optional(t.Boolean()),
    monitored: t.Optional(t.Boolean()),
    absoluteEpisodeNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    sceneAbsoluteEpisodeNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    sceneEpisodeNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    sceneSeasonNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    unverifiedSceneNumbering: t.Optional(t.Boolean()),
    series: t.Optional(SeriesResourceSchema),
    images: t.Optional(t.Union([t.Array(MediaCoverSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const EpisodeResourcePagingResourceSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sortKey: t.Optional(t.Union([t.String(), t.Null()])),
    sortDirection: t.Optional(SortDirectionSchema),
    totalRecords: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    records: t.Optional(t.Union([t.Array(EpisodeResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const EpisodeTitleRequiredTypeSchema = t.UnionEnum(
  ['always', 'bulkSeasonReleases', 'never'],
  { default: undefined },
)

export const EpisodesMonitoredResourceSchema = t.Object(
  {
    episodeIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    monitored: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const FileDateTypeSchema = t.UnionEnum(['none', 'localAirDate', 'utcAirDate'], {
  default: undefined,
})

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

export const HistoryResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    episodeId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sourceTitle: t.Optional(t.Union([t.String(), t.Null()])),
    languages: t.Optional(t.Union([t.Array(LanguageSchema), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    customFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    qualityCutoffNotMet: t.Optional(t.Boolean()),
    date: t.Optional(t.Date()),
    downloadId: t.Optional(t.Union([t.String(), t.Null()])),
    eventType: t.Optional(EpisodeHistoryEventTypeSchema),
    data: t.Optional(t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()])),
    episode: t.Optional(EpisodeResourceSchema),
    series: t.Optional(SeriesResourceSchema),
  },
  { additionalProperties: false },
)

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
    allowedHosts: t.Optional(t.Union([t.String(), t.Null()])),
    analyticsEnabled: t.Optional(t.Boolean()),
    username: t.Optional(t.Union([t.String(), t.Null()])),
    password: t.Optional(t.Union([t.String(), t.Null()])),
    passwordConfirmation: t.Optional(t.Union([t.String(), t.Null()])),
    oidcAuthority: t.Optional(t.Union([t.String(), t.Null()])),
    oidcClientId: t.Optional(t.Union([t.String(), t.Null()])),
    oidcClientSecret: t.Optional(t.Union([t.String(), t.Null()])),
    oidcUserIdentifier: t.Optional(t.Union([t.String(), t.Null()])),
    oidcScopes: t.Optional(t.Union([t.String(), t.Null()])),
    logLevel: t.Optional(t.Union([t.String(), t.Null()])),
    logSizeLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    consoleLogLevel: t.Optional(t.Union([t.String(), t.Null()])),
    branch: t.Optional(t.Union([t.String(), t.Null()])),
    apiKey: t.Optional(t.Union([t.String(), t.Null()])),
    sslCertPath: t.Optional(t.Union([t.String(), t.Null()])),
    sslKeyPath: t.Optional(t.Union([t.String(), t.Null()])),
    sslCertPassword: t.Optional(t.Union([t.String(), t.Null()])),
    urlBase: t.Optional(t.Union([t.String(), t.Null()])),
    trustedNetworks: t.Optional(t.Union([t.String(), t.Null()])),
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
    trustCgnatIpAddresses: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const TagExistingTypeSchema = t.UnionEnum(['none', 'add', 'sync'], { default: undefined })

export const ImportListBulkResourceSchema = t.Object(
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
    enableAutomaticAdd: t.Optional(t.Union([t.Boolean(), t.Null()])),
    rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
    qualityProfileId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    tagExisting: t.Optional(TagExistingTypeSchema),
  },
  { additionalProperties: false },
)

export const ListSyncLevelTypeSchema = t.UnionEnum(
  ['disabled', 'logOnly', 'keepAndUnmonitor', 'keepAndTag'],
  { default: undefined },
)

export const ImportListConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    listSyncLevel: t.Optional(ListSyncLevelTypeSchema),
    listSyncTag: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ImportListExclusionBulkResourceSchema = t.Object(
  {
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ImportListExclusionResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tvdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ImportListExclusionResourcePagingResourceSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sortKey: t.Optional(t.Union([t.String(), t.Null()])),
    sortDirection: t.Optional(SortDirectionSchema),
    totalRecords: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    records: t.Optional(t.Union([t.Array(ImportListExclusionResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ImportListTypeSchema = t.UnionEnum(
  ['program', 'plex', 'trakt', 'simkl', 'tmdb', 'other', 'advanced'],
  { default: undefined },
)

export const ImportListResourceSchema = t.Recursive((Self) =>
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
      enableAutomaticAdd: t.Optional(t.Boolean()),
      searchForMissingEpisodes: t.Optional(t.Boolean()),
      shouldMonitor: t.Optional(MonitorTypesSchema),
      monitorNewItems: t.Optional(NewItemMonitorTypesSchema),
      rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
      qualityProfileId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      seriesType: t.Optional(SeriesTypesSchema),
      language: t.Optional(LanguageSchema),
      seasonFolder: t.Optional(t.Boolean()),
      listType: t.Optional(ImportListTypeSchema),
      listOrder: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      minRefreshInterval: t.Optional(t.String()),
      tagExisting: t.Optional(TagExistingTypeSchema),
    },
    { additionalProperties: false },
  ),
)

export const RejectionTypeSchema = t.UnionEnum(['permanent', 'temporary'], { default: undefined })

export const ImportRejectionResourceSchema = t.Object(
  { reason: t.Optional(t.Union([t.String(), t.Null()])), type: t.Optional(RejectionTypeSchema) },
  { additionalProperties: false },
)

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
    enableRss: t.Optional(t.Union([t.Boolean(), t.Null()])),
    enableAutomaticSearch: t.Optional(t.Union([t.Boolean(), t.Null()])),
    enableInteractiveSearch: t.Optional(t.Union([t.Boolean(), t.Null()])),
    priority: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    seasonSearchMaximumSingleEpisodeAge: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const IndexerConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    minimumAge: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    retention: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maximumSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    rssSyncInterval: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const IndexerFlagResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    nameLower: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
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
      enableRss: t.Optional(t.Boolean()),
      enableAutomaticSearch: t.Optional(t.Boolean()),
      enableInteractiveSearch: t.Optional(t.Boolean()),
      supportsRss: t.Optional(t.Boolean()),
      supportsSearch: t.Optional(t.Boolean()),
      protocol: t.Optional(DownloadProtocolSchema),
      priority: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      seasonSearchMaximumSingleEpisodeAge: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      downloadClientId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
    },
    { additionalProperties: false },
  ),
)

export const LanguageProfileItemResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    language: t.Optional(LanguageSchema),
    allowed: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const LanguageProfileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    upgradeAllowed: t.Optional(t.Boolean()),
    cutoff: t.Optional(LanguageSchema),
    languages: t.Optional(t.Union([t.Array(LanguageProfileItemResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const LanguageResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    nameLower: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  },
  { additionalProperties: false },
)

export const LocalizationLanguageResourceSchema = t.Object(
  { identifier: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const LocalizationResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    strings: t.Optional(t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()])),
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

export const ManualImportReprocessResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seasonNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    episodes: t.Optional(t.Union([t.Array(EpisodeResourceSchema), t.Null()])),
    episodeIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    quality: t.Optional(QualityModelSchema),
    languages: t.Optional(t.Union([t.Array(LanguageSchema), t.Null()])),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
    downloadId: t.Optional(t.Union([t.String(), t.Null()])),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    customFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    indexerFlags: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    releaseType: t.Optional(ReleaseTypeSchema),
    rejections: t.Optional(t.Union([t.Array(ImportRejectionResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ManualImportResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    relativePath: t.Optional(t.Union([t.String(), t.Null()])),
    folderName: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    series: t.Optional(SeriesResourceSchema),
    seasonNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    episodes: t.Optional(t.Union([t.Array(EpisodeResourceSchema), t.Null()])),
    episodeFileId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    languages: t.Optional(t.Union([t.Array(LanguageSchema), t.Null()])),
    qualityWeight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    downloadId: t.Optional(t.Union([t.String(), t.Null()])),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    customFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    indexerFlags: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    releaseType: t.Optional(ReleaseTypeSchema),
    rejections: t.Optional(t.Union([t.Array(ImportRejectionResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ProperDownloadTypesSchema = t.UnionEnum(
  ['preferAndUpgrade', 'doNotUpgrade', 'doNotPrefer'],
  { default: undefined },
)

export const RescanAfterRefreshTypeSchema = t.UnionEnum(['always', 'afterManual', 'never'], {
  default: undefined,
})

export const SeasonPackUpgradeTypeSchema = t.UnionEnum(['all', 'threshold', 'any'], {
  default: undefined,
})

export const MediaManagementConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    autoUnmonitorPreviouslyDownloadedEpisodes: t.Optional(t.Boolean()),
    recycleBin: t.Optional(t.Union([t.String(), t.Null()])),
    recycleBinCleanupDays: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    downloadPropersAndRepacks: t.Optional(ProperDownloadTypesSchema),
    createEmptySeriesFolders: t.Optional(t.Boolean()),
    deleteEmptyFolders: t.Optional(t.Boolean()),
    fileDate: t.Optional(FileDateTypeSchema),
    rescanAfterRefresh: t.Optional(RescanAfterRefreshTypeSchema),
    setPermissionsLinux: t.Optional(t.Boolean()),
    chmodFolder: t.Optional(t.Union([t.String(), t.Null()])),
    chownGroup: t.Optional(t.Union([t.String(), t.Null()])),
    episodeTitleRequired: t.Optional(EpisodeTitleRequiredTypeSchema),
    skipFreeSpaceCheckWhenGrabbing: t.Optional(t.Boolean()),
    skipFreeSpaceCheckWhenImporting: t.Optional(t.Boolean()),
    minimumFreeSpaceWhenImporting: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    copyUsingHardlinks: t.Optional(t.Boolean()),
    useScriptImport: t.Optional(t.Boolean()),
    scriptImportPath: t.Optional(t.Union([t.String(), t.Null()])),
    importExtraFiles: t.Optional(t.Boolean()),
    extraFileExtensions: t.Optional(t.Union([t.String(), t.Null()])),
    enableMediaInfo: t.Optional(t.Boolean()),
    userRejectedExtensions: t.Optional(t.Union([t.String(), t.Null()])),
    seasonPackUpgrade: t.Optional(SeasonPackUpgradeTypeSchema),
    seasonPackUpgradeThreshold: t.Optional(t.Number({ format: 'double' })),
  },
  { additionalProperties: false },
)

export const MetadataResourceSchema = t.Recursive((Self) =>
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
    },
    { additionalProperties: false },
  ),
)

export const MonitoringOptionsSchema = t.Object(
  {
    ignoreEpisodesWithFiles: t.Optional(t.Boolean()),
    ignoreEpisodesWithoutFiles: t.Optional(t.Boolean()),
    monitor: t.Optional(MonitorTypesSchema),
  },
  { additionalProperties: false },
)

export const NamingConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    renameEpisodes: t.Optional(t.Boolean()),
    replaceIllegalCharacters: t.Optional(t.Boolean()),
    colonReplacementFormat: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    customColonReplacementFormat: t.Optional(t.Union([t.String(), t.Null()])),
    multiEpisodeStyle: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    standardEpisodeFormat: t.Optional(t.Union([t.String(), t.Null()])),
    dailyEpisodeFormat: t.Optional(t.Union([t.String(), t.Null()])),
    animeEpisodeFormat: t.Optional(t.Union([t.String(), t.Null()])),
    seriesFolderFormat: t.Optional(t.Union([t.String(), t.Null()])),
    seasonFolderFormat: t.Optional(t.Union([t.String(), t.Null()])),
    specialsFolderFormat: t.Optional(t.Union([t.String(), t.Null()])),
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
      onDownload: t.Optional(t.Boolean()),
      onUpgrade: t.Optional(t.Boolean()),
      onImportComplete: t.Optional(t.Boolean()),
      onRename: t.Optional(t.Boolean()),
      onSeriesAdd: t.Optional(t.Boolean()),
      onSeriesDelete: t.Optional(t.Boolean()),
      onEpisodeFileDelete: t.Optional(t.Boolean()),
      onEpisodeFileDeleteForUpgrade: t.Optional(t.Boolean()),
      onHealthIssue: t.Optional(t.Boolean()),
      includeHealthWarnings: t.Optional(t.Boolean()),
      onHealthRestored: t.Optional(t.Boolean()),
      onApplicationUpdate: t.Optional(t.Boolean()),
      onManualInteractionRequired: t.Optional(t.Boolean()),
      supportsOnGrab: t.Optional(t.Boolean()),
      supportsOnDownload: t.Optional(t.Boolean()),
      supportsOnUpgrade: t.Optional(t.Boolean()),
      supportsOnImportComplete: t.Optional(t.Boolean()),
      supportsOnRename: t.Optional(t.Boolean()),
      supportsOnSeriesAdd: t.Optional(t.Boolean()),
      supportsOnSeriesDelete: t.Optional(t.Boolean()),
      supportsOnEpisodeFileDelete: t.Optional(t.Boolean()),
      supportsOnEpisodeFileDeleteForUpgrade: t.Optional(t.Boolean()),
      supportsOnHealthIssue: t.Optional(t.Boolean()),
      supportsOnHealthRestored: t.Optional(t.Boolean()),
      supportsOnApplicationUpdate: t.Optional(t.Boolean()),
      supportsOnManualInteractionRequired: t.Optional(t.Boolean()),
      testCommand: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const SeriesTitleInfoSchema = t.Object(
  {
    title: t.Optional(t.Union([t.String(), t.Null()])),
    titleWithoutYear: t.Optional(t.Union([t.String(), t.Null()])),
    year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    allTitles: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const ParsedEpisodeInfoResourceSchema = t.Object(
  {
    releaseTitle: t.Optional(t.Union([t.String(), t.Null()])),
    seriesTitle: t.Optional(t.Union([t.String(), t.Null()])),
    seriesTitleInfo: t.Optional(SeriesTitleInfoSchema),
    quality: t.Optional(QualityModelSchema),
    seasonNumbers: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    seasonNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    episodeNumbers: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    absoluteEpisodeNumbers: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    specialAbsoluteEpisodeNumbers: t.Optional(
      t.Union([t.Array(t.Number({ format: 'double' })), t.Null()]),
    ),
    airDate: t.Optional(t.Union([t.String(), t.Null()])),
    languages: t.Optional(t.Union([t.Array(LanguageSchema), t.Null()])),
    fullSeason: t.Optional(t.Boolean()),
    isPartialSeason: t.Optional(t.Boolean()),
    isMultiSeason: t.Optional(t.Boolean()),
    isSeasonExtra: t.Optional(t.Boolean()),
    isSplitEpisode: t.Optional(t.Boolean()),
    isMiniSeries: t.Optional(t.Boolean()),
    special: t.Optional(t.Boolean()),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
    releaseHash: t.Optional(t.Union([t.String(), t.Null()])),
    seasonPart: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    releaseTokens: t.Optional(t.Union([t.String(), t.Null()])),
    dailyPart: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    isDaily: t.Optional(t.Boolean()),
    isAbsoluteNumbering: t.Optional(t.Boolean()),
    isPossibleSpecialEpisode: t.Optional(t.Boolean()),
    isPossibleSceneSeasonSpecial: t.Optional(t.Boolean()),
    releaseType: t.Optional(ReleaseTypeSchema),
  },
  { additionalProperties: false },
)

export const ParseResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    parsedEpisodeInfo: t.Optional(ParsedEpisodeInfoResourceSchema),
    series: t.Optional(SeriesResourceSchema),
    episodes: t.Optional(t.Union([t.Array(EpisodeResourceSchema), t.Null()])),
    languages: t.Optional(t.Union([t.Array(LanguageSchema), t.Null()])),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    customFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const PingResourceSchema = t.Object(
  { status: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const ProblemDetailsSchema = t.Object(
  {
    type: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    detail: t.Optional(t.Union([t.String(), t.Null()])),
    instance: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: t.Unknown() },
)

export const ProfileFormatItemResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    format: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    score: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const QualityDefinitionLimitsResourceSchema = t.Object(
  {
    min: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const QualityDefinitionResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    quality: t.Optional(QualitySchema),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    weight: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    minSize: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    maxSize: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    preferredSize: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const QualityProfileQualityItemResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      quality: t.Optional(QualitySchema),
      items: t.Optional(t.Union([t.Array(Self), t.Null()])),
      allowed: t.Optional(t.Boolean()),
      minSize: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
      maxSize: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
      preferredSize: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const QualityProfileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    upgradeAllowed: t.Optional(t.Boolean()),
    cutoff: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    items: t.Optional(t.Union([t.Array(QualityProfileQualityItemResourceSchema), t.Null()])),
    minFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    cutoffFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    minUpgradeFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    formatItems: t.Optional(t.Union([t.Array(ProfileFormatItemResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const QueueBulkResourceSchema = t.Object(
  {
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const QueueStatusSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const TrackedDownloadStatusSchema = t.UnionEnum(['ok', 'warning', 'error'], {
  default: undefined,
})

export const TrackedDownloadStateSchema = t.UnionEnum(
  [
    'downloading',
    'importBlocked',
    'importPending',
    'importing',
    'imported',
    'failedPending',
    'failed',
    'ignored',
  ],
  { default: undefined },
)

export const TrackedDownloadStatusMessageSchema = t.Object(
  {
    title: t.Optional(t.Union([t.String(), t.Null()])),
    messages: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const QueueResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seriesId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    episodeId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    seasonNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    series: t.Optional(SeriesResourceSchema),
    episode: t.Optional(EpisodeResourceSchema),
    languages: t.Optional(t.Union([t.Array(LanguageSchema), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    customFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    size: t.Optional(t.Number({ format: 'double' })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    estimatedCompletionTime: t.Optional(t.Union([t.Date(), t.Null()])),
    added: t.Optional(t.Union([t.Date(), t.Null()])),
    status: t.Optional(QueueStatusSchema),
    trackedDownloadStatus: t.Optional(TrackedDownloadStatusSchema),
    trackedDownloadState: t.Optional(TrackedDownloadStateSchema),
    statusMessages: t.Optional(t.Union([t.Array(TrackedDownloadStatusMessageSchema), t.Null()])),
    errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
    downloadId: t.Optional(t.Union([t.String(), t.Null()])),
    protocol: t.Optional(DownloadProtocolSchema),
    downloadClient: t.Optional(t.Union([t.String(), t.Null()])),
    downloadClientHasPostImportCategory: t.Optional(t.Boolean()),
    indexer: t.Optional(t.Union([t.String(), t.Null()])),
    outputPath: t.Optional(t.Union([t.String(), t.Null()])),
    episodeHasFile: t.Optional(t.Boolean()),
    sizeleft: t.Optional(t.Number({ format: 'double', deprecated: true })),
    timeleft: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
  },
  { additionalProperties: false },
)

export const QueueResourcePagingResourceSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sortKey: t.Optional(t.Union([t.String(), t.Null()])),
    sortDirection: t.Optional(SortDirectionSchema),
    totalRecords: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    records: t.Optional(t.Union([t.Array(QueueResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const QueueStatusResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    unknownCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    errors: t.Optional(t.Boolean()),
    warnings: t.Optional(t.Boolean()),
    unknownErrors: t.Optional(t.Boolean()),
    unknownWarnings: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ReleaseEpisodeResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seasonNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    episodeNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    absoluteEpisodeNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ReleaseProfileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    enabled: t.Optional(t.Boolean()),
    required: t.Optional(t.Unknown()),
    ignored: t.Optional(t.Unknown()),
    airDateRestriction: t.Optional(t.Boolean()),
    airDateGracePeriod: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    allowSeasonPackWithoutAllEpisodesAired: t.Optional(t.Boolean()),
    indexerId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        t.Null(),
      ]),
    ),
    excludedTags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ReleaseResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    guid: t.Optional(t.Union([t.String(), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    qualityWeight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    age: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ageHours: t.Optional(t.Number({ format: 'double' })),
    ageMinutes: t.Optional(t.Number({ format: 'double' })),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    indexerId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    indexer: t.Optional(t.Union([t.String(), t.Null()])),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
    subGroup: t.Optional(t.Union([t.String(), t.Null()])),
    releaseHash: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    fullSeason: t.Optional(t.Boolean()),
    sceneSource: t.Optional(t.Boolean()),
    seasonNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seasonNumbers: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    languages: t.Optional(t.Union([t.Array(LanguageSchema), t.Null()])),
    languageWeight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    airDate: t.Optional(t.Union([t.String(), t.Null()])),
    seriesTitle: t.Optional(t.Union([t.String(), t.Null()])),
    episodeNumbers: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    absoluteEpisodeNumbers: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    mappedSeasonNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    mappedEpisodeNumbers: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    mappedAbsoluteEpisodeNumbers: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    mappedSeriesId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    mappedEpisodeInfo: t.Optional(t.Union([t.Array(ReleaseEpisodeResourceSchema), t.Null()])),
    approved: t.Optional(t.Boolean()),
    temporarilyRejected: t.Optional(t.Boolean()),
    rejected: t.Optional(t.Boolean()),
    tvdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tvRageId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    imdbId: t.Optional(t.Union([t.String(), t.Null()])),
    rejections: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    publishDate: t.Optional(t.Date()),
    commentUrl: t.Optional(t.Union([t.String(), t.Null()])),
    downloadUrl: t.Optional(t.Union([t.String(), t.Null()])),
    infoUrl: t.Optional(t.Union([t.String(), t.Null()])),
    episodeRequested: t.Optional(t.Boolean()),
    downloadAllowed: t.Optional(t.Boolean()),
    releaseWeight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    customFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sceneMapping: t.Optional(AlternateTitleResourceSchema),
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
    indexerFlags: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    isDaily: t.Optional(t.Boolean()),
    isAbsoluteNumbering: t.Optional(t.Boolean()),
    isPossibleSpecialEpisode: t.Optional(t.Boolean()),
    special: t.Optional(t.Boolean()),
    seriesId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    episodeId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    episodeIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    downloadClientId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    downloadClient: t.Optional(t.Union([t.String(), t.Null()])),
    shouldOverride: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RemotePathMappingResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    host: t.Optional(t.Union([t.String(), t.Null()])),
    remotePath: t.Optional(t.Union([t.String(), t.Null()])),
    localPath: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RenameEpisodeResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seasonNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    episodeNumbers: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    episodeFileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    existingPath: t.Optional(t.Union([t.String(), t.Null()])),
    newPath: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UnmappedFolderSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    relativePath: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RootFolderResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    accessible: t.Optional(t.Boolean()),
    freeSpace: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    totalSpace: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    unmappedFolders: t.Optional(t.Union([t.Array(UnmappedFolderSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const RuntimeModeSchema = t.UnionEnum(['console', 'service', 'tray'], { default: undefined })

export const SeasonPassSeriesResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    monitored: t.Optional(t.Union([t.Boolean(), t.Null()])),
    seasons: t.Optional(t.Union([t.Array(SeasonResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const SeasonPassResourceSchema = t.Object(
  {
    series: t.Optional(t.Union([t.Array(SeasonPassSeriesResourceSchema), t.Null()])),
    monitoringOptions: t.Optional(MonitoringOptionsSchema),
  },
  { additionalProperties: false },
)

export const SeriesEditorResourceSchema = t.Object(
  {
    seriesIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    monitored: t.Optional(t.Union([t.Boolean(), t.Null()])),
    monitorNewItems: t.Optional(NewItemMonitorTypesSchema),
    qualityProfileId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    language: t.Optional(LanguageSchema),
    seriesType: t.Optional(SeriesTypesSchema),
    seasonFolder: t.Optional(t.Union([t.Boolean(), t.Null()])),
    rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    applyTags: t.Optional(ApplyTagsSchema),
    moveFiles: t.Optional(t.Boolean()),
    deleteFiles: t.Optional(t.Boolean()),
    addImportListExclusion: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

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
    isContainerized: t.Optional(t.Boolean()),
    mode: t.Optional(RuntimeModeSchema),
    branch: t.Optional(t.Union([t.String(), t.Null()])),
    authentication: t.Optional(AuthenticationTypeSchema),
    sqliteVersion: t.Optional(t.Union([t.String(), t.Null()])),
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
    databaseVersion: t.Optional(t.Union([t.String(), t.Null()])),
    databaseType: t.Optional(DatabaseTypeSchema),
  },
  { additionalProperties: false },
)

export const TagDetailsResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    delayProfileIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    importListIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    notificationIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    restrictionIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    excludedReleaseProfileIds: t.Optional(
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
    downloadClientIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    autoTagIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    seriesIds: t.Optional(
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
    timeZone: t.Optional(t.Union([t.String(), t.Null()])),
    showRelativeDates: t.Optional(t.Boolean()),
    enableColorImpairedMode: t.Optional(t.Boolean()),
    theme: t.Optional(t.Union([t.String(), t.Null()])),
    uiLanguage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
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
