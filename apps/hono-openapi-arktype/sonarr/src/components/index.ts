import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const MonitorTypesSchema = type(
  "'unknown' | 'all' | 'future' | 'missing' | 'existing' | 'firstSeason' | 'lastSeason' | 'latestSeason' | 'pilot' | 'recent' | 'monitorSpecials' | 'unmonitorSpecials' | 'none' | 'skip'",
).configure({ ref: 'MonitorTypes' })

export type MonitorTypes = typeof MonitorTypesSchema.infer

export const AddSeriesOptionsSchema = type({
  'ignoreEpisodesWithFiles?': 'boolean',
  'ignoreEpisodesWithoutFiles?': 'boolean',
  'monitor?': MonitorTypesSchema,
  'searchForMissingEpisodes?': 'boolean',
  'searchForCutoffUnmetEpisodes?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'AddSeriesOptions' })

export type AddSeriesOptions = typeof AddSeriesOptionsSchema.infer

export const AlternateTitleResourceSchema = type({
  'title?': 'string | null',
  'seasonNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'sceneSeasonNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'sceneOrigin?': 'string | null',
  'comment?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'AlternateTitleResource' })

export type AlternateTitleResource = typeof AlternateTitleResourceSchema.infer

export const ApiInfoResourceSchema = type({
  'current?': 'string | null',
  'deprecated?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'ApiInfoResource' })

export type ApiInfoResource = typeof ApiInfoResourceSchema.infer

export const ApplyTagsSchema = type("'add' | 'remove' | 'replace'").configure({ ref: 'ApplyTags' })

export type ApplyTags = typeof ApplyTagsSchema.infer

export const AuthenticationRequiredTypeSchema = type(
  "'enabled' | 'disabledForLocalAddresses' | 'disabledForLocalhost'",
).configure({ ref: 'AuthenticationRequiredType' })

export type AuthenticationRequiredType = typeof AuthenticationRequiredTypeSchema.infer

export const AuthenticationTypeSchema = type(
  "'none' | 'basic' | 'forms' | 'external' | 'oidc'",
).configure({ ref: 'AuthenticationType' })

export type AuthenticationType = typeof AuthenticationTypeSchema.infer

export const SelectOptionSchema = type({
  'value?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hint?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'SelectOption' })

export type SelectOption = typeof SelectOptionSchema.infer

export const PrivacyLevelSchema = type("'normal' | 'password' | 'apiKey' | 'userName'").configure({
  ref: 'PrivacyLevel',
})

export type PrivacyLevel = typeof PrivacyLevelSchema.infer

export const FieldSchema = type({
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'label?': 'string | null',
  'unit?': 'string | null',
  'helpText?': 'string | null',
  'helpTextWarning?': 'string | null',
  'helpLink?': 'string | null',
  'value?': 'unknown',
  'type?': 'string | null',
  'advanced?': 'boolean',
  'selectOptions?': type(type(SelectOptionSchema).array()).or('null'),
  'selectOptionsProviderAction?': 'string | null',
  'section?': 'string | null',
  'hidden?': 'string | null',
  'privacy?': PrivacyLevelSchema,
  'placeholder?': 'string | null',
  'isFloat?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'Field' })

export type Field = typeof FieldSchema.infer

export const AutoTaggingSpecificationSchemaSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'implementation?': 'string | null',
  'implementationName?': 'string | null',
  'negate?': 'boolean',
  'required?': 'boolean',
  'fields?': type(type(FieldSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'AutoTaggingSpecificationSchema' })

export type AutoTaggingSpecificationSchema = typeof AutoTaggingSpecificationSchemaSchema.infer

export const AutoTaggingResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'removeTagsAutomatically?': 'boolean',
  'tags?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'specifications?': type(type(AutoTaggingSpecificationSchemaSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'AutoTaggingResource' })

export type AutoTaggingResource = typeof AutoTaggingResourceSchema.infer

export const BackupTypeSchema = type("'scheduled' | 'manual' | 'update'").configure({
  ref: 'BackupType',
})

export type BackupType = typeof BackupTypeSchema.infer

export const BackupResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'path?': 'string | null',
  'type?': BackupTypeSchema,
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'BackupResource' })

export type BackupResource = typeof BackupResourceSchema.infer

export const BlocklistBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  '+': 'reject',
}).configure({ ref: 'BlocklistBulkResource' })

export type BlocklistBulkResource = typeof BlocklistBulkResourceSchema.infer

export const LanguageSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'Language' })

export type Language = typeof LanguageSchema.infer

export const QualitySourceSchema = type(
  "'unknown' | 'television' | 'televisionRaw' | 'web' | 'webRip' | 'dvd' | 'bluray' | 'blurayRaw'",
).configure({ ref: 'QualitySource' })

export type QualitySource = typeof QualitySourceSchema.infer

export const QualitySchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'source?': QualitySourceSchema,
  'resolution?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'Quality' })

export type Quality = typeof QualitySchema.infer

export const RevisionSchema = type({
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'real?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isRepack?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'Revision' })

export type Revision = typeof RevisionSchema.infer

export const QualityModelSchema = type({
  'quality?': QualitySchema,
  'revision?': RevisionSchema,
  '+': 'reject',
}).configure({ ref: 'QualityModel' })

export type QualityModel = typeof QualityModelSchema.infer

export const CustomFormatSpecificationSchemaSchema = scope({
  FieldSchema: FieldSchema,
  CustomFormatSpecificationSchemaSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'implementation?': 'string | null',
    'implementationName?': 'string | null',
    'infoLink?': 'string | null',
    'negate?': 'boolean',
    'required?': 'boolean',
    'fields?': 'FieldSchema[] | null',
    'presets?': 'CustomFormatSpecificationSchemaSchema[] | null',
    '+': 'reject',
  },
})
  .export()
  .CustomFormatSpecificationSchemaSchema.configure({ ref: 'CustomFormatSpecificationSchema' })

export type CustomFormatSpecificationSchema = typeof CustomFormatSpecificationSchemaSchema.infer

export const CustomFormatResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'includeCustomFormatWhenRenaming?': 'boolean | null',
  'specifications?': type(type(CustomFormatSpecificationSchemaSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'CustomFormatResource' })

export type CustomFormatResource = typeof CustomFormatResourceSchema.infer

export const DownloadProtocolSchema = type("'unknown' | 'usenet' | 'torrent'").configure({
  ref: 'DownloadProtocol',
})

export type DownloadProtocol = typeof DownloadProtocolSchema.infer

export const SeriesStatusTypeSchema = type(
  "'continuing' | 'ended' | 'upcoming' | 'deleted'",
).configure({ ref: 'SeriesStatusType' })

export type SeriesStatusType = typeof SeriesStatusTypeSchema.infer

export const MediaCoverTypesSchema = type(
  "'unknown' | 'poster' | 'banner' | 'fanart' | 'screenshot' | 'headshot' | 'clearlogo'",
).configure({ ref: 'MediaCoverTypes' })

export type MediaCoverTypes = typeof MediaCoverTypesSchema.infer

export const MediaCoverSchema = type({
  'coverType?': MediaCoverTypesSchema,
  'url?': 'string | null',
  'remoteUrl?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'MediaCover' })

export type MediaCover = typeof MediaCoverSchema.infer

export const SeasonStatisticsResourceSchema = type({
  'nextAiring?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'previousAiring?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'episodeFileCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'episodeCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalEpisodeCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sizeOnDisk?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'releaseGroups?': 'string[] | null',
  'percentOfEpisodes?': 'number',
  '+': 'reject',
}).configure({ ref: 'SeasonStatisticsResource' })

export type SeasonStatisticsResource = typeof SeasonStatisticsResourceSchema.infer

export const SeasonResourceSchema = type({
  'seasonNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'monitored?': 'boolean',
  'title?': 'string | null',
  'statistics?': SeasonStatisticsResourceSchema,
  'images?': type(type(MediaCoverSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'SeasonResource' })

export type SeasonResource = typeof SeasonResourceSchema.infer

export const SeasonTypeResourceSchema = type({
  'name?': 'string | null',
  'type?': 'string | null',
  'seasonNumbers?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'episodeCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'SeasonTypeResource' })

export type SeasonTypeResource = typeof SeasonTypeResourceSchema.infer

export const SeriesTranslationResourceSchema = type({
  'language?': LanguageSchema,
  'title?': 'string | null',
  'overview?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'SeriesTranslationResource' })

export type SeriesTranslationResource = typeof SeriesTranslationResourceSchema.infer

export const NewItemMonitorTypesSchema = type("'all' | 'none'").configure({
  ref: 'NewItemMonitorTypes',
})

export type NewItemMonitorTypes = typeof NewItemMonitorTypesSchema.infer

export const SeriesTypesSchema = type("'standard' | 'daily' | 'anime'").configure({
  ref: 'SeriesTypes',
})

export type SeriesTypes = typeof SeriesTypesSchema.infer

export const SeriesFolderResourceSchema = type({
  'language?': LanguageSchema,
  'folder?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'SeriesFolderResource' })

export type SeriesFolderResource = typeof SeriesFolderResourceSchema.infer

export const RatingsSchema = type({
  'votes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'value?': 'number',
  '+': 'reject',
}).configure({ ref: 'Ratings' })

export type Ratings = typeof RatingsSchema.infer

export const SeriesStatisticsResourceSchema = type({
  'seasonCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'episodeFileCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'episodeCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalEpisodeCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sizeOnDisk?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'releaseGroups?': 'string[] | null',
  'percentOfEpisodes?': 'number',
  '+': 'reject',
}).configure({ ref: 'SeriesStatisticsResource' })

export type SeriesStatisticsResource = typeof SeriesStatisticsResourceSchema.infer

export const SeriesResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'alternateTitles?': type(type(AlternateTitleResourceSchema).array()).or('null'),
  'sortTitle?': 'string | null',
  'status?': SeriesStatusTypeSchema,
  'ended?': 'boolean',
  'profileName?': 'string | null',
  'overview?': 'string | null',
  'nextAiring?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'previousAiring?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'network?': 'string | null',
  'airTime?': 'string | null',
  'images?': type(type(MediaCoverSchema).array()).or('null'),
  'language?': LanguageSchema,
  'originalLanguage?': LanguageSchema,
  'remotePoster?': 'string | null',
  'seasonType?': 'string | null',
  'seasons?': type(type(SeasonResourceSchema).array()).or('null'),
  'seasonTypes?': type(type(SeasonTypeResourceSchema).array()).or('null'),
  'translations?': type(type(SeriesTranslationResourceSchema).array()).or('null'),
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'path?': 'string | null',
  'pendingPath?': 'string | null',
  'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seasonFolder?': 'boolean',
  'monitored?': 'boolean',
  'monitorNewItems?': NewItemMonitorTypesSchema,
  'useSceneNumbering?': 'boolean',
  'runtime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tvdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tvRageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tvMazeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'firstAired?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'lastAired?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'seriesType?': SeriesTypesSchema,
  'cleanTitle?': 'string | null',
  'originalTitle?': 'string | null',
  'cleanOriginalTitle?': 'string | null',
  'imdbId?': 'string | null',
  'titleSlug?': 'string | null',
  'rootFolderPath?': 'string | null',
  'folder?': 'string | null',
  'folders?': type(type(SeriesFolderResourceSchema).array()).or('null'),
  'certification?': 'string | null',
  'genres?': 'string[] | null',
  'tags?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'added?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'addOptions?': AddSeriesOptionsSchema,
  'ratings?': RatingsSchema,
  'statistics?': SeriesStatisticsResourceSchema,
  'episodesChanged?': 'boolean | null',
  'languageProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'SeriesResource' })

export type SeriesResource = typeof SeriesResourceSchema.infer

export const BlocklistResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'episodeIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'sourceTitle?': 'string | null',
  'languages?': type(type(LanguageSchema).array()).or('null'),
  'quality?': QualityModelSchema,
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'protocol?': DownloadProtocolSchema,
  'indexer?': 'string | null',
  'message?': 'string | null',
  'series?': SeriesResourceSchema,
  '+': 'reject',
}).configure({ ref: 'BlocklistResource' })

export type BlocklistResource = typeof BlocklistResourceSchema.infer

export const SortDirectionSchema = type("'default' | 'ascending' | 'descending'").configure({
  ref: 'SortDirection',
})

export type SortDirection = typeof SortDirectionSchema.infer

export const BlocklistResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(BlocklistResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'BlocklistResourcePagingResource' })

export type BlocklistResourcePagingResource = typeof BlocklistResourcePagingResourceSchema.infer

export const CertificateValidationTypeSchema = type(
  "'enabled' | 'disabledForLocalAddresses' | 'disabled'",
).configure({ ref: 'CertificateValidationType' })

export type CertificateValidationType = typeof CertificateValidationTypeSchema.infer

export const CommandTriggerSchema = type("'unspecified' | 'manual' | 'scheduled'").configure({
  ref: 'CommandTrigger',
})

export type CommandTrigger = typeof CommandTriggerSchema.infer

export const CommandSchema = type({
  'sendUpdatesToClient?': 'boolean',
  'updateScheduledTask?': 'boolean',
  'completionMessage?': 'string | null',
  'requiresDiskAccess?': 'boolean',
  'isExclusive?': 'boolean',
  'isLongRunning?': 'boolean',
  'name?': 'string | null',
  'lastExecutionTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'lastStartTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'trigger?': CommandTriggerSchema,
  'suppressMessages?': 'boolean',
  'clientUserAgent?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'Command' })

export type Command = typeof CommandSchema.infer

export const CommandPrioritySchema = type("'normal' | 'high' | 'low'").configure({
  ref: 'CommandPriority',
})

export type CommandPriority = typeof CommandPrioritySchema.infer

export const CommandStatusSchema = type(
  "'queued' | 'started' | 'completed' | 'failed' | 'aborted' | 'cancelled' | 'orphaned'",
).configure({ ref: 'CommandStatus' })

export type CommandStatus = typeof CommandStatusSchema.infer

export const CommandResultSchema = type(
  "'unknown' | 'successful' | 'unsuccessful' | 'indeterminate'",
).configure({ ref: 'CommandResult' })

export type CommandResult = typeof CommandResultSchema.infer

export const CommandResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'commandName?': 'string | null',
  'message?': 'string | null',
  'body?': CommandSchema,
  'priority?': CommandPrioritySchema,
  'status?': CommandStatusSchema,
  'result?': CommandResultSchema,
  'queued?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'started?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'ended?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'duration?': 'string | null',
  'exception?': 'string | null',
  'trigger?': CommandTriggerSchema,
  'clientUserAgent?': 'string | null',
  'stateChangeTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'sendUpdatesToClient?': 'boolean',
  'updateScheduledTask?': 'boolean',
  'lastExecutionTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'CommandResource' })

export type CommandResource = typeof CommandResourceSchema.infer

export const CustomFilterResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': 'string | null',
  'label?': 'string | null',
  'filters?': type(type(type({ '[string]': 'unknown' })).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'CustomFilterResource' })

export type CustomFilterResource = typeof CustomFilterResourceSchema.infer

export const CustomFormatBulkResourceSchema = type({
  'ids?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'includeCustomFormatWhenRenaming?': 'boolean | null',
  '+': 'reject',
}).configure({ ref: 'CustomFormatBulkResource' })

export type CustomFormatBulkResource = typeof CustomFormatBulkResourceSchema.infer

export const DatabaseTypeSchema = type("'sqLite' | 'postgreSQL'").configure({ ref: 'DatabaseType' })

export type DatabaseType = typeof DatabaseTypeSchema.infer

export const DelayProfileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'enableUsenet?': 'boolean',
  'enableTorrent?': 'boolean',
  'preferredProtocol?': DownloadProtocolSchema,
  'usenetDelay?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'torrentDelay?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bypassIfHighestQuality?': 'boolean',
  'bypassIfAboveCustomFormatScore?': 'boolean',
  'minimumCustomFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tags?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'DelayProfileResource' })

export type DelayProfileResource = typeof DelayProfileResourceSchema.infer

export const DiskSpaceResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'path?': 'string | null',
  'label?': 'string | null',
  'freeSpace?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalSpace?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
}).configure({ ref: 'DiskSpaceResource' })

export type DiskSpaceResource = typeof DiskSpaceResourceSchema.infer

export const DownloadClientBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'tags?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'applyTags?': ApplyTagsSchema,
  'enable?': 'boolean | null',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'removeCompletedDownloads?': 'boolean | null',
  'removeFailedDownloads?': 'boolean | null',
  '+': 'reject',
}).configure({ ref: 'DownloadClientBulkResource' })

export type DownloadClientBulkResource = typeof DownloadClientBulkResourceSchema.infer

export const DownloadClientConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'downloadClientWorkingFolders?': 'string | null',
  'enableCompletedDownloadHandling?': 'boolean',
  'autoRedownloadFailed?': 'boolean',
  'autoRedownloadFailedFromInteractiveSearch?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'DownloadClientConfigResource' })

export type DownloadClientConfigResource = typeof DownloadClientConfigResourceSchema.infer

export const ProviderMessageTypeSchema = type("'info' | 'warning' | 'error'").configure({
  ref: 'ProviderMessageType',
})

export type ProviderMessageType = typeof ProviderMessageTypeSchema.infer

export const ProviderMessageSchema = type({
  'message?': 'string | null',
  'type?': ProviderMessageTypeSchema,
  '+': 'reject',
}).configure({ ref: 'ProviderMessage' })

export type ProviderMessage = typeof ProviderMessageSchema.infer

export const DownloadClientResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  DownloadProtocolSchema: DownloadProtocolSchema,
  DownloadClientResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'DownloadClientResourceSchema[] | null',
    'enable?': 'boolean',
    'protocol?': 'DownloadProtocolSchema',
    'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'removeCompletedDownloads?': 'boolean',
    'removeFailedDownloads?': 'boolean',
    '+': 'reject',
  },
})
  .export()
  .DownloadClientResourceSchema.configure({ ref: 'DownloadClientResource' })

export type DownloadClientResource = typeof DownloadClientResourceSchema.infer

export const EpisodeFileListResourceSchema = type({
  'episodeFileIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'languages?': type(type(LanguageSchema).array()).or('null'),
  'quality?': QualityModelSchema,
  'sceneName?': 'string | null',
  'releaseGroup?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'EpisodeFileListResource' })

export type EpisodeFileListResource = typeof EpisodeFileListResourceSchema.infer

export const ReleaseTypeSchema = type(
  "'unknown' | 'singleEpisode' | 'multiEpisode' | 'seasonPack' | 'multiSeasonPack'",
).configure({ ref: 'ReleaseType' })

export type ReleaseType = typeof ReleaseTypeSchema.infer

export const MediaInfoResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'audioBitrate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'audioChannels?': 'number',
  'audioCodec?': 'string | null',
  'audioLanguages?': 'string | null',
  'audioStreamCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'videoBitDepth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'videoBitrate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'videoCodec?': 'string | null',
  'videoFps?': 'number',
  'videoDynamicRange?': 'string | null',
  'videoDynamicRangeType?': 'string | null',
  'resolution?': 'string | null',
  'runTime?': 'string | null',
  'scanType?': 'string | null',
  'subtitles?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'MediaInfoResource' })

export type MediaInfoResource = typeof MediaInfoResourceSchema.infer

export const EpisodeFileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seasonNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'relativePath?': 'string | null',
  'path?': 'string | null',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'dateAdded?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'sceneName?': 'string | null',
  'releaseGroup?': 'string | null',
  'languages?': type(type(LanguageSchema).array()).or('null'),
  'quality?': QualityModelSchema,
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'indexerFlags?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'releaseType?': ReleaseTypeSchema,
  'mediaInfo?': MediaInfoResourceSchema,
  'qualityCutoffNotMet?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'EpisodeFileResource' })

export type EpisodeFileResource = typeof EpisodeFileResourceSchema.infer

export const EpisodeHistoryEventTypeSchema = type(
  "'unknown' | 'grabbed' | 'seriesFolderImported' | 'downloadFolderImported' | 'downloadFailed' | 'episodeFileDeleted' | 'episodeFileRenamed' | 'downloadIgnored'",
).configure({ ref: 'EpisodeHistoryEventType' })

export type EpisodeHistoryEventType = typeof EpisodeHistoryEventTypeSchema.infer

export const EpisodeResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tvdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'episodeFileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seasonNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'episodeNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'airDate?': 'string | null',
  'airDateUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'lastSearchTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'runtime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'finaleType?': 'string | null',
  'overview?': 'string | null',
  'episodeFile?': EpisodeFileResourceSchema,
  'hasFile?': 'boolean',
  'monitored?': 'boolean',
  'absoluteEpisodeNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'sceneAbsoluteEpisodeNumber?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'sceneEpisodeNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'sceneSeasonNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'unverifiedSceneNumbering?': 'boolean',
  'series?': SeriesResourceSchema,
  'images?': type(type(MediaCoverSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'EpisodeResource' })

export type EpisodeResource = typeof EpisodeResourceSchema.infer

export const EpisodeResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(EpisodeResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'EpisodeResourcePagingResource' })

export type EpisodeResourcePagingResource = typeof EpisodeResourcePagingResourceSchema.infer

export const EpisodeTitleRequiredTypeSchema = type(
  "'always' | 'bulkSeasonReleases' | 'never'",
).configure({ ref: 'EpisodeTitleRequiredType' })

export type EpisodeTitleRequiredType = typeof EpisodeTitleRequiredTypeSchema.infer

export const EpisodesMonitoredResourceSchema = type({
  'episodeIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'monitored?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'EpisodesMonitoredResource' })

export type EpisodesMonitoredResource = typeof EpisodesMonitoredResourceSchema.infer

export const FileDateTypeSchema = type("'none' | 'localAirDate' | 'utcAirDate'").configure({
  ref: 'FileDateType',
})

export type FileDateType = typeof FileDateTypeSchema.infer

export const HealthCheckResultSchema = type("'ok' | 'notice' | 'warning' | 'error'").configure({
  ref: 'HealthCheckResult',
})

export type HealthCheckResult = typeof HealthCheckResultSchema.infer

export const HealthResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'source?': 'string | null',
  'type?': HealthCheckResultSchema,
  'message?': 'string | null',
  'wikiUrl?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'HealthResource' })

export type HealthResource = typeof HealthResourceSchema.infer

export const HistoryResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'episodeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sourceTitle?': 'string | null',
  'languages?': type(type(LanguageSchema).array()).or('null'),
  'quality?': QualityModelSchema,
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'qualityCutoffNotMet?': 'boolean',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'downloadId?': 'string | null',
  'eventType?': EpisodeHistoryEventTypeSchema,
  'data?': type(type({ '[string]': 'string | null' })).or('null'),
  'episode?': EpisodeResourceSchema,
  'series?': SeriesResourceSchema,
  '+': 'reject',
}).configure({ ref: 'HistoryResource' })

export type HistoryResource = typeof HistoryResourceSchema.infer

export const HistoryResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(HistoryResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'HistoryResourcePagingResource' })

export type HistoryResourcePagingResource = typeof HistoryResourcePagingResourceSchema.infer

export const UpdateMechanismSchema = type(
  "'builtIn' | 'script' | 'external' | 'apt' | 'docker'",
).configure({ ref: 'UpdateMechanism' })

export type UpdateMechanism = typeof UpdateMechanismSchema.infer

export const ProxyTypeSchema = type("'http' | 'socks4' | 'socks5'").configure({ ref: 'ProxyType' })

export type ProxyType = typeof ProxyTypeSchema.infer

export const HostConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bindAddress?': 'string | null',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sslPort?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'enableSsl?': 'boolean',
  'launchBrowser?': 'boolean',
  'authenticationMethod?': AuthenticationTypeSchema,
  'authenticationRequired?': AuthenticationRequiredTypeSchema,
  'allowedHosts?': 'string | null',
  'analyticsEnabled?': 'boolean',
  'username?': 'string | null',
  'password?': 'string | null',
  'passwordConfirmation?': 'string | null',
  'oidcAuthority?': 'string | null',
  'oidcClientId?': 'string | null',
  'oidcClientSecret?': 'string | null',
  'oidcUserIdentifier?': 'string | null',
  'oidcScopes?': 'string | null',
  'logLevel?': 'string | null',
  'logSizeLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'consoleLogLevel?': 'string | null',
  'branch?': 'string | null',
  'apiKey?': 'string | null',
  'sslCertPath?': 'string | null',
  'sslKeyPath?': 'string | null',
  'sslCertPassword?': 'string | null',
  'urlBase?': 'string | null',
  'trustedNetworks?': 'string | null',
  'instanceName?': 'string | null',
  'applicationUrl?': 'string | null',
  'updateAutomatically?': 'boolean',
  'updateMechanism?': UpdateMechanismSchema,
  'updateScriptPath?': 'string | null',
  'proxyEnabled?': 'boolean',
  'proxyType?': ProxyTypeSchema,
  'proxyHostname?': 'string | null',
  'proxyPort?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'proxyUsername?': 'string | null',
  'proxyPassword?': 'string | null',
  'proxyBypassFilter?': 'string | null',
  'proxyBypassLocalAddresses?': 'boolean',
  'certificateValidation?': CertificateValidationTypeSchema,
  'backupFolder?': 'string | null',
  'backupInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'backupRetention?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'trustCgnatIpAddresses?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'HostConfigResource' })

export type HostConfigResource = typeof HostConfigResourceSchema.infer

export const TagExistingTypeSchema = type("'none' | 'add' | 'sync'").configure({
  ref: 'TagExistingType',
})

export type TagExistingType = typeof TagExistingTypeSchema.infer

export const ImportListBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'tags?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'applyTags?': ApplyTagsSchema,
  'enableAutomaticAdd?': 'boolean | null',
  'rootFolderPath?': 'string | null',
  'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'tagExisting?': TagExistingTypeSchema,
  '+': 'reject',
}).configure({ ref: 'ImportListBulkResource' })

