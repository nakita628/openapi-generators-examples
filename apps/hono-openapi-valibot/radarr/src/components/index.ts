import * as v from 'valibot'

export const AddMovieMethodSchema = v.pipe(
  v.picklist(['manual', 'list', 'collection']),
  v.metadata({ ref: 'AddMovieMethod' }),
)

export type AddMovieMethod = v.InferOutput<typeof AddMovieMethodSchema>

export const MonitorTypesSchema = v.pipe(
  v.picklist(['movieOnly', 'movieAndCollection', 'none']),
  v.metadata({ ref: 'MonitorTypes' }),
)

export type MonitorTypes = v.InferOutput<typeof MonitorTypesSchema>

export const AddMovieOptionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      ignoreEpisodesWithFiles: v.boolean(),
      ignoreEpisodesWithoutFiles: v.boolean(),
      monitor: MonitorTypesSchema,
      searchForMovie: v.boolean(),
      addMethod: AddMovieMethodSchema,
    }),
  ),
  v.metadata({ ref: 'AddMovieOptions' }),
)

export type AddMovieOptions = v.InferOutput<typeof AddMovieOptionsSchema>

export const SourceTypeSchema = v.pipe(
  v.picklist(['tmdb', 'mappings', 'user', 'indexer']),
  v.metadata({ ref: 'SourceType' }),
)

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const AlternativeTitleSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AlternativeTitle' }),
)

export type AlternativeTitle = v.InferOutput<typeof AlternativeTitleSchema>

export const AlternativeTitleResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AlternativeTitleResource' }),
)

export type AlternativeTitleResource = v.InferOutput<typeof AlternativeTitleResourceSchema>

export const ApiInfoResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      current: v.nullable(v.string()),
      deprecated: v.nullable(v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'ApiInfoResource' }),
)

export type ApiInfoResource = v.InferOutput<typeof ApiInfoResourceSchema>

export const ApplyTagsSchema = v.pipe(
  v.picklist(['add', 'remove', 'replace']),
  v.metadata({ ref: 'ApplyTags' }),
)

export type ApplyTags = v.InferOutput<typeof ApplyTagsSchema>

export const AuthenticationRequiredTypeSchema = v.pipe(
  v.picklist(['enabled', 'disabledForLocalAddresses', 'disabledForLocalhost']),
  v.metadata({ ref: 'AuthenticationRequiredType' }),
)

export type AuthenticationRequiredType = v.InferOutput<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = v.pipe(
  v.picklist(['none', 'basic', 'forms', 'external', 'oidc']),
  v.metadata({ ref: 'AuthenticationType' }),
)

export type AuthenticationType = v.InferOutput<typeof AuthenticationTypeSchema>

export const SelectOptionSchema = v.pipe(
  v.partial(
    v.strictObject({
      value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      hint: v.nullable(v.string()),
      dividerAfter: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'SelectOption' }),
)

export type SelectOption = v.InferOutput<typeof SelectOptionSchema>

export const PrivacyLevelSchema = v.pipe(
  v.picklist(['normal', 'password', 'apiKey', 'userName']),
  v.metadata({ ref: 'PrivacyLevel' }),
)

export type PrivacyLevel = v.InferOutput<typeof PrivacyLevelSchema>

export const FieldSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Field' }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const AutoTaggingSpecificationSchemaSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      implementation: v.nullable(v.string()),
      implementationName: v.nullable(v.string()),
      negate: v.boolean(),
      required: v.boolean(),
      fields: v.nullable(v.array(FieldSchema)),
    }),
  ),
  v.metadata({ ref: 'AutoTaggingSpecificationSchema' }),
)

export type AutoTaggingSpecificationSchema = v.InferOutput<
  typeof AutoTaggingSpecificationSchemaSchema
>

export const AutoTaggingResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AutoTaggingResource' }),
)

export type AutoTaggingResource = v.InferOutput<typeof AutoTaggingResourceSchema>

export const BackupTypeSchema = v.pipe(
  v.picklist(['scheduled', 'manual', 'update']),
  v.metadata({ ref: 'BackupType' }),
)

export type BackupType = v.InferOutput<typeof BackupTypeSchema>

export const BackupResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BackupResource' }),
)

export type BackupResource = v.InferOutput<typeof BackupResourceSchema>

export const BackupRestoreErrorResourceSchema = v.pipe(
  v.partial(v.strictObject({ error: v.nullable(v.string()) })),
  v.metadata({ ref: 'BackupRestoreErrorResource' }),
)

export type BackupRestoreErrorResource = v.InferOutput<typeof BackupRestoreErrorResourceSchema>

export const BackupRestoreResourceSchema = v.pipe(
  v.partial(v.strictObject({ restartRequired: v.boolean() })),
  v.metadata({ ref: 'BackupRestoreResource' }),
)

export type BackupRestoreResource = v.InferOutput<typeof BackupRestoreResourceSchema>

