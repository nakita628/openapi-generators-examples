import * as v from 'valibot'

export const MonitorTypesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'MonitorTypes' }),
)

export type MonitorTypes = v.InferOutput<typeof MonitorTypesSchema>

export const AddSeriesOptionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      ignoreEpisodesWithFiles: v.boolean(),
      ignoreEpisodesWithoutFiles: v.boolean(),
      monitor: MonitorTypesSchema,
      searchForMissingEpisodes: v.boolean(),
      searchForCutoffUnmetEpisodes: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'AddSeriesOptions' }),
)

export type AddSeriesOptions = v.InferOutput<typeof AddSeriesOptionsSchema>

export const AlternateTitleResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      title: v.nullable(v.string()),
      seasonNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      sceneSeasonNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      sceneOrigin: v.nullable(v.string()),
      comment: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AlternateTitleResource' }),
)

export type AlternateTitleResource = v.InferOutput<typeof AlternateTitleResourceSchema>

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
    'television',
    'televisionRaw',
    'web',
    'webRip',
    'dvd',
    'bluray',
    'blurayRaw',
  ]),
  v.metadata({ ref: 'QualitySource' }),
)

export type QualitySource = v.InferOutput<typeof QualitySourceSchema>

export const QualitySchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      source: QualitySourceSchema,
      resolution: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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

export const SeriesStatusTypeSchema = v.pipe(
  v.picklist(['continuing', 'ended', 'upcoming', 'deleted']),
  v.metadata({ ref: 'SeriesStatusType' }),
)

export type SeriesStatusType = v.InferOutput<typeof SeriesStatusTypeSchema>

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

export const SeasonStatisticsResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      nextAiring: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      previousAiring: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      episodeFileCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      episodeCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      totalEpisodeCount: v.pipe(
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
      percentOfEpisodes: v.pipe(v.number(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'SeasonStatisticsResource' }),
)

export type SeasonStatisticsResource = v.InferOutput<typeof SeasonStatisticsResourceSchema>

export const SeasonResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      seasonNumber: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      monitored: v.boolean(),
      title: v.nullable(v.string()),
      statistics: SeasonStatisticsResourceSchema,
      images: v.nullable(v.array(MediaCoverSchema)),
    }),
  ),
  v.metadata({ ref: 'SeasonResource' }),
)

export type SeasonResource = v.InferOutput<typeof SeasonResourceSchema>

export const SeasonTypeResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.nullable(v.string()),
      type: v.nullable(v.string()),
      seasonNumbers: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      episodeCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'SeasonTypeResource' }),
)

export type SeasonTypeResource = v.InferOutput<typeof SeasonTypeResourceSchema>

export const SeriesTranslationResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      language: LanguageSchema,
      title: v.nullable(v.string()),
      overview: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SeriesTranslationResource' }),
)

export type SeriesTranslationResource = v.InferOutput<typeof SeriesTranslationResourceSchema>

export const NewItemMonitorTypesSchema = v.pipe(
  v.picklist(['all', 'none']),
  v.metadata({ ref: 'NewItemMonitorTypes' }),
)

export type NewItemMonitorTypes = v.InferOutput<typeof NewItemMonitorTypesSchema>

export const SeriesTypesSchema = v.pipe(
  v.picklist(['standard', 'daily', 'anime']),
  v.metadata({ ref: 'SeriesTypes' }),
)

export type SeriesTypes = v.InferOutput<typeof SeriesTypesSchema>

export const SeriesFolderResourceSchema = v.pipe(
  v.partial(v.strictObject({ language: LanguageSchema, folder: v.nullable(v.string()) })),
  v.metadata({ ref: 'SeriesFolderResource' }),
)

export type SeriesFolderResource = v.InferOutput<typeof SeriesFolderResourceSchema>

export const RatingsSchema = v.pipe(
  v.partial(
    v.strictObject({
      votes: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      value: v.number(),
    }),
  ),
  v.metadata({ ref: 'Ratings' }),
)