export type ImportListBulkResource = typeof ImportListBulkResourceSchema.infer

export const ListSyncLevelTypeSchema = type(
  "'disabled' | 'logOnly' | 'keepAndUnmonitor' | 'keepAndTag'",
).configure({ ref: 'ListSyncLevelType' })

export type ListSyncLevelType = typeof ListSyncLevelTypeSchema.infer

export const ImportListConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'listSyncLevel?': ListSyncLevelTypeSchema,
  'listSyncTag?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ImportListConfigResource' })

export type ImportListConfigResource = typeof ImportListConfigResourceSchema.infer

export const ImportListExclusionBulkResourceSchema = type({
  'ids?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'ImportListExclusionBulkResource' })

export type ImportListExclusionBulkResource = typeof ImportListExclusionBulkResourceSchema.infer

export const ImportListExclusionResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tvdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ImportListExclusionResource' })

export type ImportListExclusionResource = typeof ImportListExclusionResourceSchema.infer

export const ImportListExclusionResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(ImportListExclusionResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'ImportListExclusionResourcePagingResource' })

export type ImportListExclusionResourcePagingResource =
  typeof ImportListExclusionResourcePagingResourceSchema.infer

export const ImportListTypeSchema = type(
  "'program' | 'plex' | 'trakt' | 'simkl' | 'tmdb' | 'other' | 'advanced'",
).configure({ ref: 'ImportListType' })

export type ImportListType = typeof ImportListTypeSchema.infer

export const ImportListResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  MonitorTypesSchema: MonitorTypesSchema,
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  SeriesTypesSchema: SeriesTypesSchema,
  LanguageSchema: LanguageSchema,
  ImportListTypeSchema: ImportListTypeSchema,
  TagExistingTypeSchema: TagExistingTypeSchema,
  ImportListResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'ImportListResourceSchema[] | null',
    'enableAutomaticAdd?': 'boolean',
    'searchForMissingEpisodes?': 'boolean',
    'shouldMonitor?': 'MonitorTypesSchema',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'rootFolderPath?': 'string | null',
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'seriesType?': 'SeriesTypesSchema',
    'language?': 'LanguageSchema',
    'seasonFolder?': 'boolean',
    'listType?': 'ImportListTypeSchema',
    'listOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'minRefreshInterval?': 'string',
    'tagExisting?': 'TagExistingTypeSchema',
    '+': 'reject',
  },
})
  .export()
  .ImportListResourceSchema.configure({ ref: 'ImportListResource' })

