import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddMovieMethodSchema = v.picklist(['manual', 'list', 'collection'])

export type AddMovieMethod = v.InferOutput<typeof AddMovieMethodSchema>

export const MonitorTypesSchema = v.picklist(['movieOnly', 'movieAndCollection', 'none'])

export type MonitorTypes = v.InferOutput<typeof MonitorTypesSchema>

export const AddMovieOptionsSchema = v.partial(
  v.strictObject({
    ignoreEpisodesWithFiles: v.boolean(),
    ignoreEpisodesWithoutFiles: v.boolean(),
    monitor: MonitorTypesSchema,
    searchForMovie: v.boolean(),
    addMethod: AddMovieMethodSchema,
  }),
)

export type AddMovieOptions = v.InferOutput<typeof AddMovieOptionsSchema>

export const SourceTypeSchema = v.picklist(['tmdb', 'mappings', 'user', 'indexer'])

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const AlternativeTitleSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sourceType: SourceTypeSchema,
    movieMetadataId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    title: v.nullable(v.string()),
    cleanTitle: v.nullable(v.string()),
  }),
)

export type AlternativeTitle = v.InferOutput<typeof AlternativeTitleSchema>

export const AlternativeTitleResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sourceType: SourceTypeSchema,
    movieMetadataId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    title: v.nullable(v.string()),
    cleanTitle: v.nullable(v.string()),
  }),
)

export type AlternativeTitleResource = v.InferOutput<typeof AlternativeTitleResourceSchema>

export const ApiInfoResourceSchema = v.partial(
  v.strictObject({ current: v.nullable(v.string()), deprecated: v.nullable(v.array(v.string())) }),
)

export type ApiInfoResource = v.InferOutput<typeof ApiInfoResourceSchema>

export const ApplyTagsSchema = v.picklist(['add', 'remove', 'replace'])

export type ApplyTags = v.InferOutput<typeof ApplyTagsSchema>

export const AuthenticationRequiredTypeSchema = v.picklist([
  'enabled',
  'disabledForLocalAddresses',
  'disabledForLocalhost',
])

export type AuthenticationRequiredType = v.InferOutput<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = v.picklist(['none', 'basic', 'forms', 'external', 'oidc'])

export type AuthenticationType = v.InferOutput<typeof AuthenticationTypeSchema>

export const SelectOptionSchema = v.partial(
  v.strictObject({
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    hint: v.nullable(v.string()),
    dividerAfter: v.boolean(),
  }),
)

export type SelectOption = v.InferOutput<typeof SelectOptionSchema>

export const PrivacyLevelSchema = v.picklist(['normal', 'password', 'apiKey', 'userName'])

export type PrivacyLevel = v.InferOutput<typeof PrivacyLevelSchema>

export const FieldSchema = v.partial(
  v.strictObject({
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    label: v.nullable(v.string()),
    unit: v.nullable(v.string()),
    helpText: v.nullable(v.string()),
    helpTextWarning: v.nullable(v.string()),
    helpLink: v.nullable(v.string()),
    value: v.any(),
    type: v.nullable(v.string()),
    advanced: v.boolean(),
    selectOptions: v.nullable(v.array(SelectOptionSchema)),
    selectOptionsProviderAction: v.nullable(v.string()),
    section: v.nullable(v.string()),
    hidden: v.nullable(v.string()),
    privacy: PrivacyLevelSchema,
    placeholder: v.nullable(v.string()),
    isFloat: v.boolean(),
  }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const AutoTaggingSpecificationSchemaSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    implementation: v.nullable(v.string()),
    implementationName: v.nullable(v.string()),
    negate: v.boolean(),
    required: v.boolean(),
    fields: v.nullable(v.array(FieldSchema)),
  }),
)

export type AutoTaggingSpecificationSchema = v.InferOutput<
  typeof AutoTaggingSpecificationSchemaSchema
>

export const AutoTaggingResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    removeTagsAutomatically: v.boolean(),
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    specifications: v.nullable(v.array(AutoTaggingSpecificationSchemaSchema)),
  }),
)

export type AutoTaggingResource = v.InferOutput<typeof AutoTaggingResourceSchema>

export const BackupTypeSchema = v.picklist(['scheduled', 'manual', 'update'])

export type BackupType = v.InferOutput<typeof BackupTypeSchema>

export const BackupResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    path: v.nullable(v.string()),
    type: BackupTypeSchema,
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type BackupResource = v.InferOutput<typeof BackupResourceSchema>

export const BackupRestoreErrorResourceSchema = v.partial(
  v.strictObject({ error: v.nullable(v.string()) }),
)

export type BackupRestoreErrorResource = v.InferOutput<typeof BackupRestoreErrorResourceSchema>

export const BackupRestoreResourceSchema = v.partial(
  v.strictObject({ restartRequired: v.boolean() }),
)

export type BackupRestoreResource = v.InferOutput<typeof BackupRestoreResourceSchema>

export const BlocklistBulkResourceSchema = v.partial(
  v.strictObject({
    ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type BlocklistBulkResource = v.InferOutput<typeof BlocklistBulkResourceSchema>

export const LanguageSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const QualitySourceSchema = v.picklist([
  'unknown',
  'cam',
  'telesync',
  'telecine',
  'workprint',
  'dvd',
  'tv',
  'webdl',
  'webrip',
  'bluray',
])

export type QualitySource = v.InferOutput<typeof QualitySourceSchema>

export const ModifierSchema = v.picklist([
  'none',
  'regional',
  'screener',
  'rawhd',
  'brdisk',
  'remux',
])

export type Modifier = v.InferOutput<typeof ModifierSchema>

export const QualitySchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    source: QualitySourceSchema,
    resolution: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    modifier: ModifierSchema,
  }),
)

export type Quality = v.InferOutput<typeof QualitySchema>

export const RevisionSchema = v.partial(
  v.strictObject({
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    real: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isRepack: v.boolean(),
  }),
)

export type Revision = v.InferOutput<typeof RevisionSchema>

export const QualityModelSchema = v.partial(
  v.strictObject({ quality: QualitySchema, revision: RevisionSchema }),
)

export type QualityModel = v.InferOutput<typeof QualityModelSchema>

type CustomFormatSpecificationSchemaType = {
  id?: number | undefined
  name?: (string | null) | undefined
  implementation?: (string | null) | undefined
  implementationName?: (string | null) | undefined
  infoLink?: (string | null) | undefined
  negate?: boolean | undefined
  required?: boolean | undefined
  fields?: (v.InferOutput<typeof FieldSchema>[] | null) | undefined
  presets?: (CustomFormatSpecificationSchemaType[] | null) | undefined
}

export const CustomFormatSpecificationSchemaSchema: v.GenericSchema<CustomFormatSpecificationSchemaType> =
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      implementation: v.nullable(v.string()),
      implementationName: v.nullable(v.string()),
      infoLink: v.nullable(v.string()),
      negate: v.boolean(),
      required: v.boolean(),
      fields: v.nullable(v.array(FieldSchema)),
      presets: v.nullable(v.array(v.lazy(() => CustomFormatSpecificationSchemaSchema))),
    }),
  )

export type CustomFormatSpecificationSchema = v.InferOutput<
  typeof CustomFormatSpecificationSchemaSchema
>

export const CustomFormatResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    includeCustomFormatWhenRenaming: v.nullable(v.boolean()),
    specifications: v.nullable(v.array(CustomFormatSpecificationSchemaSchema)),
  }),
)

export type CustomFormatResource = v.InferOutput<typeof CustomFormatResourceSchema>

export const DownloadProtocolSchema = v.picklist(['unknown', 'usenet', 'torrent'])

export type DownloadProtocol = v.InferOutput<typeof DownloadProtocolSchema>

export const MovieStatusTypeSchema = v.picklist([
  'tba',
  'announced',
  'inCinemas',
  'released',
  'deleted',
])

export type MovieStatusType = v.InferOutput<typeof MovieStatusTypeSchema>

export const MediaCoverTypesSchema = v.picklist([
  'unknown',
  'poster',
  'banner',
  'fanart',
  'screenshot',
  'headshot',
  'clearlogo',
])

export type MediaCoverTypes = v.InferOutput<typeof MediaCoverTypesSchema>

export const MediaCoverSchema = v.partial(
  v.strictObject({
    coverType: MediaCoverTypesSchema,
    url: v.nullable(v.string()),
    remoteUrl: v.nullable(v.string()),
  }),
)

export type MediaCover = v.InferOutput<typeof MediaCoverSchema>

export const RatingTypeSchema = v.picklist(['user', 'critic'])

export type RatingType = v.InferOutput<typeof RatingTypeSchema>

export const RatingChildSchema = v.partial(
  v.strictObject({
    votes: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    value: v.number(),
    type: RatingTypeSchema,
  }),
)

export type RatingChild = v.InferOutput<typeof RatingChildSchema>

export const RatingsSchema = v.partial(
  v.strictObject({
    imdb: RatingChildSchema,
    tmdb: RatingChildSchema,
    metacritic: RatingChildSchema,
    rottenTomatoes: RatingChildSchema,
    trakt: RatingChildSchema,
  }),
)

export type Ratings = v.InferOutput<typeof RatingsSchema>

export const MediaInfoAudioStreamResourceSchema = v.partial(
  v.strictObject({
    language: v.nullable(v.string()),
    codec: v.nullable(v.string()),
    profile: v.nullable(v.string()),
    bitrate: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    channels: v.number(),
    channelPositions: v.nullable(v.string()),
    title: v.nullable(v.string()),
  }),
)

export type MediaInfoAudioStreamResource = v.InferOutput<typeof MediaInfoAudioStreamResourceSchema>

export const MediaInfoSubtitleStreamResourceSchema = v.partial(
  v.strictObject({
    language: v.nullable(v.string()),
    format: v.nullable(v.string()),
    title: v.nullable(v.string()),
    forced: v.nullable(v.boolean()),
    hearingImpaired: v.nullable(v.boolean()),
  }),
)

export type MediaInfoSubtitleStreamResource = v.InferOutput<
  typeof MediaInfoSubtitleStreamResourceSchema
>

export const MediaInfoResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    audioBitrate: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ deprecated: true }),
    ),
    audioChannels: v.pipe(v.number(), v.metadata({ deprecated: true })),
    audioCodec: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
    audioLanguages: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
    audioStreamCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ deprecated: true }),
    ),
    videoBitDepth: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    videoBitrate: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    videoCodec: v.nullable(v.string()),
    videoFps: v.number(),
    videoDynamicRange: v.nullable(v.string()),
    videoDynamicRangeType: v.nullable(v.string()),
    resolution: v.nullable(v.string()),
    runTime: v.nullable(v.string()),
    scanType: v.nullable(v.string()),
    subtitles: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
    audioStreams: v.nullable(v.array(MediaInfoAudioStreamResourceSchema)),
    subtitleStreams: v.nullable(v.array(MediaInfoSubtitleStreamResourceSchema)),
  }),
)

export type MediaInfoResource = v.InferOutput<typeof MediaInfoResourceSchema>

export const MovieFileResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    movieId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    relativePath: v.nullable(v.string()),
    path: v.nullable(v.string()),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    dateAdded: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    sceneName: v.nullable(v.string()),
    releaseGroup: v.nullable(v.string()),
    edition: v.nullable(v.string()),
    languages: v.nullable(v.array(LanguageSchema)),
    quality: QualityModelSchema,
    customFormats: v.nullable(v.array(CustomFormatResourceSchema)),
    customFormatScore: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    indexerFlags: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    mediaInfo: MediaInfoResourceSchema,
    originalFilePath: v.nullable(v.string()),
    qualityCutoffNotMet: v.boolean(),
  }),
)

export type MovieFileResource = v.InferOutput<typeof MovieFileResourceSchema>