export const BlocklistBulkResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      ids: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
    }),
  ),
  v.metadata({ ref: 'BlocklistBulkResource' }),
)

export type BlocklistBulkResource = v.InferOutput<typeof BlocklistBulkResourceSchema>

export const LanguageSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Language' }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const QualitySourceSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'QualitySource' }),
)

export type QualitySource = v.InferOutput<typeof QualitySourceSchema>

export const ModifierSchema = v.pipe(
  v.picklist(['none', 'regional', 'screener', 'rawhd', 'brdisk', 'remux']),
  v.metadata({ ref: 'Modifier' }),
)

export type Modifier = v.InferOutput<typeof ModifierSchema>

export const QualitySchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      source: QualitySourceSchema,
      resolution: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      modifier: ModifierSchema,
    }),
  ),
  v.metadata({ ref: 'Quality' }),
)

export type Quality = v.InferOutput<typeof QualitySchema>

export const RevisionSchema = v.pipe(
  v.partial(
    v.strictObject({
      version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      real: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      isRepack: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'Revision' }),
)

export type Revision = v.InferOutput<typeof RevisionSchema>

export const QualityModelSchema = v.pipe(
  v.partial(v.strictObject({ quality: QualitySchema, revision: RevisionSchema })),
  v.metadata({ ref: 'QualityModel' }),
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
  v.pipe(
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
    ),
    v.metadata({ ref: 'CustomFormatSpecificationSchema' }),
  )

export type CustomFormatSpecificationSchema = v.InferOutput<
  typeof CustomFormatSpecificationSchemaSchema
>

export const CustomFormatResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      includeCustomFormatWhenRenaming: v.nullable(v.boolean()),
      specifications: v.nullable(v.array(CustomFormatSpecificationSchemaSchema)),
    }),
  ),
  v.metadata({ ref: 'CustomFormatResource' }),
)

export type CustomFormatResource = v.InferOutput<typeof CustomFormatResourceSchema>

export const DownloadProtocolSchema = v.pipe(
  v.picklist(['unknown', 'usenet', 'torrent']),
  v.metadata({ ref: 'DownloadProtocol' }),
)

export type DownloadProtocol = v.InferOutput<typeof DownloadProtocolSchema>

export const MovieStatusTypeSchema = v.pipe(
  v.picklist(['tba', 'announced', 'inCinemas', 'released', 'deleted']),
  v.metadata({ ref: 'MovieStatusType' }),
)

export type MovieStatusType = v.InferOutput<typeof MovieStatusTypeSchema>

export const MediaCoverTypesSchema = v.pipe(
  v.picklist(['unknown', 'poster', 'banner', 'fanart', 'screenshot', 'headshot', 'clearlogo']),
  v.metadata({ ref: 'MediaCoverTypes' }),
)

export type MediaCoverTypes = v.InferOutput<typeof MediaCoverTypesSchema>

export const MediaCoverSchema = v.pipe(
  v.partial(
    v.strictObject({
      coverType: MediaCoverTypesSchema,
      url: v.nullable(v.string()),
      remoteUrl: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'MediaCover' }),
)

export type MediaCover = v.InferOutput<typeof MediaCoverSchema>

export const RatingTypeSchema = v.pipe(
  v.picklist(['user', 'critic']),
  v.metadata({ ref: 'RatingType' }),
)

export type RatingType = v.InferOutput<typeof RatingTypeSchema>

export const RatingChildSchema = v.pipe(
  v.partial(
    v.strictObject({
      votes: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      value: v.number(),
      type: RatingTypeSchema,
    }),
  ),
  v.metadata({ ref: 'RatingChild' }),
)

export type RatingChild = v.InferOutput<typeof RatingChildSchema>

export const RatingsSchema = v.pipe(
  v.partial(
    v.strictObject({
      imdb: RatingChildSchema,
      tmdb: RatingChildSchema,
      metacritic: RatingChildSchema,
      rottenTomatoes: RatingChildSchema,
      trakt: RatingChildSchema,
    }),
  ),
  v.metadata({ ref: 'Ratings' }),
)

export type Ratings = v.InferOutput<typeof RatingsSchema>

export const MediaInfoAudioStreamResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MediaInfoAudioStreamResource' }),
)

export type MediaInfoAudioStreamResource = v.InferOutput<typeof MediaInfoAudioStreamResourceSchema>

export const MediaInfoSubtitleStreamResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      language: v.nullable(v.string()),
      format: v.nullable(v.string()),
      title: v.nullable(v.string()),
      forced: v.nullable(v.boolean()),
      hearingImpaired: v.nullable(v.boolean()),
    }),
  ),
  v.metadata({ ref: 'MediaInfoSubtitleStreamResource' }),
)

export type MediaInfoSubtitleStreamResource = v.InferOutput<
  typeof MediaInfoSubtitleStreamResourceSchema
>

export const MediaInfoResourceSchema = v.pipe(
  v.partial(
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
      videoBitDepth: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'MediaInfoResource' }),
)

