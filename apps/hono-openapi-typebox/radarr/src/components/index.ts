import { Type, type Static } from 'typebox'

export const AddMovieMethodSchema = Type.Union(
  [Type.Literal('manual'), Type.Literal('list'), Type.Literal('collection')],
  { ref: 'AddMovieMethod' },
)

export type AddMovieMethod = Static<typeof AddMovieMethodSchema>

export const MonitorTypesSchema = Type.Union(
  [Type.Literal('movieOnly'), Type.Literal('movieAndCollection'), Type.Literal('none')],
  { ref: 'MonitorTypes' },
)

export type MonitorTypes = Static<typeof MonitorTypesSchema>

export const AddMovieOptionsSchema = Type.Object(
  {
    ignoreEpisodesWithFiles: Type.Optional(Type.Boolean()),
    ignoreEpisodesWithoutFiles: Type.Optional(Type.Boolean()),
    monitor: Type.Optional(MonitorTypesSchema),
    searchForMovie: Type.Optional(Type.Boolean()),
    addMethod: Type.Optional(AddMovieMethodSchema),
  },
  { ref: 'AddMovieOptions', additionalProperties: false },
)

export type AddMovieOptions = Static<typeof AddMovieOptionsSchema>

export const SourceTypeSchema = Type.Union(
  [Type.Literal('tmdb'), Type.Literal('mappings'), Type.Literal('user'), Type.Literal('indexer')],
  { ref: 'SourceType' },
)

export type SourceType = Static<typeof SourceTypeSchema>

export const AlternativeTitleSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    sourceType: Type.Optional(SourceTypeSchema),
    movieMetadataId: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AlternativeTitle', additionalProperties: false },
)

export type AlternativeTitle = Static<typeof AlternativeTitleSchema>

export const AlternativeTitleResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    sourceType: Type.Optional(SourceTypeSchema),
    movieMetadataId: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AlternativeTitleResource', additionalProperties: false },
)

export type AlternativeTitleResource = Static<typeof AlternativeTitleResourceSchema>

export const ApiInfoResourceSchema = Type.Object(
  {
    current: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    deprecated: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'ApiInfoResource', additionalProperties: false },
)

export type ApiInfoResource = Static<typeof ApiInfoResourceSchema>

export const ApplyTagsSchema = Type.Union(
  [Type.Literal('add'), Type.Literal('remove'), Type.Literal('replace')],
  { ref: 'ApplyTags' },
)

export type ApplyTags = Static<typeof ApplyTagsSchema>

export const AuthenticationRequiredTypeSchema = Type.Union(
  [
    Type.Literal('enabled'),
    Type.Literal('disabledForLocalAddresses'),
    Type.Literal('disabledForLocalhost'),
  ],
  { ref: 'AuthenticationRequiredType' },
)

export type AuthenticationRequiredType = Static<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = Type.Union(
  [
    Type.Literal('none'),
    Type.Literal('basic'),
    Type.Literal('forms'),
    Type.Literal('external'),
    Type.Literal('oidc'),
  ],
  { ref: 'AuthenticationType' },
)

export type AuthenticationType = Static<typeof AuthenticationTypeSchema>

export const SelectOptionSchema = Type.Object(
  {
    value: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer()),
    hint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    dividerAfter: Type.Optional(Type.Boolean()),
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
    value: Type.Optional(Type.Any()),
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

export const AutoTaggingSpecificationSchemaSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    negate: Type.Optional(Type.Boolean()),
    required: Type.Optional(Type.Boolean()),
    fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
  },
  { ref: 'AutoTaggingSpecificationSchema', additionalProperties: false },
)

export type AutoTaggingSpecificationSchema = Static<typeof AutoTaggingSpecificationSchemaSchema>

export const AutoTaggingResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    removeTagsAutomatically: Type.Optional(Type.Boolean()),
    tags: Type.Optional(
      Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
    ),
    specifications: Type.Optional(
      Type.Union([Type.Array(AutoTaggingSpecificationSchemaSchema), Type.Null()]),
    ),
  },
  { ref: 'AutoTaggingResource', additionalProperties: false },
)

export type AutoTaggingResource = Static<typeof AutoTaggingResourceSchema>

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

export const BackupRestoreErrorResourceSchema = Type.Object(
  { error: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'BackupRestoreErrorResource', additionalProperties: false },
)

export type BackupRestoreErrorResource = Static<typeof BackupRestoreErrorResourceSchema>

export const BackupRestoreResourceSchema = Type.Object(
  { restartRequired: Type.Optional(Type.Boolean()) },
  { ref: 'BackupRestoreResource', additionalProperties: false },
)

export type BackupRestoreResource = Static<typeof BackupRestoreResourceSchema>

export const BlocklistBulkResourceSchema = Type.Object(
  { ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])) },
  { ref: 'BlocklistBulkResource', additionalProperties: false },
)

export type BlocklistBulkResource = Static<typeof BlocklistBulkResourceSchema>

export const LanguageSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Language', additionalProperties: false },
)

export type Language = Static<typeof LanguageSchema>

export const QualitySourceSchema = Type.Union(
  [
    Type.Literal('unknown'),
    Type.Literal('cam'),
    Type.Literal('telesync'),
    Type.Literal('telecine'),
    Type.Literal('workprint'),
    Type.Literal('dvd'),
    Type.Literal('tv'),
    Type.Literal('webdl'),
    Type.Literal('webrip'),
    Type.Literal('bluray'),
  ],
  { ref: 'QualitySource' },
)

export type QualitySource = Static<typeof QualitySourceSchema>

export const ModifierSchema = Type.Union(
  [
    Type.Literal('none'),
    Type.Literal('regional'),
    Type.Literal('screener'),
    Type.Literal('rawhd'),
    Type.Literal('brdisk'),
    Type.Literal('remux'),
  ],
  { ref: 'Modifier' },
)

export type Modifier = Static<typeof ModifierSchema>

export const QualitySchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source: Type.Optional(QualitySourceSchema),
    resolution: Type.Optional(Type.Integer()),
    modifier: Type.Optional(ModifierSchema),
  },
  { ref: 'Quality', additionalProperties: false },
)

export type Quality = Static<typeof QualitySchema>

export const RevisionSchema = Type.Object(
  {
    version: Type.Optional(Type.Integer()),
    real: Type.Optional(Type.Integer()),
    isRepack: Type.Optional(Type.Boolean()),
  },
  { ref: 'Revision', additionalProperties: false },
)

export type Revision = Static<typeof RevisionSchema>

export const QualityModelSchema = Type.Object(
  { quality: Type.Optional(QualitySchema), revision: Type.Optional(RevisionSchema) },
  { ref: 'QualityModel', additionalProperties: false },
)

export type QualityModel = Static<typeof QualityModelSchema>

export const CustomFormatSpecificationSchemaSchema = Type.Cyclic(
  {
    CustomFormatSpecificationSchemaSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        infoLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        negate: Type.Optional(Type.Boolean()),
        required: Type.Optional(Type.Boolean()),
        fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
        presets: Type.Optional(
          Type.Union([Type.Array(Type.Ref('CustomFormatSpecificationSchemaSchema')), Type.Null()]),
        ),
      },
      { additionalProperties: false },
    ),
  },
  'CustomFormatSpecificationSchemaSchema',
  { ref: 'CustomFormatSpecificationSchema' },
)

