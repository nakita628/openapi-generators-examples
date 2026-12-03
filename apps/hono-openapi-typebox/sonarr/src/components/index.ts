import { Type, type Static } from 'typebox'

export const MonitorTypesSchema = Type.Union(
  [
    Type.Literal('unknown'),
    Type.Literal('all'),
    Type.Literal('future'),
    Type.Literal('missing'),
    Type.Literal('existing'),
    Type.Literal('firstSeason'),
    Type.Literal('lastSeason'),
    Type.Literal('latestSeason'),
    Type.Literal('pilot'),
    Type.Literal('recent'),
    Type.Literal('monitorSpecials'),
    Type.Literal('unmonitorSpecials'),
    Type.Literal('none'),
    Type.Literal('skip'),
  ],
  { ref: 'MonitorTypes' },
)

export type MonitorTypes = Static<typeof MonitorTypesSchema>

export const AddSeriesOptionsSchema = Type.Object(
  {
    ignoreEpisodesWithFiles: Type.Optional(Type.Boolean()),
    ignoreEpisodesWithoutFiles: Type.Optional(Type.Boolean()),
    monitor: Type.Optional(MonitorTypesSchema),
    searchForMissingEpisodes: Type.Optional(Type.Boolean()),
    searchForCutoffUnmetEpisodes: Type.Optional(Type.Boolean()),
  },
  { ref: 'AddSeriesOptions', additionalProperties: false },
)

export type AddSeriesOptions = Static<typeof AddSeriesOptionsSchema>

export const AlternateTitleResourceSchema = Type.Object(
  {
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seasonNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sceneSeasonNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sceneOrigin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    comment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AlternateTitleResource', additionalProperties: false },
)

export type AlternateTitleResource = Static<typeof AlternateTitleResourceSchema>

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
    Type.Literal('television'),
    Type.Literal('televisionRaw'),
    Type.Literal('web'),
    Type.Literal('webRip'),
    Type.Literal('dvd'),
    Type.Literal('bluray'),
    Type.Literal('blurayRaw'),
  ],
  { ref: 'QualitySource' },
)

export type QualitySource = Static<typeof QualitySourceSchema>

export const QualitySchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source: Type.Optional(QualitySourceSchema),
    resolution: Type.Optional(Type.Integer()),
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

export const SeriesStatusTypeSchema = Type.Union(
  [
    Type.Literal('continuing'),
    Type.Literal('ended'),
    Type.Literal('upcoming'),
    Type.Literal('deleted'),
  ],
  { ref: 'SeriesStatusType' },
)

export type SeriesStatusType = Static<typeof SeriesStatusTypeSchema>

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

export const SeasonStatisticsResourceSchema = Type.Object(
  {
    nextAiring: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    previousAiring: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    episodeFileCount: Type.Optional(Type.Integer()),
    episodeCount: Type.Optional(Type.Integer()),
    totalEpisodeCount: Type.Optional(Type.Integer()),
    sizeOnDisk: Type.Optional(Type.Integer()),
    releaseGroups: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    percentOfEpisodes: Type.Optional(Type.Number({ readOnly: true })),
  },
  { ref: 'SeasonStatisticsResource', additionalProperties: false },
)

export type SeasonStatisticsResource = Static<typeof SeasonStatisticsResourceSchema>

export const SeasonResourceSchema = Type.Object(
  {
    seasonNumber: Type.Optional(Type.Integer()),
    monitored: Type.Optional(Type.Boolean()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    statistics: Type.Optional(SeasonStatisticsResourceSchema),
    images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
  },
  { ref: 'SeasonResource', additionalProperties: false },
)

export type SeasonResource = Static<typeof SeasonResourceSchema>

export const SeasonTypeResourceSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seasonNumbers: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    episodeCount: Type.Optional(Type.Integer()),
  },
  { ref: 'SeasonTypeResource', additionalProperties: false },
)

export type SeasonTypeResource = Static<typeof SeasonTypeResourceSchema>

