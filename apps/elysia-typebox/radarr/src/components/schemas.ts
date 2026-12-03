import { t } from 'elysia'

export const AddMovieMethodSchema = t.UnionEnum(['manual', 'list', 'collection'], {
  default: undefined,
})

export const MonitorTypesSchema = t.UnionEnum(['movieOnly', 'movieAndCollection', 'none'], {
  default: undefined,
})

export const AddMovieOptionsSchema = t.Object(
  {
    ignoreEpisodesWithFiles: t.Optional(t.Boolean()),
    ignoreEpisodesWithoutFiles: t.Optional(t.Boolean()),
    monitor: t.Optional(MonitorTypesSchema),
    searchForMovie: t.Optional(t.Boolean()),
    addMethod: t.Optional(AddMovieMethodSchema),
  },
  { additionalProperties: false },
)

export const SourceTypeSchema = t.UnionEnum(['tmdb', 'mappings', 'user', 'indexer'], {
  default: undefined,
})

export const AlternativeTitleSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sourceType: t.Optional(SourceTypeSchema),
    movieMetadataId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    cleanTitle: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AlternativeTitleResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sourceType: t.Optional(SourceTypeSchema),
    movieMetadataId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    cleanTitle: t.Optional(t.Union([t.String(), t.Null()])),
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
    dividerAfter: t.Optional(t.Boolean()),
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