export type CustomFormatSpecificationSchema = Static<typeof CustomFormatSpecificationSchemaSchema>

export const CustomFormatResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    includeCustomFormatWhenRenaming: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    specifications: Type.Optional(
      Type.Union([Type.Array(CustomFormatSpecificationSchemaSchema), Type.Null()]),
    ),
  },
  { ref: 'CustomFormatResource', additionalProperties: false },
)

export type CustomFormatResource = Static<typeof CustomFormatResourceSchema>

export const DownloadProtocolSchema = Type.Union(
  [Type.Literal('unknown'), Type.Literal('usenet'), Type.Literal('torrent')],
  { ref: 'DownloadProtocol' },
)

export type DownloadProtocol = Static<typeof DownloadProtocolSchema>

export const MovieStatusTypeSchema = Type.Union(
  [
    Type.Literal('tba'),
    Type.Literal('announced'),
    Type.Literal('inCinemas'),
    Type.Literal('released'),
    Type.Literal('deleted'),
  ],
  { ref: 'MovieStatusType' },
)

export type MovieStatusType = Static<typeof MovieStatusTypeSchema>

export const MediaCoverTypesSchema = Type.Union(
  [
    Type.Literal('unknown'),
    Type.Literal('poster'),
    Type.Literal('banner'),
    Type.Literal('fanart'),
    Type.Literal('screenshot'),
    Type.Literal('headshot'),
    Type.Literal('clearlogo'),
  ],
  { ref: 'MediaCoverTypes' },
)

export type MediaCoverTypes = Static<typeof MediaCoverTypesSchema>

export const MediaCoverSchema = Type.Object(
  {
    coverType: Type.Optional(MediaCoverTypesSchema),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    remoteUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MediaCover', additionalProperties: false },
)

export type MediaCover = Static<typeof MediaCoverSchema>

export const RatingTypeSchema = Type.Union([Type.Literal('user'), Type.Literal('critic')], {
  ref: 'RatingType',
})

export type RatingType = Static<typeof RatingTypeSchema>

export const RatingChildSchema = Type.Object(
  {
    votes: Type.Optional(Type.Integer()),
    value: Type.Optional(Type.Number()),
    type: Type.Optional(RatingTypeSchema),
  },
  { ref: 'RatingChild', additionalProperties: false },
)

export type RatingChild = Static<typeof RatingChildSchema>

export const RatingsSchema = Type.Object(
  {
    imdb: Type.Optional(RatingChildSchema),
    tmdb: Type.Optional(RatingChildSchema),
    metacritic: Type.Optional(RatingChildSchema),
    rottenTomatoes: Type.Optional(RatingChildSchema),
    trakt: Type.Optional(RatingChildSchema),
  },
  { ref: 'Ratings', additionalProperties: false },
)

export type Ratings = Static<typeof RatingsSchema>

export const MediaInfoAudioStreamResourceSchema = Type.Object(
  {
    language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    codec: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    profile: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bitrate: Type.Optional(Type.Integer()),
    channels: Type.Optional(Type.Number()),
    channelPositions: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MediaInfoAudioStreamResource', additionalProperties: false },
)

export type MediaInfoAudioStreamResource = Static<typeof MediaInfoAudioStreamResourceSchema>

export const MediaInfoSubtitleStreamResourceSchema = Type.Object(
  {
    language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    forced: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    hearingImpaired: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'MediaInfoSubtitleStreamResource', additionalProperties: false },
)

export type MediaInfoSubtitleStreamResource = Static<typeof MediaInfoSubtitleStreamResourceSchema>

export const MediaInfoResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    audioBitrate: Type.Optional(Type.Integer({ deprecated: true })),
    audioChannels: Type.Optional(Type.Number({ deprecated: true })),
    audioCodec: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    audioLanguages: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    audioStreamCount: Type.Optional(Type.Integer({ deprecated: true })),
    videoBitDepth: Type.Optional(Type.Integer()),
    videoBitrate: Type.Optional(Type.Integer()),
    videoCodec: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    videoFps: Type.Optional(Type.Number()),
    videoDynamicRange: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    videoDynamicRangeType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resolution: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    runTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    scanType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subtitles: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    audioStreams: Type.Optional(
      Type.Union([Type.Array(MediaInfoAudioStreamResourceSchema), Type.Null()]),
    ),
    subtitleStreams: Type.Optional(
      Type.Union([Type.Array(MediaInfoSubtitleStreamResourceSchema), Type.Null()]),
    ),
  },
  { ref: 'MediaInfoResource', additionalProperties: false },
)

export type MediaInfoResource = Static<typeof MediaInfoResourceSchema>

export const MovieFileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    movieId: Type.Optional(Type.Integer()),
    relativePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    size: Type.Optional(Type.Integer()),
    dateAdded: Type.Optional(Type.String({ format: 'date-time' })),
    sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    edition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    indexerFlags: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    mediaInfo: Type.Optional(MediaInfoResourceSchema),
    originalFilePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    qualityCutoffNotMet: Type.Optional(Type.Boolean()),
  },
  { ref: 'MovieFileResource', additionalProperties: false },
)

export type MovieFileResource = Static<typeof MovieFileResourceSchema>

export const MovieCollectionResourceSchema = Type.Object(
  {
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tmdbId: Type.Optional(Type.Integer()),
  },
  { ref: 'MovieCollectionResource', additionalProperties: false },
)

export type MovieCollectionResource = Static<typeof MovieCollectionResourceSchema>

export const MovieStatisticsResourceSchema = Type.Object(
  {
    movieFileCount: Type.Optional(Type.Integer()),
    sizeOnDisk: Type.Optional(Type.Integer()),
    releaseGroups: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    movieFileQualities: Type.Optional(Type.Union([Type.Array(QualitySchema), Type.Null()])),
  },
  { ref: 'MovieStatisticsResource', additionalProperties: false },
)

export type MovieStatisticsResource = Static<typeof MovieStatisticsResourceSchema>

export const MovieResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    originalTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    originalLanguage: Type.Optional(LanguageSchema),
    alternateTitles: Type.Optional(
      Type.Union([Type.Array(AlternativeTitleResourceSchema), Type.Null()]),
    ),
    secondaryYear: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    secondaryYearSourceId: Type.Optional(Type.Integer()),
    sortTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sizeOnDisk: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    status: Type.Optional(MovieStatusTypeSchema),
    overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    inCinemas: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    physicalRelease: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    digitalRelease: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    physicalReleaseNote: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
    website: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    remotePoster: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    year: Type.Optional(Type.Integer()),
    youTubeTrailerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    studio: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    qualityProfileId: Type.Optional(Type.Integer()),
    hasFile: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    movieFileId: Type.Optional(Type.Integer()),
    monitored: Type.Optional(Type.Boolean()),
    minimumAvailability: Type.Optional(MovieStatusTypeSchema),
    isAvailable: Type.Optional(Type.Boolean()),
    folderName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    runtime: Type.Optional(Type.Integer()),
    cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    imdbId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tmdbId: Type.Optional(Type.Integer()),
    titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    folder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    certification: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    keywords: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    tags: Type.Optional(
      Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
    ),
    added: Type.Optional(Type.String({ format: 'date-time' })),
    addOptions: Type.Optional(AddMovieOptionsSchema),
    ratings: Type.Optional(RatingsSchema),
    movieFile: Type.Optional(MovieFileResourceSchema),
    collection: Type.Optional(MovieCollectionResourceSchema),
    popularity: Type.Optional(Type.Number()),
    lastSearchTime: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    statistics: Type.Optional(MovieStatisticsResourceSchema),
  },
  { ref: 'MovieResource', additionalProperties: false },
)