export const SeriesTranslationResourceSchema = Type.Object(
  {
    language: Type.Optional(LanguageSchema),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SeriesTranslationResource', additionalProperties: false },
)

export type SeriesTranslationResource = Static<typeof SeriesTranslationResourceSchema>

export const NewItemMonitorTypesSchema = Type.Union([Type.Literal('all'), Type.Literal('none')], {
  ref: 'NewItemMonitorTypes',
})

export type NewItemMonitorTypes = Static<typeof NewItemMonitorTypesSchema>

export const SeriesTypesSchema = Type.Union(
  [Type.Literal('standard'), Type.Literal('daily'), Type.Literal('anime')],
  { ref: 'SeriesTypes' },
)

export type SeriesTypes = Static<typeof SeriesTypesSchema>

export const SeriesFolderResourceSchema = Type.Object(
  {
    language: Type.Optional(LanguageSchema),
    folder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SeriesFolderResource', additionalProperties: false },
)

export type SeriesFolderResource = Static<typeof SeriesFolderResourceSchema>

export const RatingsSchema = Type.Object(
  { votes: Type.Optional(Type.Integer()), value: Type.Optional(Type.Number()) },
  { ref: 'Ratings', additionalProperties: false },
)

export type Ratings = Static<typeof RatingsSchema>

export const SeriesStatisticsResourceSchema = Type.Object(
  {
    seasonCount: Type.Optional(Type.Integer()),
    episodeFileCount: Type.Optional(Type.Integer()),
    episodeCount: Type.Optional(Type.Integer()),
    totalEpisodeCount: Type.Optional(Type.Integer()),
    sizeOnDisk: Type.Optional(Type.Integer()),
    releaseGroups: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    percentOfEpisodes: Type.Optional(Type.Number({ readOnly: true })),
  },
  { ref: 'SeriesStatisticsResource', additionalProperties: false },
)

export type SeriesStatisticsResource = Static<typeof SeriesStatisticsResourceSchema>

export const SeriesResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    alternateTitles: Type.Optional(
      Type.Union([Type.Array(AlternateTitleResourceSchema), Type.Null()]),
    ),
    sortTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(SeriesStatusTypeSchema),
    ended: Type.Optional(Type.Boolean({ readOnly: true })),
    profileName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nextAiring: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    previousAiring: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    network: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    airTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
    language: Type.Optional(LanguageSchema),
    originalLanguage: Type.Optional(LanguageSchema),
    remotePoster: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seasonType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seasons: Type.Optional(Type.Union([Type.Array(SeasonResourceSchema), Type.Null()])),
    seasonTypes: Type.Optional(Type.Union([Type.Array(SeasonTypeResourceSchema), Type.Null()])),
    translations: Type.Optional(
      Type.Union([Type.Array(SeriesTranslationResourceSchema), Type.Null()]),
    ),
    year: Type.Optional(Type.Integer()),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pendingPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    qualityProfileId: Type.Optional(Type.Integer()),
    seasonFolder: Type.Optional(Type.Boolean()),
    monitored: Type.Optional(Type.Boolean()),
    monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
    useSceneNumbering: Type.Optional(Type.Boolean()),
    runtime: Type.Optional(Type.Integer()),
    tvdbId: Type.Optional(Type.Integer()),
    tvRageId: Type.Optional(Type.Integer()),
    tvMazeId: Type.Optional(Type.Integer()),
    tmdbId: Type.Optional(Type.Integer()),
    firstAired: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    lastAired: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    seriesType: Type.Optional(SeriesTypesSchema),
    cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    originalTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cleanOriginalTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    imdbId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    folder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    folders: Type.Optional(Type.Union([Type.Array(SeriesFolderResourceSchema), Type.Null()])),
    certification: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    tags: Type.Optional(
      Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
    ),
    added: Type.Optional(Type.String({ format: 'date-time' })),
    addOptions: Type.Optional(AddSeriesOptionsSchema),
    ratings: Type.Optional(RatingsSchema),
    statistics: Type.Optional(SeriesStatisticsResourceSchema),
    episodesChanged: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    languageProfileId: Type.Optional(Type.Integer({ deprecated: true, readOnly: true })),
  },
  { ref: 'SeriesResource', additionalProperties: false },
)