export type ImportListResource = typeof ImportListResourceSchema.infer

export const RejectionTypeSchema = type("'permanent' | 'temporary'").configure({
  ref: 'RejectionType',
})

export type RejectionType = typeof RejectionTypeSchema.infer

export const ImportRejectionResourceSchema = type({
  'reason?': 'string | null',
  'type?': RejectionTypeSchema,
  '+': 'reject',
}).configure({ ref: 'ImportRejectionResource' })

export type ImportRejectionResource = typeof ImportRejectionResourceSchema.infer

export const IndexerBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'tags?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'applyTags?': ApplyTagsSchema,
  'enableRss?': 'boolean | null',
  'enableAutomaticSearch?': 'boolean | null',
  'enableInteractiveSearch?': 'boolean | null',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'seasonSearchMaximumSingleEpisodeAge?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
}).configure({ ref: 'IndexerBulkResource' })

export type IndexerBulkResource = typeof IndexerBulkResourceSchema.infer

export const IndexerConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minimumAge?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'retention?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maximumSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rssSyncInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'IndexerConfigResource' })

export type IndexerConfigResource = typeof IndexerConfigResourceSchema.infer

export const IndexerFlagResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'nameLower?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'IndexerFlagResource' })

export type IndexerFlagResource = typeof IndexerFlagResourceSchema.infer