export type MovieResource = Static<typeof MovieResourceSchema>

export const BlocklistResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    movieId: Type.Optional(Type.Integer()),
    sourceTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    date: Type.Optional(Type.String({ format: 'date-time' })),
    protocol: Type.Optional(DownloadProtocolSchema),
    indexer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    movie: Type.Optional(MovieResourceSchema),
  },
  { ref: 'BlocklistResource', additionalProperties: false },
)

export type BlocklistResource = Static<typeof BlocklistResourceSchema>

export const SortDirectionSchema = Type.Union(
  [Type.Literal('default'), Type.Literal('ascending'), Type.Literal('descending')],
  { ref: 'SortDirection' },
)

export type SortDirection = Static<typeof SortDirectionSchema>

export const BlocklistResourcePagingResourceSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    pageSize: Type.Optional(Type.Integer()),
    sortKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortDirection: Type.Optional(SortDirectionSchema),
    totalRecords: Type.Optional(Type.Integer()),
    records: Type.Optional(Type.Union([Type.Array(BlocklistResourceSchema), Type.Null()])),
  },
  { ref: 'BlocklistResourcePagingResource', additionalProperties: false },
)

export type BlocklistResourcePagingResource = Static<typeof BlocklistResourcePagingResourceSchema>

export const CalendarReleaseTypeSchema = Type.Union(
  [Type.Literal('cinemaRelease'), Type.Literal('digitalRelease'), Type.Literal('physicalRelease')],
  { ref: 'CalendarReleaseType' },
)

export type CalendarReleaseType = Static<typeof CalendarReleaseTypeSchema>

export const CertificateValidationTypeSchema = Type.Union(
  [Type.Literal('enabled'), Type.Literal('disabledForLocalAddresses'), Type.Literal('disabled')],
  { ref: 'CertificateValidationType' },
)

export type CertificateValidationType = Static<typeof CertificateValidationTypeSchema>

export const CollectionMovieResourceSchema = Type.Object(
  {
    tmdbId: Type.Optional(Type.Integer()),
    imdbId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(MovieStatusTypeSchema),
    overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    runtime: Type.Optional(Type.Integer()),
    images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
    year: Type.Optional(Type.Integer()),
    ratings: Type.Optional(RatingsSchema),
    genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    folder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isExisting: Type.Optional(Type.Boolean()),
    isExcluded: Type.Optional(Type.Boolean()),
  },
  { ref: 'CollectionMovieResource', additionalProperties: false },
)

export type CollectionMovieResource = Static<typeof CollectionMovieResourceSchema>

export const CollectionResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tmdbId: Type.Optional(Type.Integer()),
    images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
    overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    monitored: Type.Optional(Type.Boolean()),
    rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    qualityProfileId: Type.Optional(Type.Integer()),
    searchOnAdd: Type.Optional(Type.Boolean()),
    minimumAvailability: Type.Optional(MovieStatusTypeSchema),
    movies: Type.Optional(Type.Union([Type.Array(CollectionMovieResourceSchema), Type.Null()])),
    missingMovies: Type.Optional(Type.Integer()),
    tags: Type.Optional(
      Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
    ),
  },
  { ref: 'CollectionResource', additionalProperties: false },
)

export type CollectionResource = Static<typeof CollectionResourceSchema>

export const CollectionUpdateResourceSchema = Type.Object(
  {
    collectionIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    monitored: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    monitorMovies: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    searchOnAdd: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    qualityProfileId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    minimumAvailability: Type.Optional(MovieStatusTypeSchema),
  },
  { ref: 'CollectionUpdateResource', additionalProperties: false },
)

export type CollectionUpdateResource = Static<typeof CollectionUpdateResourceSchema>

export const ColonReplacementFormatSchema = Type.Union(
  [
    Type.Literal('delete'),
    Type.Literal('dash'),
    Type.Literal('spaceDash'),
    Type.Literal('spaceDashSpace'),
    Type.Literal('smart'),
  ],
  { ref: 'ColonReplacementFormat' },
)

export type ColonReplacementFormat = Static<typeof ColonReplacementFormatSchema>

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
    isLongRunning: Type.Optional(Type.Boolean({ readOnly: true })),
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

export const CommandResultSchema = Type.Union(
  [Type.Literal('unknown'), Type.Literal('successful'), Type.Literal('unsuccessful')],
  { ref: 'CommandResult' },
)

export type CommandResult = Static<typeof CommandResultSchema>

export const CommandResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    commandName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    body: Type.Optional(CommandSchema),
    priority: Type.Optional(CommandPrioritySchema),
    status: Type.Optional(CommandStatusSchema),
    result: Type.Optional(CommandResultSchema),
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

export const CreditTypeSchema = Type.Union([Type.Literal('cast'), Type.Literal('crew')], {
  ref: 'CreditType',
})

export type CreditType = Static<typeof CreditTypeSchema>

export const CreditResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    personName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    creditTmdbId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    personTmdbId: Type.Optional(Type.Integer()),
    movieMetadataId: Type.Optional(Type.Integer()),
    images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
    department: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    job: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    character: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer()),
    type: Type.Optional(CreditTypeSchema),
  },
  { ref: 'CreditResource', additionalProperties: false },
)

export type CreditResource = Static<typeof CreditResourceSchema>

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

export const CustomFormatBulkResourceSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
    ),
    includeCustomFormatWhenRenaming: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'CustomFormatBulkResource', additionalProperties: false },
)

export type CustomFormatBulkResource = Static<typeof CustomFormatBulkResourceSchema>

export const DatabaseTypeSchema = Type.Union([Type.Literal('sqLite'), Type.Literal('postgreSQL')], {
  ref: 'DatabaseType',
})

export type DatabaseType = Static<typeof DatabaseTypeSchema>

export const DelayProfileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    enableUsenet: Type.Optional(Type.Boolean()),
    enableTorrent: Type.Optional(Type.Boolean()),
    preferredProtocol: Type.Optional(DownloadProtocolSchema),
    usenetDelay: Type.Optional(Type.Integer()),
    torrentDelay: Type.Optional(Type.Integer()),
    bypassIfHighestQuality: Type.Optional(Type.Boolean()),
    bypassIfAboveCustomFormatScore: Type.Optional(Type.Boolean()),
    minimumCustomFormatScore: Type.Optional(Type.Integer()),
    order: Type.Optional(Type.Integer()),
    tags: Type.Optional(
      Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
    ),
  },
  { ref: 'DelayProfileResource', additionalProperties: false },
)

export type DelayProfileResource = Static<typeof DelayProfileResourceSchema>

export const DiskSpaceResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    freeSpace: Type.Optional(Type.Integer()),
    totalSpace: Type.Optional(Type.Integer()),
  },
  { ref: 'DiskSpaceResource', additionalProperties: false },
)

export type DiskSpaceResource = Static<typeof DiskSpaceResourceSchema>

export const DownloadClientBulkResourceSchema = Type.Object(
  {
    ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    applyTags: Type.Optional(ApplyTagsSchema),
    enable: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    priority: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    removeCompletedDownloads: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    removeFailedDownloads: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'DownloadClientBulkResource', additionalProperties: false },
)