export const MovieCollectionResourceSchema = v.partial(
  v.strictObject({
    title: v.nullable(v.string()),
    tmdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type MovieCollectionResource = v.InferOutput<typeof MovieCollectionResourceSchema>

export const MovieStatisticsResourceSchema = v.partial(
  v.strictObject({
    movieFileCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    sizeOnDisk: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    releaseGroups: v.nullable(v.array(v.string())),
    movieFileQualities: v.nullable(v.array(QualitySchema)),
  }),
)

export type MovieStatisticsResource = v.InferOutput<typeof MovieStatisticsResourceSchema>

export const MovieResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
    originalTitle: v.nullable(v.string()),
    originalLanguage: LanguageSchema,
    alternateTitles: v.nullable(v.array(AlternativeTitleResourceSchema)),
    secondaryYear: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    secondaryYearSourceId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    sortTitle: v.nullable(v.string()),
    sizeOnDisk: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    status: MovieStatusTypeSchema,
    overview: v.nullable(v.string()),
    inCinemas: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    physicalRelease: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    digitalRelease: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    releaseDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    physicalReleaseNote: v.nullable(v.string()),
    images: v.nullable(v.array(MediaCoverSchema)),
    website: v.nullable(v.string()),
    remotePoster: v.nullable(v.string()),
    year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    youTubeTrailerId: v.nullable(v.string()),
    studio: v.nullable(v.string()),
    path: v.nullable(v.string()),
    qualityProfileId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    hasFile: v.nullable(v.boolean()),
    movieFileId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    monitored: v.boolean(),
    minimumAvailability: MovieStatusTypeSchema,
    isAvailable: v.boolean(),
    folderName: v.nullable(v.string()),
    runtime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    cleanTitle: v.nullable(v.string()),
    imdbId: v.nullable(v.string()),
    tmdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    titleSlug: v.nullable(v.string()),
    rootFolderPath: v.nullable(v.string()),
    folder: v.nullable(v.string()),
    certification: v.nullable(v.string()),
    genres: v.nullable(v.array(v.string())),
    keywords: v.nullable(v.array(v.string())),
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    added: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    addOptions: AddMovieOptionsSchema,
    ratings: RatingsSchema,
    movieFile: MovieFileResourceSchema,
    collection: MovieCollectionResourceSchema,
    popularity: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    lastSearchTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    statistics: MovieStatisticsResourceSchema,
  }),
)

export type MovieResource = v.InferOutput<typeof MovieResourceSchema>

export const BlocklistResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    movieId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sourceTitle: v.nullable(v.string()),
    languages: v.nullable(v.array(LanguageSchema)),
    quality: QualityModelSchema,
    customFormats: v.nullable(v.array(CustomFormatResourceSchema)),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    protocol: DownloadProtocolSchema,
    indexer: v.nullable(v.string()),
    message: v.nullable(v.string()),
    movie: MovieResourceSchema,
  }),
)

export type BlocklistResource = v.InferOutput<typeof BlocklistResourceSchema>

export const SortDirectionSchema = v.picklist(['default', 'ascending', 'descending'])

export type SortDirection = v.InferOutput<typeof SortDirectionSchema>

export const BlocklistResourcePagingResourceSchema = v.partial(
  v.strictObject({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sortKey: v.nullable(v.string()),
    sortDirection: SortDirectionSchema,
    totalRecords: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    records: v.nullable(v.array(BlocklistResourceSchema)),
  }),
)

export type BlocklistResourcePagingResource = v.InferOutput<
  typeof BlocklistResourcePagingResourceSchema
>

export const CalendarReleaseTypeSchema = v.picklist([
  'cinemaRelease',
  'digitalRelease',
  'physicalRelease',
])

export type CalendarReleaseType = v.InferOutput<typeof CalendarReleaseTypeSchema>

export const CertificateValidationTypeSchema = v.picklist([
  'enabled',
  'disabledForLocalAddresses',
  'disabled',
])

export type CertificateValidationType = v.InferOutput<typeof CertificateValidationTypeSchema>

export const CollectionMovieResourceSchema = v.partial(
  v.strictObject({
    tmdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    imdbId: v.nullable(v.string()),
    title: v.nullable(v.string()),
    cleanTitle: v.nullable(v.string()),
    sortTitle: v.nullable(v.string()),
    status: MovieStatusTypeSchema,
    overview: v.nullable(v.string()),
    runtime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    images: v.nullable(v.array(MediaCoverSchema)),
    year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ratings: RatingsSchema,
    genres: v.nullable(v.array(v.string())),
    folder: v.nullable(v.string()),
    isExisting: v.boolean(),
    isExcluded: v.boolean(),
  }),
)

export type CollectionMovieResource = v.InferOutput<typeof CollectionMovieResourceSchema>

export const CollectionResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
    sortTitle: v.nullable(v.string()),
    tmdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    images: v.nullable(v.array(MediaCoverSchema)),
    overview: v.nullable(v.string()),
    monitored: v.boolean(),
    rootFolderPath: v.nullable(v.string()),
    qualityProfileId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    searchOnAdd: v.boolean(),
    minimumAvailability: MovieStatusTypeSchema,
    movies: v.nullable(v.array(CollectionMovieResourceSchema)),
    missingMovies: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  }),
)

export type CollectionResource = v.InferOutput<typeof CollectionResourceSchema>

export const CollectionUpdateResourceSchema = v.partial(
  v.strictObject({
    collectionIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    monitored: v.nullable(v.boolean()),
    monitorMovies: v.nullable(v.boolean()),
    searchOnAdd: v.nullable(v.boolean()),
    qualityProfileId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    rootFolderPath: v.nullable(v.string()),
    minimumAvailability: MovieStatusTypeSchema,
  }),
)

export type CollectionUpdateResource = v.InferOutput<typeof CollectionUpdateResourceSchema>

export const ColonReplacementFormatSchema = v.picklist([
  'delete',
  'dash',
  'spaceDash',
  'spaceDashSpace',
  'smart',
])

export type ColonReplacementFormat = v.InferOutput<typeof ColonReplacementFormatSchema>

export const CommandTriggerSchema = v.picklist(['unspecified', 'manual', 'scheduled'])

export type CommandTrigger = v.InferOutput<typeof CommandTriggerSchema>

export const CommandSchema = v.partial(
  v.strictObject({
    sendUpdatesToClient: v.boolean(),
    updateScheduledTask: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    completionMessage: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    requiresDiskAccess: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    isExclusive: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    isTypeExclusive: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    isLongRunning: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    name: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    lastExecutionTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastStartTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    trigger: CommandTriggerSchema,
    suppressMessages: v.boolean(),
    clientUserAgent: v.nullable(v.string()),
  }),
)

export type Command = v.InferOutput<typeof CommandSchema>

export const CommandPrioritySchema = v.picklist(['normal', 'high', 'low'])

export type CommandPriority = v.InferOutput<typeof CommandPrioritySchema>

export const CommandStatusSchema = v.picklist([
  'queued',
  'started',
  'completed',
  'failed',
  'aborted',
  'cancelled',
  'orphaned',
])

export type CommandStatus = v.InferOutput<typeof CommandStatusSchema>

export const CommandResultSchema = v.picklist(['unknown', 'successful', 'unsuccessful'])

export type CommandResult = v.InferOutput<typeof CommandResultSchema>

export const CommandResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    commandName: v.nullable(v.string()),
    message: v.nullable(v.string()),
    body: CommandSchema,
    priority: CommandPrioritySchema,
    status: CommandStatusSchema,
    result: CommandResultSchema,
    queued: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    started: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ended: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    duration: v.nullable(v.string()),
    exception: v.nullable(v.string()),
    trigger: CommandTriggerSchema,
    clientUserAgent: v.nullable(v.string()),
    stateChangeTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    sendUpdatesToClient: v.boolean(),
    updateScheduledTask: v.boolean(),
    lastExecutionTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type CommandResource = v.InferOutput<typeof CommandResourceSchema>

export const CreditTypeSchema = v.picklist(['cast', 'crew'])

export type CreditType = v.InferOutput<typeof CreditTypeSchema>

export const CreditResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    personName: v.nullable(v.string()),
    creditTmdbId: v.nullable(v.string()),
    personTmdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    movieMetadataId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    images: v.nullable(v.array(MediaCoverSchema)),
    department: v.nullable(v.string()),
    job: v.nullable(v.string()),
    character: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    type: CreditTypeSchema,
  }),
)

export type CreditResource = v.InferOutput<typeof CreditResourceSchema>

export const CustomFilterResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    type: v.nullable(v.string()),
    label: v.nullable(v.string()),
    filters: v.nullable(v.array(v.record(v.string(), v.any()))),
  }),
)

export type CustomFilterResource = v.InferOutput<typeof CustomFilterResourceSchema>

export const CustomFormatBulkResourceSchema = v.partial(
  v.strictObject({
    ids: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    includeCustomFormatWhenRenaming: v.nullable(v.boolean()),
  }),
)

export type CustomFormatBulkResource = v.InferOutput<typeof CustomFormatBulkResourceSchema>

export const DatabaseTypeSchema = v.picklist(['sqLite', 'postgreSQL'])

export type DatabaseType = v.InferOutput<typeof DatabaseTypeSchema>

export const DelayProfileResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    enableUsenet: v.boolean(),
    enableTorrent: v.boolean(),
    preferredProtocol: DownloadProtocolSchema,
    usenetDelay: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    torrentDelay: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bypassIfHighestQuality: v.boolean(),
    bypassIfAboveCustomFormatScore: v.boolean(),
    minimumCustomFormatScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  }),
)

export type DelayProfileResource = v.InferOutput<typeof DelayProfileResourceSchema>

export const DiskSpaceResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    path: v.nullable(v.string()),
    label: v.nullable(v.string()),
    freeSpace: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalSpace: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type DiskSpaceResource = v.InferOutput<typeof DiskSpaceResourceSchema>

export const DownloadClientBulkResourceSchema = v.partial(
  v.strictObject({
    ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    tags: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    applyTags: ApplyTagsSchema,
    enable: v.nullable(v.boolean()),
    priority: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    removeCompletedDownloads: v.nullable(v.boolean()),
    removeFailedDownloads: v.nullable(v.boolean()),
  }),
)

export type DownloadClientBulkResource = v.InferOutput<typeof DownloadClientBulkResourceSchema>

export const DownloadClientConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    downloadClientWorkingFolders: v.nullable(v.string()),
    enableCompletedDownloadHandling: v.boolean(),
    checkForFinishedDownloadInterval: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    autoRedownloadFailed: v.boolean(),
    autoRedownloadFailedFromInteractiveSearch: v.boolean(),
  }),
)

export type DownloadClientConfigResource = v.InferOutput<typeof DownloadClientConfigResourceSchema>

export const ProviderMessageTypeSchema = v.picklist(['info', 'warning', 'error'])

export type ProviderMessageType = v.InferOutput<typeof ProviderMessageTypeSchema>

export const ProviderMessageSchema = v.partial(
  v.strictObject({ message: v.nullable(v.string()), type: ProviderMessageTypeSchema }),
)

export type ProviderMessage = v.InferOutput<typeof ProviderMessageSchema>

type DownloadClientResourceType = {
  id?: number | undefined
  name?: (string | null) | undefined
  fields?: (v.InferOutput<typeof FieldSchema>[] | null) | undefined
  implementationName?: (string | null) | undefined
  implementation?: (string | null) | undefined
  configContract?: (string | null) | undefined
  infoLink?: (string | null) | undefined
  message?: v.InferOutput<typeof ProviderMessageSchema> | undefined
  tags?: (number[] | null) | undefined
  presets?: (DownloadClientResourceType[] | null) | undefined
  enable?: boolean | undefined
  protocol?: v.InferOutput<typeof DownloadProtocolSchema> | undefined
  priority?: number | undefined
  removeCompletedDownloads?: boolean | undefined
  removeFailedDownloads?: boolean | undefined
}

export const DownloadClientResourceSchema: v.GenericSchema<DownloadClientResourceType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    fields: v.nullable(v.array(FieldSchema)),
    implementationName: v.nullable(v.string()),
    implementation: v.nullable(v.string()),
    configContract: v.nullable(v.string()),
    infoLink: v.nullable(v.string()),
    message: ProviderMessageSchema,
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    presets: v.nullable(v.array(v.lazy(() => DownloadClientResourceSchema))),
    enable: v.boolean(),
    protocol: DownloadProtocolSchema,
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    removeCompletedDownloads: v.boolean(),
    removeFailedDownloads: v.boolean(),
  }),
)

export type DownloadClientResource = v.InferOutput<typeof DownloadClientResourceSchema>

export const ExtraFileTypeSchema = v.picklist(['subtitle', 'metadata', 'other'])