export const IndexerResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  DownloadProtocolSchema: DownloadProtocolSchema,
  IndexerResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'IndexerResourceSchema[] | null',
    'enableRss?': 'boolean',
    'enableAutomaticSearch?': 'boolean',
    'enableInteractiveSearch?': 'boolean',
    'supportsRss?': 'boolean',
    'supportsSearch?': 'boolean',
    'protocol?': 'DownloadProtocolSchema',
    'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'seasonSearchMaximumSingleEpisodeAge?':
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    'downloadClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
})
  .export()
  .IndexerResourceSchema.configure({ ref: 'IndexerResource' })

export type IndexerResource = typeof IndexerResourceSchema.infer

export const LanguageProfileItemResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'language?': LanguageSchema,
  'allowed?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'LanguageProfileItemResource' })

export type LanguageProfileItemResource = typeof LanguageProfileItemResourceSchema.infer

export const LanguageProfileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'upgradeAllowed?': 'boolean',
  'cutoff?': LanguageSchema,
  'languages?': type(type(LanguageProfileItemResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'LanguageProfileResource' })

export type LanguageProfileResource = typeof LanguageProfileResourceSchema.infer

export const LanguageResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'nameLower?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'LanguageResource' })

export type LanguageResource = typeof LanguageResourceSchema.infer