export type DownloadClientBulkResource = Static<typeof DownloadClientBulkResourceSchema>

export const DownloadClientConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    downloadClientWorkingFolders: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    enableCompletedDownloadHandling: Type.Optional(Type.Boolean()),
    checkForFinishedDownloadInterval: Type.Optional(Type.Integer()),
    autoRedownloadFailed: Type.Optional(Type.Boolean()),
    autoRedownloadFailedFromInteractiveSearch: Type.Optional(Type.Boolean()),
  },
  { ref: 'DownloadClientConfigResource', additionalProperties: false },
)

export type DownloadClientConfigResource = Static<typeof DownloadClientConfigResourceSchema>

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
        removeCompletedDownloads: Type.Optional(Type.Boolean()),
        removeFailedDownloads: Type.Optional(Type.Boolean()),
      },
      { additionalProperties: false },
    ),
  },
  'DownloadClientResourceSchema',
  { ref: 'DownloadClientResource' },
)

export type DownloadClientResource = Static<typeof DownloadClientResourceSchema>

export const ExtraFileTypeSchema = Type.Union(
  [Type.Literal('subtitle'), Type.Literal('metadata'), Type.Literal('other')],
  { ref: 'ExtraFileType' },
)

export type ExtraFileType = Static<typeof ExtraFileTypeSchema>

export const ExtraFileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    movieId: Type.Optional(Type.Integer()),
    movieFileId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    relativePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    extension: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    languageTags: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(ExtraFileTypeSchema),
  },
  { ref: 'ExtraFileResource', additionalProperties: false },
)

export type ExtraFileResource = Static<typeof ExtraFileResourceSchema>

export const FileDateTypeSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('cinemas'), Type.Literal('release')],
  { ref: 'FileDateType' },
)

export type FileDateType = Static<typeof FileDateTypeSchema>

export const FileSystemEntityTypeSchema = Type.Union(
  [Type.Literal('parent'), Type.Literal('drive'), Type.Literal('folder'), Type.Literal('file')],
  { ref: 'FileSystemEntityType' },
)

export type FileSystemEntityType = Static<typeof FileSystemEntityTypeSchema>

export const FileSystemMediaFileResourceSchema = Type.Object(
  {
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    relativePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'FileSystemMediaFileResource', additionalProperties: false },
)

export type FileSystemMediaFileResource = Static<typeof FileSystemMediaFileResourceSchema>

export const FileSystemModelSchema = Type.Object(
  {
    type: Type.Optional(FileSystemEntityTypeSchema),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    extension: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    size: Type.Optional(Type.Integer()),
    lastModified: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'FileSystemModel', additionalProperties: false },
)

export type FileSystemModel = Static<typeof FileSystemModelSchema>

export const FileSystemResultSchema = Type.Object(
  {
    parent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    directories: Type.Optional(Type.Union([Type.Array(FileSystemModelSchema), Type.Null()])),
    files: Type.Optional(Type.Union([Type.Array(FileSystemModelSchema), Type.Null()])),
  },
  { ref: 'FileSystemResult', additionalProperties: false },
)

export type FileSystemResult = Static<typeof FileSystemResultSchema>

export const FileSystemTypeResourceSchema = Type.Object(
  { type: Type.Optional(FileSystemEntityTypeSchema) },
  { ref: 'FileSystemTypeResource', additionalProperties: false },
)

export type FileSystemTypeResource = Static<typeof FileSystemTypeResourceSchema>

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

export const MovieHistoryEventTypeSchema = Type.Union(
  [
    Type.Literal('unknown'),
    Type.Literal('grabbed'),
    Type.Literal('downloadFolderImported'),
    Type.Literal('downloadFailed'),
    Type.Literal('movieFileDeleted'),
    Type.Literal('movieFolderImported'),
    Type.Literal('movieFileRenamed'),
    Type.Literal('downloadIgnored'),
  ],
  { ref: 'MovieHistoryEventType' },
)

export type MovieHistoryEventType = Static<typeof MovieHistoryEventTypeSchema>

export const HistoryResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    movieId: Type.Optional(Type.Integer()),
    sourceTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Integer()),
    qualityCutoffNotMet: Type.Optional(Type.Boolean()),
    date: Type.Optional(Type.String({ format: 'date-time' })),
    downloadId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    eventType: Type.Optional(MovieHistoryEventTypeSchema),
    data: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
        Type.Null(),
      ]),
    ),
    movie: Type.Optional(MovieResourceSchema),
  },
  { ref: 'HistoryResource', additionalProperties: false },
)

export type HistoryResource = Static<typeof HistoryResourceSchema>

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
    allowedHosts: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    analyticsEnabled: Type.Optional(Type.Boolean()),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    password: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    passwordConfirmation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    oidcAuthority: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    oidcClientId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    oidcClientSecret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    oidcUserIdentifier: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    oidcScopes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    logLevel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    logSizeLimit: Type.Optional(Type.Integer()),
    consoleLogLevel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    branch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    apiKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sslCertPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sslKeyPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sslCertPassword: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    urlBase: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    trustedNetworks: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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
    trustCgnatIpAddresses: Type.Optional(Type.Boolean()),
  },
  { ref: 'HostConfigResource', additionalProperties: false },
)

export type HostConfigResource = Static<typeof HostConfigResourceSchema>

export const ImportListBulkResourceSchema = Type.Object(
  {
    ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    applyTags: Type.Optional(ApplyTagsSchema),
    enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    enableAuto: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    qualityProfileId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    minimumAvailability: Type.Optional(MovieStatusTypeSchema),
  },
  { ref: 'ImportListBulkResource', additionalProperties: false },
)

export type ImportListBulkResource = Static<typeof ImportListBulkResourceSchema>

export const ImportListConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    listSyncLevel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ImportListConfigResource', additionalProperties: false },
)

export type ImportListConfigResource = Static<typeof ImportListConfigResourceSchema>

export const ImportListExclusionBulkResourceSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
    ),
  },
  { ref: 'ImportListExclusionBulkResource', additionalProperties: false },
)

export type ImportListExclusionBulkResource = Static<typeof ImportListExclusionBulkResourceSchema>

export const ImportListExclusionResourceSchema = Type.Cyclic(
  {
    ImportListExclusionResourceSchema: Type.Object(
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
          Type.Union([Type.Array(Type.Ref('ImportListExclusionResourceSchema')), Type.Null()]),
        ),
        tmdbId: Type.Optional(Type.Integer()),
        movieTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        movieYear: Type.Optional(Type.Integer()),
      },
      { additionalProperties: false },
    ),
  },
  'ImportListExclusionResourceSchema',
  { ref: 'ImportListExclusionResource' },
)

export type ImportListExclusionResource = Static<typeof ImportListExclusionResourceSchema>

export const ImportListExclusionResourcePagingResourceSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    pageSize: Type.Optional(Type.Integer()),
    sortKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortDirection: Type.Optional(SortDirectionSchema),
    totalRecords: Type.Optional(Type.Integer()),
    records: Type.Optional(
      Type.Union([Type.Array(ImportListExclusionResourceSchema), Type.Null()]),
    ),
  },
  { ref: 'ImportListExclusionResourcePagingResource', additionalProperties: false },
)

export type ImportListExclusionResourcePagingResource = Static<
  typeof ImportListExclusionResourcePagingResourceSchema
>