export type ExtraFileType = v.InferOutput<typeof ExtraFileTypeSchema>

export const ExtraFileResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    movieId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    movieFileId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    relativePath: v.nullable(v.string()),
    extension: v.nullable(v.string()),
    languageTags: v.nullable(v.array(v.string())),
    title: v.nullable(v.string()),
    type: ExtraFileTypeSchema,
  }),
)

export type ExtraFileResource = v.InferOutput<typeof ExtraFileResourceSchema>

export const FileDateTypeSchema = v.picklist(['none', 'cinemas', 'release'])

export type FileDateType = v.InferOutput<typeof FileDateTypeSchema>

export const FileSystemEntityTypeSchema = v.picklist(['parent', 'drive', 'folder', 'file'])

export type FileSystemEntityType = v.InferOutput<typeof FileSystemEntityTypeSchema>

export const FileSystemMediaFileResourceSchema = v.partial(
  v.strictObject({
    path: v.nullable(v.string()),
    relativePath: v.nullable(v.string()),
    name: v.nullable(v.string()),
  }),
)

export type FileSystemMediaFileResource = v.InferOutput<typeof FileSystemMediaFileResourceSchema>

export const FileSystemModelSchema = v.partial(
  v.strictObject({
    type: FileSystemEntityTypeSchema,
    name: v.nullable(v.string()),
    path: v.nullable(v.string()),
    extension: v.nullable(v.string()),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lastModified: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type FileSystemModel = v.InferOutput<typeof FileSystemModelSchema>

export const FileSystemResultSchema = v.partial(
  v.strictObject({
    parent: v.nullable(v.string()),
    directories: v.nullable(v.array(FileSystemModelSchema)),
    files: v.nullable(v.array(FileSystemModelSchema)),
  }),
)

export type FileSystemResult = v.InferOutput<typeof FileSystemResultSchema>

export const FileSystemTypeResourceSchema = v.partial(
  v.strictObject({ type: FileSystemEntityTypeSchema }),
)

export type FileSystemTypeResource = v.InferOutput<typeof FileSystemTypeResourceSchema>

export const HealthCheckResultSchema = v.picklist(['ok', 'notice', 'warning', 'error'])

export type HealthCheckResult = v.InferOutput<typeof HealthCheckResultSchema>

export const HealthResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    source: v.nullable(v.string()),
    type: HealthCheckResultSchema,
    message: v.nullable(v.string()),
    wikiUrl: v.nullable(v.string()),
  }),
)

export type HealthResource = v.InferOutput<typeof HealthResourceSchema>

export const MovieHistoryEventTypeSchema = v.picklist([
  'unknown',
  'grabbed',
  'downloadFolderImported',
  'downloadFailed',
  'movieFileDeleted',
  'movieFolderImported',
  'movieFileRenamed',
  'downloadIgnored',
])

export type MovieHistoryEventType = v.InferOutput<typeof MovieHistoryEventTypeSchema>

export const HistoryResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    movieId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sourceTitle: v.nullable(v.string()),
    languages: v.nullable(v.array(LanguageSchema)),
    quality: QualityModelSchema,
    customFormats: v.nullable(v.array(CustomFormatResourceSchema)),
    customFormatScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    qualityCutoffNotMet: v.boolean(),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    downloadId: v.nullable(v.string()),
    eventType: MovieHistoryEventTypeSchema,
    data: v.nullable(v.record(v.string(), v.nullable(v.string()))),
    movie: MovieResourceSchema,
  }),
)

export type HistoryResource = v.InferOutput<typeof HistoryResourceSchema>

export const HistoryResourcePagingResourceSchema = v.partial(
  v.strictObject({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sortKey: v.nullable(v.string()),
    sortDirection: SortDirectionSchema,
    totalRecords: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    records: v.nullable(v.array(HistoryResourceSchema)),
  }),
)

export type HistoryResourcePagingResource = v.InferOutput<
  typeof HistoryResourcePagingResourceSchema
>

export const UpdateMechanismSchema = v.picklist(['builtIn', 'script', 'external', 'apt', 'docker'])

export type UpdateMechanism = v.InferOutput<typeof UpdateMechanismSchema>

export const ProxyTypeSchema = v.picklist(['http', 'socks4', 'socks5'])

export type ProxyType = v.InferOutput<typeof ProxyTypeSchema>

export const HostConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bindAddress: v.nullable(v.string()),
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sslPort: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    enableSsl: v.boolean(),
    launchBrowser: v.boolean(),
    authenticationMethod: AuthenticationTypeSchema,
    authenticationRequired: AuthenticationRequiredTypeSchema,
    allowedHosts: v.nullable(v.string()),
    analyticsEnabled: v.boolean(),
    username: v.nullable(v.string()),
    password: v.nullable(v.string()),
    passwordConfirmation: v.nullable(v.string()),
    oidcAuthority: v.nullable(v.string()),
    oidcClientId: v.nullable(v.string()),
    oidcClientSecret: v.nullable(v.string()),
    oidcUserIdentifier: v.nullable(v.string()),
    oidcScopes: v.nullable(v.string()),
    logLevel: v.nullable(v.string()),
    logSizeLimit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    consoleLogLevel: v.nullable(v.string()),
    branch: v.nullable(v.string()),
    apiKey: v.nullable(v.string()),
    sslCertPath: v.nullable(v.string()),
    sslKeyPath: v.nullable(v.string()),
    sslCertPassword: v.nullable(v.string()),
    urlBase: v.nullable(v.string()),
    trustedNetworks: v.nullable(v.string()),
    instanceName: v.nullable(v.string()),
    applicationUrl: v.nullable(v.string()),
    updateAutomatically: v.boolean(),
    updateMechanism: UpdateMechanismSchema,
    updateScriptPath: v.nullable(v.string()),
    proxyEnabled: v.boolean(),
    proxyType: ProxyTypeSchema,
    proxyHostname: v.nullable(v.string()),
    proxyPort: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    proxyUsername: v.nullable(v.string()),
    proxyPassword: v.nullable(v.string()),
    proxyBypassFilter: v.nullable(v.string()),
    proxyBypassLocalAddresses: v.boolean(),
    certificateValidation: CertificateValidationTypeSchema,
    backupFolder: v.nullable(v.string()),
    backupInterval: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    backupRetention: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    trustCgnatIpAddresses: v.boolean(),
  }),
)

export type HostConfigResource = v.InferOutput<typeof HostConfigResourceSchema>

export const ImportListBulkResourceSchema = v.partial(
  v.strictObject({
    ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    tags: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    applyTags: ApplyTagsSchema,
    enabled: v.nullable(v.boolean()),
    enableAuto: v.nullable(v.boolean()),
    rootFolderPath: v.nullable(v.string()),
    qualityProfileId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    minimumAvailability: MovieStatusTypeSchema,
  }),
)

export type ImportListBulkResource = v.InferOutput<typeof ImportListBulkResourceSchema>

export const ImportListConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    listSyncLevel: v.nullable(v.string()),
  }),
)

export type ImportListConfigResource = v.InferOutput<typeof ImportListConfigResourceSchema>

export const ImportListExclusionBulkResourceSchema = v.partial(
  v.strictObject({
    ids: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  }),
)

export type ImportListExclusionBulkResource = v.InferOutput<
  typeof ImportListExclusionBulkResourceSchema
>

type ImportListExclusionResourceType = {
  id?: number | undefined
  name?: (string | null) | undefined
  fields?: (v.InferOutput<typeof FieldSchema>[] | null) | undefined
  implementationName?: (string | null) | undefined
  implementation?: (string | null) | undefined
  configContract?: (string | null) | undefined
  infoLink?: (string | null) | undefined
  message?: v.InferOutput<typeof ProviderMessageSchema> | undefined
  tags?: (number[] | null) | undefined
  presets?: (ImportListExclusionResourceType[] | null) | undefined
  tmdbId?: number | undefined
  movieTitle?: (string | null) | undefined
  movieYear?: number | undefined
}

export const ImportListExclusionResourceSchema: v.GenericSchema<ImportListExclusionResourceType> =
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      fields: v.nullable(v.array(FieldSchema)),
      implementationName: v.nullable(v.string()),
      implementation: v.nullable(v.string()),
      configContract: v.nullable(v.string()),
      infoLink: v.nullable(v.string()),
      message: ProviderMessageSchema,
      tags: v.nullable(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      presets: v.nullable(v.array(v.lazy(() => ImportListExclusionResourceSchema))),
      tmdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      movieTitle: v.nullable(v.string()),
      movieYear: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  )

export type ImportListExclusionResource = v.InferOutput<typeof ImportListExclusionResourceSchema>

export const ImportListExclusionResourcePagingResourceSchema = v.partial(
  v.strictObject({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sortKey: v.nullable(v.string()),
    sortDirection: SortDirectionSchema,
    totalRecords: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    records: v.nullable(v.array(ImportListExclusionResourceSchema)),
  }),
)

export type ImportListExclusionResourcePagingResource = v.InferOutput<
  typeof ImportListExclusionResourcePagingResourceSchema
>

export const MovieTranslationSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    movieMetadataId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    title: v.nullable(v.string()),
    cleanTitle: v.nullable(v.string()),
    overview: v.nullable(v.string()),
    language: LanguageSchema,
  }),
)

export type MovieTranslation = v.InferOutput<typeof MovieTranslationSchema>

export const MovieMetadataSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    tmdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    images: v.nullable(v.array(MediaCoverSchema)),
    genres: v.nullable(v.array(v.string())),
    keywords: v.nullable(v.array(v.string())),
    inCinemas: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    physicalRelease: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    digitalRelease: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    certification: v.nullable(v.string()),
    year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ratings: RatingsSchema,
    collectionTmdbId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    collectionTitle: v.nullable(v.string()),
    lastInfoSync: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    runtime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    website: v.nullable(v.string()),
    imdbId: v.nullable(v.string()),
    title: v.nullable(v.string()),
    cleanTitle: v.nullable(v.string()),
    sortTitle: v.nullable(v.string()),
    status: MovieStatusTypeSchema,
    overview: v.nullable(v.string()),
    alternativeTitles: v.nullable(v.array(AlternativeTitleSchema)),
    translations: v.nullable(v.array(MovieTranslationSchema)),
    secondaryYear: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    youTubeTrailerId: v.nullable(v.string()),
    studio: v.nullable(v.string()),
    originalTitle: v.nullable(v.string()),
    cleanOriginalTitle: v.nullable(v.string()),
    originalLanguage: LanguageSchema,
    recommendations: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    popularity: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    isRecentMovie: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type MovieMetadata = v.InferOutput<typeof MovieMetadataSchema>

export const MovieCollectionSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
    cleanTitle: v.nullable(v.string()),
    sortTitle: v.nullable(v.string()),
    tmdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    overview: v.nullable(v.string()),
    monitored: v.boolean(),
    qualityProfileId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    rootFolderPath: v.nullable(v.string()),
    searchOnAdd: v.boolean(),
    minimumAvailability: MovieStatusTypeSchema,
    lastInfoSync: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    images: v.nullable(v.array(MediaCoverSchema)),
    added: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    movies: v.nullable(v.array(MovieMetadataSchema)),
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  }),
)

export type MovieCollection = v.InferOutput<typeof MovieCollectionSchema>

export const ImportListMoviesResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
    sortTitle: v.nullable(v.string()),
    originalLanguage: LanguageSchema,
    status: MovieStatusTypeSchema,
    overview: v.nullable(v.string()),
    inCinemas: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    physicalRelease: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    digitalRelease: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    images: v.nullable(v.array(MediaCoverSchema)),
    website: v.nullable(v.string()),
    remotePoster: v.nullable(v.string()),
    year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    youTubeTrailerId: v.nullable(v.string()),
    studio: v.nullable(v.string()),
    runtime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    imdbId: v.nullable(v.string()),
    tmdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    folder: v.nullable(v.string()),
    certification: v.nullable(v.string()),
    popularity: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    genres: v.nullable(v.array(v.string())),
    ratings: RatingsSchema,
    collection: MovieCollectionSchema,
    isExcluded: v.boolean(),
    isExisting: v.boolean(),
    isTrending: v.boolean(),
    isPopular: v.boolean(),
    isRecommendation: v.boolean(),
    lists: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  }),
)