export type Ratings = v.InferOutput<typeof RatingsSchema>

export const SeriesStatisticsResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      seasonCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      episodeFileCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      episodeCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      totalEpisodeCount: v.pipe(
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
      percentOfEpisodes: v.pipe(v.number(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'SeriesStatisticsResource' }),
)

export type SeriesStatisticsResource = v.InferOutput<typeof SeriesStatisticsResourceSchema>

export const SeriesResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      title: v.nullable(v.string()),
      alternateTitles: v.nullable(v.array(AlternateTitleResourceSchema)),
      sortTitle: v.nullable(v.string()),
      status: SeriesStatusTypeSchema,
      ended: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      profileName: v.nullable(v.string()),
      overview: v.nullable(v.string()),
      nextAiring: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      previousAiring: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      network: v.nullable(v.string()),
      airTime: v.nullable(v.string()),
      images: v.nullable(v.array(MediaCoverSchema)),
      language: LanguageSchema,
      originalLanguage: LanguageSchema,
      remotePoster: v.nullable(v.string()),
      seasonType: v.nullable(v.string()),
      seasons: v.nullable(v.array(SeasonResourceSchema)),
      seasonTypes: v.nullable(v.array(SeasonTypeResourceSchema)),
      translations: v.nullable(v.array(SeriesTranslationResourceSchema)),
      year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      path: v.nullable(v.string()),
      pendingPath: v.nullable(v.string()),
      qualityProfileId: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      seasonFolder: v.boolean(),
      monitored: v.boolean(),
      monitorNewItems: NewItemMonitorTypesSchema,
      useSceneNumbering: v.boolean(),
      runtime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      tvdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      tvRageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      tvMazeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      tmdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      firstAired: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      lastAired: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      seriesType: SeriesTypesSchema,
      cleanTitle: v.nullable(v.string()),
      originalTitle: v.nullable(v.string()),
      cleanOriginalTitle: v.nullable(v.string()),
      imdbId: v.nullable(v.string()),
      titleSlug: v.nullable(v.string()),
      rootFolderPath: v.nullable(v.string()),
      folder: v.nullable(v.string()),
      folders: v.nullable(v.array(SeriesFolderResourceSchema)),
      certification: v.nullable(v.string()),
      genres: v.nullable(v.array(v.string())),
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
      addOptions: AddSeriesOptionsSchema,
      ratings: RatingsSchema,
      statistics: SeriesStatisticsResourceSchema,
      episodesChanged: v.nullable(v.boolean()),
      languageProfileId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ deprecated: true, readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'SeriesResource' }),
)

export type SeriesResource = v.InferOutput<typeof SeriesResourceSchema>

export const BlocklistResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      episodeIds: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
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
      series: SeriesResourceSchema,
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

export const CertificateValidationTypeSchema = v.pipe(
  v.picklist(['enabled', 'disabledForLocalAddresses', 'disabled']),
  v.metadata({ ref: 'CertificateValidationType' }),
)

export type CertificateValidationType = v.InferOutput<typeof CertificateValidationTypeSchema>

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
  v.picklist(['unknown', 'successful', 'unsuccessful', 'indeterminate']),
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

export const EpisodeFileListResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      episodeFileIds: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      languages: v.nullable(v.array(LanguageSchema)),
      quality: QualityModelSchema,
      sceneName: v.nullable(v.string()),
      releaseGroup: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'EpisodeFileListResource' }),
)

export type EpisodeFileListResource = v.InferOutput<typeof EpisodeFileListResourceSchema>

export const ReleaseTypeSchema = v.pipe(
  v.picklist(['unknown', 'singleEpisode', 'multiEpisode', 'seasonPack', 'multiSeasonPack']),
  v.metadata({ ref: 'ReleaseType' }),
)

export type ReleaseType = v.InferOutput<typeof ReleaseTypeSchema>