export type SeriesResource = Static<typeof SeriesResourceSchema>

export const BlocklistResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    seriesId: Type.Optional(Type.Integer()),
    episodeIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    sourceTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    date: Type.Optional(Type.String({ format: 'date-time' })),
    protocol: Type.Optional(DownloadProtocolSchema),
    indexer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    series: Type.Optional(SeriesResourceSchema),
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
  [
    Type.Literal('unknown'),
    Type.Literal('successful'),
    Type.Literal('unsuccessful'),
    Type.Literal('indeterminate'),
  ],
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

export const EpisodeFileListResourceSchema = Type.Object(
  {
    episodeFileIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'EpisodeFileListResource', additionalProperties: false },
)

export type EpisodeFileListResource = Static<typeof EpisodeFileListResourceSchema>

export const ReleaseTypeSchema = Type.Union(
  [
    Type.Literal('unknown'),
    Type.Literal('singleEpisode'),
    Type.Literal('multiEpisode'),
    Type.Literal('seasonPack'),
    Type.Literal('multiSeasonPack'),
  ],
  { ref: 'ReleaseType' },
)

export type ReleaseType = Static<typeof ReleaseTypeSchema>

export const MediaInfoResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    audioBitrate: Type.Optional(Type.Integer()),
    audioChannels: Type.Optional(Type.Number()),
    audioCodec: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    audioLanguages: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    audioStreamCount: Type.Optional(Type.Integer()),
    videoBitDepth: Type.Optional(Type.Integer()),
    videoBitrate: Type.Optional(Type.Integer()),
    videoCodec: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    videoFps: Type.Optional(Type.Number()),
    videoDynamicRange: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    videoDynamicRangeType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resolution: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    runTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    scanType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subtitles: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MediaInfoResource', additionalProperties: false },
)

export type MediaInfoResource = Static<typeof MediaInfoResourceSchema>

export const EpisodeFileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    seriesId: Type.Optional(Type.Integer()),
    seasonNumber: Type.Optional(Type.Integer()),
    relativePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    size: Type.Optional(Type.Integer()),
    dateAdded: Type.Optional(Type.String({ format: 'date-time' })),
    sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Integer()),
    indexerFlags: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    releaseType: Type.Optional(ReleaseTypeSchema),
    mediaInfo: Type.Optional(MediaInfoResourceSchema),
    qualityCutoffNotMet: Type.Optional(Type.Boolean()),
  },
  { ref: 'EpisodeFileResource', additionalProperties: false },
)

export type EpisodeFileResource = Static<typeof EpisodeFileResourceSchema>

export const EpisodeHistoryEventTypeSchema = Type.Union(
  [
    Type.Literal('unknown'),
    Type.Literal('grabbed'),
    Type.Literal('seriesFolderImported'),
    Type.Literal('downloadFolderImported'),
    Type.Literal('downloadFailed'),
    Type.Literal('episodeFileDeleted'),
    Type.Literal('episodeFileRenamed'),
    Type.Literal('downloadIgnored'),
  ],
  { ref: 'EpisodeHistoryEventType' },
)

export type EpisodeHistoryEventType = Static<typeof EpisodeHistoryEventTypeSchema>

export const EpisodeResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    seriesId: Type.Optional(Type.Integer()),
    tvdbId: Type.Optional(Type.Integer()),
    episodeFileId: Type.Optional(Type.Integer()),
    seasonNumber: Type.Optional(Type.Integer()),
    episodeNumber: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    airDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    airDateUtc: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    lastSearchTime: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    runtime: Type.Optional(Type.Integer()),
    finaleType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    episodeFile: Type.Optional(EpisodeFileResourceSchema),
    hasFile: Type.Optional(Type.Boolean()),
    monitored: Type.Optional(Type.Boolean()),
    absoluteEpisodeNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sceneAbsoluteEpisodeNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sceneEpisodeNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sceneSeasonNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    unverifiedSceneNumbering: Type.Optional(Type.Boolean()),
    series: Type.Optional(SeriesResourceSchema),
    images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
  },
  { ref: 'EpisodeResource', additionalProperties: false },
)