export const MovieTranslationSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    movieMetadataId: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    language: Type.Optional(LanguageSchema),
  },
  { ref: 'MovieTranslation', additionalProperties: false },
)

export type MovieTranslation = Static<typeof MovieTranslationSchema>

export const MovieMetadataSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    tmdbId: Type.Optional(Type.Integer()),
    images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
    genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    keywords: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    inCinemas: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    physicalRelease: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    digitalRelease: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    certification: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    year: Type.Optional(Type.Integer()),
    ratings: Type.Optional(RatingsSchema),
    collectionTmdbId: Type.Optional(Type.Integer()),
    collectionTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastInfoSync: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    runtime: Type.Optional(Type.Integer()),
    website: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    imdbId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(MovieStatusTypeSchema),
    overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    alternativeTitles: Type.Optional(Type.Union([Type.Array(AlternativeTitleSchema), Type.Null()])),
    translations: Type.Optional(Type.Union([Type.Array(MovieTranslationSchema), Type.Null()])),
    secondaryYear: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    youTubeTrailerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    studio: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    originalTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cleanOriginalTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    originalLanguage: Type.Optional(LanguageSchema),
    recommendations: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    popularity: Type.Optional(Type.Number()),
    isRecentMovie: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'MovieMetadata', additionalProperties: false },
)

export type MovieMetadata = Static<typeof MovieMetadataSchema>

export const MovieCollectionSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tmdbId: Type.Optional(Type.Integer()),
    overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    monitored: Type.Optional(Type.Boolean()),
    qualityProfileId: Type.Optional(Type.Integer()),
    rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    searchOnAdd: Type.Optional(Type.Boolean()),
    minimumAvailability: Type.Optional(MovieStatusTypeSchema),
    lastInfoSync: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
    added: Type.Optional(Type.String({ format: 'date-time' })),
    movies: Type.Optional(Type.Union([Type.Array(MovieMetadataSchema), Type.Null()])),
    tags: Type.Optional(
      Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
    ),
  },
  { ref: 'MovieCollection', additionalProperties: false },
)

export type MovieCollection = Static<typeof MovieCollectionSchema>

export const ImportListMoviesResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    originalLanguage: Type.Optional(LanguageSchema),
    status: Type.Optional(MovieStatusTypeSchema),
    overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    inCinemas: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    physicalRelease: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    digitalRelease: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
    website: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    remotePoster: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    year: Type.Optional(Type.Integer()),
    youTubeTrailerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    studio: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    runtime: Type.Optional(Type.Integer()),
    imdbId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tmdbId: Type.Optional(Type.Integer()),
    folder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    certification: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    popularity: Type.Optional(Type.Number()),
    genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    ratings: Type.Optional(RatingsSchema),
    collection: Type.Optional(MovieCollectionSchema),
    isExcluded: Type.Optional(Type.Boolean()),
    isExisting: Type.Optional(Type.Boolean()),
    isTrending: Type.Optional(Type.Boolean()),
    isPopular: Type.Optional(Type.Boolean()),
    isRecommendation: Type.Optional(Type.Boolean()),
    lists: Type.Optional(
      Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
    ),
  },
  { ref: 'ImportListMoviesResource', additionalProperties: false },
)

export type ImportListMoviesResource = Static<typeof ImportListMoviesResourceSchema>

export const ImportListTypeSchema = Type.Union(
  [
    Type.Literal('program'),
    Type.Literal('tmdb'),
    Type.Literal('trakt'),
    Type.Literal('plex'),
    Type.Literal('simkl'),
    Type.Literal('other'),
    Type.Literal('advanced'),
  ],
  { ref: 'ImportListType' },
)

export type ImportListType = Static<typeof ImportListTypeSchema>

export const ImportListResourceSchema = Type.Cyclic(
  {
    ImportListResourceSchema: Type.Object(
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
          Type.Union([Type.Array(Type.Ref('ImportListResourceSchema')), Type.Null()]),
        ),
        enabled: Type.Optional(Type.Boolean()),
        enableAuto: Type.Optional(Type.Boolean()),
        monitor: Type.Optional(MonitorTypesSchema),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        qualityProfileId: Type.Optional(Type.Integer()),
        searchOnAdd: Type.Optional(Type.Boolean()),
        minimumAvailability: Type.Optional(MovieStatusTypeSchema),
        listType: Type.Optional(ImportListTypeSchema),
        listOrder: Type.Optional(Type.Integer()),
        minRefreshInterval: Type.Optional(Type.String()),
      },
      { additionalProperties: false },
    ),
  },
  'ImportListResourceSchema',
  { ref: 'ImportListResource' },
)

export type ImportListResource = Static<typeof ImportListResourceSchema>

export const RejectionTypeSchema = Type.Union(
  [Type.Literal('permanent'), Type.Literal('temporary')],
  { ref: 'RejectionType' },
)

export type RejectionType = Static<typeof RejectionTypeSchema>

export const ImportRejectionResourceSchema = Type.Object(
  {
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(RejectionTypeSchema),
  },
  { ref: 'ImportRejectionResource', additionalProperties: false },
)

export type ImportRejectionResource = Static<typeof ImportRejectionResourceSchema>

export const IndexerBulkResourceSchema = Type.Object(
  {
    ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    applyTags: Type.Optional(ApplyTagsSchema),
    enableRss: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    enableAutomaticSearch: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    enableInteractiveSearch: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    priority: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'IndexerBulkResource', additionalProperties: false },
)

export type IndexerBulkResource = Static<typeof IndexerBulkResourceSchema>

export const IndexerConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    minimumAge: Type.Optional(Type.Integer()),
    maximumSize: Type.Optional(Type.Integer()),
    retention: Type.Optional(Type.Integer()),
    rssSyncInterval: Type.Optional(Type.Integer()),
    preferIndexerFlags: Type.Optional(Type.Boolean()),
    availabilityDelay: Type.Optional(Type.Integer()),
    allowHardcodedSubs: Type.Optional(Type.Boolean()),
    whitelistedHardcodedSubs: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'IndexerConfigResource', additionalProperties: false },
)

export type IndexerConfigResource = Static<typeof IndexerConfigResourceSchema>

export const IndexerFlagResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nameLower: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
  },
  { ref: 'IndexerFlagResource', additionalProperties: false },
)

export type IndexerFlagResource = Static<typeof IndexerFlagResourceSchema>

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
        enableRss: Type.Optional(Type.Boolean()),
        enableAutomaticSearch: Type.Optional(Type.Boolean()),
        enableInteractiveSearch: Type.Optional(Type.Boolean()),
        supportsRss: Type.Optional(Type.Boolean()),
        supportsSearch: Type.Optional(Type.Boolean()),
        protocol: Type.Optional(DownloadProtocolSchema),
        priority: Type.Optional(Type.Integer()),
        downloadClientId: Type.Optional(Type.Integer()),
      },
      { additionalProperties: false },
    ),
  },
  'IndexerResourceSchema',
  { ref: 'IndexerResource' },
)

export type IndexerResource = Static<typeof IndexerResourceSchema>

export const LanguageResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nameLower: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
  },
  { ref: 'LanguageResource', additionalProperties: false },
)

export type LanguageResource = Static<typeof LanguageResourceSchema>

export const LocalizationLanguageResourceSchema = Type.Object(
  { identifier: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'LocalizationLanguageResource', additionalProperties: false },
)