export const LocalizationLanguageResourceSchema = type({
  'identifier?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'LocalizationLanguageResource' })

export type LocalizationLanguageResource = typeof LocalizationLanguageResourceSchema.infer

export const LocalizationResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'strings?': type(type({ '[string]': 'string | null' })).or('null'),
  '+': 'reject',
}).configure({ ref: 'LocalizationResource' })

export type LocalizationResource = typeof LocalizationResourceSchema.infer

export const LogFileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filename?': 'string | null',
  'lastWriteTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'contentsUrl?': 'string | null',
  'downloadUrl?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'LogFileResource' })

export type LogFileResource = typeof LogFileResourceSchema.infer

export const LogResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'exception?': 'string | null',
  'exceptionType?': 'string | null',
  'level?': 'string | null',
  'logger?': 'string | null',
  'message?': 'string | null',
  'method?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'LogResource' })

export type LogResource = typeof LogResourceSchema.infer

export const LogResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(LogResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'LogResourcePagingResource' })

export type LogResourcePagingResource = typeof LogResourcePagingResourceSchema.infer

export const ManualImportReprocessResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'path?': 'string | null',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seasonNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'episodes?': type(type(EpisodeResourceSchema).array()).or('null'),
  'episodeIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'quality?': QualityModelSchema,
  'languages?': type(type(LanguageSchema).array()).or('null'),
  'releaseGroup?': 'string | null',
  'downloadId?': 'string | null',
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'indexerFlags?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'releaseType?': ReleaseTypeSchema,
  'rejections?': type(type(ImportRejectionResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'ManualImportReprocessResource' })

export type ManualImportReprocessResource = typeof ManualImportReprocessResourceSchema.infer

export const ManualImportResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'path?': 'string | null',
  'relativePath?': 'string | null',
  'folderName?': 'string | null',
  'name?': 'string | null',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'series?': SeriesResourceSchema,
  'seasonNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'episodes?': type(type(EpisodeResourceSchema).array()).or('null'),
  'episodeFileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'releaseGroup?': 'string | null',
  'quality?': QualityModelSchema,
  'languages?': type(type(LanguageSchema).array()).or('null'),
  'qualityWeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'downloadId?': 'string | null',
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'indexerFlags?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'releaseType?': ReleaseTypeSchema,
  'rejections?': type(type(ImportRejectionResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'ManualImportResource' })

export type ManualImportResource = typeof ManualImportResourceSchema.infer

export const ProperDownloadTypesSchema = type(
  "'preferAndUpgrade' | 'doNotUpgrade' | 'doNotPrefer'",
).configure({ ref: 'ProperDownloadTypes' })

export type ProperDownloadTypes = typeof ProperDownloadTypesSchema.infer

export const RescanAfterRefreshTypeSchema = type("'always' | 'afterManual' | 'never'").configure({
  ref: 'RescanAfterRefreshType',
})

export type RescanAfterRefreshType = typeof RescanAfterRefreshTypeSchema.infer