export type MediaInfoResource = v.InferOutput<typeof MediaInfoResourceSchema>

export const MovieFileResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MovieFileResource' }),
)

export type MovieFileResource = v.InferOutput<typeof MovieFileResourceSchema>

export const MovieCollectionResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      title: v.nullable(v.string()),
      tmdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'MovieCollectionResource' }),
)

export type MovieCollectionResource = v.InferOutput<typeof MovieCollectionResourceSchema>

export const MovieStatisticsResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MovieStatisticsResource' }),
)

export type MovieStatisticsResource = v.InferOutput<typeof MovieStatisticsResourceSchema>

export const MovieResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MovieResource' }),
)

export type MovieResource = v.InferOutput<typeof MovieResourceSchema>

export const BlocklistResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BlocklistResource' }),
)

export type BlocklistResource = v.InferOutput<typeof BlocklistResourceSchema>

export const SortDirectionSchema = v.pipe(
  v.picklist(['default', 'ascending', 'descending']),
  v.metadata({ ref: 'SortDirection' }),
)

export type SortDirection = v.InferOutput<typeof SortDirectionSchema>

export const BlocklistResourcePagingResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sortKey: v.nullable(v.string()),
      sortDirection: SortDirectionSchema,
      totalRecords: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      records: v.nullable(v.array(BlocklistResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'BlocklistResourcePagingResource' }),
)

export type BlocklistResourcePagingResource = v.InferOutput<
  typeof BlocklistResourcePagingResourceSchema
>

export const CalendarReleaseTypeSchema = v.pipe(
  v.picklist(['cinemaRelease', 'digitalRelease', 'physicalRelease']),
  v.metadata({ ref: 'CalendarReleaseType' }),
)

export type CalendarReleaseType = v.InferOutput<typeof CalendarReleaseTypeSchema>

export const CertificateValidationTypeSchema = v.pipe(
  v.picklist(['enabled', 'disabledForLocalAddresses', 'disabled']),
  v.metadata({ ref: 'CertificateValidationType' }),
)

export type CertificateValidationType = v.InferOutput<typeof CertificateValidationTypeSchema>

export const CollectionMovieResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CollectionMovieResource' }),
)

export type CollectionMovieResource = v.InferOutput<typeof CollectionMovieResourceSchema>

export const CollectionResourceSchema = v.pipe(
  v.partial(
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
      missingMovies: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      tags: v.nullable(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CollectionResource' }),
)

export type CollectionResource = v.InferOutput<typeof CollectionResourceSchema>

export const CollectionUpdateResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CollectionUpdateResource' }),
)

export type CollectionUpdateResource = v.InferOutput<typeof CollectionUpdateResourceSchema>

export const ColonReplacementFormatSchema = v.pipe(
  v.picklist(['delete', 'dash', 'spaceDash', 'spaceDashSpace', 'smart']),
  v.metadata({ ref: 'ColonReplacementFormat' }),
)

export type ColonReplacementFormat = v.InferOutput<typeof ColonReplacementFormatSchema>

export const CommandTriggerSchema = v.pipe(
  v.picklist(['unspecified', 'manual', 'scheduled']),
  v.metadata({ ref: 'CommandTrigger' }),
)

export type CommandTrigger = v.InferOutput<typeof CommandTriggerSchema>

export const CommandSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Command' }),
)

export type Command = v.InferOutput<typeof CommandSchema>

export const CommandPrioritySchema = v.pipe(
  v.picklist(['normal', 'high', 'low']),
  v.metadata({ ref: 'CommandPriority' }),
)

export type CommandPriority = v.InferOutput<typeof CommandPrioritySchema>

export const CommandStatusSchema = v.pipe(
  v.picklist(['queued', 'started', 'completed', 'failed', 'aborted', 'cancelled', 'orphaned']),
  v.metadata({ ref: 'CommandStatus' }),
)

export type CommandStatus = v.InferOutput<typeof CommandStatusSchema>

export const CommandResultSchema = v.pipe(
  v.picklist(['unknown', 'successful', 'unsuccessful']),
  v.metadata({ ref: 'CommandResult' }),
)

export type CommandResult = v.InferOutput<typeof CommandResultSchema>

export const CommandResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CommandResource' }),
)

export type CommandResource = v.InferOutput<typeof CommandResourceSchema>

export const CreditTypeSchema = v.pipe(
  v.picklist(['cast', 'crew']),
  v.metadata({ ref: 'CreditType' }),
)

export type CreditType = v.InferOutput<typeof CreditTypeSchema>

export const CreditResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      personName: v.nullable(v.string()),
      creditTmdbId: v.nullable(v.string()),
      personTmdbId: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'CreditResource' }),
)

export type CreditResource = v.InferOutput<typeof CreditResourceSchema>