export const MediaInfoResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      audioBitrate: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      audioChannels: v.number(),
      audioCodec: v.nullable(v.string()),
      audioLanguages: v.nullable(v.string()),
      audioStreamCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
      subtitles: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'MediaInfoResource' }),
)

export type MediaInfoResource = v.InferOutput<typeof MediaInfoResourceSchema>

export const EpisodeFileResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      seasonNumber: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
      languages: v.nullable(v.array(LanguageSchema)),
      quality: QualityModelSchema,
      customFormats: v.nullable(v.array(CustomFormatResourceSchema)),
      customFormatScore: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      indexerFlags: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      releaseType: ReleaseTypeSchema,
      mediaInfo: MediaInfoResourceSchema,
      qualityCutoffNotMet: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'EpisodeFileResource' }),
)

export type EpisodeFileResource = v.InferOutput<typeof EpisodeFileResourceSchema>

export const EpisodeHistoryEventTypeSchema = v.pipe(
  v.picklist([
    'unknown',
    'grabbed',
    'seriesFolderImported',
    'downloadFolderImported',
    'downloadFailed',
    'episodeFileDeleted',
    'episodeFileRenamed',
    'downloadIgnored',
  ]),
  v.metadata({ ref: 'EpisodeHistoryEventType' }),
)

export type EpisodeHistoryEventType = v.InferOutput<typeof EpisodeHistoryEventTypeSchema>

export const EpisodeResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      tvdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      episodeFileId: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      seasonNumber: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      episodeNumber: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      title: v.nullable(v.string()),
      airDate: v.nullable(v.string()),
      airDateUtc: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      lastSearchTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      runtime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      finaleType: v.nullable(v.string()),
      overview: v.nullable(v.string()),
      episodeFile: EpisodeFileResourceSchema,
      hasFile: v.boolean(),
      monitored: v.boolean(),
      absoluteEpisodeNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      sceneAbsoluteEpisodeNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      sceneEpisodeNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      sceneSeasonNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      unverifiedSceneNumbering: v.boolean(),
      series: SeriesResourceSchema,
      images: v.nullable(v.array(MediaCoverSchema)),
    }),
  ),
  v.metadata({ ref: 'EpisodeResource' }),
)

export type EpisodeResource = v.InferOutput<typeof EpisodeResourceSchema>

export const EpisodeResourcePagingResourceSchema = v.pipe(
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
      records: v.nullable(v.array(EpisodeResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'EpisodeResourcePagingResource' }),
)

export type EpisodeResourcePagingResource = v.InferOutput<
  typeof EpisodeResourcePagingResourceSchema
>

export const EpisodeTitleRequiredTypeSchema = v.pipe(
  v.picklist(['always', 'bulkSeasonReleases', 'never']),
  v.metadata({ ref: 'EpisodeTitleRequiredType' }),
)

export type EpisodeTitleRequiredType = v.InferOutput<typeof EpisodeTitleRequiredTypeSchema>

export const EpisodesMonitoredResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      episodeIds: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      monitored: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'EpisodesMonitoredResource' }),
)

export type EpisodesMonitoredResource = v.InferOutput<typeof EpisodesMonitoredResourceSchema>

export const FileDateTypeSchema = v.pipe(
  v.picklist(['none', 'localAirDate', 'utcAirDate']),
  v.metadata({ ref: 'FileDateType' }),
)

export type FileDateType = v.InferOutput<typeof FileDateTypeSchema>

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

export const HistoryResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      episodeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
      eventType: EpisodeHistoryEventTypeSchema,
      data: v.nullable(v.record(v.string(), v.nullable(v.string()))),
      episode: EpisodeResourceSchema,
      series: SeriesResourceSchema,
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

export const TagExistingTypeSchema = v.pipe(
  v.picklist(['none', 'add', 'sync']),
  v.metadata({ ref: 'TagExistingType' }),
)