export const SeasonPackUpgradeTypeSchema = type("'all' | 'threshold' | 'any'").configure({
  ref: 'SeasonPackUpgradeType',
})

export type SeasonPackUpgradeType = typeof SeasonPackUpgradeTypeSchema.infer

export const MediaManagementConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'autoUnmonitorPreviouslyDownloadedEpisodes?': 'boolean',
  'recycleBin?': 'string | null',
  'recycleBinCleanupDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'downloadPropersAndRepacks?': ProperDownloadTypesSchema,
  'createEmptySeriesFolders?': 'boolean',
  'deleteEmptyFolders?': 'boolean',
  'fileDate?': FileDateTypeSchema,
  'rescanAfterRefresh?': RescanAfterRefreshTypeSchema,
  'setPermissionsLinux?': 'boolean',
  'chmodFolder?': 'string | null',
  'chownGroup?': 'string | null',
  'episodeTitleRequired?': EpisodeTitleRequiredTypeSchema,
  'skipFreeSpaceCheckWhenGrabbing?': 'boolean',
  'skipFreeSpaceCheckWhenImporting?': 'boolean',
  'minimumFreeSpaceWhenImporting?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'copyUsingHardlinks?': 'boolean',
  'useScriptImport?': 'boolean',
  'scriptImportPath?': 'string | null',
  'importExtraFiles?': 'boolean',
  'extraFileExtensions?': 'string | null',
  'enableMediaInfo?': 'boolean',
  'userRejectedExtensions?': 'string | null',
  'seasonPackUpgrade?': SeasonPackUpgradeTypeSchema,
  'seasonPackUpgradeThreshold?': 'number',
  '+': 'reject',
}).configure({ ref: 'MediaManagementConfigResource' })

export type MediaManagementConfigResource = typeof MediaManagementConfigResourceSchema.infer

export const MetadataResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  MetadataResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'MetadataResourceSchema[] | null',
    'enable?': 'boolean',
    '+': 'reject',
  },
})
  .export()
  .MetadataResourceSchema.configure({ ref: 'MetadataResource' })

export type MetadataResource = typeof MetadataResourceSchema.infer

export const MonitoringOptionsSchema = type({
  'ignoreEpisodesWithFiles?': 'boolean',
  'ignoreEpisodesWithoutFiles?': 'boolean',
  'monitor?': MonitorTypesSchema,
  '+': 'reject',
}).configure({ ref: 'MonitoringOptions' })

export type MonitoringOptions = typeof MonitoringOptionsSchema.infer

export const NamingConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'renameEpisodes?': 'boolean',
  'replaceIllegalCharacters?': 'boolean',
  'colonReplacementFormat?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'customColonReplacementFormat?': 'string | null',
  'multiEpisodeStyle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'standardEpisodeFormat?': 'string | null',
  'dailyEpisodeFormat?': 'string | null',
  'animeEpisodeFormat?': 'string | null',
  'seriesFolderFormat?': 'string | null',
  'seasonFolderFormat?': 'string | null',
  'specialsFolderFormat?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'NamingConfigResource' })

export type NamingConfigResource = typeof NamingConfigResourceSchema.infer

export const NotificationResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  NotificationResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'NotificationResourceSchema[] | null',
    'link?': 'string | null',
    'onGrab?': 'boolean',
    'onDownload?': 'boolean',
    'onUpgrade?': 'boolean',
    'onImportComplete?': 'boolean',
    'onRename?': 'boolean',
    'onSeriesAdd?': 'boolean',
    'onSeriesDelete?': 'boolean',
    'onEpisodeFileDelete?': 'boolean',
    'onEpisodeFileDeleteForUpgrade?': 'boolean',
    'onHealthIssue?': 'boolean',
    'includeHealthWarnings?': 'boolean',
    'onHealthRestored?': 'boolean',
    'onApplicationUpdate?': 'boolean',
    'onManualInteractionRequired?': 'boolean',
    'supportsOnGrab?': 'boolean',
    'supportsOnDownload?': 'boolean',
    'supportsOnUpgrade?': 'boolean',
    'supportsOnImportComplete?': 'boolean',
    'supportsOnRename?': 'boolean',
    'supportsOnSeriesAdd?': 'boolean',
    'supportsOnSeriesDelete?': 'boolean',
    'supportsOnEpisodeFileDelete?': 'boolean',
    'supportsOnEpisodeFileDeleteForUpgrade?': 'boolean',
    'supportsOnHealthIssue?': 'boolean',
    'supportsOnHealthRestored?': 'boolean',
    'supportsOnApplicationUpdate?': 'boolean',
    'supportsOnManualInteractionRequired?': 'boolean',
    'testCommand?': 'string | null',
    '+': 'reject',
  },
})
  .export()
  .NotificationResourceSchema.configure({ ref: 'NotificationResource' })

export type NotificationResource = typeof NotificationResourceSchema.infer