export type ImportListMoviesResource = v.InferOutput<typeof ImportListMoviesResourceSchema>

export const ImportListTypeSchema = v.picklist([
  'program',
  'tmdb',
  'trakt',
  'plex',
  'simkl',
  'other',
  'advanced',
])

export type ImportListType = v.InferOutput<typeof ImportListTypeSchema>

type ImportListResourceType = {
  id?: number | undefined
  name?: (string | null) | undefined
  fields?: (v.InferOutput<typeof FieldSchema>[] | null) | undefined
  implementationName?: (string | null) | undefined
  implementation?: (string | null) | undefined
  configContract?: (string | null) | undefined
  infoLink?: (string | null) | undefined
  message?: v.InferOutput<typeof ProviderMessageSchema> | undefined
  tags?: (number[] | null) | undefined
  presets?: (ImportListResourceType[] | null) | undefined
  enabled?: boolean | undefined
  enableAuto?: boolean | undefined
  monitor?: v.InferOutput<typeof MonitorTypesSchema> | undefined
  rootFolderPath?: (string | null) | undefined
  qualityProfileId?: number | undefined
  searchOnAdd?: boolean | undefined
  minimumAvailability?: v.InferOutput<typeof MovieStatusTypeSchema> | undefined
  listType?: v.InferOutput<typeof ImportListTypeSchema> | undefined
  listOrder?: number | undefined
  minRefreshInterval?: string | undefined
}

export const ImportListResourceSchema: v.GenericSchema<ImportListResourceType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    fields: v.nullable(v.array(FieldSchema)),
    implementationName: v.nullable(v.string()),
    implementation: v.nullable(v.string()),
    configContract: v.nullable(v.string()),
    infoLink: v.nullable(v.string()),
    message: ProviderMessageSchema,
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    presets: v.nullable(v.array(v.lazy(() => ImportListResourceSchema))),
    enabled: v.boolean(),
    enableAuto: v.boolean(),
    monitor: MonitorTypesSchema,
    rootFolderPath: v.nullable(v.string()),
    qualityProfileId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    searchOnAdd: v.boolean(),
    minimumAvailability: MovieStatusTypeSchema,
    listType: ImportListTypeSchema,
    listOrder: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    minRefreshInterval: v.string(),
  }),
)

export type ImportListResource = v.InferOutput<typeof ImportListResourceSchema>

export const RejectionTypeSchema = v.picklist(['permanent', 'temporary'])

export type RejectionType = v.InferOutput<typeof RejectionTypeSchema>

export const ImportRejectionResourceSchema = v.partial(
  v.strictObject({ reason: v.nullable(v.string()), type: RejectionTypeSchema }),
)

export type ImportRejectionResource = v.InferOutput<typeof ImportRejectionResourceSchema>

export const IndexerBulkResourceSchema = v.partial(
  v.strictObject({
    ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    tags: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    applyTags: ApplyTagsSchema,
    enableRss: v.nullable(v.boolean()),
    enableAutomaticSearch: v.nullable(v.boolean()),
    enableInteractiveSearch: v.nullable(v.boolean()),
    priority: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type IndexerBulkResource = v.InferOutput<typeof IndexerBulkResourceSchema>

export const IndexerConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    minimumAge: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    maximumSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    retention: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    rssSyncInterval: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    preferIndexerFlags: v.boolean(),
    availabilityDelay: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    allowHardcodedSubs: v.boolean(),
    whitelistedHardcodedSubs: v.nullable(v.string()),
  }),
)

export type IndexerConfigResource = v.InferOutput<typeof IndexerConfigResourceSchema>

export const IndexerFlagResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    nameLower: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
  }),
)

export type IndexerFlagResource = v.InferOutput<typeof IndexerFlagResourceSchema>

type IndexerResourceType = {
  id?: number | undefined
  name?: (string | null) | undefined
  fields?: (v.InferOutput<typeof FieldSchema>[] | null) | undefined
  implementationName?: (string | null) | undefined
  implementation?: (string | null) | undefined
  configContract?: (string | null) | undefined
  infoLink?: (string | null) | undefined
  message?: v.InferOutput<typeof ProviderMessageSchema> | undefined
  tags?: (number[] | null) | undefined
  presets?: (IndexerResourceType[] | null) | undefined
  enableRss?: boolean | undefined
  enableAutomaticSearch?: boolean | undefined
  enableInteractiveSearch?: boolean | undefined
  supportsRss?: boolean | undefined
  supportsSearch?: boolean | undefined
  protocol?: v.InferOutput<typeof DownloadProtocolSchema> | undefined
  priority?: number | undefined
  downloadClientId?: number | undefined
}

export const IndexerResourceSchema: v.GenericSchema<IndexerResourceType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    fields: v.nullable(v.array(FieldSchema)),
    implementationName: v.nullable(v.string()),
    implementation: v.nullable(v.string()),
    configContract: v.nullable(v.string()),
    infoLink: v.nullable(v.string()),
    message: ProviderMessageSchema,
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    presets: v.nullable(v.array(v.lazy(() => IndexerResourceSchema))),
    enableRss: v.boolean(),
    enableAutomaticSearch: v.boolean(),
    enableInteractiveSearch: v.boolean(),
    supportsRss: v.boolean(),
    supportsSearch: v.boolean(),
    protocol: DownloadProtocolSchema,
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    downloadClientId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type IndexerResource = v.InferOutput<typeof IndexerResourceSchema>

export const LanguageResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    nameLower: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
  }),
)

export type LanguageResource = v.InferOutput<typeof LanguageResourceSchema>

export const LocalizationLanguageResourceSchema = v.partial(
  v.strictObject({ identifier: v.nullable(v.string()) }),
)

export type LocalizationLanguageResource = v.InferOutput<typeof LocalizationLanguageResourceSchema>

export const LogFileResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    filename: v.nullable(v.string()),
    lastWriteTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    contentsUrl: v.nullable(v.string()),
    downloadUrl: v.nullable(v.string()),
  }),
)

export type LogFileResource = v.InferOutput<typeof LogFileResourceSchema>

export const LogResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    exception: v.nullable(v.string()),
    exceptionType: v.nullable(v.string()),
    level: v.nullable(v.string()),
    logger: v.nullable(v.string()),
    message: v.nullable(v.string()),
    method: v.nullable(v.string()),
  }),
)

export type LogResource = v.InferOutput<typeof LogResourceSchema>

export const LogResourcePagingResourceSchema = v.partial(
  v.strictObject({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sortKey: v.nullable(v.string()),
    sortDirection: SortDirectionSchema,
    totalRecords: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    records: v.nullable(v.array(LogResourceSchema)),
  }),
)

export type LogResourcePagingResource = v.InferOutput<typeof LogResourcePagingResourceSchema>

export const ManualImportReprocessResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    path: v.nullable(v.string()),
    movieId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    movie: MovieResourceSchema,
    quality: QualityModelSchema,
    languages: v.nullable(v.array(LanguageSchema)),
    releaseGroup: v.nullable(v.string()),
    downloadId: v.nullable(v.string()),
    customFormats: v.nullable(v.array(CustomFormatResourceSchema)),
    customFormatScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    indexerFlags: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    rejections: v.nullable(v.array(ImportRejectionResourceSchema)),
  }),
)

export type ManualImportReprocessResource = v.InferOutput<
  typeof ManualImportReprocessResourceSchema
>

export const ManualImportResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    path: v.nullable(v.string()),
    relativePath: v.nullable(v.string()),
    folderName: v.nullable(v.string()),
    name: v.nullable(v.string()),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    movie: MovieResourceSchema,
    movieFileId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    releaseGroup: v.nullable(v.string()),
    quality: QualityModelSchema,
    languages: v.nullable(v.array(LanguageSchema)),
    qualityWeight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    downloadId: v.nullable(v.string()),
    customFormats: v.nullable(v.array(CustomFormatResourceSchema)),
    customFormatScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    indexerFlags: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    rejections: v.nullable(v.array(ImportRejectionResourceSchema)),
  }),
)

export type ManualImportResource = v.InferOutput<typeof ManualImportResourceSchema>

export const ProperDownloadTypesSchema = v.picklist([
  'preferAndUpgrade',
  'doNotUpgrade',
  'doNotPrefer',
])

export type ProperDownloadTypes = v.InferOutput<typeof ProperDownloadTypesSchema>

export const RescanAfterRefreshTypeSchema = v.picklist(['always', 'afterManual', 'never'])

export type RescanAfterRefreshType = v.InferOutput<typeof RescanAfterRefreshTypeSchema>

export const MediaManagementConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    autoUnmonitorPreviouslyDownloadedMovies: v.boolean(),
    recycleBin: v.nullable(v.string()),
    recycleBinCleanupDays: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    downloadPropersAndRepacks: ProperDownloadTypesSchema,
    createEmptyMovieFolders: v.boolean(),
    deleteEmptyFolders: v.boolean(),
    fileDate: FileDateTypeSchema,
    rescanAfterRefresh: RescanAfterRefreshTypeSchema,
    autoRenameFolders: v.boolean(),
    pathsDefaultStatic: v.boolean(),
    setPermissionsLinux: v.boolean(),
    chmodFolder: v.nullable(v.string()),
    chownGroup: v.nullable(v.string()),
    skipFreeSpaceCheckWhenImporting: v.boolean(),
    minimumFreeSpaceWhenImporting: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    copyUsingHardlinks: v.boolean(),
    useScriptImport: v.boolean(),
    scriptImportPath: v.nullable(v.string()),
    importExtraFiles: v.boolean(),
    extraFileExtensions: v.nullable(v.string()),
    enableMediaInfo: v.boolean(),
  }),
)

export type MediaManagementConfigResource = v.InferOutput<
  typeof MediaManagementConfigResourceSchema
>

export const TMDbCountryCodeSchema = v.picklist([
  'au',
  'br',
  'ca',
  'fr',
  'de',
  'gb',
  'in',
  'ie',
  'it',
  'nz',
  'ro',
  'es',
  'us',
])

export type TMDbCountryCode = v.InferOutput<typeof TMDbCountryCodeSchema>

export const MetadataConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    certificationCountry: TMDbCountryCodeSchema,
  }),
)

export type MetadataConfigResource = v.InferOutput<typeof MetadataConfigResourceSchema>

type MetadataResourceType = {
  id?: number | undefined
  name?: (string | null) | undefined
  fields?: (v.InferOutput<typeof FieldSchema>[] | null) | undefined
  implementationName?: (string | null) | undefined
  implementation?: (string | null) | undefined
  configContract?: (string | null) | undefined
  infoLink?: (string | null) | undefined
  message?: v.InferOutput<typeof ProviderMessageSchema> | undefined
  tags?: (number[] | null) | undefined
  presets?: (MetadataResourceType[] | null) | undefined
  enable?: boolean | undefined
}

export const MetadataResourceSchema: v.GenericSchema<MetadataResourceType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    fields: v.nullable(v.array(FieldSchema)),
    implementationName: v.nullable(v.string()),
    implementation: v.nullable(v.string()),
    configContract: v.nullable(v.string()),
    infoLink: v.nullable(v.string()),
    message: ProviderMessageSchema,
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    presets: v.nullable(v.array(v.lazy(() => MetadataResourceSchema))),
    enable: v.boolean(),
  }),
)

export type MetadataResource = v.InferOutput<typeof MetadataResourceSchema>

export const MovieEditorResourceSchema = v.partial(
  v.strictObject({
    movieIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    monitored: v.nullable(v.boolean()),
    qualityProfileId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    minimumAvailability: MovieStatusTypeSchema,
    rootFolderPath: v.nullable(v.string()),
    tags: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    applyTags: ApplyTagsSchema,
    moveFiles: v.boolean(),
    deleteFiles: v.boolean(),
    addImportExclusion: v.boolean(),
  }),
)

export type MovieEditorResource = v.InferOutput<typeof MovieEditorResourceSchema>