export const CustomFilterResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      type: v.nullable(v.string()),
      label: v.nullable(v.string()),
      filters: v.nullable(v.array(v.record(v.string(), v.any()))),
    }),
  ),
  v.metadata({ ref: 'CustomFilterResource' }),
)

export type CustomFilterResource = v.InferOutput<typeof CustomFilterResourceSchema>

export const CustomFormatBulkResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      ids: v.nullable(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      includeCustomFormatWhenRenaming: v.nullable(v.boolean()),
    }),
  ),
  v.metadata({ ref: 'CustomFormatBulkResource' }),
)

export type CustomFormatBulkResource = v.InferOutput<typeof CustomFormatBulkResourceSchema>

export const DatabaseTypeSchema = v.pipe(
  v.picklist(['sqLite', 'postgreSQL']),
  v.metadata({ ref: 'DatabaseType' }),
)

export type DatabaseType = v.InferOutput<typeof DatabaseTypeSchema>

export const DelayProfileResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      enableUsenet: v.boolean(),
      enableTorrent: v.boolean(),
      preferredProtocol: DownloadProtocolSchema,
      usenetDelay: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      torrentDelay: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'DelayProfileResource' }),
)

export type DelayProfileResource = v.InferOutput<typeof DelayProfileResourceSchema>

export const DiskSpaceResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DiskSpaceResource' }),
)

export type DiskSpaceResource = v.InferOutput<typeof DiskSpaceResourceSchema>

export const DownloadClientBulkResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DownloadClientBulkResource' }),
)

export type DownloadClientBulkResource = v.InferOutput<typeof DownloadClientBulkResourceSchema>

export const DownloadClientConfigResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DownloadClientConfigResource' }),
)

export type DownloadClientConfigResource = v.InferOutput<typeof DownloadClientConfigResourceSchema>

export const ProviderMessageTypeSchema = v.pipe(
  v.picklist(['info', 'warning', 'error']),
  v.metadata({ ref: 'ProviderMessageType' }),
)

export type ProviderMessageType = v.InferOutput<typeof ProviderMessageTypeSchema>

export const ProviderMessageSchema = v.pipe(
  v.partial(v.strictObject({ message: v.nullable(v.string()), type: ProviderMessageTypeSchema })),
  v.metadata({ ref: 'ProviderMessage' }),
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

export const DownloadClientResourceSchema: v.GenericSchema<DownloadClientResourceType> = v.pipe(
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
      presets: v.nullable(v.array(v.lazy(() => DownloadClientResourceSchema))),
      enable: v.boolean(),
      protocol: DownloadProtocolSchema,
      priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      removeCompletedDownloads: v.boolean(),
      removeFailedDownloads: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'DownloadClientResource' }),
)

export type DownloadClientResource = v.InferOutput<typeof DownloadClientResourceSchema>

export const ExtraFileTypeSchema = v.pipe(
  v.picklist(['subtitle', 'metadata', 'other']),
  v.metadata({ ref: 'ExtraFileType' }),
)

export type ExtraFileType = v.InferOutput<typeof ExtraFileTypeSchema>

export const ExtraFileResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ExtraFileResource' }),
)

export type ExtraFileResource = v.InferOutput<typeof ExtraFileResourceSchema>

export const FileDateTypeSchema = v.pipe(
  v.picklist(['none', 'cinemas', 'release']),
  v.metadata({ ref: 'FileDateType' }),
)

export type FileDateType = v.InferOutput<typeof FileDateTypeSchema>

export const FileSystemEntityTypeSchema = v.pipe(
  v.picklist(['parent', 'drive', 'folder', 'file']),
  v.metadata({ ref: 'FileSystemEntityType' }),
)

export type FileSystemEntityType = v.InferOutput<typeof FileSystemEntityTypeSchema>

export const FileSystemMediaFileResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      path: v.nullable(v.string()),
      relativePath: v.nullable(v.string()),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'FileSystemMediaFileResource' }),
)

export type FileSystemMediaFileResource = v.InferOutput<typeof FileSystemMediaFileResourceSchema>

export const FileSystemModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FileSystemModel' }),
)

export type FileSystemModel = v.InferOutput<typeof FileSystemModelSchema>

export const FileSystemResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      parent: v.nullable(v.string()),
      directories: v.nullable(v.array(FileSystemModelSchema)),
      files: v.nullable(v.array(FileSystemModelSchema)),
    }),
  ),
  v.metadata({ ref: 'FileSystemResult' }),
)

export type FileSystemResult = v.InferOutput<typeof FileSystemResultSchema>

export const FileSystemTypeResourceSchema = v.pipe(
  v.partial(v.strictObject({ type: FileSystemEntityTypeSchema })),
  v.metadata({ ref: 'FileSystemTypeResource' }),
)

export type FileSystemTypeResource = v.InferOutput<typeof FileSystemTypeResourceSchema>

export const HealthCheckResultSchema = v.pipe(
  v.picklist(['ok', 'notice', 'warning', 'error']),
  v.metadata({ ref: 'HealthCheckResult' }),
)