export type EpisodeResource = Static<typeof EpisodeResourceSchema>

export const EpisodeResourcePagingResourceSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    pageSize: Type.Optional(Type.Integer()),
    sortKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortDirection: Type.Optional(SortDirectionSchema),
    totalRecords: Type.Optional(Type.Integer()),
    records: Type.Optional(Type.Union([Type.Array(EpisodeResourceSchema), Type.Null()])),
  },
  { ref: 'EpisodeResourcePagingResource', additionalProperties: false },
)

export type EpisodeResourcePagingResource = Static<typeof EpisodeResourcePagingResourceSchema>

export const EpisodeTitleRequiredTypeSchema = Type.Union(
  [Type.Literal('always'), Type.Literal('bulkSeasonReleases'), Type.Literal('never')],
  { ref: 'EpisodeTitleRequiredType' },
)

export type EpisodeTitleRequiredType = Static<typeof EpisodeTitleRequiredTypeSchema>

export const EpisodesMonitoredResourceSchema = Type.Object(
  {
    episodeIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    monitored: Type.Optional(Type.Boolean()),
  },
  { ref: 'EpisodesMonitoredResource', additionalProperties: false },
)

export type EpisodesMonitoredResource = Static<typeof EpisodesMonitoredResourceSchema>

export const FileDateTypeSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('localAirDate'), Type.Literal('utcAirDate')],
  { ref: 'FileDateType' },
)

export type FileDateType = Static<typeof FileDateTypeSchema>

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

export const HistoryResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    episodeId: Type.Optional(Type.Integer()),
    seriesId: Type.Optional(Type.Integer()),
    sourceTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Integer()),
    qualityCutoffNotMet: Type.Optional(Type.Boolean()),
    date: Type.Optional(Type.String({ format: 'date-time' })),
    downloadId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    eventType: Type.Optional(EpisodeHistoryEventTypeSchema),
    data: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
        Type.Null(),
      ]),
    ),
    episode: Type.Optional(EpisodeResourceSchema),
    series: Type.Optional(SeriesResourceSchema),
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

export const TagExistingTypeSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('add'), Type.Literal('sync')],
  { ref: 'TagExistingType' },
)

export type TagExistingType = Static<typeof TagExistingTypeSchema>

export const ImportListBulkResourceSchema = Type.Object(
  {
    ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    applyTags: Type.Optional(ApplyTagsSchema),
    enableAutomaticAdd: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    qualityProfileId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    tagExisting: Type.Optional(TagExistingTypeSchema),
  },
  { ref: 'ImportListBulkResource', additionalProperties: false },
)

export type ImportListBulkResource = Static<typeof ImportListBulkResourceSchema>

export const ListSyncLevelTypeSchema = Type.Union(
  [
    Type.Literal('disabled'),
    Type.Literal('logOnly'),
    Type.Literal('keepAndUnmonitor'),
    Type.Literal('keepAndTag'),
  ],
  { ref: 'ListSyncLevelType' },
)

export type ListSyncLevelType = Static<typeof ListSyncLevelTypeSchema>

export const ImportListConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    listSyncLevel: Type.Optional(ListSyncLevelTypeSchema),
    listSyncTag: Type.Optional(Type.Integer()),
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

export const ImportListExclusionResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    tvdbId: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ImportListExclusionResource', additionalProperties: false },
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