export type TagExistingType = v.InferOutput<typeof TagExistingTypeSchema>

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
      enableAutomaticAdd: v.nullable(v.boolean()),
      rootFolderPath: v.nullable(v.string()),
      qualityProfileId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      tagExisting: TagExistingTypeSchema,
    }),
  ),
  v.metadata({ ref: 'ImportListBulkResource' }),
)

export type ImportListBulkResource = v.InferOutput<typeof ImportListBulkResourceSchema>

export const ListSyncLevelTypeSchema = v.pipe(
  v.picklist(['disabled', 'logOnly', 'keepAndUnmonitor', 'keepAndTag']),
  v.metadata({ ref: 'ListSyncLevelType' }),
)

export type ListSyncLevelType = v.InferOutput<typeof ListSyncLevelTypeSchema>

export const ImportListConfigResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      listSyncLevel: ListSyncLevelTypeSchema,
      listSyncTag: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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

export const ImportListExclusionResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      tvdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      title: v.nullable(v.string()),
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

export const ImportListTypeSchema = v.pipe(
  v.picklist(['program', 'plex', 'trakt', 'simkl', 'tmdb', 'other', 'advanced']),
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
  enableAutomaticAdd?: boolean | undefined
  searchForMissingEpisodes?: boolean | undefined
  shouldMonitor?: v.InferOutput<typeof MonitorTypesSchema> | undefined
  monitorNewItems?: v.InferOutput<typeof NewItemMonitorTypesSchema> | undefined
  rootFolderPath?: (string | null) | undefined
  qualityProfileId?: number | undefined
  seriesType?: v.InferOutput<typeof SeriesTypesSchema> | undefined
  language?: v.InferOutput<typeof LanguageSchema> | undefined
  seasonFolder?: boolean | undefined
  listType?: v.InferOutput<typeof ImportListTypeSchema> | undefined
  listOrder?: number | undefined
  minRefreshInterval?: string | undefined
  tagExisting?: v.InferOutput<typeof TagExistingTypeSchema> | undefined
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
      enableAutomaticAdd: v.boolean(),
      searchForMissingEpisodes: v.boolean(),
      shouldMonitor: MonitorTypesSchema,
      monitorNewItems: NewItemMonitorTypesSchema,
      rootFolderPath: v.nullable(v.string()),
      qualityProfileId: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      seriesType: SeriesTypesSchema,
      language: LanguageSchema,
      seasonFolder: v.boolean(),
      listType: ImportListTypeSchema,
      listOrder: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      minRefreshInterval: v.string(),
      tagExisting: TagExistingTypeSchema,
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
      seasonSearchMaximumSingleEpisodeAge: v.nullable(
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
      retention: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      maximumSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      rssSyncInterval: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  seasonSearchMaximumSingleEpisodeAge?: number | undefined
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
      seasonSearchMaximumSingleEpisodeAge: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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

export const LanguageProfileItemResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      language: LanguageSchema,
      allowed: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'LanguageProfileItemResource' }),
)

export type LanguageProfileItemResource = v.InferOutput<typeof LanguageProfileItemResourceSchema>

export const LanguageProfileResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      upgradeAllowed: v.boolean(),
      cutoff: LanguageSchema,
      languages: v.nullable(v.array(LanguageProfileItemResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'LanguageProfileResource' }),
)

export type LanguageProfileResource = v.InferOutput<typeof LanguageProfileResourceSchema>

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

export const LocalizationResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      strings: v.nullable(v.record(v.string(), v.nullable(v.string()))),
    }),
  ),
  v.metadata({ ref: 'LocalizationResource' }),
)