export const MovieFileListResourceSchema = v.partial(
  v.strictObject({
    movieFileIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    languages: v.nullable(v.array(LanguageSchema)),
    quality: QualityModelSchema,
    edition: v.nullable(v.string()),
    releaseGroup: v.nullable(v.string()),
    sceneName: v.nullable(v.string()),
    indexerFlags: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type MovieFileListResource = v.InferOutput<typeof MovieFileListResourceSchema>

export const MovieFolderResourceSchema = v.partial(
  v.strictObject({ folder: v.nullable(v.string()) }),
)

export type MovieFolderResource = v.InferOutput<typeof MovieFolderResourceSchema>

export const MovieResourcePagingResourceSchema = v.partial(
  v.strictObject({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sortKey: v.nullable(v.string()),
    sortDirection: SortDirectionSchema,
    totalRecords: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    records: v.nullable(v.array(MovieResourceSchema)),
  }),
)

export type MovieResourcePagingResource = v.InferOutput<typeof MovieResourcePagingResourceSchema>

export const MovieRuntimeFormatTypeSchema = v.picklist(['hoursMinutes', 'minutes'])

export type MovieRuntimeFormatType = v.InferOutput<typeof MovieRuntimeFormatTypeSchema>

export const NamingConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    renameMovies: v.boolean(),
    replaceIllegalCharacters: v.boolean(),
    colonReplacementFormat: ColonReplacementFormatSchema,
    standardMovieFormat: v.nullable(v.string()),
    movieFolderFormat: v.nullable(v.string()),
  }),
)

export type NamingConfigResource = v.InferOutput<typeof NamingConfigResourceSchema>

export const NamingExampleResourceSchema = v.partial(
  v.strictObject({
    movieExample: v.nullable(v.string()),
    movieFolderExample: v.nullable(v.string()),
  }),
)

export type NamingExampleResource = v.InferOutput<typeof NamingExampleResourceSchema>

type NotificationResourceType = {
  id?: number | undefined
  name?: (string | null) | undefined
  fields?: (v.InferOutput<typeof FieldSchema>[] | null) | undefined
  implementationName?: (string | null) | undefined
  implementation?: (string | null) | undefined
  configContract?: (string | null) | undefined
  infoLink?: (string | null) | undefined
  message?: v.InferOutput<typeof ProviderMessageSchema> | undefined
  tags?: (number[] | null) | undefined
  presets?: (NotificationResourceType[] | null) | undefined
  link?: (string | null) | undefined
  onGrab?: boolean | undefined
  onDownload?: boolean | undefined
  onUpgrade?: boolean | undefined
  onRename?: boolean | undefined
  onMovieAdded?: boolean | undefined
  onMovieDelete?: boolean | undefined
  onMovieFileDelete?: boolean | undefined
  onMovieFileDeleteForUpgrade?: boolean | undefined
  onHealthIssue?: boolean | undefined
  includeHealthWarnings?: boolean | undefined
  onHealthRestored?: boolean | undefined
  onApplicationUpdate?: boolean | undefined
  onManualInteractionRequired?: boolean | undefined
  supportsOnGrab?: boolean | undefined
  supportsOnDownload?: boolean | undefined
  supportsOnUpgrade?: boolean | undefined
  supportsOnRename?: boolean | undefined
  supportsOnMovieAdded?: boolean | undefined
  supportsOnMovieDelete?: boolean | undefined
  supportsOnMovieFileDelete?: boolean | undefined
  supportsOnMovieFileDeleteForUpgrade?: boolean | undefined
  supportsOnHealthIssue?: boolean | undefined
  supportsOnHealthRestored?: boolean | undefined
  supportsOnApplicationUpdate?: boolean | undefined
  supportsOnManualInteractionRequired?: boolean | undefined
  testCommand?: (string | null) | undefined
}

export const NotificationResourceSchema: v.GenericSchema<NotificationResourceType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    fields: v.nullable(v.array(FieldSchema)),
    implementationName: v.nullable(v.string()),
    implementation: v.nullable(v.string()),
    configContract: v.nullable(v.string()),
    infoLink: v.nullable(v.string()),
    message: ProviderMessageSchema,
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    presets: v.nullable(v.array(v.lazy(() => NotificationResourceSchema))),
    link: v.nullable(v.string()),
    onGrab: v.boolean(),
    onDownload: v.boolean(),
    onUpgrade: v.boolean(),
    onRename: v.boolean(),
    onMovieAdded: v.boolean(),
    onMovieDelete: v.boolean(),
    onMovieFileDelete: v.boolean(),
    onMovieFileDeleteForUpgrade: v.boolean(),
    onHealthIssue: v.boolean(),
    includeHealthWarnings: v.boolean(),
    onHealthRestored: v.boolean(),
    onApplicationUpdate: v.boolean(),
    onManualInteractionRequired: v.boolean(),
    supportsOnGrab: v.boolean(),
    supportsOnDownload: v.boolean(),
    supportsOnUpgrade: v.boolean(),
    supportsOnRename: v.boolean(),
    supportsOnMovieAdded: v.boolean(),
    supportsOnMovieDelete: v.boolean(),
    supportsOnMovieFileDelete: v.boolean(),
    supportsOnMovieFileDeleteForUpgrade: v.boolean(),
    supportsOnHealthIssue: v.boolean(),
    supportsOnHealthRestored: v.boolean(),
    supportsOnApplicationUpdate: v.boolean(),
    supportsOnManualInteractionRequired: v.boolean(),
    testCommand: v.nullable(v.string()),
  }),
)

export type NotificationResource = v.InferOutput<typeof NotificationResourceSchema>

export const ParsedMovieInfoSchema = v.partial(
  v.strictObject({
    movieTitles: v.nullable(v.array(v.string())),
    originalTitle: v.nullable(v.string()),
    releaseTitle: v.nullable(v.string()),
    simpleReleaseTitle: v.nullable(v.string()),
    quality: QualityModelSchema,
    languages: v.nullable(v.array(LanguageSchema)),
    releaseGroup: v.nullable(v.string()),
    releaseHash: v.nullable(v.string()),
    edition: v.nullable(v.string()),
    year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    imdbId: v.nullable(v.string()),
    tmdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    hardcodedSubs: v.nullable(v.string()),
    movieTitle: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    primaryMovieTitle: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
  }),
)

export type ParsedMovieInfo = v.InferOutput<typeof ParsedMovieInfoSchema>

export const ParseResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
    parsedMovieInfo: ParsedMovieInfoSchema,
    movie: MovieResourceSchema,
    languages: v.nullable(v.array(LanguageSchema)),
    customFormats: v.nullable(v.array(CustomFormatResourceSchema)),
    customFormatScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type ParseResource = v.InferOutput<typeof ParseResourceSchema>

export const PingResourceSchema = v.partial(v.strictObject({ status: v.nullable(v.string()) }))

export type PingResource = v.InferOutput<typeof PingResourceSchema>

export const ProblemDetailsSchema = v.pipe(
  v.partial(
    v.looseObject({
      type: v.nullable(v.string()),
      title: v.nullable(v.string()),
      status: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      detail: v.nullable(v.string()),
      instance: v.nullable(v.string()),
    }),
  ),
  v.check((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['type', 'title', 'status', 'detail', 'instance'].includes(key) ||
        v.safeParse(v.any(), value).success,
    ),
  ),
)

export type ProblemDetails = v.InferOutput<typeof ProblemDetailsSchema>

export const ProfileFormatItemResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    format: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    score: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ProfileFormatItemResource = v.InferOutput<typeof ProfileFormatItemResourceSchema>

export const SeveritySchema = v.picklist(['error', 'warning', 'info'])

export type Severity = v.InferOutput<typeof SeveritySchema>

export const ValidationFailureSchema = v.partial(
  v.strictObject({
    propertyName: v.nullable(v.string()),
    errorMessage: v.nullable(v.string()),
    attemptedValue: v.any(),
    customState: v.any(),
    severity: SeveritySchema,
    errorCode: v.nullable(v.string()),
    formattedMessageArguments: v.pipe(
      v.nullable(v.array(v.any())),
      v.metadata({ deprecated: true }),
    ),
    formattedMessagePlaceholderValues: v.nullable(v.record(v.string(), v.any())),
  }),
)

export type ValidationFailure = v.InferOutput<typeof ValidationFailureSchema>

export const ProviderTestAllResultSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isValid: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    validationFailures: v.nullable(v.array(ValidationFailureSchema)),
  }),
)

export type ProviderTestAllResult = v.InferOutput<typeof ProviderTestAllResultSchema>

export const QualityDefinitionLimitsResourceSchema = v.partial(
  v.strictObject({
    min: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    max: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type QualityDefinitionLimitsResource = v.InferOutput<
  typeof QualityDefinitionLimitsResourceSchema
>

export const QualityDefinitionResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    quality: QualitySchema,
    title: v.nullable(v.string()),
    weight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    minSize: v.nullable(v.number()),
    maxSize: v.nullable(v.number()),
    preferredSize: v.nullable(v.number()),
  }),
)

export type QualityDefinitionResource = v.InferOutput<typeof QualityDefinitionResourceSchema>

type QualityProfileQualityItemResourceType = {
  id?: number | undefined
  name?: (string | null) | undefined
  quality?: v.InferOutput<typeof QualitySchema> | undefined
  items?: (QualityProfileQualityItemResourceType[] | null) | undefined
  allowed?: boolean | undefined
}

export const QualityProfileQualityItemResourceSchema: v.GenericSchema<QualityProfileQualityItemResourceType> =
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      quality: QualitySchema,
      items: v.nullable(v.array(v.lazy(() => QualityProfileQualityItemResourceSchema))),
      allowed: v.boolean(),
    }),
  )

export type QualityProfileQualityItemResource = v.InferOutput<
  typeof QualityProfileQualityItemResourceSchema
>

export const QualityProfileResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    upgradeAllowed: v.boolean(),
    cutoff: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    items: v.nullable(v.array(QualityProfileQualityItemResourceSchema)),
    minFormatScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    cutoffFormatScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    minUpgradeFormatScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    formatItems: v.nullable(v.array(ProfileFormatItemResourceSchema)),
    language: LanguageSchema,
  }),
)

export type QualityProfileResource = v.InferOutput<typeof QualityProfileResourceSchema>

export const QueueBulkResourceSchema = v.partial(
  v.strictObject({
    ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type QueueBulkResource = v.InferOutput<typeof QueueBulkResourceSchema>

export const QueueStatusSchema = v.picklist([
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

export type QueueStatus = v.InferOutput<typeof QueueStatusSchema>

export const TrackedDownloadStatusSchema = v.picklist(['ok', 'warning', 'error'])

export type TrackedDownloadStatus = v.InferOutput<typeof TrackedDownloadStatusSchema>

export const TrackedDownloadStateSchema = v.picklist([
  'downloading',
  'importBlocked',
  'importPending',
  'importing',
  'imported',
  'failedPending',
  'failed',
  'ignored',
])

export type TrackedDownloadState = v.InferOutput<typeof TrackedDownloadStateSchema>

export const TrackedDownloadStatusMessageSchema = v.partial(
  v.strictObject({ title: v.nullable(v.string()), messages: v.nullable(v.array(v.string())) }),
)

export type TrackedDownloadStatusMessage = v.InferOutput<typeof TrackedDownloadStatusMessageSchema>

export const QueueResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    movieId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    movie: MovieResourceSchema,
    languages: v.nullable(v.array(LanguageSchema)),
    quality: QualityModelSchema,
    customFormats: v.nullable(v.array(CustomFormatResourceSchema)),
    customFormatScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    size: v.number(),
    title: v.nullable(v.string()),
    estimatedCompletionTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    added: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    status: QueueStatusSchema,
    trackedDownloadStatus: TrackedDownloadStatusSchema,
    trackedDownloadState: TrackedDownloadStateSchema,
    statusMessages: v.nullable(v.array(TrackedDownloadStatusMessageSchema)),
    errorMessage: v.nullable(v.string()),
    downloadId: v.nullable(v.string()),
    protocol: DownloadProtocolSchema,
    downloadClient: v.nullable(v.string()),
    downloadClientHasPostImportCategory: v.boolean(),
    indexer: v.nullable(v.string()),
    outputPath: v.nullable(v.string()),
    sizeleft: v.pipe(v.number(), v.metadata({ deprecated: true })),
    timeleft: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
  }),
)

export type QueueResource = v.InferOutput<typeof QueueResourceSchema>

export const QueueResourcePagingResourceSchema = v.partial(
  v.strictObject({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sortKey: v.nullable(v.string()),
    sortDirection: SortDirectionSchema,
    totalRecords: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    records: v.nullable(v.array(QueueResourceSchema)),
  }),
)

export type QueueResourcePagingResource = v.InferOutput<typeof QueueResourcePagingResourceSchema>

export const QueueStatusResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    unknownCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    errors: v.boolean(),
    warnings: v.boolean(),
    unknownErrors: v.boolean(),
    unknownWarnings: v.boolean(),
  }),
)