export type HealthCheckResult = v.InferOutput<typeof HealthCheckResultSchema>

export const HealthResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      source: v.nullable(v.string()),
      type: HealthCheckResultSchema,
      message: v.nullable(v.string()),
      wikiUrl: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'HealthResource' }),
)

export type HealthResource = v.InferOutput<typeof HealthResourceSchema>

export const MovieHistoryEventTypeSchema = v.pipe(
  v.picklist([
    'unknown',
    'grabbed',
    'downloadFolderImported',
    'downloadFailed',
    'movieFileDeleted',
    'movieFolderImported',
    'movieFileRenamed',
    'downloadIgnored',
  ]),
  v.metadata({ ref: 'MovieHistoryEventType' }),
)

export type MovieHistoryEventType = v.InferOutput<typeof MovieHistoryEventTypeSchema>

export const HistoryResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'HistoryResource' }),
)

export type HistoryResource = v.InferOutput<typeof HistoryResourceSchema>

export const HistoryResourcePagingResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sortKey: v.nullable(v.string()),
      sortDirection: SortDirectionSchema,
      totalRecords: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      records: v.nullable(v.array(HistoryResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'HistoryResourcePagingResource' }),
)

export type HistoryResourcePagingResource = v.InferOutput<
  typeof HistoryResourcePagingResourceSchema
>

export const UpdateMechanismSchema = v.pipe(
  v.picklist(['builtIn', 'script', 'external', 'apt', 'docker']),
  v.metadata({ ref: 'UpdateMechanism' }),
)

export type UpdateMechanism = v.InferOutput<typeof UpdateMechanismSchema>

export const ProxyTypeSchema = v.pipe(
  v.picklist(['http', 'socks4', 'socks5']),
  v.metadata({ ref: 'ProxyType' }),
)

export type ProxyType = v.InferOutput<typeof ProxyTypeSchema>

export const HostConfigResourceSchema = v.pipe(
  v.partial(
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
      logSizeLimit: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'HostConfigResource' }),
)

export type HostConfigResource = v.InferOutput<typeof HostConfigResourceSchema>

export const ImportListBulkResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ImportListBulkResource' }),
)

export type ImportListBulkResource = v.InferOutput<typeof ImportListBulkResourceSchema>

export const ImportListConfigResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      listSyncLevel: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ImportListConfigResource' }),
)

export type ImportListConfigResource = v.InferOutput<typeof ImportListConfigResourceSchema>

export const ImportListExclusionBulkResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      ids: v.nullable(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ImportListExclusionBulkResource' }),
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
  v.pipe(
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
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        presets: v.nullable(v.array(v.lazy(() => ImportListExclusionResourceSchema))),
        tmdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        movieTitle: v.nullable(v.string()),
        movieYear: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    ),
    v.metadata({ ref: 'ImportListExclusionResource' }),
  )

export type ImportListExclusionResource = v.InferOutput<typeof ImportListExclusionResourceSchema>

export const ImportListExclusionResourcePagingResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sortKey: v.nullable(v.string()),
      sortDirection: SortDirectionSchema,
      totalRecords: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      records: v.nullable(v.array(ImportListExclusionResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'ImportListExclusionResourcePagingResource' }),
)

export type ImportListExclusionResourcePagingResource = v.InferOutput<
  typeof ImportListExclusionResourcePagingResourceSchema
>

export const MovieTranslationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MovieTranslation' }),
)

export type MovieTranslation = v.InferOutput<typeof MovieTranslationSchema>

export const MovieMetadataSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MovieMetadata' }),
)

export type MovieMetadata = v.InferOutput<typeof MovieMetadataSchema>

export const MovieCollectionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MovieCollection' }),
)

export type MovieCollection = v.InferOutput<typeof MovieCollectionSchema>

export const ImportListMoviesResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ImportListMoviesResource' }),
)

export type ImportListMoviesResource = v.InferOutput<typeof ImportListMoviesResourceSchema>

export const ImportListTypeSchema = v.pipe(
  v.picklist(['program', 'tmdb', 'trakt', 'plex', 'simkl', 'other', 'advanced']),
  v.metadata({ ref: 'ImportListType' }),
)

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

export const ImportListResourceSchema: v.GenericSchema<ImportListResourceType> = v.pipe(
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
  ),
  v.metadata({ ref: 'ImportListResource' }),
)

export type ImportListResource = v.InferOutput<typeof ImportListResourceSchema>

export const RejectionTypeSchema = v.pipe(
  v.picklist(['permanent', 'temporary']),
  v.metadata({ ref: 'RejectionType' }),
)

export type RejectionType = v.InferOutput<typeof RejectionTypeSchema>

export const ImportRejectionResourceSchema = v.pipe(
  v.partial(v.strictObject({ reason: v.nullable(v.string()), type: RejectionTypeSchema })),
  v.metadata({ ref: 'ImportRejectionResource' }),
)