export type LocalizationLanguageResource = Static<typeof LocalizationLanguageResourceSchema>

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

export const ManualImportReprocessResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    movieId: Type.Optional(Type.Integer()),
    movie: Type.Optional(MovieResourceSchema),
    quality: Type.Optional(QualityModelSchema),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Integer()),
    indexerFlags: Type.Optional(Type.Integer()),
    rejections: Type.Optional(Type.Union([Type.Array(ImportRejectionResourceSchema), Type.Null()])),
  },
  { ref: 'ManualImportReprocessResource', additionalProperties: false },
)

export type ManualImportReprocessResource = Static<typeof ManualImportReprocessResourceSchema>

export const ManualImportResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    relativePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    folderName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    size: Type.Optional(Type.Integer()),
    movie: Type.Optional(MovieResourceSchema),
    movieFileId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    qualityWeight: Type.Optional(Type.Integer()),
    downloadId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Integer()),
    indexerFlags: Type.Optional(Type.Integer()),
    rejections: Type.Optional(Type.Union([Type.Array(ImportRejectionResourceSchema), Type.Null()])),
  },
  { ref: 'ManualImportResource', additionalProperties: false },
)

export type ManualImportResource = Static<typeof ManualImportResourceSchema>

export const ProperDownloadTypesSchema = Type.Union(
  [Type.Literal('preferAndUpgrade'), Type.Literal('doNotUpgrade'), Type.Literal('doNotPrefer')],
  { ref: 'ProperDownloadTypes' },
)

export type ProperDownloadTypes = Static<typeof ProperDownloadTypesSchema>

export const RescanAfterRefreshTypeSchema = Type.Union(
  [Type.Literal('always'), Type.Literal('afterManual'), Type.Literal('never')],
  { ref: 'RescanAfterRefreshType' },
)

export type RescanAfterRefreshType = Static<typeof RescanAfterRefreshTypeSchema>

export const MediaManagementConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    autoUnmonitorPreviouslyDownloadedMovies: Type.Optional(Type.Boolean()),
    recycleBin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    recycleBinCleanupDays: Type.Optional(Type.Integer()),
    downloadPropersAndRepacks: Type.Optional(ProperDownloadTypesSchema),
    createEmptyMovieFolders: Type.Optional(Type.Boolean()),
    deleteEmptyFolders: Type.Optional(Type.Boolean()),
    fileDate: Type.Optional(FileDateTypeSchema),
    rescanAfterRefresh: Type.Optional(RescanAfterRefreshTypeSchema),
    autoRenameFolders: Type.Optional(Type.Boolean()),
    pathsDefaultStatic: Type.Optional(Type.Boolean()),
    setPermissionsLinux: Type.Optional(Type.Boolean()),
    chmodFolder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    chownGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skipFreeSpaceCheckWhenImporting: Type.Optional(Type.Boolean()),
    minimumFreeSpaceWhenImporting: Type.Optional(Type.Integer()),
    copyUsingHardlinks: Type.Optional(Type.Boolean()),
    useScriptImport: Type.Optional(Type.Boolean()),
    scriptImportPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    importExtraFiles: Type.Optional(Type.Boolean()),
    extraFileExtensions: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    enableMediaInfo: Type.Optional(Type.Boolean()),
  },
  { ref: 'MediaManagementConfigResource', additionalProperties: false },
)

export type MediaManagementConfigResource = Static<typeof MediaManagementConfigResourceSchema>

export const TMDbCountryCodeSchema = Type.Union(
  [
    Type.Literal('au'),
    Type.Literal('br'),
    Type.Literal('ca'),
    Type.Literal('fr'),
    Type.Literal('de'),
    Type.Literal('gb'),
    Type.Literal('in'),
    Type.Literal('ie'),
    Type.Literal('it'),
    Type.Literal('nz'),
    Type.Literal('ro'),
    Type.Literal('es'),
    Type.Literal('us'),
  ],
  { ref: 'TMDbCountryCode' },
)

export type TMDbCountryCode = Static<typeof TMDbCountryCodeSchema>

export const MetadataConfigResourceSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), certificationCountry: Type.Optional(TMDbCountryCodeSchema) },
  { ref: 'MetadataConfigResource', additionalProperties: false },
)

export type MetadataConfigResource = Static<typeof MetadataConfigResourceSchema>

export const MetadataResourceSchema = Type.Cyclic(
  {
    MetadataResourceSchema: Type.Object(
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
          Type.Union([Type.Array(Type.Ref('MetadataResourceSchema')), Type.Null()]),
        ),
        enable: Type.Optional(Type.Boolean()),
      },
      { additionalProperties: false },
    ),
  },
  'MetadataResourceSchema',
  { ref: 'MetadataResource' },
)

export type MetadataResource = Static<typeof MetadataResourceSchema>

export const MovieEditorResourceSchema = Type.Object(
  {
    movieIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    monitored: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    qualityProfileId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    minimumAvailability: Type.Optional(MovieStatusTypeSchema),
    rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    applyTags: Type.Optional(ApplyTagsSchema),
    moveFiles: Type.Optional(Type.Boolean()),
    deleteFiles: Type.Optional(Type.Boolean()),
    addImportExclusion: Type.Optional(Type.Boolean()),
  },
  { ref: 'MovieEditorResource', additionalProperties: false },
)

export type MovieEditorResource = Static<typeof MovieEditorResourceSchema>

export const MovieFileListResourceSchema = Type.Object(
  {
    movieFileIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    edition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    indexerFlags: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'MovieFileListResource', additionalProperties: false },
)

export type MovieFileListResource = Static<typeof MovieFileListResourceSchema>

export const MovieFolderResourceSchema = Type.Object(
  { folder: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'MovieFolderResource', additionalProperties: false },
)

export type MovieFolderResource = Static<typeof MovieFolderResourceSchema>

export const MovieResourcePagingResourceSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    pageSize: Type.Optional(Type.Integer()),
    sortKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortDirection: Type.Optional(SortDirectionSchema),
    totalRecords: Type.Optional(Type.Integer()),
    records: Type.Optional(Type.Union([Type.Array(MovieResourceSchema), Type.Null()])),
  },
  { ref: 'MovieResourcePagingResource', additionalProperties: false },
)

export type MovieResourcePagingResource = Static<typeof MovieResourcePagingResourceSchema>

export const MovieRuntimeFormatTypeSchema = Type.Union(
  [Type.Literal('hoursMinutes'), Type.Literal('minutes')],
  { ref: 'MovieRuntimeFormatType' },
)

export type MovieRuntimeFormatType = Static<typeof MovieRuntimeFormatTypeSchema>

export const NamingConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    renameMovies: Type.Optional(Type.Boolean()),
    replaceIllegalCharacters: Type.Optional(Type.Boolean()),
    colonReplacementFormat: Type.Optional(ColonReplacementFormatSchema),
    standardMovieFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    movieFolderFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'NamingConfigResource', additionalProperties: false },
)

export type NamingConfigResource = Static<typeof NamingConfigResourceSchema>

export const NamingExampleResourceSchema = Type.Object(
  {
    movieExample: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    movieFolderExample: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'NamingExampleResource', additionalProperties: false },
)