export type LocalizationResource = v.InferOutput<typeof LocalizationResourceSchema>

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
      seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      seasonNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      episodes: v.nullable(v.array(EpisodeResourceSchema)),
      episodeIds: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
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
      releaseType: ReleaseTypeSchema,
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
      series: SeriesResourceSchema,
      seasonNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      episodes: v.nullable(v.array(EpisodeResourceSchema)),
      episodeFileId: v.nullable(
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
      releaseType: ReleaseTypeSchema,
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

export const SeasonPackUpgradeTypeSchema = v.pipe(
  v.picklist(['all', 'threshold', 'any']),
  v.metadata({ ref: 'SeasonPackUpgradeType' }),
)

export type SeasonPackUpgradeType = v.InferOutput<typeof SeasonPackUpgradeTypeSchema>

export const MediaManagementConfigResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      autoUnmonitorPreviouslyDownloadedEpisodes: v.boolean(),
      recycleBin: v.nullable(v.string()),
      recycleBinCleanupDays: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      downloadPropersAndRepacks: ProperDownloadTypesSchema,
      createEmptySeriesFolders: v.boolean(),
      deleteEmptyFolders: v.boolean(),
      fileDate: FileDateTypeSchema,
      rescanAfterRefresh: RescanAfterRefreshTypeSchema,
      setPermissionsLinux: v.boolean(),
      chmodFolder: v.nullable(v.string()),
      chownGroup: v.nullable(v.string()),
      episodeTitleRequired: EpisodeTitleRequiredTypeSchema,
      skipFreeSpaceCheckWhenGrabbing: v.boolean(),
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
      userRejectedExtensions: v.nullable(v.string()),
      seasonPackUpgrade: SeasonPackUpgradeTypeSchema,
      seasonPackUpgradeThreshold: v.number(),
    }),
  ),
  v.metadata({ ref: 'MediaManagementConfigResource' }),
)

export type MediaManagementConfigResource = v.InferOutput<
  typeof MediaManagementConfigResourceSchema
>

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

export const MonitoringOptionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      ignoreEpisodesWithFiles: v.boolean(),
      ignoreEpisodesWithoutFiles: v.boolean(),
      monitor: MonitorTypesSchema,
    }),
  ),
  v.metadata({ ref: 'MonitoringOptions' }),
)

export type MonitoringOptions = v.InferOutput<typeof MonitoringOptionsSchema>

export const NamingConfigResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      renameEpisodes: v.boolean(),
      replaceIllegalCharacters: v.boolean(),
      colonReplacementFormat: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      customColonReplacementFormat: v.nullable(v.string()),
      multiEpisodeStyle: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      standardEpisodeFormat: v.nullable(v.string()),
      dailyEpisodeFormat: v.nullable(v.string()),
      animeEpisodeFormat: v.nullable(v.string()),
      seriesFolderFormat: v.nullable(v.string()),
      seasonFolderFormat: v.nullable(v.string()),
      specialsFolderFormat: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'NamingConfigResource' }),
)

export type NamingConfigResource = v.InferOutput<typeof NamingConfigResourceSchema>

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
  onImportComplete?: boolean | undefined
  onRename?: boolean | undefined
  onSeriesAdd?: boolean | undefined
  onSeriesDelete?: boolean | undefined
  onEpisodeFileDelete?: boolean | undefined
  onEpisodeFileDeleteForUpgrade?: boolean | undefined
  onHealthIssue?: boolean | undefined
  includeHealthWarnings?: boolean | undefined
  onHealthRestored?: boolean | undefined
  onApplicationUpdate?: boolean | undefined
  onManualInteractionRequired?: boolean | undefined
  supportsOnGrab?: boolean | undefined
  supportsOnDownload?: boolean | undefined
  supportsOnUpgrade?: boolean | undefined
  supportsOnImportComplete?: boolean | undefined
  supportsOnRename?: boolean | undefined
  supportsOnSeriesAdd?: boolean | undefined
  supportsOnSeriesDelete?: boolean | undefined
  supportsOnEpisodeFileDelete?: boolean | undefined
  supportsOnEpisodeFileDeleteForUpgrade?: boolean | undefined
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
      onImportComplete: v.boolean(),
      onRename: v.boolean(),
      onSeriesAdd: v.boolean(),
      onSeriesDelete: v.boolean(),
      onEpisodeFileDelete: v.boolean(),
      onEpisodeFileDeleteForUpgrade: v.boolean(),
      onHealthIssue: v.boolean(),
      includeHealthWarnings: v.boolean(),
      onHealthRestored: v.boolean(),
      onApplicationUpdate: v.boolean(),
      onManualInteractionRequired: v.boolean(),
      supportsOnGrab: v.boolean(),
      supportsOnDownload: v.boolean(),
      supportsOnUpgrade: v.boolean(),
      supportsOnImportComplete: v.boolean(),
      supportsOnRename: v.boolean(),
      supportsOnSeriesAdd: v.boolean(),
      supportsOnSeriesDelete: v.boolean(),
      supportsOnEpisodeFileDelete: v.boolean(),
      supportsOnEpisodeFileDeleteForUpgrade: v.boolean(),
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