export const ImportListTypeSchema = Type.Union(
  [
    Type.Literal('program'),
    Type.Literal('plex'),
    Type.Literal('trakt'),
    Type.Literal('simkl'),
    Type.Literal('tmdb'),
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
        enableAutomaticAdd: Type.Optional(Type.Boolean()),
        searchForMissingEpisodes: Type.Optional(Type.Boolean()),
        shouldMonitor: Type.Optional(MonitorTypesSchema),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        qualityProfileId: Type.Optional(Type.Integer()),
        seriesType: Type.Optional(SeriesTypesSchema),
        language: Type.Optional(LanguageSchema),
        seasonFolder: Type.Optional(Type.Boolean()),
        listType: Type.Optional(ImportListTypeSchema),
        listOrder: Type.Optional(Type.Integer()),
        minRefreshInterval: Type.Optional(Type.String()),
        tagExisting: Type.Optional(TagExistingTypeSchema),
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
    seasonSearchMaximumSingleEpisodeAge: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'IndexerBulkResource', additionalProperties: false },
)

export type IndexerBulkResource = Static<typeof IndexerBulkResourceSchema>

export const IndexerConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    minimumAge: Type.Optional(Type.Integer()),
    retention: Type.Optional(Type.Integer()),
    maximumSize: Type.Optional(Type.Integer()),
    rssSyncInterval: Type.Optional(Type.Integer()),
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
        seasonSearchMaximumSingleEpisodeAge: Type.Optional(Type.Integer()),
        downloadClientId: Type.Optional(Type.Integer()),
      },
      { additionalProperties: false },
    ),
  },
  'IndexerResourceSchema',
  { ref: 'IndexerResource' },
)

export type IndexerResource = Static<typeof IndexerResourceSchema>

export const LanguageProfileItemResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    language: Type.Optional(LanguageSchema),
    allowed: Type.Optional(Type.Boolean()),
  },
  { ref: 'LanguageProfileItemResource', additionalProperties: false },
)

export type LanguageProfileItemResource = Static<typeof LanguageProfileItemResourceSchema>

export const LanguageProfileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    upgradeAllowed: Type.Optional(Type.Boolean()),
    cutoff: Type.Optional(LanguageSchema),
    languages: Type.Optional(
      Type.Union([Type.Array(LanguageProfileItemResourceSchema), Type.Null()]),
    ),
  },
  { ref: 'LanguageProfileResource', additionalProperties: false },
)

export type LanguageProfileResource = Static<typeof LanguageProfileResourceSchema>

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

export const LocalizationResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    strings: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'LocalizationResource', additionalProperties: false },
)

export type LocalizationResource = Static<typeof LocalizationResourceSchema>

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
    seriesId: Type.Optional(Type.Integer()),
    seasonNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    episodes: Type.Optional(Type.Union([Type.Array(EpisodeResourceSchema), Type.Null()])),
    episodeIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Integer()),
    indexerFlags: Type.Optional(Type.Integer()),
    releaseType: Type.Optional(ReleaseTypeSchema),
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
    series: Type.Optional(SeriesResourceSchema),
    seasonNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    episodes: Type.Optional(Type.Union([Type.Array(EpisodeResourceSchema), Type.Null()])),
    episodeFileId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    qualityWeight: Type.Optional(Type.Integer()),
    downloadId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Integer()),
    indexerFlags: Type.Optional(Type.Integer()),
    releaseType: Type.Optional(ReleaseTypeSchema),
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

export const SeasonPackUpgradeTypeSchema = Type.Union(
  [Type.Literal('all'), Type.Literal('threshold'), Type.Literal('any')],
  { ref: 'SeasonPackUpgradeType' },
)

export type SeasonPackUpgradeType = Static<typeof SeasonPackUpgradeTypeSchema>