export type NamingExampleResource = Static<typeof NamingExampleResourceSchema>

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
        onDownload: Type.Optional(Type.Boolean()),
        onUpgrade: Type.Optional(Type.Boolean()),
        onRename: Type.Optional(Type.Boolean()),
        onMovieAdded: Type.Optional(Type.Boolean()),
        onMovieDelete: Type.Optional(Type.Boolean()),
        onMovieFileDelete: Type.Optional(Type.Boolean()),
        onMovieFileDeleteForUpgrade: Type.Optional(Type.Boolean()),
        onHealthIssue: Type.Optional(Type.Boolean()),
        includeHealthWarnings: Type.Optional(Type.Boolean()),
        onHealthRestored: Type.Optional(Type.Boolean()),
        onApplicationUpdate: Type.Optional(Type.Boolean()),
        onManualInteractionRequired: Type.Optional(Type.Boolean()),
        supportsOnGrab: Type.Optional(Type.Boolean()),
        supportsOnDownload: Type.Optional(Type.Boolean()),
        supportsOnUpgrade: Type.Optional(Type.Boolean()),
        supportsOnRename: Type.Optional(Type.Boolean()),
        supportsOnMovieAdded: Type.Optional(Type.Boolean()),
        supportsOnMovieDelete: Type.Optional(Type.Boolean()),
        supportsOnMovieFileDelete: Type.Optional(Type.Boolean()),
        supportsOnMovieFileDeleteForUpgrade: Type.Optional(Type.Boolean()),
        supportsOnHealthIssue: Type.Optional(Type.Boolean()),
        supportsOnHealthRestored: Type.Optional(Type.Boolean()),
        supportsOnApplicationUpdate: Type.Optional(Type.Boolean()),
        supportsOnManualInteractionRequired: Type.Optional(Type.Boolean()),
        testCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  'NotificationResourceSchema',
  { ref: 'NotificationResource' },
)

export type NotificationResource = Static<typeof NotificationResourceSchema>

export const ParsedMovieInfoSchema = Type.Object(
  {
    movieTitles: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    originalTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    simpleReleaseTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    edition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    year: Type.Optional(Type.Integer()),
    imdbId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tmdbId: Type.Optional(Type.Integer()),
    hardcodedSubs: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    movieTitle: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    primaryMovieTitle: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
  },
  { ref: 'ParsedMovieInfo', additionalProperties: false },
)

export type ParsedMovieInfo = Static<typeof ParsedMovieInfoSchema>

export const ParseResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    parsedMovieInfo: Type.Optional(ParsedMovieInfoSchema),
    movie: Type.Optional(MovieResourceSchema),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Integer()),
  },
  { ref: 'ParseResource', additionalProperties: false },
)

export type ParseResource = Static<typeof ParseResourceSchema>

export const PingResourceSchema = Type.Object(
  { status: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'PingResource', additionalProperties: false },
)

export type PingResource = Static<typeof PingResourceSchema>

export const ProblemDetailsSchema = Type.Object(
  {
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    detail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    instance: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ProblemDetails', additionalProperties: Type.Any() },
)

export type ProblemDetails = Static<typeof ProblemDetailsSchema>

export const ProfileFormatItemResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    format: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    score: Type.Optional(Type.Integer()),
  },
  { ref: 'ProfileFormatItemResource', additionalProperties: false },
)

export type ProfileFormatItemResource = Static<typeof ProfileFormatItemResourceSchema>

export const SeveritySchema = Type.Union(
  [Type.Literal('error'), Type.Literal('warning'), Type.Literal('info')],
  { ref: 'Severity' },
)

export type Severity = Static<typeof SeveritySchema>

export const ValidationFailureSchema = Type.Object(
  {
    propertyName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    attemptedValue: Type.Optional(Type.Any()),
    customState: Type.Optional(Type.Any()),
    severity: Type.Optional(SeveritySchema),
    errorCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    formattedMessageArguments: Type.Optional(
      Type.Union([Type.Array(Type.Any(), { deprecated: true }), Type.Null()]),
    ),
    formattedMessagePlaceholderValues: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
  },
  { ref: 'ValidationFailure', additionalProperties: false },
)

export type ValidationFailure = Static<typeof ValidationFailureSchema>

export const ProviderTestAllResultSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    isValid: Type.Optional(Type.Boolean({ readOnly: true })),
    validationFailures: Type.Optional(
      Type.Union([Type.Array(ValidationFailureSchema), Type.Null()]),
    ),
  },
  { ref: 'ProviderTestAllResult', additionalProperties: false },
)

export type ProviderTestAllResult = Static<typeof ProviderTestAllResultSchema>

export const QualityDefinitionLimitsResourceSchema = Type.Object(
  { min: Type.Optional(Type.Integer()), max: Type.Optional(Type.Integer()) },
  { ref: 'QualityDefinitionLimitsResource', additionalProperties: false },
)

export type QualityDefinitionLimitsResource = Static<typeof QualityDefinitionLimitsResourceSchema>

export const QualityDefinitionResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    quality: Type.Optional(QualitySchema),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    weight: Type.Optional(Type.Integer()),
    minSize: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    maxSize: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    preferredSize: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'QualityDefinitionResource', additionalProperties: false },
)

export type QualityDefinitionResource = Static<typeof QualityDefinitionResourceSchema>

export const QualityProfileQualityItemResourceSchema = Type.Cyclic(
  {
    QualityProfileQualityItemResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quality: Type.Optional(QualitySchema),
        items: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('QualityProfileQualityItemResourceSchema')),
            Type.Null(),
          ]),
        ),
        allowed: Type.Optional(Type.Boolean()),
      },
      { additionalProperties: false },
    ),
  },
  'QualityProfileQualityItemResourceSchema',
  { ref: 'QualityProfileQualityItemResource' },
)

export type QualityProfileQualityItemResource = Static<
  typeof QualityProfileQualityItemResourceSchema
>

export const QualityProfileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    upgradeAllowed: Type.Optional(Type.Boolean()),
    cutoff: Type.Optional(Type.Integer()),
    items: Type.Optional(
      Type.Union([Type.Array(QualityProfileQualityItemResourceSchema), Type.Null()]),
    ),
    minFormatScore: Type.Optional(Type.Integer()),
    cutoffFormatScore: Type.Optional(Type.Integer()),
    minUpgradeFormatScore: Type.Optional(Type.Integer()),
    formatItems: Type.Optional(
      Type.Union([Type.Array(ProfileFormatItemResourceSchema), Type.Null()]),
    ),
    language: Type.Optional(LanguageSchema),
  },
  { ref: 'QualityProfileResource', additionalProperties: false },
)

export type QualityProfileResource = Static<typeof QualityProfileResourceSchema>

export const QueueBulkResourceSchema = Type.Object(
  { ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])) },
  { ref: 'QueueBulkResource', additionalProperties: false },
)

export type QueueBulkResource = Static<typeof QueueBulkResourceSchema>

export const QueueStatusSchema = Type.Union(
  [
    Type.Literal('unknown'),
    Type.Literal('queued'),
    Type.Literal('paused'),
    Type.Literal('downloading'),
    Type.Literal('completed'),
    Type.Literal('failed'),
    Type.Literal('warning'),
    Type.Literal('delay'),
    Type.Literal('downloadClientUnavailable'),
    Type.Literal('fallback'),
  ],
  { ref: 'QueueStatus' },
)

export type QueueStatus = Static<typeof QueueStatusSchema>

export const TrackedDownloadStatusSchema = Type.Union(
  [Type.Literal('ok'), Type.Literal('warning'), Type.Literal('error')],
  { ref: 'TrackedDownloadStatus' },
)