export const SeriesTitleInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      title: v.nullable(v.string()),
      titleWithoutYear: v.nullable(v.string()),
      year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      allTitles: v.nullable(v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'SeriesTitleInfo' }),
)

export type SeriesTitleInfo = v.InferOutput<typeof SeriesTitleInfoSchema>

export const ParsedEpisodeInfoResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      releaseTitle: v.nullable(v.string()),
      seriesTitle: v.nullable(v.string()),
      seriesTitleInfo: SeriesTitleInfoSchema,
      quality: QualityModelSchema,
      seasonNumbers: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      seasonNumber: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      episodeNumbers: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      absoluteEpisodeNumbers: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      specialAbsoluteEpisodeNumbers: v.nullable(v.array(v.number())),
      airDate: v.nullable(v.string()),
      languages: v.nullable(v.array(LanguageSchema)),
      fullSeason: v.boolean(),
      isPartialSeason: v.boolean(),
      isMultiSeason: v.boolean(),
      isSeasonExtra: v.boolean(),
      isSplitEpisode: v.boolean(),
      isMiniSeries: v.boolean(),
      special: v.boolean(),
      releaseGroup: v.nullable(v.string()),
      releaseHash: v.nullable(v.string()),
      seasonPart: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      releaseTokens: v.nullable(v.string()),
      dailyPart: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      isDaily: v.boolean(),
      isAbsoluteNumbering: v.boolean(),
      isPossibleSpecialEpisode: v.boolean(),
      isPossibleSceneSeasonSpecial: v.boolean(),
      releaseType: ReleaseTypeSchema,
    }),
  ),
  v.metadata({ ref: 'ParsedEpisodeInfoResource' }),
)

export type ParsedEpisodeInfoResource = v.InferOutput<typeof ParsedEpisodeInfoResourceSchema>

export const ParseResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      title: v.nullable(v.string()),
      parsedEpisodeInfo: ParsedEpisodeInfoResourceSchema,
      series: SeriesResourceSchema,
      episodes: v.nullable(v.array(EpisodeResourceSchema)),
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
  minSize?: (number | null) | undefined
  maxSize?: (number | null) | undefined
  preferredSize?: (number | null) | undefined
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
        minSize: v.nullable(v.number()),
        maxSize: v.nullable(v.number()),
        preferredSize: v.nullable(v.number()),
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
      seriesId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      episodeId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      seasonNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      series: SeriesResourceSchema,
      episode: EpisodeResourceSchema,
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
      episodeHasFile: v.boolean(),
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

export const ReleaseEpisodeResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      seasonNumber: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      episodeNumber: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      absoluteEpisodeNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      title: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ReleaseEpisodeResource' }),
)

export type ReleaseEpisodeResource = v.InferOutput<typeof ReleaseEpisodeResourceSchema>