export type ImportRejectionResource = v.InferOutput<typeof ImportRejectionResourceSchema>

export const IndexerBulkResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'IndexerBulkResource' }),
)

export type IndexerBulkResource = v.InferOutput<typeof IndexerBulkResourceSchema>

export const IndexerConfigResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'IndexerConfigResource' }),
)

export type IndexerConfigResource = v.InferOutput<typeof IndexerConfigResourceSchema>

export const IndexerFlagResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      nameLower: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'IndexerFlagResource' }),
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

export const IndexerResourceSchema: v.GenericSchema<IndexerResourceType> = v.pipe(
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
  ),
  v.metadata({ ref: 'IndexerResource' }),
)

export type IndexerResource = v.InferOutput<typeof IndexerResourceSchema>

export const LanguageResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      nameLower: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'LanguageResource' }),
)

export type LanguageResource = v.InferOutput<typeof LanguageResourceSchema>

export const LocalizationLanguageResourceSchema = v.pipe(
  v.partial(v.strictObject({ identifier: v.nullable(v.string()) })),
  v.metadata({ ref: 'LocalizationLanguageResource' }),
)

export type LocalizationLanguageResource = v.InferOutput<typeof LocalizationLanguageResourceSchema>

export const LogFileResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LogFileResource' }),
)

export type LogFileResource = v.InferOutput<typeof LogFileResourceSchema>

export const LogResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LogResource' }),
)

export type LogResource = v.InferOutput<typeof LogResourceSchema>

export const LogResourcePagingResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sortKey: v.nullable(v.string()),
      sortDirection: SortDirectionSchema,
      totalRecords: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      records: v.nullable(v.array(LogResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'LogResourcePagingResource' }),
)

export type LogResourcePagingResource = v.InferOutput<typeof LogResourcePagingResourceSchema>

export const ManualImportReprocessResourceSchema = v.pipe(
  v.partial(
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
      indexerFlags: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      rejections: v.nullable(v.array(ImportRejectionResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'ManualImportReprocessResource' }),
)

export type ManualImportReprocessResource = v.InferOutput<
  typeof ManualImportReprocessResourceSchema
>

export const ManualImportResourceSchema = v.pipe(
  v.partial(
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
      qualityWeight: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      downloadId: v.nullable(v.string()),
      customFormats: v.nullable(v.array(CustomFormatResourceSchema)),
      customFormatScore: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      indexerFlags: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      rejections: v.nullable(v.array(ImportRejectionResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'ManualImportResource' }),
)

export type ManualImportResource = v.InferOutput<typeof ManualImportResourceSchema>

export const ProperDownloadTypesSchema = v.pipe(
  v.picklist(['preferAndUpgrade', 'doNotUpgrade', 'doNotPrefer']),
  v.metadata({ ref: 'ProperDownloadTypes' }),
)

export type ProperDownloadTypes = v.InferOutput<typeof ProperDownloadTypesSchema>

export const RescanAfterRefreshTypeSchema = v.pipe(
  v.picklist(['always', 'afterManual', 'never']),
  v.metadata({ ref: 'RescanAfterRefreshType' }),
)

export type RescanAfterRefreshType = v.InferOutput<typeof RescanAfterRefreshTypeSchema>

export const MediaManagementConfigResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MediaManagementConfigResource' }),
)

export type MediaManagementConfigResource = v.InferOutput<
  typeof MediaManagementConfigResourceSchema
>

export const TMDbCountryCodeSchema = v.pipe(
  v.picklist(['au', 'br', 'ca', 'fr', 'de', 'gb', 'in', 'ie', 'it', 'nz', 'ro', 'es', 'us']),
  v.metadata({ ref: 'TMDbCountryCode' }),
)

export type TMDbCountryCode = v.InferOutput<typeof TMDbCountryCodeSchema>

export const MetadataConfigResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      certificationCountry: TMDbCountryCodeSchema,
    }),
  ),
  v.metadata({ ref: 'MetadataConfigResource' }),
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

export const MetadataResourceSchema: v.GenericSchema<MetadataResourceType> = v.pipe(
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
      presets: v.nullable(v.array(v.lazy(() => MetadataResourceSchema))),
      enable: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'MetadataResource' }),
)

export type MetadataResource = v.InferOutput<typeof MetadataResourceSchema>

export const MovieEditorResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MovieEditorResource' }),
)

export type MovieEditorResource = v.InferOutput<typeof MovieEditorResourceSchema>

export const MovieFileListResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MovieFileListResource' }),
)

export type MovieFileListResource = v.InferOutput<typeof MovieFileListResourceSchema>

export const MovieFolderResourceSchema = v.pipe(
  v.partial(v.strictObject({ folder: v.nullable(v.string()) })),
  v.metadata({ ref: 'MovieFolderResource' }),
)