export type QueueStatusResource = v.InferOutput<typeof QueueStatusResourceSchema>

export const ReleaseHistoryResourceSchema = v.partial(
  v.strictObject({
    grabbed: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    failed: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type ReleaseHistoryResource = v.InferOutput<typeof ReleaseHistoryResourceSchema>

export const ReleaseProfileResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    enabled: v.boolean(),
    required: v.any(),
    ignored: v.any(),
    indexerId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  }),
)

export type ReleaseProfileResource = v.InferOutput<typeof ReleaseProfileResourceSchema>

export const ReleaseResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    guid: v.nullable(v.string()),
    quality: QualityModelSchema,
    customFormats: v.nullable(v.array(CustomFormatResourceSchema)),
    customFormatScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    history: ReleaseHistoryResourceSchema,
    qualityWeight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    age: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ageHours: v.number(),
    ageMinutes: v.number(),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    indexerId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    indexer: v.nullable(v.string()),
    releaseGroup: v.nullable(v.string()),
    subGroup: v.nullable(v.string()),
    releaseHash: v.nullable(v.string()),
    title: v.nullable(v.string()),
    sceneSource: v.boolean(),
    movieTitles: v.nullable(v.array(v.string())),
    languages: v.nullable(v.array(LanguageSchema)),
    mappedMovieId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    approved: v.boolean(),
    temporarilyRejected: v.boolean(),
    rejected: v.boolean(),
    tmdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    imdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    rejections: v.nullable(v.array(v.string())),
    publishDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    commentUrl: v.nullable(v.string()),
    downloadUrl: v.nullable(v.string()),
    infoUrl: v.nullable(v.string()),
    movieRequested: v.boolean(),
    downloadAllowed: v.boolean(),
    releaseWeight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    edition: v.nullable(v.string()),
    magnetUrl: v.nullable(v.string()),
    infoHash: v.nullable(v.string()),
    seeders: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    leechers: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    protocol: DownloadProtocolSchema,
    indexerFlags: v.any(),
    movieId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    downloadClientId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    downloadClient: v.nullable(v.string()),
    shouldOverride: v.nullable(v.boolean()),
  }),
)

export type ReleaseResource = v.InferOutput<typeof ReleaseResourceSchema>

export const RemotePathMappingResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    host: v.nullable(v.string()),
    remotePath: v.nullable(v.string()),
    localPath: v.nullable(v.string()),
  }),
)

export type RemotePathMappingResource = v.InferOutput<typeof RemotePathMappingResourceSchema>

export const RenameMovieResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    movieId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    movieFileId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    existingPath: v.nullable(v.string()),
    newPath: v.nullable(v.string()),
  }),
)

export type RenameMovieResource = v.InferOutput<typeof RenameMovieResourceSchema>

export const UnmappedFolderSchema = v.partial(
  v.strictObject({
    name: v.nullable(v.string()),
    path: v.nullable(v.string()),
    relativePath: v.nullable(v.string()),
  }),
)

export type UnmappedFolder = v.InferOutput<typeof UnmappedFolderSchema>

export const RootFolderResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    path: v.nullable(v.string()),
    accessible: v.boolean(),
    freeSpace: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    unmappedFolders: v.nullable(v.array(UnmappedFolderSchema)),
  }),
)

export type RootFolderResource = v.InferOutput<typeof RootFolderResourceSchema>

export const RuntimeModeSchema = v.picklist(['console', 'service', 'tray'])

export type RuntimeMode = v.InferOutput<typeof RuntimeModeSchema>

export const SystemResourceSchema = v.partial(
  v.strictObject({
    appName: v.nullable(v.string()),
    instanceName: v.nullable(v.string()),
    version: v.nullable(v.string()),
    buildTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    isDebug: v.boolean(),
    isProduction: v.boolean(),
    isAdmin: v.boolean(),
    isUserInteractive: v.boolean(),
    startupPath: v.nullable(v.string()),
    appData: v.nullable(v.string()),
    osName: v.nullable(v.string()),
    osVersion: v.nullable(v.string()),
    isNetCore: v.boolean(),
    isLinux: v.boolean(),
    isOsx: v.boolean(),
    isWindows: v.boolean(),
    isDocker: v.boolean(),
    isContainerized: v.boolean(),
    mode: RuntimeModeSchema,
    branch: v.nullable(v.string()),
    databaseType: DatabaseTypeSchema,
    databaseVersion: v.nullable(v.string()),
    authentication: AuthenticationTypeSchema,
    migrationVersion: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    urlBase: v.nullable(v.string()),
    runtimeVersion: v.nullable(v.string()),
    runtimeName: v.nullable(v.string()),
    startTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    packageVersion: v.nullable(v.string()),
    packageAuthor: v.nullable(v.string()),
    packageUpdateMechanism: UpdateMechanismSchema,
    packageUpdateMechanismMessage: v.nullable(v.string()),
  }),
)

export type SystemResource = v.InferOutput<typeof SystemResourceSchema>

export const SystemRestartResourceSchema = v.partial(v.strictObject({ restarting: v.boolean() }))

export type SystemRestartResource = v.InferOutput<typeof SystemRestartResourceSchema>

export const SystemShutdownResourceSchema = v.partial(v.strictObject({ shuttingDown: v.boolean() }))

export type SystemShutdownResource = v.InferOutput<typeof SystemShutdownResourceSchema>

export const TagDetailsResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    label: v.nullable(v.string()),
    delayProfileIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    importListIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    notificationIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    releaseProfileIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    indexerIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    downloadClientIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    autoTagIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    movieIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type TagDetailsResource = v.InferOutput<typeof TagDetailsResourceSchema>

export const TagResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    label: v.nullable(v.string()),
  }),
)

export type TagResource = v.InferOutput<typeof TagResourceSchema>

export const TaskResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    taskName: v.nullable(v.string()),
    interval: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastExecution: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastStartTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    nextExecution: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastDuration: v.pipe(v.string(), v.metadata({ readOnly: true })),
  }),
)

export type TaskResource = v.InferOutput<typeof TaskResourceSchema>

export const UiConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    firstDayOfWeek: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    calendarWeekColumnHeader: v.nullable(v.string()),
    movieRuntimeFormat: MovieRuntimeFormatTypeSchema,
    shortDateFormat: v.nullable(v.string()),
    longDateFormat: v.nullable(v.string()),
    timeFormat: v.nullable(v.string()),
    showRelativeDates: v.boolean(),
    enableColorImpairedMode: v.boolean(),
    movieInfoLanguage: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    uiLanguage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    theme: v.nullable(v.string()),
  }),
)

export type UiConfigResource = v.InferOutput<typeof UiConfigResourceSchema>

export const UpdateChangesSchema = v.partial(
  v.strictObject({ new: v.nullable(v.array(v.string())), fixed: v.nullable(v.array(v.string())) }),
)

export type UpdateChanges = v.InferOutput<typeof UpdateChangesSchema>

export const UpdateResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    version: v.nullable(v.string()),
    branch: v.nullable(v.string()),
    releaseDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    fileName: v.nullable(v.string()),
    url: v.nullable(v.string()),
    installed: v.boolean(),
    installedOn: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    installable: v.boolean(),
    latest: v.boolean(),
    changes: UpdateChangesSchema,
    hash: v.nullable(v.string()),
  }),
)

export type UpdateResource = v.InferOutput<typeof UpdateResourceSchema>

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

export const getApiV3AlttitleHandler = defineHandler({
  query: v.partial(
    v.object({
      movieId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      movieMetadataId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(AlternativeTitleResourceSchema),
})

export const getApiV3AlttitleIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: AlternativeTitleResourceSchema,
})

export const getApiHandler = defineHandler({ response: ApiInfoResourceSchema })

export const getApiV3AutotaggingHandler = defineHandler({
  response: v.array(AutoTaggingResourceSchema),
})

export const postApiV3AutotaggingHandler = defineHandler({
  json: AutoTaggingResourceSchema,
  response: AutoTaggingResourceSchema,
})

export const getApiV3AutotaggingIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: AutoTaggingResourceSchema,
})

export const putApiV3AutotaggingIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AutoTaggingResourceSchema,
  response: AutoTaggingResourceSchema,
})

export const deleteApiV3AutotaggingIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV3AutotaggingSchemaHandler = defineHandler({
  response: v.array(AutoTaggingSpecificationSchemaSchema),
})

export const getApiV3SystemBackupHandler = defineHandler({
  response: v.array(BackupResourceSchema),
})

export const deleteApiV3SystemBackupIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.any(),
})

export const postApiV3SystemBackupRestoreIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: BackupRestoreResourceSchema,
})

export const postApiV3SystemBackupRestoreUploadHandler = defineHandler({
  response: BackupRestoreResourceSchema,
})

export const getApiV3BlocklistHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    sortKey: v.optional(v.string()),
    sortDirection: v.optional(SortDirectionSchema),
    movieIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    protocols: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(DownloadProtocolSchema),
      ),
    ),
  }),
  response: BlocklistResourcePagingResourceSchema,
})

export const getApiV3BlocklistMovieHandler = defineHandler({
  query: v.partial(
    v.object({
      movieId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(BlocklistResourceSchema),
})

export const deleteApiV3BlocklistIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const deleteApiV3BlocklistBulkHandler = defineHandler({
  json: BlocklistBulkResourceSchema,
  response: v.any(),
})

export const getApiV3CalendarHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    unmonitored: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    tags: v.optional(v.string(), ''),
  }),
  response: v.array(MovieResourceSchema),
})

export const getApiV3CollectionHandler = defineHandler({
  query: v.partial(
    v.object({
      tmdbId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(CollectionResourceSchema),
})

export const putApiV3CollectionHandler = defineHandler({
  json: CollectionUpdateResourceSchema,
  response: v.array(CollectionResourceSchema),
})

export const getApiV3CollectionIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: CollectionResourceSchema,
})

export const putApiV3CollectionIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CollectionResourceSchema,
  response: CollectionResourceSchema,
})

export const getApiV3CommandHandler = defineHandler({ response: v.array(CommandResourceSchema) })

export const postApiV3CommandHandler = defineHandler({
  json: CommandResourceSchema,
  response: CommandResourceSchema,
})

export const getApiV3CommandIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: CommandResourceSchema,
})

export const deleteApiV3CommandIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV3CreditHandler = defineHandler({
  query: v.partial(
    v.object({
      movieId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      movieMetadataId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(CreditResourceSchema),
})

export const getApiV3CreditIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: CreditResourceSchema,
})

export const getApiV3CustomfilterHandler = defineHandler({
  response: v.array(CustomFilterResourceSchema),
})

export const postApiV3CustomfilterHandler = defineHandler({
  json: CustomFilterResourceSchema,
  response: CustomFilterResourceSchema,
})

export const getApiV3CustomfilterIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: CustomFilterResourceSchema,
})

export const putApiV3CustomfilterIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CustomFilterResourceSchema,
  response: CustomFilterResourceSchema,
})

export const deleteApiV3CustomfilterIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV3CustomformatHandler = defineHandler({
  response: v.array(CustomFormatResourceSchema),
})

export const postApiV3CustomformatHandler = defineHandler({
  json: CustomFormatResourceSchema,
  response: CustomFormatResourceSchema,
})

export const getApiV3CustomformatIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: CustomFormatResourceSchema,
})

export const putApiV3CustomformatIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CustomFormatResourceSchema,
  response: CustomFormatResourceSchema,
})

export const deleteApiV3CustomformatIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const putApiV3CustomformatBulkHandler = defineHandler({
  json: CustomFormatBulkResourceSchema,
  response: v.array(CustomFormatResourceSchema),
})