export const MediaManagementConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    autoUnmonitorPreviouslyDownloadedEpisodes: Type.Optional(Type.Boolean()),
    recycleBin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    recycleBinCleanupDays: Type.Optional(Type.Integer()),
    downloadPropersAndRepacks: Type.Optional(ProperDownloadTypesSchema),
    createEmptySeriesFolders: Type.Optional(Type.Boolean()),
    deleteEmptyFolders: Type.Optional(Type.Boolean()),
    fileDate: Type.Optional(FileDateTypeSchema),
    rescanAfterRefresh: Type.Optional(RescanAfterRefreshTypeSchema),
    setPermissionsLinux: Type.Optional(Type.Boolean()),
    chmodFolder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    chownGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    episodeTitleRequired: Type.Optional(EpisodeTitleRequiredTypeSchema),
    skipFreeSpaceCheckWhenGrabbing: Type.Optional(Type.Boolean()),
    skipFreeSpaceCheckWhenImporting: Type.Optional(Type.Boolean()),
    minimumFreeSpaceWhenImporting: Type.Optional(Type.Integer()),
    copyUsingHardlinks: Type.Optional(Type.Boolean()),
    useScriptImport: Type.Optional(Type.Boolean()),
    scriptImportPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    importExtraFiles: Type.Optional(Type.Boolean()),
    extraFileExtensions: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    enableMediaInfo: Type.Optional(Type.Boolean()),
    userRejectedExtensions: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seasonPackUpgrade: Type.Optional(SeasonPackUpgradeTypeSchema),
    seasonPackUpgradeThreshold: Type.Optional(Type.Number()),
  },
  { ref: 'MediaManagementConfigResource', additionalProperties: false },
)

export type MediaManagementConfigResource = Static<typeof MediaManagementConfigResourceSchema>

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

export const MonitoringOptionsSchema = Type.Object(
  {
    ignoreEpisodesWithFiles: Type.Optional(Type.Boolean()),
    ignoreEpisodesWithoutFiles: Type.Optional(Type.Boolean()),
    monitor: Type.Optional(MonitorTypesSchema),
  },
  { ref: 'MonitoringOptions', additionalProperties: false },
)

export type MonitoringOptions = Static<typeof MonitoringOptionsSchema>

export const NamingConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    renameEpisodes: Type.Optional(Type.Boolean()),
    replaceIllegalCharacters: Type.Optional(Type.Boolean()),
    colonReplacementFormat: Type.Optional(Type.Integer()),
    customColonReplacementFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    multiEpisodeStyle: Type.Optional(Type.Integer()),
    standardEpisodeFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    dailyEpisodeFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    animeEpisodeFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesFolderFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seasonFolderFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    specialsFolderFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'NamingConfigResource', additionalProperties: false },
)

export type NamingConfigResource = Static<typeof NamingConfigResourceSchema>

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
        onImportComplete: Type.Optional(Type.Boolean()),
        onRename: Type.Optional(Type.Boolean()),
        onSeriesAdd: Type.Optional(Type.Boolean()),
        onSeriesDelete: Type.Optional(Type.Boolean()),
        onEpisodeFileDelete: Type.Optional(Type.Boolean()),
        onEpisodeFileDeleteForUpgrade: Type.Optional(Type.Boolean()),
        onHealthIssue: Type.Optional(Type.Boolean()),
        includeHealthWarnings: Type.Optional(Type.Boolean()),
        onHealthRestored: Type.Optional(Type.Boolean()),
        onApplicationUpdate: Type.Optional(Type.Boolean()),
        onManualInteractionRequired: Type.Optional(Type.Boolean()),
        supportsOnGrab: Type.Optional(Type.Boolean()),
        supportsOnDownload: Type.Optional(Type.Boolean()),
        supportsOnUpgrade: Type.Optional(Type.Boolean()),
        supportsOnImportComplete: Type.Optional(Type.Boolean()),
        supportsOnRename: Type.Optional(Type.Boolean()),
        supportsOnSeriesAdd: Type.Optional(Type.Boolean()),
        supportsOnSeriesDelete: Type.Optional(Type.Boolean()),
        supportsOnEpisodeFileDelete: Type.Optional(Type.Boolean()),
        supportsOnEpisodeFileDeleteForUpgrade: Type.Optional(Type.Boolean()),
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

export const SeriesTitleInfoSchema = Type.Object(
  {
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    titleWithoutYear: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    year: Type.Optional(Type.Integer()),
    allTitles: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'SeriesTitleInfo', additionalProperties: false },
)

export type SeriesTitleInfo = Static<typeof SeriesTitleInfoSchema>