export type MovieFolderResource = v.InferOutput<typeof MovieFolderResourceSchema>

export const MovieResourcePagingResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sortKey: v.nullable(v.string()),
      sortDirection: SortDirectionSchema,
      totalRecords: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      records: v.nullable(v.array(MovieResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'MovieResourcePagingResource' }),
)

export type MovieResourcePagingResource = v.InferOutput<typeof MovieResourcePagingResourceSchema>

export const MovieRuntimeFormatTypeSchema = v.pipe(
  v.picklist(['hoursMinutes', 'minutes']),
  v.metadata({ ref: 'MovieRuntimeFormatType' }),
)

export type MovieRuntimeFormatType = v.InferOutput<typeof MovieRuntimeFormatTypeSchema>

export const NamingConfigResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      renameMovies: v.boolean(),
      replaceIllegalCharacters: v.boolean(),
      colonReplacementFormat: ColonReplacementFormatSchema,
      standardMovieFormat: v.nullable(v.string()),
      movieFolderFormat: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'NamingConfigResource' }),
)

export type NamingConfigResource = v.InferOutput<typeof NamingConfigResourceSchema>

export const NamingExampleResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      movieExample: v.nullable(v.string()),
      movieFolderExample: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'NamingExampleResource' }),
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

export const NotificationResourceSchema: v.GenericSchema<NotificationResourceType> = v.pipe(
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
  ),
  v.metadata({ ref: 'NotificationResource' }),
)

export type NotificationResource = v.InferOutput<typeof NotificationResourceSchema>

export const ParsedMovieInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ParsedMovieInfo' }),
)

export type ParsedMovieInfo = v.InferOutput<typeof ParsedMovieInfoSchema>

export const ParseResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ParseResource' }),
)

export type ParseResource = v.InferOutput<typeof ParseResourceSchema>

export const PingResourceSchema = v.pipe(
  v.partial(v.strictObject({ status: v.nullable(v.string()) })),
  v.metadata({ ref: 'PingResource' }),
)

export type PingResource = v.InferOutput<typeof PingResourceSchema>

export const ProblemDetailsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ProblemDetails' }),
)

export type ProblemDetails = v.InferOutput<typeof ProblemDetailsSchema>

export const ProfileFormatItemResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      format: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      score: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ProfileFormatItemResource' }),
)

export type ProfileFormatItemResource = v.InferOutput<typeof ProfileFormatItemResourceSchema>

export const SeveritySchema = v.pipe(
  v.picklist(['error', 'warning', 'info']),
  v.metadata({ ref: 'Severity' }),
)

export type Severity = v.InferOutput<typeof SeveritySchema>

export const ValidationFailureSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ValidationFailure' }),
)

export type ValidationFailure = v.InferOutput<typeof ValidationFailureSchema>

export const ProviderTestAllResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      isValid: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      validationFailures: v.nullable(v.array(ValidationFailureSchema)),
    }),
  ),
  v.metadata({ ref: 'ProviderTestAllResult' }),
)

export type ProviderTestAllResult = v.InferOutput<typeof ProviderTestAllResultSchema>

export const QualityDefinitionLimitsResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      min: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      max: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'QualityDefinitionLimitsResource' }),
)

export type QualityDefinitionLimitsResource = v.InferOutput<
  typeof QualityDefinitionLimitsResourceSchema
>

export const QualityDefinitionResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      quality: QualitySchema,
      title: v.nullable(v.string()),
      weight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      minSize: v.nullable(v.number()),
      maxSize: v.nullable(v.number()),
      preferredSize: v.nullable(v.number()),
    }),
  ),
  v.metadata({ ref: 'QualityDefinitionResource' }),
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
  v.pipe(
    v.partial(
      v.strictObject({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        name: v.nullable(v.string()),
        quality: QualitySchema,
        items: v.nullable(v.array(v.lazy(() => QualityProfileQualityItemResourceSchema))),
        allowed: v.boolean(),
      }),
    ),
    v.metadata({ ref: 'QualityProfileQualityItemResource' }),
  )

export type QualityProfileQualityItemResource = v.InferOutput<
  typeof QualityProfileQualityItemResourceSchema
>

export const QualityProfileResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'QualityProfileResource' }),
)

export type QualityProfileResource = v.InferOutput<typeof QualityProfileResourceSchema>

export const QueueBulkResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      ids: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
    }),
  ),
  v.metadata({ ref: 'QueueBulkResource' }),
)

export type QueueBulkResource = v.InferOutput<typeof QueueBulkResourceSchema>

export const QueueStatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'QueueStatus' }),
)

export type QueueStatus = v.InferOutput<typeof QueueStatusSchema>

export const TrackedDownloadStatusSchema = v.pipe(
  v.picklist(['ok', 'warning', 'error']),
  v.metadata({ ref: 'TrackedDownloadStatus' }),
)

export type TrackedDownloadStatus = v.InferOutput<typeof TrackedDownloadStatusSchema>