export const ReleaseProfileResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      enabled: v.boolean(),
      required: v.any(),
      ignored: v.any(),
      airDateRestriction: v.boolean(),
      airDateGracePeriod: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      allowSeasonPackWithoutAllEpisodesAired: v.boolean(),
      indexerId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      tags: v.nullable(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      excludedTags: v.nullable(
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
      fullSeason: v.boolean(),
      sceneSource: v.boolean(),
      seasonNumber: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      seasonNumbers: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      languages: v.nullable(v.array(LanguageSchema)),
      languageWeight: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      airDate: v.nullable(v.string()),
      seriesTitle: v.nullable(v.string()),
      episodeNumbers: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      absoluteEpisodeNumbers: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      mappedSeasonNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      mappedEpisodeNumbers: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      mappedAbsoluteEpisodeNumbers: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      mappedSeriesId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      mappedEpisodeInfo: v.nullable(v.array(ReleaseEpisodeResourceSchema)),
      approved: v.boolean(),
      temporarilyRejected: v.boolean(),
      rejected: v.boolean(),
      tvdbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      tvRageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      imdbId: v.nullable(v.string()),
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
      episodeRequested: v.boolean(),
      downloadAllowed: v.boolean(),
      releaseWeight: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      customFormats: v.nullable(v.array(CustomFormatResourceSchema)),
      customFormatScore: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sceneMapping: AlternateTitleResourceSchema,
      magnetUrl: v.nullable(v.string()),
      infoHash: v.nullable(v.string()),
      seeders: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      leechers: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      protocol: DownloadProtocolSchema,
      indexerFlags: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      isDaily: v.boolean(),
      isAbsoluteNumbering: v.boolean(),
      isPossibleSpecialEpisode: v.boolean(),
      special: v.boolean(),
      seriesId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      episodeId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      episodeIds: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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

export const RenameEpisodeResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      seasonNumber: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      episodeNumbers: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      episodeFileId: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      existingPath: v.nullable(v.string()),
      newPath: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'RenameEpisodeResource' }),
)

export type RenameEpisodeResource = v.InferOutput<typeof RenameEpisodeResourceSchema>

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
      totalSpace: v.nullable(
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

export const SeasonPassSeriesResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      monitored: v.nullable(v.boolean()),
      seasons: v.nullable(v.array(SeasonResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'SeasonPassSeriesResource' }),
)

export type SeasonPassSeriesResource = v.InferOutput<typeof SeasonPassSeriesResourceSchema>

export const SeasonPassResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      series: v.nullable(v.array(SeasonPassSeriesResourceSchema)),
      monitoringOptions: MonitoringOptionsSchema,
    }),
  ),
  v.metadata({ ref: 'SeasonPassResource' }),
)

export type SeasonPassResource = v.InferOutput<typeof SeasonPassResourceSchema>

export const SeriesEditorResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      seriesIds: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      monitored: v.nullable(v.boolean()),
      monitorNewItems: NewItemMonitorTypesSchema,
      qualityProfileId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      language: LanguageSchema,
      seriesType: SeriesTypesSchema,
      seasonFolder: v.nullable(v.boolean()),
      rootFolderPath: v.nullable(v.string()),
      tags: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      applyTags: ApplyTagsSchema,
      moveFiles: v.boolean(),
      deleteFiles: v.boolean(),
      addImportListExclusion: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'SeriesEditorResource' }),
)

export type SeriesEditorResource = v.InferOutput<typeof SeriesEditorResourceSchema>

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
      authentication: AuthenticationTypeSchema,
      sqliteVersion: v.nullable(v.string()),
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
      databaseVersion: v.nullable(v.string()),
      databaseType: DatabaseTypeSchema,
    }),
  ),
  v.metadata({ ref: 'SystemResource' }),
)

export type SystemResource = v.InferOutput<typeof SystemResourceSchema>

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
      restrictionIds: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      excludedReleaseProfileIds: v.nullable(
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
      seriesIds: v.nullable(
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
      shortDateFormat: v.nullable(v.string()),
      longDateFormat: v.nullable(v.string()),
      timeFormat: v.nullable(v.string()),
      timeZone: v.nullable(v.string()),
      showRelativeDates: v.boolean(),
      enableColorImpairedMode: v.boolean(),
      theme: v.nullable(v.string()),
      uiLanguage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