export const BackupRestoreErrorResourceSchema = t.Object(
  { error: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const BackupRestoreResourceSchema = t.Object(
  { restartRequired: t.Optional(t.Boolean()) },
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
  ['unknown', 'cam', 'telesync', 'telecine', 'workprint', 'dvd', 'tv', 'webdl', 'webrip', 'bluray'],
  { default: undefined },
)

export const ModifierSchema = t.UnionEnum(
  ['none', 'regional', 'screener', 'rawhd', 'brdisk', 'remux'],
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
    modifier: t.Optional(ModifierSchema),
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

export const MovieStatusTypeSchema = t.UnionEnum(
  ['tba', 'announced', 'inCinemas', 'released', 'deleted'],
  { default: undefined },
)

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

export const RatingTypeSchema = t.UnionEnum(['user', 'critic'], { default: undefined })

export const RatingChildSchema = t.Object(
  {
    votes: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    value: t.Optional(t.Number({ format: 'double' })),
    type: t.Optional(RatingTypeSchema),
  },
  { additionalProperties: false },
)

export const RatingsSchema = t.Object(
  {
    imdb: t.Optional(RatingChildSchema),
    tmdb: t.Optional(RatingChildSchema),
    metacritic: t.Optional(RatingChildSchema),
    rottenTomatoes: t.Optional(RatingChildSchema),
    trakt: t.Optional(RatingChildSchema),
  },
  { additionalProperties: false },
)

export const MediaInfoAudioStreamResourceSchema = t.Object(
  {
    language: t.Optional(t.Union([t.String(), t.Null()])),
    codec: t.Optional(t.Union([t.String(), t.Null()])),
    profile: t.Optional(t.Union([t.String(), t.Null()])),
    bitrate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    channels: t.Optional(t.Number({ format: 'double' })),
    channelPositions: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MediaInfoSubtitleStreamResourceSchema = t.Object(
  {
    language: t.Optional(t.Union([t.String(), t.Null()])),
    format: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    forced: t.Optional(t.Union([t.Boolean(), t.Null()])),
    hearingImpaired: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MediaInfoResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    audioBitrate: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, deprecated: true }),
    ),
    audioChannels: t.Optional(t.Number({ format: 'double', deprecated: true })),
    audioCodec: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    audioLanguages: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    audioStreamCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, deprecated: true }),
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
    subtitles: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    audioStreams: t.Optional(t.Union([t.Array(MediaInfoAudioStreamResourceSchema), t.Null()])),
    subtitleStreams: t.Optional(
      t.Union([t.Array(MediaInfoSubtitleStreamResourceSchema), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const MovieFileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    movieId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    relativePath: t.Optional(t.Union([t.String(), t.Null()])),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    dateAdded: t.Optional(t.Date()),
    sceneName: t.Optional(t.Union([t.String(), t.Null()])),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
    edition: t.Optional(t.Union([t.String(), t.Null()])),
    languages: t.Optional(t.Union([t.Array(LanguageSchema), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    customFormatScore: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    indexerFlags: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    mediaInfo: t.Optional(MediaInfoResourceSchema),
    originalFilePath: t.Optional(t.Union([t.String(), t.Null()])),
    qualityCutoffNotMet: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const MovieCollectionResourceSchema = t.Object(
  {
    title: t.Optional(t.Union([t.String(), t.Null()])),
    tmdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const MovieStatisticsResourceSchema = t.Object(
  {
    movieFileCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sizeOnDisk: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    releaseGroups: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    movieFileQualities: t.Optional(t.Union([t.Array(QualitySchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const MovieResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    originalTitle: t.Optional(t.Union([t.String(), t.Null()])),
    originalLanguage: t.Optional(LanguageSchema),
    alternateTitles: t.Optional(t.Union([t.Array(AlternativeTitleResourceSchema), t.Null()])),
    secondaryYear: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    secondaryYearSourceId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sortTitle: t.Optional(t.Union([t.String(), t.Null()])),
    sizeOnDisk: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    status: t.Optional(MovieStatusTypeSchema),
    overview: t.Optional(t.Union([t.String(), t.Null()])),
    inCinemas: t.Optional(t.Union([t.Date(), t.Null()])),
    physicalRelease: t.Optional(t.Union([t.Date(), t.Null()])),
    digitalRelease: t.Optional(t.Union([t.Date(), t.Null()])),
    releaseDate: t.Optional(t.Union([t.Date(), t.Null()])),
    physicalReleaseNote: t.Optional(t.Union([t.String(), t.Null()])),
    images: t.Optional(t.Union([t.Array(MediaCoverSchema), t.Null()])),
    website: t.Optional(t.Union([t.String(), t.Null()])),
    remotePoster: t.Optional(t.Union([t.String(), t.Null()])),
    year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    youTubeTrailerId: t.Optional(t.Union([t.String(), t.Null()])),
    studio: t.Optional(t.Union([t.String(), t.Null()])),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    qualityProfileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    hasFile: t.Optional(t.Union([t.Boolean(), t.Null()])),
    movieFileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    monitored: t.Optional(t.Boolean()),
    minimumAvailability: t.Optional(MovieStatusTypeSchema),
    isAvailable: t.Optional(t.Boolean()),
    folderName: t.Optional(t.Union([t.String(), t.Null()])),
    runtime: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cleanTitle: t.Optional(t.Union([t.String(), t.Null()])),
    imdbId: t.Optional(t.Union([t.String(), t.Null()])),
    tmdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    titleSlug: t.Optional(t.Union([t.String(), t.Null()])),
    rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
    folder: t.Optional(t.Union([t.String(), t.Null()])),
    certification: t.Optional(t.Union([t.String(), t.Null()])),
    genres: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    keywords: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        t.Null(),
      ]),
    ),
    added: t.Optional(t.Date()),
    addOptions: t.Optional(AddMovieOptionsSchema),
    ratings: t.Optional(RatingsSchema),
    movieFile: t.Optional(MovieFileResourceSchema),
    collection: t.Optional(MovieCollectionResourceSchema),
    popularity: t.Optional(t.Number({ format: 'float' })),
    lastSearchTime: t.Optional(t.Union([t.Date(), t.Null()])),
    statistics: t.Optional(MovieStatisticsResourceSchema),
  },
  { additionalProperties: false },
)

export const BlocklistResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    movieId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sourceTitle: t.Optional(t.Union([t.String(), t.Null()])),
    languages: t.Optional(t.Union([t.Array(LanguageSchema), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    date: t.Optional(t.Date()),
    protocol: t.Optional(DownloadProtocolSchema),
    indexer: t.Optional(t.Union([t.String(), t.Null()])),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    movie: t.Optional(MovieResourceSchema),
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

export const CalendarReleaseTypeSchema = t.UnionEnum(
  ['cinemaRelease', 'digitalRelease', 'physicalRelease'],
  { default: undefined },
)

export const CertificateValidationTypeSchema = t.UnionEnum(
  ['enabled', 'disabledForLocalAddresses', 'disabled'],
  { default: undefined },
)

export const CollectionMovieResourceSchema = t.Object(
  {
    tmdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    imdbId: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    cleanTitle: t.Optional(t.Union([t.String(), t.Null()])),
    sortTitle: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(MovieStatusTypeSchema),
    overview: t.Optional(t.Union([t.String(), t.Null()])),
    runtime: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    images: t.Optional(t.Union([t.Array(MediaCoverSchema), t.Null()])),
    year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ratings: t.Optional(RatingsSchema),
    genres: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    folder: t.Optional(t.Union([t.String(), t.Null()])),
    isExisting: t.Optional(t.Boolean()),
    isExcluded: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const CollectionResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    sortTitle: t.Optional(t.Union([t.String(), t.Null()])),
    tmdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    images: t.Optional(t.Union([t.Array(MediaCoverSchema), t.Null()])),
    overview: t.Optional(t.Union([t.String(), t.Null()])),
    monitored: t.Optional(t.Boolean()),
    rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
    qualityProfileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    searchOnAdd: t.Optional(t.Boolean()),
    minimumAvailability: t.Optional(MovieStatusTypeSchema),
    movies: t.Optional(t.Union([t.Array(CollectionMovieResourceSchema), t.Null()])),
    missingMovies: t.Optional(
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
  },
  { additionalProperties: false },
)

export const CollectionUpdateResourceSchema = t.Object(
  {
    collectionIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    monitored: t.Optional(t.Union([t.Boolean(), t.Null()])),
    monitorMovies: t.Optional(t.Union([t.Boolean(), t.Null()])),
    searchOnAdd: t.Optional(t.Union([t.Boolean(), t.Null()])),
    qualityProfileId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
    minimumAvailability: t.Optional(MovieStatusTypeSchema),
  },
  { additionalProperties: false },
)

export const ColonReplacementFormatSchema = t.UnionEnum(
  ['delete', 'dash', 'spaceDash', 'spaceDashSpace', 'smart'],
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

export const CommandResultSchema = t.UnionEnum(['unknown', 'successful', 'unsuccessful'], {
  default: undefined,
})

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

export const CreditTypeSchema = t.UnionEnum(['cast', 'crew'], { default: undefined })

export const CreditResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    personName: t.Optional(t.Union([t.String(), t.Null()])),
    creditTmdbId: t.Optional(t.Union([t.String(), t.Null()])),
    personTmdbId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    movieMetadataId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    images: t.Optional(t.Union([t.Array(MediaCoverSchema), t.Null()])),
    department: t.Optional(t.Union([t.String(), t.Null()])),
    job: t.Optional(t.Union([t.String(), t.Null()])),
    character: t.Optional(t.Union([t.String(), t.Null()])),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    type: t.Optional(CreditTypeSchema),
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
    checkForFinishedDownloadInterval: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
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

export const ExtraFileTypeSchema = t.UnionEnum(['subtitle', 'metadata', 'other'], {
  default: undefined,
})

export const ExtraFileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    movieId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    movieFileId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    relativePath: t.Optional(t.Union([t.String(), t.Null()])),
    extension: t.Optional(t.Union([t.String(), t.Null()])),
    languageTags: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(ExtraFileTypeSchema),
  },
  { additionalProperties: false },
)

export const FileDateTypeSchema = t.UnionEnum(['none', 'cinemas', 'release'], {
  default: undefined,
})

export const FileSystemEntityTypeSchema = t.UnionEnum(['parent', 'drive', 'folder', 'file'], {
  default: undefined,
})

export const FileSystemMediaFileResourceSchema = t.Object(
  {
    path: t.Optional(t.Union([t.String(), t.Null()])),
    relativePath: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const FileSystemModelSchema = t.Object(
  {
    type: t.Optional(FileSystemEntityTypeSchema),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    extension: t.Optional(t.Union([t.String(), t.Null()])),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    lastModified: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  { additionalProperties: false },
)

export const FileSystemResultSchema = t.Object(
  {
    parent: t.Optional(t.Union([t.String(), t.Null()])),
    directories: t.Optional(t.Union([t.Array(FileSystemModelSchema), t.Null()])),
    files: t.Optional(t.Union([t.Array(FileSystemModelSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const FileSystemTypeResourceSchema = t.Object(
  { type: t.Optional(FileSystemEntityTypeSchema) },
  { additionalProperties: false },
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

export const MovieHistoryEventTypeSchema = t.UnionEnum(
  [
    'unknown',
    'grabbed',
    'downloadFolderImported',
    'downloadFailed',
    'movieFileDeleted',
    'movieFolderImported',
    'movieFileRenamed',
    'downloadIgnored',
  ],
  { default: undefined },
)

export const HistoryResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    movieId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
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
    eventType: t.Optional(MovieHistoryEventTypeSchema),
    data: t.Optional(t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()])),
    movie: t.Optional(MovieResourceSchema),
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
    enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    enableAuto: t.Optional(t.Union([t.Boolean(), t.Null()])),
    rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
    qualityProfileId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    minimumAvailability: t.Optional(MovieStatusTypeSchema),
  },
  { additionalProperties: false },
)

export const ImportListConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    listSyncLevel: t.Optional(t.Union([t.String(), t.Null()])),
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

export const ImportListExclusionResourceSchema = t.Recursive((Self) =>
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
      tmdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      movieTitle: t.Optional(t.Union([t.String(), t.Null()])),
      movieYear: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
    },
    { additionalProperties: false },
  ),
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

export const MovieTranslationSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    movieMetadataId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    cleanTitle: t.Optional(t.Union([t.String(), t.Null()])),
    overview: t.Optional(t.Union([t.String(), t.Null()])),
    language: t.Optional(LanguageSchema),
  },
  { additionalProperties: false },
)

export const MovieMetadataSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tmdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    images: t.Optional(t.Union([t.Array(MediaCoverSchema), t.Null()])),
    genres: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    keywords: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    inCinemas: t.Optional(t.Union([t.Date(), t.Null()])),
    physicalRelease: t.Optional(t.Union([t.Date(), t.Null()])),
    digitalRelease: t.Optional(t.Union([t.Date(), t.Null()])),
    certification: t.Optional(t.Union([t.String(), t.Null()])),
    year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ratings: t.Optional(RatingsSchema),
    collectionTmdbId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    collectionTitle: t.Optional(t.Union([t.String(), t.Null()])),
    lastInfoSync: t.Optional(t.Union([t.Date(), t.Null()])),
    runtime: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    website: t.Optional(t.Union([t.String(), t.Null()])),
    imdbId: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    cleanTitle: t.Optional(t.Union([t.String(), t.Null()])),
    sortTitle: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(MovieStatusTypeSchema),
    overview: t.Optional(t.Union([t.String(), t.Null()])),
    alternativeTitles: t.Optional(t.Union([t.Array(AlternativeTitleSchema), t.Null()])),
    translations: t.Optional(t.Union([t.Array(MovieTranslationSchema), t.Null()])),
    secondaryYear: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    youTubeTrailerId: t.Optional(t.Union([t.String(), t.Null()])),
    studio: t.Optional(t.Union([t.String(), t.Null()])),
    originalTitle: t.Optional(t.Union([t.String(), t.Null()])),
    cleanOriginalTitle: t.Optional(t.Union([t.String(), t.Null()])),
    originalLanguage: t.Optional(LanguageSchema),
    recommendations: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    popularity: t.Optional(t.Number({ format: 'float' })),
    isRecentMovie: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const MovieCollectionSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    cleanTitle: t.Optional(t.Union([t.String(), t.Null()])),
    sortTitle: t.Optional(t.Union([t.String(), t.Null()])),
    tmdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    overview: t.Optional(t.Union([t.String(), t.Null()])),
    monitored: t.Optional(t.Boolean()),
    qualityProfileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
    searchOnAdd: t.Optional(t.Boolean()),
    minimumAvailability: t.Optional(MovieStatusTypeSchema),
    lastInfoSync: t.Optional(t.Union([t.Date(), t.Null()])),
    images: t.Optional(t.Union([t.Array(MediaCoverSchema), t.Null()])),
    added: t.Optional(t.Date()),
    movies: t.Optional(t.Union([t.Array(MovieMetadataSchema), t.Null()])),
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

export const ImportListMoviesResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    sortTitle: t.Optional(t.Union([t.String(), t.Null()])),
    originalLanguage: t.Optional(LanguageSchema),
    status: t.Optional(MovieStatusTypeSchema),
    overview: t.Optional(t.Union([t.String(), t.Null()])),
    inCinemas: t.Optional(t.Union([t.Date(), t.Null()])),
    physicalRelease: t.Optional(t.Union([t.Date(), t.Null()])),
    digitalRelease: t.Optional(t.Union([t.Date(), t.Null()])),
    images: t.Optional(t.Union([t.Array(MediaCoverSchema), t.Null()])),
    website: t.Optional(t.Union([t.String(), t.Null()])),
    remotePoster: t.Optional(t.Union([t.String(), t.Null()])),
    year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    youTubeTrailerId: t.Optional(t.Union([t.String(), t.Null()])),
    studio: t.Optional(t.Union([t.String(), t.Null()])),
    runtime: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    imdbId: t.Optional(t.Union([t.String(), t.Null()])),
    tmdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    folder: t.Optional(t.Union([t.String(), t.Null()])),
    certification: t.Optional(t.Union([t.String(), t.Null()])),
    popularity: t.Optional(t.Number({ format: 'float' })),
    genres: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    ratings: t.Optional(RatingsSchema),
    collection: t.Optional(MovieCollectionSchema),
    isExcluded: t.Optional(t.Boolean()),
    isExisting: t.Optional(t.Boolean()),
    isTrending: t.Optional(t.Boolean()),
    isPopular: t.Optional(t.Boolean()),
    isRecommendation: t.Optional(t.Boolean()),
    lists: t.Optional(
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

export const ImportListTypeSchema = t.UnionEnum(
  ['program', 'tmdb', 'trakt', 'plex', 'simkl', 'other', 'advanced'],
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
      enabled: t.Optional(t.Boolean()),
      enableAuto: t.Optional(t.Boolean()),
      monitor: t.Optional(MonitorTypesSchema),
      rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
      qualityProfileId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      searchOnAdd: t.Optional(t.Boolean()),
      minimumAvailability: t.Optional(MovieStatusTypeSchema),
      listType: t.Optional(ImportListTypeSchema),
      listOrder: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      minRefreshInterval: t.Optional(t.String()),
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
  },
  { additionalProperties: false },
)

export const IndexerConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    minimumAge: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maximumSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    retention: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    rssSyncInterval: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    preferIndexerFlags: t.Optional(t.Boolean()),
    availabilityDelay: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    allowHardcodedSubs: t.Optional(t.Boolean()),
    whitelistedHardcodedSubs: t.Optional(t.Union([t.String(), t.Null()])),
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
      downloadClientId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
    },
    { additionalProperties: false },
  ),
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
    movieId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    movie: t.Optional(MovieResourceSchema),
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
    movie: t.Optional(MovieResourceSchema),
    movieFileId: t.Optional(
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

export const MediaManagementConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    autoUnmonitorPreviouslyDownloadedMovies: t.Optional(t.Boolean()),
    recycleBin: t.Optional(t.Union([t.String(), t.Null()])),
    recycleBinCleanupDays: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    downloadPropersAndRepacks: t.Optional(ProperDownloadTypesSchema),
    createEmptyMovieFolders: t.Optional(t.Boolean()),
    deleteEmptyFolders: t.Optional(t.Boolean()),
    fileDate: t.Optional(FileDateTypeSchema),
    rescanAfterRefresh: t.Optional(RescanAfterRefreshTypeSchema),
    autoRenameFolders: t.Optional(t.Boolean()),
    pathsDefaultStatic: t.Optional(t.Boolean()),
    setPermissionsLinux: t.Optional(t.Boolean()),
    chmodFolder: t.Optional(t.Union([t.String(), t.Null()])),
    chownGroup: t.Optional(t.Union([t.String(), t.Null()])),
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
  },
  { additionalProperties: false },
)

export const TMDbCountryCodeSchema = t.UnionEnum(
  ['au', 'br', 'ca', 'fr', 'de', 'gb', 'in', 'ie', 'it', 'nz', 'ro', 'es', 'us'],
  { default: undefined },
)

export const MetadataConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    certificationCountry: t.Optional(TMDbCountryCodeSchema),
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

export const MovieEditorResourceSchema = t.Object(
  {
    movieIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    monitored: t.Optional(t.Union([t.Boolean(), t.Null()])),
    qualityProfileId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    minimumAvailability: t.Optional(MovieStatusTypeSchema),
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
    addImportExclusion: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const MovieFileListResourceSchema = t.Object(
  {
    movieFileIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    languages: t.Optional(t.Union([t.Array(LanguageSchema), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    edition: t.Optional(t.Union([t.String(), t.Null()])),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
    sceneName: t.Optional(t.Union([t.String(), t.Null()])),
    indexerFlags: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const MovieFolderResourceSchema = t.Object(
  { folder: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const MovieResourcePagingResourceSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sortKey: t.Optional(t.Union([t.String(), t.Null()])),
    sortDirection: t.Optional(SortDirectionSchema),
    totalRecords: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    records: t.Optional(t.Union([t.Array(MovieResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const MovieRuntimeFormatTypeSchema = t.UnionEnum(['hoursMinutes', 'minutes'], {
  default: undefined,
})

export const NamingConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    renameMovies: t.Optional(t.Boolean()),
    replaceIllegalCharacters: t.Optional(t.Boolean()),
    colonReplacementFormat: t.Optional(ColonReplacementFormatSchema),
    standardMovieFormat: t.Optional(t.Union([t.String(), t.Null()])),
    movieFolderFormat: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const NamingExampleResourceSchema = t.Object(
  {
    movieExample: t.Optional(t.Union([t.String(), t.Null()])),
    movieFolderExample: t.Optional(t.Union([t.String(), t.Null()])),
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
      onRename: t.Optional(t.Boolean()),
      onMovieAdded: t.Optional(t.Boolean()),
      onMovieDelete: t.Optional(t.Boolean()),
      onMovieFileDelete: t.Optional(t.Boolean()),
      onMovieFileDeleteForUpgrade: t.Optional(t.Boolean()),
      onHealthIssue: t.Optional(t.Boolean()),
      includeHealthWarnings: t.Optional(t.Boolean()),
      onHealthRestored: t.Optional(t.Boolean()),
      onApplicationUpdate: t.Optional(t.Boolean()),
      onManualInteractionRequired: t.Optional(t.Boolean()),
      supportsOnGrab: t.Optional(t.Boolean()),
      supportsOnDownload: t.Optional(t.Boolean()),
      supportsOnUpgrade: t.Optional(t.Boolean()),
      supportsOnRename: t.Optional(t.Boolean()),
      supportsOnMovieAdded: t.Optional(t.Boolean()),
      supportsOnMovieDelete: t.Optional(t.Boolean()),
      supportsOnMovieFileDelete: t.Optional(t.Boolean()),
      supportsOnMovieFileDeleteForUpgrade: t.Optional(t.Boolean()),
      supportsOnHealthIssue: t.Optional(t.Boolean()),
      supportsOnHealthRestored: t.Optional(t.Boolean()),
      supportsOnApplicationUpdate: t.Optional(t.Boolean()),
      supportsOnManualInteractionRequired: t.Optional(t.Boolean()),
      testCommand: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const ParsedMovieInfoSchema = t.Object(
  {
    movieTitles: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    originalTitle: t.Optional(t.Union([t.String(), t.Null()])),
    releaseTitle: t.Optional(t.Union([t.String(), t.Null()])),
    simpleReleaseTitle: t.Optional(t.Union([t.String(), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    languages: t.Optional(t.Union([t.Array(LanguageSchema), t.Null()])),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
    releaseHash: t.Optional(t.Union([t.String(), t.Null()])),
    edition: t.Optional(t.Union([t.String(), t.Null()])),
    year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    imdbId: t.Optional(t.Union([t.String(), t.Null()])),
    tmdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    hardcodedSubs: t.Optional(t.Union([t.String(), t.Null()])),
    movieTitle: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    primaryMovieTitle: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  },
  { additionalProperties: false },
)

export const ParseResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    parsedMovieInfo: t.Optional(ParsedMovieInfoSchema),
    movie: t.Optional(MovieResourceSchema),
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

export const SeveritySchema = t.UnionEnum(['error', 'warning', 'info'], { default: undefined })

export const ValidationFailureSchema = t.Object(
  {
    propertyName: t.Optional(t.Union([t.String(), t.Null()])),
    errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
    attemptedValue: t.Optional(t.Unknown()),
    customState: t.Optional(t.Unknown()),
    severity: t.Optional(SeveritySchema),
    errorCode: t.Optional(t.Union([t.String(), t.Null()])),
    formattedMessageArguments: t.Optional(
      t.Union([t.Array(t.Unknown(), { deprecated: true }), t.Null()]),
    ),
    formattedMessagePlaceholderValues: t.Optional(
      t.Union([t.Record(t.String(), t.Unknown()), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const ProviderTestAllResultSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isValid: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    validationFailures: t.Optional(t.Union([t.Array(ValidationFailureSchema), t.Null()])),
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
    language: t.Optional(LanguageSchema),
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
    movieId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    movie: t.Optional(MovieResourceSchema),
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

export const ReleaseHistoryResourceSchema = t.Object(
  {
    grabbed: t.Optional(t.Union([t.Date(), t.Null()])),
    failed: t.Optional(t.Union([t.Date(), t.Null()])),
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
  },
  { additionalProperties: false },
)

export const ReleaseResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    guid: t.Optional(t.Union([t.String(), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    customFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    history: t.Optional(ReleaseHistoryResourceSchema),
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
    sceneSource: t.Optional(t.Boolean()),
    movieTitles: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    languages: t.Optional(t.Union([t.Array(LanguageSchema), t.Null()])),
    mappedMovieId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    approved: t.Optional(t.Boolean()),
    temporarilyRejected: t.Optional(t.Boolean()),
    rejected: t.Optional(t.Boolean()),
    tmdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    imdbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    rejections: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    publishDate: t.Optional(t.Date()),
    commentUrl: t.Optional(t.Union([t.String(), t.Null()])),
    downloadUrl: t.Optional(t.Union([t.String(), t.Null()])),
    infoUrl: t.Optional(t.Union([t.String(), t.Null()])),
    movieRequested: t.Optional(t.Boolean()),
    downloadAllowed: t.Optional(t.Boolean()),
    releaseWeight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    edition: t.Optional(t.Union([t.String(), t.Null()])),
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
    indexerFlags: t.Optional(t.Unknown()),
    movieId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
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

export const RenameMovieResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    movieId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    movieFileId: t.Optional(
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
    unmappedFolders: t.Optional(t.Union([t.Array(UnmappedFolderSchema), t.Null()])),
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
    isContainerized: t.Optional(t.Boolean()),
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

export const SystemRestartResourceSchema = t.Object(
  { restarting: t.Optional(t.Boolean()) },
  { additionalProperties: false },
)

export const SystemShutdownResourceSchema = t.Object(
  { shuttingDown: t.Optional(t.Boolean()) },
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
    releaseProfileIds: t.Optional(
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
    movieIds: t.Optional(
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
    movieRuntimeFormat: t.Optional(MovieRuntimeFormatTypeSchema),
    shortDateFormat: t.Optional(t.Union([t.String(), t.Null()])),
    longDateFormat: t.Optional(t.Union([t.String(), t.Null()])),
    timeFormat: t.Optional(t.Union([t.String(), t.Null()])),
    showRelativeDates: t.Optional(t.Boolean()),
    enableColorImpairedMode: t.Optional(t.Boolean()),
    movieInfoLanguage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    uiLanguage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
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