export const deleteApiV3CustomformatBulkHandler = defineHandler({
  json: CustomFormatBulkResourceSchema,
  response: v.any(),
})

export const getApiV3CustomformatSchemaHandler = defineHandler({
  response: v.array(CustomFormatSpecificationSchemaSchema),
})

export const getApiV3WantedCutoffHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    sortKey: v.optional(v.string()),
    sortDirection: v.optional(SortDirectionSchema),
    monitored: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: MovieResourcePagingResourceSchema,
})

export const getApiV3DelayprofileHandler = defineHandler({
  response: v.array(DelayProfileResourceSchema),
})

export const postApiV3DelayprofileHandler = defineHandler({
  json: DelayProfileResourceSchema,
  response: DelayProfileResourceSchema,
})

export const getApiV3DelayprofileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: DelayProfileResourceSchema,
})

export const putApiV3DelayprofileIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: DelayProfileResourceSchema,
  response: DelayProfileResourceSchema,
})

export const deleteApiV3DelayprofileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const putApiV3DelayprofileReorderIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      after: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(DelayProfileResourceSchema),
})

export const getApiV3DiskspaceHandler = defineHandler({
  response: v.array(DiskSpaceResourceSchema),
})

export const getApiV3DownloadclientHandler = defineHandler({
  response: v.array(DownloadClientResourceSchema),
})

export const postApiV3DownloadclientHandler = defineHandler({
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: DownloadClientResourceSchema,
  response: DownloadClientResourceSchema,
})

export const getApiV3DownloadclientIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: DownloadClientResourceSchema,
})

export const putApiV3DownloadclientIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: DownloadClientResourceSchema,
  response: DownloadClientResourceSchema,
})

export const deleteApiV3DownloadclientIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.any(),
})

export const putApiV3DownloadclientBulkHandler = defineHandler({
  json: DownloadClientBulkResourceSchema,
  response: v.array(DownloadClientResourceSchema),
})

export const deleteApiV3DownloadclientBulkHandler = defineHandler({
  json: DownloadClientBulkResourceSchema,
  response: v.any(),
})

export const getApiV3DownloadclientSchemaHandler = defineHandler({
  response: v.array(DownloadClientResourceSchema),
})

export const postApiV3DownloadclientTestHandler = defineHandler({
  query: v.object({
    forceTest: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: DownloadClientResourceSchema,
})

export const postApiV3DownloadclientTestallHandler = defineHandler({
  response: v.array(ProviderTestAllResultSchema),
})

export const postApiV3DownloadclientActionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: DownloadClientResourceSchema,
})

export const getApiV3ConfigDownloadclientHandler = defineHandler({
  response: DownloadClientConfigResourceSchema,
})

export const getApiV3ConfigDownloadclientIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: DownloadClientConfigResourceSchema,
})

export const putApiV3ConfigDownloadclientIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: DownloadClientConfigResourceSchema,
  response: DownloadClientConfigResourceSchema,
})

export const getApiV3ExtrafileHandler = defineHandler({
  query: v.partial(
    v.object({
      movieId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(ExtraFileResourceSchema),
})

export const getApiV3FilesystemHandler = defineHandler({
  query: v.object({
    path: v.optional(v.string()),
    includeFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    allowFoldersWithoutTrailingSlashes: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: FileSystemResultSchema,
})

export const getApiV3FilesystemTypeHandler = defineHandler({
  query: v.partial(v.object({ path: v.string() })),
  response: FileSystemTypeResourceSchema,
})

export const getApiV3FilesystemMediafilesHandler = defineHandler({
  query: v.partial(v.object({ path: v.string() })),
  response: v.array(FileSystemMediaFileResourceSchema),
})

export const getApiV3HealthHandler = defineHandler({ response: v.array(HealthResourceSchema) })

export const getApiV3HistoryHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    sortKey: v.optional(v.string()),
    sortDirection: v.optional(SortDirectionSchema),
    includeMovie: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    eventType: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    downloadId: v.optional(v.string()),
    movieIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    languages: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    quality: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
  }),
  response: HistoryResourcePagingResourceSchema,
})

export const getApiV3HistorySinceHandler = defineHandler({
  query: v.object({
    date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    eventType: v.optional(MovieHistoryEventTypeSchema),
    includeMovie: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(HistoryResourceSchema),
})

export const getApiV3HistoryMovieHandler = defineHandler({
  query: v.object({
    movieId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    eventType: v.optional(MovieHistoryEventTypeSchema),
    includeMovie: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(HistoryResourceSchema),
})

export const postApiV3HistoryFailedIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.any(),
})

export const getApiV3ConfigHostHandler = defineHandler({ response: HostConfigResourceSchema })

export const getApiV3ConfigHostIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: HostConfigResourceSchema,
})

export const putApiV3ConfigHostIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: HostConfigResourceSchema,
  response: HostConfigResourceSchema,
})

export const getApiV3ImportlistHandler = defineHandler({
  response: v.array(ImportListResourceSchema),
})

export const postApiV3ImportlistHandler = defineHandler({
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ImportListResourceSchema,
  response: ImportListResourceSchema,
})

export const getApiV3ImportlistIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ImportListResourceSchema,
})

export const putApiV3ImportlistIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ImportListResourceSchema,
  response: ImportListResourceSchema,
})

export const deleteApiV3ImportlistIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.any(),
})

export const putApiV3ImportlistBulkHandler = defineHandler({
  json: ImportListBulkResourceSchema,
  response: v.array(ImportListResourceSchema),
})

export const deleteApiV3ImportlistBulkHandler = defineHandler({
  json: ImportListBulkResourceSchema,
  response: v.any(),
})

export const getApiV3ImportlistSchemaHandler = defineHandler({
  response: v.array(ImportListResourceSchema),
})

export const postApiV3ImportlistTestHandler = defineHandler({
  query: v.object({
    forceTest: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ImportListResourceSchema,
})

export const postApiV3ImportlistTestallHandler = defineHandler({
  response: v.array(ProviderTestAllResultSchema),
})

export const postApiV3ImportlistActionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: ImportListResourceSchema,
})

export const getApiV3ConfigImportlistHandler = defineHandler({
  response: ImportListConfigResourceSchema,
})

export const getApiV3ConfigImportlistIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ImportListConfigResourceSchema,
})

export const putApiV3ConfigImportlistIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ImportListConfigResourceSchema,
  response: ImportListConfigResourceSchema,
})

export const getApiV3ExclusionsHandler = defineHandler({
  response: v.array(ImportListExclusionResourceSchema),
})

export const postApiV3ExclusionsHandler = defineHandler({
  json: ImportListExclusionResourceSchema,
  response: ImportListExclusionResourceSchema,
})

export const getApiV3ExclusionsPagedHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    sortKey: v.optional(v.string()),
    sortDirection: v.optional(SortDirectionSchema),
  }),
  response: ImportListExclusionResourcePagingResourceSchema,
})

export const getApiV3ExclusionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ImportListExclusionResourceSchema,
})

export const putApiV3ExclusionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ImportListExclusionResourceSchema,
  response: ImportListExclusionResourceSchema,
})

export const deleteApiV3ExclusionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postApiV3ExclusionsBulkHandler = defineHandler({
  json: v.array(ImportListExclusionResourceSchema),
  response: v.array(ImportListExclusionResourceSchema),
})

export const deleteApiV3ExclusionsBulkHandler = defineHandler({
  json: ImportListExclusionBulkResourceSchema,
  response: v.any(),
})

export const getApiV3ImportlistMovieHandler = defineHandler({
  query: v.object({
    includeRecommendations: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includeTrending: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includePopular: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(ImportListMoviesResourceSchema),
})

export const postApiV3ImportlistMovieHandler = defineHandler({
  json: v.array(MovieResourceSchema),
  response: v.array(MovieResourceSchema),
})

export const getApiV3IndexerHandler = defineHandler({ response: v.array(IndexerResourceSchema) })

export const postApiV3IndexerHandler = defineHandler({
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: IndexerResourceSchema,
  response: IndexerResourceSchema,
})

export const getApiV3IndexerIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: IndexerResourceSchema,
})

export const putApiV3IndexerIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: IndexerResourceSchema,
  response: IndexerResourceSchema,
})

export const deleteApiV3IndexerIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.any(),
})

export const putApiV3IndexerBulkHandler = defineHandler({
  json: IndexerBulkResourceSchema,
  response: v.array(IndexerResourceSchema),
})

export const deleteApiV3IndexerBulkHandler = defineHandler({
  json: IndexerBulkResourceSchema,
  response: v.any(),
})

export const getApiV3IndexerSchemaHandler = defineHandler({
  response: v.array(IndexerResourceSchema),
})

export const postApiV3IndexerTestHandler = defineHandler({
  query: v.object({
    forceTest: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: IndexerResourceSchema,
})

export const postApiV3IndexerTestallHandler = defineHandler({
  response: v.array(ProviderTestAllResultSchema),
})

export const postApiV3IndexerActionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: IndexerResourceSchema,
})

export const getApiV3ConfigIndexerHandler = defineHandler({ response: IndexerConfigResourceSchema })

export const getApiV3ConfigIndexerIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: IndexerConfigResourceSchema,
})

export const putApiV3ConfigIndexerIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: IndexerConfigResourceSchema,
  response: IndexerConfigResourceSchema,
})

export const getApiV3IndexerflagHandler = defineHandler({
  response: v.array(IndexerFlagResourceSchema),
})

export const getApiV3LanguageHandler = defineHandler({ response: v.array(LanguageResourceSchema) })

export const getApiV3LanguageIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: LanguageResourceSchema,
})

export const getApiV3LocalizationHandler = defineHandler({})

export const getApiV3LocalizationLanguageHandler = defineHandler({
  response: LocalizationLanguageResourceSchema,
})

export const getApiV3LogHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    sortKey: v.optional(v.string()),
    sortDirection: v.optional(SortDirectionSchema),
    level: v.optional(v.string()),
  }),
  response: LogResourcePagingResourceSchema,
})

export const getApiV3LogFileHandler = defineHandler({ response: v.array(LogFileResourceSchema) })

export const getApiV3LogFileFilenameHandler = defineHandler({
  param: v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) }),
})

export const getApiV3ManualimportHandler = defineHandler({
  query: v.object({
    folder: v.optional(v.string()),
    downloadId: v.optional(v.string()),
    movieId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    filterExistingFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.array(ManualImportResourceSchema),
})

export const postApiV3ManualimportHandler = defineHandler({
  json: v.array(ManualImportReprocessResourceSchema),
  response: v.array(ManualImportReprocessResourceSchema),
})

export const getApiV3MediacoverMovieIdFilenameHandler = defineHandler({
  param: v.object({
    movieId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    filename: v.pipe(v.string(), v.regex(/(.+)\.(jpg|png|gif)/)),
  }),
})

export const getApiV3ConfigMediamanagementHandler = defineHandler({
  response: MediaManagementConfigResourceSchema,
})

export const getApiV3ConfigMediamanagementIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: MediaManagementConfigResourceSchema,
})

export const putApiV3ConfigMediamanagementIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: MediaManagementConfigResourceSchema,
  response: MediaManagementConfigResourceSchema,
})

export const getApiV3MetadataHandler = defineHandler({ response: v.array(MetadataResourceSchema) })

export const postApiV3MetadataHandler = defineHandler({
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: MetadataResourceSchema,
  response: MetadataResourceSchema,
})

export const getApiV3MetadataIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: MetadataResourceSchema,
})

export const putApiV3MetadataIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: MetadataResourceSchema,
  response: MetadataResourceSchema,
})

export const deleteApiV3MetadataIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.any(),
})

export const getApiV3MetadataSchemaHandler = defineHandler({
  response: v.array(MetadataResourceSchema),
})

export const postApiV3MetadataTestHandler = defineHandler({
  query: v.object({
    forceTest: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: MetadataResourceSchema,
})

export const postApiV3MetadataTestallHandler = defineHandler({
  response: v.array(ProviderTestAllResultSchema),
})

export const postApiV3MetadataActionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: MetadataResourceSchema,
})

export const getApiV3ConfigMetadataHandler = defineHandler({
  response: MetadataConfigResourceSchema,
})

export const getApiV3ConfigMetadataIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: MetadataConfigResourceSchema,
})