export const ParsedEpisodeInfoResourceSchema = Type.Object(
  {
    releaseTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesTitleInfo: Type.Optional(SeriesTitleInfoSchema),
    quality: Type.Optional(QualityModelSchema),
    seasonNumbers: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    seasonNumber: Type.Optional(Type.Integer()),
    episodeNumbers: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    absoluteEpisodeNumbers: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    specialAbsoluteEpisodeNumbers: Type.Optional(
      Type.Union([Type.Array(Type.Number()), Type.Null()]),
    ),
    airDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    fullSeason: Type.Optional(Type.Boolean()),
    isPartialSeason: Type.Optional(Type.Boolean()),
    isMultiSeason: Type.Optional(Type.Boolean()),
    isSeasonExtra: Type.Optional(Type.Boolean()),
    isSplitEpisode: Type.Optional(Type.Boolean()),
    isMiniSeries: Type.Optional(Type.Boolean()),
    special: Type.Optional(Type.Boolean()),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seasonPart: Type.Optional(Type.Integer()),
    releaseTokens: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    dailyPart: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    isDaily: Type.Optional(Type.Boolean()),
    isAbsoluteNumbering: Type.Optional(Type.Boolean()),
    isPossibleSpecialEpisode: Type.Optional(Type.Boolean()),
    isPossibleSceneSeasonSpecial: Type.Optional(Type.Boolean()),
    releaseType: Type.Optional(ReleaseTypeSchema),
  },
  { ref: 'ParsedEpisodeInfoResource', additionalProperties: false },
)

export type ParsedEpisodeInfoResource = Static<typeof ParsedEpisodeInfoResourceSchema>

export const ParseResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    parsedEpisodeInfo: Type.Optional(ParsedEpisodeInfoResourceSchema),
    series: Type.Optional(SeriesResourceSchema),
    episodes: Type.Optional(Type.Union([Type.Array(EpisodeResourceSchema), Type.Null()])),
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
        minSize: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        maxSize: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        preferredSize: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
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
    seriesId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    episodeId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    seasonNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    series: Type.Optional(SeriesResourceSchema),
    episode: Type.Optional(EpisodeResourceSchema),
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
    episodeHasFile: Type.Optional(Type.Boolean()),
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

export const ReleaseEpisodeResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    seasonNumber: Type.Optional(Type.Integer()),
    episodeNumber: Type.Optional(Type.Integer()),
    absoluteEpisodeNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ReleaseEpisodeResource', additionalProperties: false },
)

export type ReleaseEpisodeResource = Static<typeof ReleaseEpisodeResourceSchema>

export const ReleaseProfileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    enabled: Type.Optional(Type.Boolean()),
    required: Type.Optional(Type.Any()),
    ignored: Type.Optional(Type.Any()),
    airDateRestriction: Type.Optional(Type.Boolean()),
    airDateGracePeriod: Type.Optional(Type.Integer()),
    allowSeasonPackWithoutAllEpisodesAired: Type.Optional(Type.Boolean()),
    indexerId: Type.Optional(Type.Integer()),
    tags: Type.Optional(
      Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
    ),
    excludedTags: Type.Optional(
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
    fullSeason: Type.Optional(Type.Boolean()),
    sceneSource: Type.Optional(Type.Boolean()),
    seasonNumber: Type.Optional(Type.Integer()),
    seasonNumbers: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    languageWeight: Type.Optional(Type.Integer()),
    airDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    episodeNumbers: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    absoluteEpisodeNumbers: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    mappedSeasonNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    mappedEpisodeNumbers: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    mappedAbsoluteEpisodeNumbers: Type.Optional(
      Type.Union([Type.Array(Type.Integer()), Type.Null()]),
    ),
    mappedSeriesId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    mappedEpisodeInfo: Type.Optional(
      Type.Union([Type.Array(ReleaseEpisodeResourceSchema), Type.Null()]),
    ),
    approved: Type.Optional(Type.Boolean()),
    temporarilyRejected: Type.Optional(Type.Boolean()),
    rejected: Type.Optional(Type.Boolean()),
    tvdbId: Type.Optional(Type.Integer()),
    tvRageId: Type.Optional(Type.Integer()),
    imdbId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    rejections: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    publishDate: Type.Optional(Type.String({ format: 'date-time' })),
    commentUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    infoUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    episodeRequested: Type.Optional(Type.Boolean()),
    downloadAllowed: Type.Optional(Type.Boolean()),
    releaseWeight: Type.Optional(Type.Integer()),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Integer()),
    sceneMapping: Type.Optional(AlternateTitleResourceSchema),
    magnetUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    infoHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seeders: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    leechers: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    protocol: Type.Optional(DownloadProtocolSchema),
    indexerFlags: Type.Optional(Type.Integer()),
    isDaily: Type.Optional(Type.Boolean()),
    isAbsoluteNumbering: Type.Optional(Type.Boolean()),
    isPossibleSpecialEpisode: Type.Optional(Type.Boolean()),
    special: Type.Optional(Type.Boolean()),
    seriesId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    episodeId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    episodeIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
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