export const SeriesTitleInfoSchema = type({
  'title?': 'string | null',
  'titleWithoutYear?': 'string | null',
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'allTitles?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'SeriesTitleInfo' })

export type SeriesTitleInfo = typeof SeriesTitleInfoSchema.infer

export const ParsedEpisodeInfoResourceSchema = type({
  'releaseTitle?': 'string | null',
  'seriesTitle?': 'string | null',
  'seriesTitleInfo?': SeriesTitleInfoSchema,
  'quality?': QualityModelSchema,
  'seasonNumbers?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'seasonNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'episodeNumbers?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'absoluteEpisodeNumbers?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'specialAbsoluteEpisodeNumbers?': 'number[] | null',
  'airDate?': 'string | null',
  'languages?': type(type(LanguageSchema).array()).or('null'),
  'fullSeason?': 'boolean',
  'isPartialSeason?': 'boolean',
  'isMultiSeason?': 'boolean',
  'isSeasonExtra?': 'boolean',
  'isSplitEpisode?': 'boolean',
  'isMiniSeries?': 'boolean',
  'special?': 'boolean',
  'releaseGroup?': 'string | null',
  'releaseHash?': 'string | null',
  'seasonPart?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'releaseTokens?': 'string | null',
  'dailyPart?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'isDaily?': 'boolean',
  'isAbsoluteNumbering?': 'boolean',
  'isPossibleSpecialEpisode?': 'boolean',
  'isPossibleSceneSeasonSpecial?': 'boolean',
  'releaseType?': ReleaseTypeSchema,
  '+': 'reject',
}).configure({ ref: 'ParsedEpisodeInfoResource' })

export type ParsedEpisodeInfoResource = typeof ParsedEpisodeInfoResourceSchema.infer

export const ParseResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'parsedEpisodeInfo?': ParsedEpisodeInfoResourceSchema,
  'series?': SeriesResourceSchema,
  'episodes?': type(type(EpisodeResourceSchema).array()).or('null'),
  'languages?': type(type(LanguageSchema).array()).or('null'),
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ParseResource' })

export type ParseResource = typeof ParseResourceSchema.infer

export const PingResourceSchema = type({ 'status?': 'string | null', '+': 'reject' }).configure({
  ref: 'PingResource',
})

export type PingResource = typeof PingResourceSchema.infer

export const ProblemDetailsSchema = type({
  'type?': 'string | null',
  'title?': 'string | null',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'detail?': 'string | null',
  'instance?': 'string | null',
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['type', 'title', 'status', 'detail', 'instance'].includes(key) ||
        type('unknown').allows(value),
    ),
  )
  .configure({ ref: 'ProblemDetails' })

export type ProblemDetails = typeof ProblemDetailsSchema.infer

export const ProfileFormatItemResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'format?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'score?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ProfileFormatItemResource' })

export type ProfileFormatItemResource = typeof ProfileFormatItemResourceSchema.infer

export const QualityDefinitionLimitsResourceSchema = type({
  'min?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'QualityDefinitionLimitsResource' })

export type QualityDefinitionLimitsResource = typeof QualityDefinitionLimitsResourceSchema.infer

export const QualityDefinitionResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'quality?': QualitySchema,
  'title?': 'string | null',
  'weight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minSize?': 'number | null',
  'maxSize?': 'number | null',
  'preferredSize?': 'number | null',
  '+': 'reject',
}).configure({ ref: 'QualityDefinitionResource' })

export type QualityDefinitionResource = typeof QualityDefinitionResourceSchema.infer

export const QualityProfileQualityItemResourceSchema = scope({
  QualitySchema: QualitySchema,
  QualityProfileQualityItemResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'quality?': 'QualitySchema',
    'items?': 'QualityProfileQualityItemResourceSchema[] | null',
    'allowed?': 'boolean',
    'minSize?': 'number | null',
    'maxSize?': 'number | null',
    'preferredSize?': 'number | null',
    '+': 'reject',
  },
})
  .export()
  .QualityProfileQualityItemResourceSchema.configure({ ref: 'QualityProfileQualityItemResource' })

export type QualityProfileQualityItemResource = typeof QualityProfileQualityItemResourceSchema.infer

export const QualityProfileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'upgradeAllowed?': 'boolean',
  'cutoff?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'items?': type(type(QualityProfileQualityItemResourceSchema).array()).or('null'),
  'minFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cutoffFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minUpgradeFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'formatItems?': type(type(ProfileFormatItemResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'QualityProfileResource' })

export type QualityProfileResource = typeof QualityProfileResourceSchema.infer

export const QueueBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  '+': 'reject',
}).configure({ ref: 'QueueBulkResource' })

export type QueueBulkResource = typeof QueueBulkResourceSchema.infer

export const QueueStatusSchema = type(
  "'unknown' | 'queued' | 'paused' | 'downloading' | 'completed' | 'failed' | 'warning' | 'delay' | 'downloadClientUnavailable' | 'fallback'",
).configure({ ref: 'QueueStatus' })

export type QueueStatus = typeof QueueStatusSchema.infer

export const TrackedDownloadStatusSchema = type("'ok' | 'warning' | 'error'").configure({
  ref: 'TrackedDownloadStatus',
})

export type TrackedDownloadStatus = typeof TrackedDownloadStatusSchema.infer

export const TrackedDownloadStateSchema = type(
  "'downloading' | 'importBlocked' | 'importPending' | 'importing' | 'imported' | 'failedPending' | 'failed' | 'ignored'",
).configure({ ref: 'TrackedDownloadState' })

export type TrackedDownloadState = typeof TrackedDownloadStateSchema.infer

export const TrackedDownloadStatusMessageSchema = type({
  'title?': 'string | null',
  'messages?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'TrackedDownloadStatusMessage' })

export type TrackedDownloadStatusMessage = typeof TrackedDownloadStatusMessageSchema.infer

export const QueueResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'episodeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'seasonNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'series?': SeriesResourceSchema,
  'episode?': EpisodeResourceSchema,
  'languages?': type(type(LanguageSchema).array()).or('null'),
  'quality?': QualityModelSchema,
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number',
  'title?': 'string | null',
  'estimatedCompletionTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'added?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'status?': QueueStatusSchema,
  'trackedDownloadStatus?': TrackedDownloadStatusSchema,
  'trackedDownloadState?': TrackedDownloadStateSchema,
  'statusMessages?': type(type(TrackedDownloadStatusMessageSchema).array()).or('null'),
  'errorMessage?': 'string | null',
  'downloadId?': 'string | null',
  'protocol?': DownloadProtocolSchema,
  'downloadClient?': 'string | null',
  'downloadClientHasPostImportCategory?': 'boolean',
  'indexer?': 'string | null',
  'outputPath?': 'string | null',
  'episodeHasFile?': 'boolean',
  'sizeleft?': 'number',
  'timeleft?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'QueueResource' })

export type QueueResource = typeof QueueResourceSchema.infer

export const QueueResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(QueueResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'QueueResourcePagingResource' })

export type QueueResourcePagingResource = typeof QueueResourcePagingResourceSchema.infer

export const QueueStatusResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'unknownCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'errors?': 'boolean',
  'warnings?': 'boolean',
  'unknownErrors?': 'boolean',
  'unknownWarnings?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'QueueStatusResource' })

export type QueueStatusResource = typeof QueueStatusResourceSchema.infer

export const ReleaseEpisodeResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seasonNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'episodeNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'absoluteEpisodeNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'title?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ReleaseEpisodeResource' })

export type ReleaseEpisodeResource = typeof ReleaseEpisodeResourceSchema.infer

export const ReleaseProfileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'enabled?': 'boolean',
  'required?': 'unknown',
  'ignored?': 'unknown',
  'airDateRestriction?': 'boolean',
  'airDateGracePeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'allowSeasonPackWithoutAllEpisodesAired?': 'boolean',
  'indexerId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tags?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'excludedTags?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'ReleaseProfileResource' })

export type ReleaseProfileResource = typeof ReleaseProfileResourceSchema.infer