export type TrackedDownloadStatus = Static<typeof TrackedDownloadStatusSchema>

export const TrackedDownloadStateSchema = Type.Union(
  [
    Type.Literal('downloading'),
    Type.Literal('importBlocked'),
    Type.Literal('importPending'),
    Type.Literal('importing'),
    Type.Literal('imported'),
    Type.Literal('failedPending'),
    Type.Literal('failed'),
    Type.Literal('ignored'),
  ],
  { ref: 'TrackedDownloadState' },
)

export type TrackedDownloadState = Static<typeof TrackedDownloadStateSchema>

export const TrackedDownloadStatusMessageSchema = Type.Object(
  {
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    messages: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'TrackedDownloadStatusMessage', additionalProperties: false },
)

export type TrackedDownloadStatusMessage = Static<typeof TrackedDownloadStatusMessageSchema>

export const QueueResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    movieId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    movie: Type.Optional(MovieResourceSchema),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Number()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    estimatedCompletionTime: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    added: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    status: Type.Optional(QueueStatusSchema),
    trackedDownloadStatus: Type.Optional(TrackedDownloadStatusSchema),
    trackedDownloadState: Type.Optional(TrackedDownloadStateSchema),
    statusMessages: Type.Optional(
      Type.Union([Type.Array(TrackedDownloadStatusMessageSchema), Type.Null()]),
    ),
    errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    protocol: Type.Optional(DownloadProtocolSchema),
    downloadClient: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadClientHasPostImportCategory: Type.Optional(Type.Boolean()),
    indexer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    outputPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sizeleft: Type.Optional(Type.Number({ deprecated: true })),
    timeleft: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
  },
  { ref: 'QueueResource', additionalProperties: false },
)

export type QueueResource = Static<typeof QueueResourceSchema>

export const QueueResourcePagingResourceSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    pageSize: Type.Optional(Type.Integer()),
    sortKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortDirection: Type.Optional(SortDirectionSchema),
    totalRecords: Type.Optional(Type.Integer()),
    records: Type.Optional(Type.Union([Type.Array(QueueResourceSchema), Type.Null()])),
  },
  { ref: 'QueueResourcePagingResource', additionalProperties: false },
)

export type QueueResourcePagingResource = Static<typeof QueueResourcePagingResourceSchema>

export const QueueStatusResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    totalCount: Type.Optional(Type.Integer()),
    count: Type.Optional(Type.Integer()),
    unknownCount: Type.Optional(Type.Integer()),
    errors: Type.Optional(Type.Boolean()),
    warnings: Type.Optional(Type.Boolean()),
    unknownErrors: Type.Optional(Type.Boolean()),
    unknownWarnings: Type.Optional(Type.Boolean()),
  },
  { ref: 'QueueStatusResource', additionalProperties: false },
)

export type QueueStatusResource = Static<typeof QueueStatusResourceSchema>

export const ReleaseHistoryResourceSchema = Type.Object(
  {
    grabbed: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    failed: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'ReleaseHistoryResource', additionalProperties: false },
)

export type ReleaseHistoryResource = Static<typeof ReleaseHistoryResourceSchema>

export const ReleaseProfileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    enabled: Type.Optional(Type.Boolean()),
    required: Type.Optional(Type.Any()),
    ignored: Type.Optional(Type.Any()),
    indexerId: Type.Optional(Type.Integer()),
    tags: Type.Optional(
      Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
    ),
  },
  { ref: 'ReleaseProfileResource', additionalProperties: false },
)

export type ReleaseProfileResource = Static<typeof ReleaseProfileResourceSchema>

export const ReleaseResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    guid: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Integer()),
    history: Type.Optional(ReleaseHistoryResourceSchema),
    qualityWeight: Type.Optional(Type.Integer()),
    age: Type.Optional(Type.Integer()),
    ageHours: Type.Optional(Type.Number()),
    ageMinutes: Type.Optional(Type.Number()),
    size: Type.Optional(Type.Integer()),
    indexerId: Type.Optional(Type.Integer()),
    indexer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sceneSource: Type.Optional(Type.Boolean()),
    movieTitles: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    mappedMovieId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    approved: Type.Optional(Type.Boolean()),
    temporarilyRejected: Type.Optional(Type.Boolean()),
    rejected: Type.Optional(Type.Boolean()),
    tmdbId: Type.Optional(Type.Integer()),
    imdbId: Type.Optional(Type.Integer()),
    rejections: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    publishDate: Type.Optional(Type.String({ format: 'date-time' })),
    commentUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    infoUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    movieRequested: Type.Optional(Type.Boolean()),
    downloadAllowed: Type.Optional(Type.Boolean()),
    releaseWeight: Type.Optional(Type.Integer()),
    edition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    magnetUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    infoHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seeders: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    leechers: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    protocol: Type.Optional(DownloadProtocolSchema),
    indexerFlags: Type.Optional(Type.Any()),
    movieId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    downloadClientId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    downloadClient: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    shouldOverride: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'ReleaseResource', additionalProperties: false },
)

export type ReleaseResource = Static<typeof ReleaseResourceSchema>

export const RemotePathMappingResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    host: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    remotePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    localPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RemotePathMappingResource', additionalProperties: false },
)

export type RemotePathMappingResource = Static<typeof RemotePathMappingResourceSchema>

export const RenameMovieResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    movieId: Type.Optional(Type.Integer()),
    movieFileId: Type.Optional(Type.Integer()),
    existingPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    newPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RenameMovieResource', additionalProperties: false },
)

export type RenameMovieResource = Static<typeof RenameMovieResourceSchema>

export const UnmappedFolderSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    relativePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UnmappedFolder', additionalProperties: false },
)

export type UnmappedFolder = Static<typeof UnmappedFolderSchema>

export const RootFolderResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    accessible: Type.Optional(Type.Boolean()),
    freeSpace: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    unmappedFolders: Type.Optional(Type.Union([Type.Array(UnmappedFolderSchema), Type.Null()])),
  },
  { ref: 'RootFolderResource', additionalProperties: false },
)

export type RootFolderResource = Static<typeof RootFolderResourceSchema>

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
    isContainerized: Type.Optional(Type.Boolean()),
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

export const SystemRestartResourceSchema = Type.Object(
  { restarting: Type.Optional(Type.Boolean()) },
  { ref: 'SystemRestartResource', additionalProperties: false },
)

export type SystemRestartResource = Static<typeof SystemRestartResourceSchema>

export const SystemShutdownResourceSchema = Type.Object(
  { shuttingDown: Type.Optional(Type.Boolean()) },
  { ref: 'SystemShutdownResource', additionalProperties: false },
)

export type SystemShutdownResource = Static<typeof SystemShutdownResourceSchema>

export const TagDetailsResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    delayProfileIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    importListIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    notificationIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    releaseProfileIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    indexerIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    downloadClientIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    autoTagIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    movieIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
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
    movieRuntimeFormat: Type.Optional(MovieRuntimeFormatTypeSchema),
    shortDateFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    longDateFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timeFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    showRelativeDates: Type.Optional(Type.Boolean()),
    enableColorImpairedMode: Type.Optional(Type.Boolean()),
    movieInfoLanguage: Type.Optional(Type.Integer()),
    uiLanguage: Type.Optional(Type.Integer()),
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