export const RenameEpisodeResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    seriesId: Type.Optional(Type.Integer()),
    seasonNumber: Type.Optional(Type.Integer()),
    episodeNumbers: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    episodeFileId: Type.Optional(Type.Integer()),
    existingPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    newPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RenameEpisodeResource', additionalProperties: false },
)

export type RenameEpisodeResource = Static<typeof RenameEpisodeResourceSchema>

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
    totalSpace: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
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

export const SeasonPassSeriesResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    monitored: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    seasons: Type.Optional(Type.Union([Type.Array(SeasonResourceSchema), Type.Null()])),
  },
  { ref: 'SeasonPassSeriesResource', additionalProperties: false },
)

export type SeasonPassSeriesResource = Static<typeof SeasonPassSeriesResourceSchema>

export const SeasonPassResourceSchema = Type.Object(
  {
    series: Type.Optional(Type.Union([Type.Array(SeasonPassSeriesResourceSchema), Type.Null()])),
    monitoringOptions: Type.Optional(MonitoringOptionsSchema),
  },
  { ref: 'SeasonPassResource', additionalProperties: false },
)

export type SeasonPassResource = Static<typeof SeasonPassResourceSchema>

export const SeriesEditorResourceSchema = Type.Object(
  {
    seriesIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    monitored: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
    qualityProfileId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    language: Type.Optional(LanguageSchema),
    seriesType: Type.Optional(SeriesTypesSchema),
    seasonFolder: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    applyTags: Type.Optional(ApplyTagsSchema),
    moveFiles: Type.Optional(Type.Boolean()),
    deleteFiles: Type.Optional(Type.Boolean()),
    addImportListExclusion: Type.Optional(Type.Boolean()),
  },
  { ref: 'SeriesEditorResource', additionalProperties: false },
)

export type SeriesEditorResource = Static<typeof SeriesEditorResourceSchema>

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
    authentication: Type.Optional(AuthenticationTypeSchema),
    sqliteVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    migrationVersion: Type.Optional(Type.Integer()),
    urlBase: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    runtimeVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    runtimeName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startTime: Type.Optional(Type.String({ format: 'date-time' })),
    packageVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    packageAuthor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    packageUpdateMechanism: Type.Optional(UpdateMechanismSchema),
    packageUpdateMechanismMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    databaseVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    databaseType: Type.Optional(DatabaseTypeSchema),
  },
  { ref: 'SystemResource', additionalProperties: false },
)

export type SystemResource = Static<typeof SystemResourceSchema>

export const TagDetailsResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    delayProfileIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    importListIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    notificationIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    restrictionIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    excludedReleaseProfileIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    indexerIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    downloadClientIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    autoTagIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    seriesIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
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
    timeZone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    showRelativeDates: Type.Optional(Type.Boolean()),
    enableColorImpairedMode: Type.Optional(Type.Boolean()),
    theme: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uiLanguage: Type.Optional(Type.Integer()),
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