export const TrackedDownloadStateSchema = v.pipe(
  v.picklist([
    'downloading',
    'importBlocked',
    'importPending',
    'importing',
    'imported',
    'failedPending',
    'failed',
    'ignored',
  ]),
  v.metadata({ ref: 'TrackedDownloadState' }),
)

export type TrackedDownloadState = v.InferOutput<typeof TrackedDownloadStateSchema>

export const TrackedDownloadStatusMessageSchema = v.pipe(
  v.partial(
    v.strictObject({ title: v.nullable(v.string()), messages: v.nullable(v.array(v.string())) }),
  ),
  v.metadata({ ref: 'TrackedDownloadStatusMessage' }),
)

export type TrackedDownloadStatusMessage = v.InferOutput<typeof TrackedDownloadStatusMessageSchema>

export const QueueResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'QueueResource' }),
)

export type QueueResource = v.InferOutput<typeof QueueResourceSchema>

export const QueueResourcePagingResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sortKey: v.nullable(v.string()),
      sortDirection: SortDirectionSchema,
      totalRecords: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      records: v.nullable(v.array(QueueResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'QueueResourcePagingResource' }),
)

export type QueueResourcePagingResource = v.InferOutput<typeof QueueResourcePagingResourceSchema>

export const QueueStatusResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      unknownCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      errors: v.boolean(),
      warnings: v.boolean(),
      unknownErrors: v.boolean(),
      unknownWarnings: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'QueueStatusResource' }),
)

export type QueueStatusResource = v.InferOutput<typeof QueueStatusResourceSchema>

export const ReleaseHistoryResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ReleaseHistoryResource' }),
)

export type ReleaseHistoryResource = v.InferOutput<typeof ReleaseHistoryResourceSchema>

export const ReleaseProfileResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ReleaseProfileResource' }),
)

export type ReleaseProfileResource = v.InferOutput<typeof ReleaseProfileResourceSchema>

export const ReleaseResourceSchema = v.pipe(
  v.partial(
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
      qualityWeight: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
      releaseWeight: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'ReleaseResource' }),
)

export type ReleaseResource = v.InferOutput<typeof ReleaseResourceSchema>

export const RemotePathMappingResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      host: v.nullable(v.string()),
      remotePath: v.nullable(v.string()),
      localPath: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'RemotePathMappingResource' }),
)

export type RemotePathMappingResource = v.InferOutput<typeof RemotePathMappingResourceSchema>

export const RenameMovieResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      movieId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      movieFileId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      existingPath: v.nullable(v.string()),
      newPath: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'RenameMovieResource' }),
)

export type RenameMovieResource = v.InferOutput<typeof RenameMovieResourceSchema>

export const UnmappedFolderSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.nullable(v.string()),
      path: v.nullable(v.string()),
      relativePath: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'UnmappedFolder' }),
)

export type UnmappedFolder = v.InferOutput<typeof UnmappedFolderSchema>

export const RootFolderResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RootFolderResource' }),
)

export type RootFolderResource = v.InferOutput<typeof RootFolderResourceSchema>

export const RuntimeModeSchema = v.pipe(
  v.picklist(['console', 'service', 'tray']),
  v.metadata({ ref: 'RuntimeMode' }),
)

export type RuntimeMode = v.InferOutput<typeof RuntimeModeSchema>

export const SystemResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SystemResource' }),
)

export type SystemResource = v.InferOutput<typeof SystemResourceSchema>

export const SystemRestartResourceSchema = v.pipe(
  v.partial(v.strictObject({ restarting: v.boolean() })),
  v.metadata({ ref: 'SystemRestartResource' }),
)

export type SystemRestartResource = v.InferOutput<typeof SystemRestartResourceSchema>

export const SystemShutdownResourceSchema = v.pipe(
  v.partial(v.strictObject({ shuttingDown: v.boolean() })),
  v.metadata({ ref: 'SystemShutdownResource' }),
)

export type SystemShutdownResource = v.InferOutput<typeof SystemShutdownResourceSchema>

export const TagDetailsResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TagDetailsResource' }),
)

export type TagDetailsResource = v.InferOutput<typeof TagDetailsResourceSchema>

export const TagResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      label: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'TagResource' }),
)

export type TagResource = v.InferOutput<typeof TagResourceSchema>

export const TaskResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TaskResource' }),
)

export type TaskResource = v.InferOutput<typeof TaskResourceSchema>

export const UiConfigResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UiConfigResource' }),
)

export type UiConfigResource = v.InferOutput<typeof UiConfigResourceSchema>

export const UpdateChangesSchema = v.pipe(
  v.partial(
    v.strictObject({
      new: v.nullable(v.array(v.string())),
      fixed: v.nullable(v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'UpdateChanges' }),
)

export type UpdateChanges = v.InferOutput<typeof UpdateChangesSchema>

export const UpdateResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateResource' }),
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