export const ReleaseResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'guid?': 'string | null',
  'quality?': QualityModelSchema,
  'qualityWeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'age?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ageHours?': 'number',
  'ageMinutes?': 'number',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'indexerId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'indexer?': 'string | null',
  'releaseGroup?': 'string | null',
  'subGroup?': 'string | null',
  'releaseHash?': 'string | null',
  'title?': 'string | null',
  'fullSeason?': 'boolean',
  'sceneSource?': 'boolean',
  'seasonNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seasonNumbers?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'languages?': type(type(LanguageSchema).array()).or('null'),
  'languageWeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'airDate?': 'string | null',
  'seriesTitle?': 'string | null',
  'episodeNumbers?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'absoluteEpisodeNumbers?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'mappedSeasonNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'mappedEpisodeNumbers?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'mappedAbsoluteEpisodeNumbers?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'mappedSeriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'mappedEpisodeInfo?': type(type(ReleaseEpisodeResourceSchema).array()).or('null'),
  'approved?': 'boolean',
  'temporarilyRejected?': 'boolean',
  'rejected?': 'boolean',
  'tvdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tvRageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'imdbId?': 'string | null',
  'rejections?': 'string[] | null',
  'publishDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'commentUrl?': 'string | null',
  'downloadUrl?': 'string | null',
  'infoUrl?': 'string | null',
  'episodeRequested?': 'boolean',
  'downloadAllowed?': 'boolean',
  'releaseWeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sceneMapping?': AlternateTitleResourceSchema,
  'magnetUrl?': 'string | null',
  'infoHash?': 'string | null',
  'seeders?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'leechers?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'protocol?': DownloadProtocolSchema,
  'indexerFlags?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isDaily?': 'boolean',
  'isAbsoluteNumbering?': 'boolean',
  'isPossibleSpecialEpisode?': 'boolean',
  'special?': 'boolean',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'episodeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'episodeIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'downloadClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'downloadClient?': 'string | null',
  'shouldOverride?': 'boolean | null',
  '+': 'reject',
}).configure({ ref: 'ReleaseResource' })

export type ReleaseResource = typeof ReleaseResourceSchema.infer

export const RemotePathMappingResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'host?': 'string | null',
  'remotePath?': 'string | null',
  'localPath?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'RemotePathMappingResource' })

export type RemotePathMappingResource = typeof RemotePathMappingResourceSchema.infer

export const RenameEpisodeResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seasonNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'episodeNumbers?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'episodeFileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'existingPath?': 'string | null',
  'newPath?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'RenameEpisodeResource' })

export type RenameEpisodeResource = typeof RenameEpisodeResourceSchema.infer

export const UnmappedFolderSchema = type({
  'name?': 'string | null',
  'path?': 'string | null',
  'relativePath?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'UnmappedFolder' })

export type UnmappedFolder = typeof UnmappedFolderSchema.infer

export const RootFolderResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'path?': 'string | null',
  'accessible?': 'boolean',
  'freeSpace?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'totalSpace?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'unmappedFolders?': type(type(UnmappedFolderSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'RootFolderResource' })

export type RootFolderResource = typeof RootFolderResourceSchema.infer

export const RuntimeModeSchema = type("'console' | 'service' | 'tray'").configure({
  ref: 'RuntimeMode',
})

export type RuntimeMode = typeof RuntimeModeSchema.infer

export const SeasonPassSeriesResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'monitored?': 'boolean | null',
  'seasons?': type(type(SeasonResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'SeasonPassSeriesResource' })

export type SeasonPassSeriesResource = typeof SeasonPassSeriesResourceSchema.infer

export const SeasonPassResourceSchema = type({
  'series?': type(type(SeasonPassSeriesResourceSchema).array()).or('null'),
  'monitoringOptions?': MonitoringOptionsSchema,
  '+': 'reject',
}).configure({ ref: 'SeasonPassResource' })

export type SeasonPassResource = typeof SeasonPassResourceSchema.infer

export const SeriesEditorResourceSchema = type({
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'monitored?': 'boolean | null',
  'monitorNewItems?': NewItemMonitorTypesSchema,
  'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'language?': LanguageSchema,
  'seriesType?': SeriesTypesSchema,
  'seasonFolder?': 'boolean | null',
  'rootFolderPath?': 'string | null',
  'tags?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'applyTags?': ApplyTagsSchema,
  'moveFiles?': 'boolean',
  'deleteFiles?': 'boolean',
  'addImportListExclusion?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'SeriesEditorResource' })

export type SeriesEditorResource = typeof SeriesEditorResourceSchema.infer

export const SystemResourceSchema = type({
  'appName?': 'string | null',
  'instanceName?': 'string | null',
  'version?': 'string | null',
  'buildTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'isDebug?': 'boolean',
  'isProduction?': 'boolean',
  'isAdmin?': 'boolean',
  'isUserInteractive?': 'boolean',
  'startupPath?': 'string | null',
  'appData?': 'string | null',
  'osName?': 'string | null',
  'osVersion?': 'string | null',
  'isNetCore?': 'boolean',
  'isLinux?': 'boolean',
  'isOsx?': 'boolean',
  'isWindows?': 'boolean',
  'isDocker?': 'boolean',
  'isContainerized?': 'boolean',
  'mode?': RuntimeModeSchema,
  'branch?': 'string | null',
  'authentication?': AuthenticationTypeSchema,
  'sqliteVersion?': 'string | null',
  'migrationVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'urlBase?': 'string | null',
  'runtimeVersion?': 'string | null',
  'runtimeName?': 'string | null',
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'packageVersion?': 'string | null',
  'packageAuthor?': 'string | null',
  'packageUpdateMechanism?': UpdateMechanismSchema,
  'packageUpdateMechanismMessage?': 'string | null',
  'databaseVersion?': 'string | null',
  'databaseType?': DatabaseTypeSchema,
  '+': 'reject',
}).configure({ ref: 'SystemResource' })

export type SystemResource = typeof SystemResourceSchema.infer

export const TagDetailsResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'label?': 'string | null',
  'delayProfileIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'importListIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'notificationIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'restrictionIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'excludedReleaseProfileIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'indexerIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'downloadClientIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'autoTagIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'TagDetailsResource' })

export type TagDetailsResource = typeof TagDetailsResourceSchema.infer

export const TagResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'label?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TagResource' })

export type TagResource = typeof TagResourceSchema.infer

export const TaskResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'taskName?': 'string | null',
  'interval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastExecution?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastStartTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'nextExecution?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastDuration?': 'string',
  '+': 'reject',
}).configure({ ref: 'TaskResource' })

export type TaskResource = typeof TaskResourceSchema.infer

export const UiConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'firstDayOfWeek?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'calendarWeekColumnHeader?': 'string | null',
  'shortDateFormat?': 'string | null',
  'longDateFormat?': 'string | null',
  'timeFormat?': 'string | null',
  'timeZone?': 'string | null',
  'showRelativeDates?': 'boolean',
  'enableColorImpairedMode?': 'boolean',
  'theme?': 'string | null',
  'uiLanguage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'UiConfigResource' })

export type UiConfigResource = typeof UiConfigResourceSchema.infer

export const UpdateChangesSchema = type({
  'new?': 'string[] | null',
  'fixed?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'UpdateChanges' })

export type UpdateChanges = typeof UpdateChangesSchema.infer

export const UpdateResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'version?': 'string | null',
  'branch?': 'string | null',
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'fileName?': 'string | null',
  'url?': 'string | null',
  'installed?': 'boolean',
  'installedOn?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'installable?': 'boolean',
  'latest?': 'boolean',
  'changes?': UpdateChangesSchema,
  'hash?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'UpdateResource' })

export type UpdateResource = typeof UpdateResourceSchema.infer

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