export const putApiV3ConfigMetadataIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: MetadataConfigResourceSchema,
  response: MetadataConfigResourceSchema,
})

export const getApiV3WantedMissingHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    sortKey: v.optional(v.string()),
    sortDirection: v.optional(SortDirectionSchema),
    monitored: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: MovieResourcePagingResourceSchema,
})

export const getApiV3MovieHandler = defineHandler({
  query: v.object({
    tmdbId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    excludeLocalCovers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    languageId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: v.array(MovieResourceSchema),
})

export const postApiV3MovieHandler = defineHandler({
  json: MovieResourceSchema,
  response: MovieResourceSchema,
})

export const getApiV3MovieIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: MovieResourceSchema,
})

export const putApiV3MovieIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    moveFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: MovieResourceSchema,
  response: MovieResourceSchema,
})

export const deleteApiV3MovieIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    deleteFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    addImportExclusion: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const putApiV3MovieEditorHandler = defineHandler({
  json: MovieEditorResourceSchema,
  response: v.array(MovieResourceSchema),
})

export const deleteApiV3MovieEditorHandler = defineHandler({
  json: MovieEditorResourceSchema,
  response: v.any(),
})

export const getApiV3MoviefileHandler = defineHandler({
  query: v.partial(
    v.object({
      movieId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      movieFileIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    }),
  ),
  response: v.array(MovieFileResourceSchema),
})

export const getApiV3MoviefileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: MovieFileResourceSchema,
})

export const putApiV3MoviefileIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: MovieFileResourceSchema,
  response: MovieFileResourceSchema,
})

export const deleteApiV3MoviefileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const putApiV3MoviefileEditorHandler = defineHandler({
  json: MovieFileListResourceSchema,
  response: v.array(MovieFileResourceSchema),
})

export const putApiV3MoviefileBulkHandler = defineHandler({
  json: v.array(MovieFileResourceSchema),
  response: v.array(MovieFileResourceSchema),
})

export const deleteApiV3MoviefileBulkHandler = defineHandler({
  json: MovieFileListResourceSchema,
  response: v.any(),
})

export const getApiV3MovieIdFolderHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: MovieFolderResourceSchema,
})

export const postApiV3MovieImportHandler = defineHandler({
  json: v.array(MovieResourceSchema),
  response: v.array(MovieResourceSchema),
})

export const getApiV3MovieLookupTmdbHandler = defineHandler({
  query: v.partial(
    v.object({
      tmdbId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: MovieResourceSchema,
})

export const getApiV3MovieLookupImdbHandler = defineHandler({
  query: v.partial(v.object({ imdbId: v.string() })),
  response: MovieResourceSchema,
})

export const getApiV3MovieLookupHandler = defineHandler({
  query: v.partial(v.object({ term: v.string() })),
  response: v.array(MovieResourceSchema),
})

export const getApiV3ConfigNamingHandler = defineHandler({ response: NamingConfigResourceSchema })

export const getApiV3ConfigNamingIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: NamingConfigResourceSchema,
})

export const putApiV3ConfigNamingIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: NamingConfigResourceSchema,
  response: NamingConfigResourceSchema,
})

export const getApiV3ConfigNamingExamplesHandler = defineHandler({
  query: v.partial(
    v.object({
      renameMovies: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      replaceIllegalCharacters: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      colonReplacementFormat: ColonReplacementFormatSchema,
      standardMovieFormat: v.string(),
      movieFolderFormat: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      resourceName: v.string(),
    }),
  ),
  response: NamingExampleResourceSchema,
})

export const getApiV3NotificationHandler = defineHandler({
  response: v.array(NotificationResourceSchema),
})

export const postApiV3NotificationHandler = defineHandler({
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: NotificationResourceSchema,
  response: NotificationResourceSchema,
})

export const getApiV3NotificationIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: NotificationResourceSchema,
})

export const putApiV3NotificationIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: NotificationResourceSchema,
  response: NotificationResourceSchema,
})

export const deleteApiV3NotificationIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.any(),
})

export const getApiV3NotificationSchemaHandler = defineHandler({
  response: v.array(NotificationResourceSchema),
})

export const postApiV3NotificationTestHandler = defineHandler({
  query: v.object({
    forceTest: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: NotificationResourceSchema,
})

export const postApiV3NotificationTestallHandler = defineHandler({
  response: v.array(ProviderTestAllResultSchema),
})

export const postApiV3NotificationActionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: NotificationResourceSchema,
})

export const getApiV3ParseHandler = defineHandler({
  query: v.partial(v.object({ title: v.string() })),
  response: ParseResourceSchema,
})

export const getApiV3QualitydefinitionIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: QualityDefinitionResourceSchema,
})

export const putApiV3QualitydefinitionIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: QualityDefinitionResourceSchema,
  response: QualityDefinitionResourceSchema,
})

export const getApiV3QualitydefinitionHandler = defineHandler({
  response: v.array(QualityDefinitionResourceSchema),
})

export const putApiV3QualitydefinitionUpdateHandler = defineHandler({
  json: v.array(QualityDefinitionResourceSchema),
  response: v.array(QualityDefinitionResourceSchema),
})

export const getApiV3QualitydefinitionLimitsHandler = defineHandler({
  response: QualityDefinitionLimitsResourceSchema,
})

export const getApiV3QualityprofileHandler = defineHandler({
  response: v.array(QualityProfileResourceSchema),
})

export const postApiV3QualityprofileHandler = defineHandler({
  json: QualityProfileResourceSchema,
  response: QualityProfileResourceSchema,
})

export const getApiV3QualityprofileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: QualityProfileResourceSchema,
})

export const putApiV3QualityprofileIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: QualityProfileResourceSchema,
  response: QualityProfileResourceSchema,
})

export const deleteApiV3QualityprofileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV3QualityprofileSchemaHandler = defineHandler({
  response: QualityProfileResourceSchema,
})

export const deleteApiV3QueueIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    removeFromClient: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    blocklist: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    skipRedownload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    changeCategory: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const deleteApiV3QueueBulkHandler = defineHandler({
  query: v.object({
    removeFromClient: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    blocklist: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    skipRedownload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    changeCategory: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: QueueBulkResourceSchema,
  response: v.any(),
})

export const getApiV3QueueHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    sortKey: v.optional(v.string()),
    sortDirection: v.optional(SortDirectionSchema),
    includeUnknownMovieItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includeMovie: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    movieIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    protocol: v.optional(DownloadProtocolSchema),
    languages: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    quality: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(QueueStatusSchema),
      ),
    ),
  }),
  response: QueueResourcePagingResourceSchema,
})

export const postApiV3QueueGrabIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.any(),
})

export const postApiV3QueueGrabBulkHandler = defineHandler({
  json: QueueBulkResourceSchema,
  response: v.any(),
})

export const getApiV3QueueDetailsHandler = defineHandler({
  query: v.object({
    movieId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    includeMovie: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(QueueResourceSchema),
})

export const getApiV3QueueStatusHandler = defineHandler({ response: QueueStatusResourceSchema })

export const getApiV3ReleaseHandler = defineHandler({
  query: v.partial(
    v.object({
      movieId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(ReleaseResourceSchema),
})

export const postApiV3ReleaseHandler = defineHandler({
  json: ReleaseResourceSchema,
  response: ReleaseResourceSchema,
})

export const getApiV3ReleaseprofileHandler = defineHandler({
  response: v.array(ReleaseProfileResourceSchema),
})

export const postApiV3ReleaseprofileHandler = defineHandler({
  json: ReleaseProfileResourceSchema,
  response: ReleaseProfileResourceSchema,
})

export const getApiV3ReleaseprofileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ReleaseProfileResourceSchema,
})

export const putApiV3ReleaseprofileIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ReleaseProfileResourceSchema,
  response: ReleaseProfileResourceSchema,
})

export const deleteApiV3ReleaseprofileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postApiV3ReleasePushHandler = defineHandler({
  json: ReleaseResourceSchema,
  response: v.array(ReleaseResourceSchema),
})

export const getApiV3RemotepathmappingHandler = defineHandler({
  response: v.array(RemotePathMappingResourceSchema),
})

export const postApiV3RemotepathmappingHandler = defineHandler({
  json: RemotePathMappingResourceSchema,
  response: RemotePathMappingResourceSchema,
})

export const getApiV3RemotepathmappingIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: RemotePathMappingResourceSchema,
})

export const putApiV3RemotepathmappingIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: RemotePathMappingResourceSchema,
  response: RemotePathMappingResourceSchema,
})

export const deleteApiV3RemotepathmappingIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV3RenameHandler = defineHandler({
  query: v.partial(
    v.object({
      movieId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    }),
  ),
  response: v.array(RenameMovieResourceSchema),
})

export const getApiV3RootfolderHandler = defineHandler({
  response: v.array(RootFolderResourceSchema),
})

export const postApiV3RootfolderHandler = defineHandler({
  json: RootFolderResourceSchema,
  response: RootFolderResourceSchema,
})

export const getApiV3RootfolderIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: RootFolderResourceSchema,
})

export const deleteApiV3RootfolderIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV3SystemStatusHandler = defineHandler({ response: SystemResourceSchema })

export const getApiV3SystemRoutesHandler = defineHandler({})

export const getApiV3SystemRoutesDuplicateHandler = defineHandler({
  response: v.record(v.string(), v.array(v.string())),
})

export const postApiV3SystemShutdownHandler = defineHandler({
  response: SystemShutdownResourceSchema,
})

export const postApiV3SystemRestartHandler = defineHandler({
  response: SystemRestartResourceSchema,
})

export const getApiV3TagHandler = defineHandler({ response: v.array(TagResourceSchema) })

export const postApiV3TagHandler = defineHandler({
  json: TagResourceSchema,
  response: TagResourceSchema,
})

export const getApiV3TagIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: TagResourceSchema,
})

export const putApiV3TagIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: TagResourceSchema,
  response: TagResourceSchema,
})

export const deleteApiV3TagIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV3TagDetailHandler = defineHandler({
  response: v.array(TagDetailsResourceSchema),
})

export const getApiV3TagDetailIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: TagDetailsResourceSchema,
})

export const getApiV3SystemTaskHandler = defineHandler({ response: v.array(TaskResourceSchema) })

export const getApiV3SystemTaskIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: TaskResourceSchema,
})

export const getApiV3ConfigUiIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: UiConfigResourceSchema,
})

export const putApiV3ConfigUiIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: UiConfigResourceSchema,
  response: UiConfigResourceSchema,
})

export const getApiV3ConfigUiHandler = defineHandler({ response: UiConfigResourceSchema })

export const getApiV3UpdateHandler = defineHandler({ response: v.array(UpdateResourceSchema) })

export const getApiV3LogFileUpdateHandler = defineHandler({
  response: v.array(LogFileResourceSchema),
})

export const getApiV3LogFileUpdateFilenameHandler = defineHandler({
  param: v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) }),
})

export const getLoginSsoHandler = defineHandler({
  query: v.object({
    returnUrl: v.optional(v.string()),
    rememberMe: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getLoginHandler = defineHandler({})

export const postLoginHandler = defineHandler({
  query: v.partial(v.object({ returnUrl: v.string() })),
  form: v.partial(
    v.object({
      username: v.string(),
      password: v.string(),
      rememberMe: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getLogoutHandler = defineHandler({})

export const getFeedV3CalendarRadarrIcsHandler = defineHandler({
  query: v.object({
    pastDays: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '7',
      ),
      v.metadata({ default: 7 }),
    ),
    futureDays: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '28',
      ),
      v.metadata({ default: 28 }),
    ),
    tags: v.optional(v.string(), ''),
    unmonitored: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    releaseTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(CalendarReleaseTypeSchema),
      ),
    ),
  }),
})

export const getPingHandler = defineHandler({ response: PingResourceSchema })

export const headPingHandler = defineHandler({ response: PingResourceSchema })

export const getLoggedoutHandler = defineHandler({})

export const getContentPathHandler = defineHandler({
  param: v.object({ path: v.pipe(v.string(), v.regex(/^(?!api\/).*/)) }),
})

export const getHandler = defineHandler({ param: v.object({ path: v.string() }) })

export const getPathHandler = defineHandler({
  param: v.object({ path: v.pipe(v.string(), v.regex(/^(?!(api|feed)\/).*/)) }),
})
