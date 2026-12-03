import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AddMovieMethodSchema = type("'manual' | 'list' | 'collection'")

export type AddMovieMethod = typeof AddMovieMethodSchema.infer

export const MonitorTypesSchema = type("'movieOnly' | 'movieAndCollection' | 'none'")

export type MonitorTypes = typeof MonitorTypesSchema.infer

export const AddMovieOptionsSchema = type({
  'ignoreEpisodesWithFiles?': 'boolean',
  'ignoreEpisodesWithoutFiles?': 'boolean',
  'monitor?': MonitorTypesSchema,
  'searchForMovie?': 'boolean',
  'addMethod?': AddMovieMethodSchema,
  '+': 'reject',
})

export type AddMovieOptions = typeof AddMovieOptionsSchema.infer

export const SourceTypeSchema = type("'tmdb' | 'mappings' | 'user' | 'indexer'")

export type SourceType = typeof SourceTypeSchema.infer

export const AlternativeTitleSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sourceType?': SourceTypeSchema,
  'movieMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'cleanTitle?': 'string | null',
  '+': 'reject',
})

export type AlternativeTitle = typeof AlternativeTitleSchema.infer

export const AlternativeTitleResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sourceType?': SourceTypeSchema,
  'movieMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'cleanTitle?': 'string | null',
  '+': 'reject',
})

export type AlternativeTitleResource = typeof AlternativeTitleResourceSchema.infer

export const ApiInfoResourceSchema = type({
  'current?': 'string | null',
  'deprecated?': 'string[] | null',
  '+': 'reject',
})

export type ApiInfoResource = typeof ApiInfoResourceSchema.infer

export const ApplyTagsSchema = type("'add' | 'remove' | 'replace'")

export type ApplyTags = typeof ApplyTagsSchema.infer

export const AuthenticationRequiredTypeSchema = type(
  "'enabled' | 'disabledForLocalAddresses' | 'disabledForLocalhost'",
)

export type AuthenticationRequiredType = typeof AuthenticationRequiredTypeSchema.infer

export const AuthenticationTypeSchema = type("'none' | 'basic' | 'forms' | 'external' | 'oidc'")

export type AuthenticationType = typeof AuthenticationTypeSchema.infer

export const SelectOptionSchema = type({
  'value?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hint?': 'string | null',
  'dividerAfter?': 'boolean',
  '+': 'reject',
})

export type SelectOption = typeof SelectOptionSchema.infer

export const PrivacyLevelSchema = type("'normal' | 'password' | 'apiKey' | 'userName'")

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
})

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
})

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
})

export type AutoTaggingResource = typeof AutoTaggingResourceSchema.infer

export const BackupTypeSchema = type("'scheduled' | 'manual' | 'update'")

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
})

export type BackupResource = typeof BackupResourceSchema.infer

export const BackupRestoreErrorResourceSchema = type({ 'error?': 'string | null', '+': 'reject' })

export type BackupRestoreErrorResource = typeof BackupRestoreErrorResourceSchema.infer

export const BackupRestoreResourceSchema = type({ 'restartRequired?': 'boolean', '+': 'reject' })

export type BackupRestoreResource = typeof BackupRestoreResourceSchema.infer

export const BlocklistBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  '+': 'reject',
})

export type BlocklistBulkResource = typeof BlocklistBulkResourceSchema.infer

export const LanguageSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type Language = typeof LanguageSchema.infer

export const QualitySourceSchema = type(
  "'unknown' | 'cam' | 'telesync' | 'telecine' | 'workprint' | 'dvd' | 'tv' | 'webdl' | 'webrip' | 'bluray'",
)

export type QualitySource = typeof QualitySourceSchema.infer

export const ModifierSchema = type(
  "'none' | 'regional' | 'screener' | 'rawhd' | 'brdisk' | 'remux'",
)

export type Modifier = typeof ModifierSchema.infer

export const QualitySchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'source?': QualitySourceSchema,
  'resolution?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'modifier?': ModifierSchema,
  '+': 'reject',
})

export type Quality = typeof QualitySchema.infer

export const RevisionSchema = type({
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'real?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isRepack?': 'boolean',
  '+': 'reject',
})

export type Revision = typeof RevisionSchema.infer

export const QualityModelSchema = type({
  'quality?': QualitySchema,
  'revision?': RevisionSchema,
  '+': 'reject',
})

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
}).export().CustomFormatSpecificationSchemaSchema

export type CustomFormatSpecificationSchema = typeof CustomFormatSpecificationSchemaSchema.infer

export const CustomFormatResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'includeCustomFormatWhenRenaming?': 'boolean | null',
  'specifications?': type(type(CustomFormatSpecificationSchemaSchema).array()).or('null'),
  '+': 'reject',
})

export type CustomFormatResource = typeof CustomFormatResourceSchema.infer

export const DownloadProtocolSchema = type("'unknown' | 'usenet' | 'torrent'")

export type DownloadProtocol = typeof DownloadProtocolSchema.infer

export const MovieStatusTypeSchema = type(
  "'tba' | 'announced' | 'inCinemas' | 'released' | 'deleted'",
)

export type MovieStatusType = typeof MovieStatusTypeSchema.infer

export const MediaCoverTypesSchema = type(
  "'unknown' | 'poster' | 'banner' | 'fanart' | 'screenshot' | 'headshot' | 'clearlogo'",
)

export type MediaCoverTypes = typeof MediaCoverTypesSchema.infer

export const MediaCoverSchema = type({
  'coverType?': MediaCoverTypesSchema,
  'url?': 'string | null',
  'remoteUrl?': 'string | null',
  '+': 'reject',
})

export type MediaCover = typeof MediaCoverSchema.infer

export const RatingTypeSchema = type("'user' | 'critic'")

export type RatingType = typeof RatingTypeSchema.infer

export const RatingChildSchema = type({
  'votes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'value?': 'number',
  'type?': RatingTypeSchema,
  '+': 'reject',
})

export type RatingChild = typeof RatingChildSchema.infer

export const RatingsSchema = type({
  'imdb?': RatingChildSchema,
  'tmdb?': RatingChildSchema,
  'metacritic?': RatingChildSchema,
  'rottenTomatoes?': RatingChildSchema,
  'trakt?': RatingChildSchema,
  '+': 'reject',
})

export type Ratings = typeof RatingsSchema.infer

export const MediaInfoAudioStreamResourceSchema = type({
  'language?': 'string | null',
  'codec?': 'string | null',
  'profile?': 'string | null',
  'bitrate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'channels?': 'number',
  'channelPositions?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
})

export type MediaInfoAudioStreamResource = typeof MediaInfoAudioStreamResourceSchema.infer

export const MediaInfoSubtitleStreamResourceSchema = type({
  'language?': 'string | null',
  'format?': 'string | null',
  'title?': 'string | null',
  'forced?': 'boolean | null',
  'hearingImpaired?': 'boolean | null',
  '+': 'reject',
})

export type MediaInfoSubtitleStreamResource = typeof MediaInfoSubtitleStreamResourceSchema.infer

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
  'audioStreams?': type(type(MediaInfoAudioStreamResourceSchema).array()).or('null'),
  'subtitleStreams?': type(type(MediaInfoSubtitleStreamResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type MediaInfoResource = typeof MediaInfoResourceSchema.infer

export const MovieFileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'movieId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
  'edition?': 'string | null',
  'languages?': type(type(LanguageSchema).array()).or('null'),
  'quality?': QualityModelSchema,
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'indexerFlags?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'mediaInfo?': MediaInfoResourceSchema,
  'originalFilePath?': 'string | null',
  'qualityCutoffNotMet?': 'boolean',
  '+': 'reject',
})

export type MovieFileResource = typeof MovieFileResourceSchema.infer

export const MovieCollectionResourceSchema = type({
  'title?': 'string | null',
  'tmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type MovieCollectionResource = typeof MovieCollectionResourceSchema.infer

export const MovieStatisticsResourceSchema = type({
  'movieFileCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sizeOnDisk?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'releaseGroups?': 'string[] | null',
  'movieFileQualities?': type(type(QualitySchema).array()).or('null'),
  '+': 'reject',
})

export type MovieStatisticsResource = typeof MovieStatisticsResourceSchema.infer

export const MovieResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'originalTitle?': 'string | null',
  'originalLanguage?': LanguageSchema,
  'alternateTitles?': type(type(AlternativeTitleResourceSchema).array()).or('null'),
  'secondaryYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'secondaryYearSourceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortTitle?': 'string | null',
  'sizeOnDisk?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'status?': MovieStatusTypeSchema,
  'overview?': 'string | null',
  'inCinemas?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'physicalRelease?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'digitalRelease?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'releaseDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'physicalReleaseNote?': 'string | null',
  'images?': type(type(MediaCoverSchema).array()).or('null'),
  'website?': 'string | null',
  'remotePoster?': 'string | null',
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'youTubeTrailerId?': 'string | null',
  'studio?': 'string | null',
  'path?': 'string | null',
  'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hasFile?': 'boolean | null',
  'movieFileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'monitored?': 'boolean',
  'minimumAvailability?': MovieStatusTypeSchema,
  'isAvailable?': 'boolean',
  'folderName?': 'string | null',
  'runtime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cleanTitle?': 'string | null',
  'imdbId?': 'string | null',
  'tmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'titleSlug?': 'string | null',
  'rootFolderPath?': 'string | null',
  'folder?': 'string | null',
  'certification?': 'string | null',
  'genres?': 'string[] | null',
  'keywords?': 'string[] | null',
  'tags?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'added?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'addOptions?': AddMovieOptionsSchema,
  'ratings?': RatingsSchema,
  'movieFile?': MovieFileResourceSchema,
  'collection?': MovieCollectionResourceSchema,
  'popularity?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'lastSearchTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'statistics?': MovieStatisticsResourceSchema,
  '+': 'reject',
})

export type MovieResource = typeof MovieResourceSchema.infer

export const BlocklistResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'movieId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
  'movie?': MovieResourceSchema,
  '+': 'reject',
})

export type BlocklistResource = typeof BlocklistResourceSchema.infer

export const SortDirectionSchema = type("'default' | 'ascending' | 'descending'")

export type SortDirection = typeof SortDirectionSchema.infer

export const BlocklistResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(BlocklistResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type BlocklistResourcePagingResource = typeof BlocklistResourcePagingResourceSchema.infer

export const CalendarReleaseTypeSchema = type(
  "'cinemaRelease' | 'digitalRelease' | 'physicalRelease'",
)

export type CalendarReleaseType = typeof CalendarReleaseTypeSchema.infer

export const CertificateValidationTypeSchema = type(
  "'enabled' | 'disabledForLocalAddresses' | 'disabled'",
)

export type CertificateValidationType = typeof CertificateValidationTypeSchema.infer

export const CollectionMovieResourceSchema = type({
  'tmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'imdbId?': 'string | null',
  'title?': 'string | null',
  'cleanTitle?': 'string | null',
  'sortTitle?': 'string | null',
  'status?': MovieStatusTypeSchema,
  'overview?': 'string | null',
  'runtime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'images?': type(type(MediaCoverSchema).array()).or('null'),
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ratings?': RatingsSchema,
  'genres?': 'string[] | null',
  'folder?': 'string | null',
  'isExisting?': 'boolean',
  'isExcluded?': 'boolean',
  '+': 'reject',
})

export type CollectionMovieResource = typeof CollectionMovieResourceSchema.infer

export const CollectionResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'sortTitle?': 'string | null',
  'tmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'images?': type(type(MediaCoverSchema).array()).or('null'),
  'overview?': 'string | null',
  'monitored?': 'boolean',
  'rootFolderPath?': 'string | null',
  'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'searchOnAdd?': 'boolean',
  'minimumAvailability?': MovieStatusTypeSchema,
  'movies?': type(type(CollectionMovieResourceSchema).array()).or('null'),
  'missingMovies?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tags?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  '+': 'reject',
})

export type CollectionResource = typeof CollectionResourceSchema.infer

export const CollectionUpdateResourceSchema = type({
  'collectionIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'monitored?': 'boolean | null',
  'monitorMovies?': 'boolean | null',
  'searchOnAdd?': 'boolean | null',
  'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'rootFolderPath?': 'string | null',
  'minimumAvailability?': MovieStatusTypeSchema,
  '+': 'reject',
})

export type CollectionUpdateResource = typeof CollectionUpdateResourceSchema.infer

export const ColonReplacementFormatSchema = type(
  "'delete' | 'dash' | 'spaceDash' | 'spaceDashSpace' | 'smart'",
)

export type ColonReplacementFormat = typeof ColonReplacementFormatSchema.infer

export const CommandTriggerSchema = type("'unspecified' | 'manual' | 'scheduled'")

export type CommandTrigger = typeof CommandTriggerSchema.infer

export const CommandSchema = type({
  'sendUpdatesToClient?': 'boolean',
  'updateScheduledTask?': 'boolean',
  'completionMessage?': 'string | null',
  'requiresDiskAccess?': 'boolean',
  'isExclusive?': 'boolean',
  'isTypeExclusive?': 'boolean',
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
})

export type Command = typeof CommandSchema.infer

export const CommandPrioritySchema = type("'normal' | 'high' | 'low'")

export type CommandPriority = typeof CommandPrioritySchema.infer

export const CommandStatusSchema = type(
  "'queued' | 'started' | 'completed' | 'failed' | 'aborted' | 'cancelled' | 'orphaned'",
)

export type CommandStatus = typeof CommandStatusSchema.infer

export const CommandResultSchema = type("'unknown' | 'successful' | 'unsuccessful'")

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
})

export type CommandResource = typeof CommandResourceSchema.infer

export const CreditTypeSchema = type("'cast' | 'crew'")

export type CreditType = typeof CreditTypeSchema.infer

export const CreditResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'personName?': 'string | null',
  'creditTmdbId?': 'string | null',
  'personTmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'movieMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'images?': type(type(MediaCoverSchema).array()).or('null'),
  'department?': 'string | null',
  'job?': 'string | null',
  'character?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': CreditTypeSchema,
  '+': 'reject',
})

export type CreditResource = typeof CreditResourceSchema.infer

export const CustomFilterResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': 'string | null',
  'label?': 'string | null',
  'filters?': type(type(type({ '[string]': 'unknown' })).array()).or('null'),
  '+': 'reject',
})

export type CustomFilterResource = typeof CustomFilterResourceSchema.infer

export const CustomFormatBulkResourceSchema = type({
  'ids?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'includeCustomFormatWhenRenaming?': 'boolean | null',
  '+': 'reject',
})

export type CustomFormatBulkResource = typeof CustomFormatBulkResourceSchema.infer

export const DatabaseTypeSchema = type("'sqLite' | 'postgreSQL'")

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
})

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
})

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
})

export type DownloadClientBulkResource = typeof DownloadClientBulkResourceSchema.infer

export const DownloadClientConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'downloadClientWorkingFolders?': 'string | null',
  'enableCompletedDownloadHandling?': 'boolean',
  'checkForFinishedDownloadInterval?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'autoRedownloadFailed?': 'boolean',
  'autoRedownloadFailedFromInteractiveSearch?': 'boolean',
  '+': 'reject',
})

export type DownloadClientConfigResource = typeof DownloadClientConfigResourceSchema.infer

export const ProviderMessageTypeSchema = type("'info' | 'warning' | 'error'")

export type ProviderMessageType = typeof ProviderMessageTypeSchema.infer

export const ProviderMessageSchema = type({
  'message?': 'string | null',
  'type?': ProviderMessageTypeSchema,
  '+': 'reject',
})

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
}).export().DownloadClientResourceSchema

export type DownloadClientResource = typeof DownloadClientResourceSchema.infer

export const ExtraFileTypeSchema = type("'subtitle' | 'metadata' | 'other'")

export type ExtraFileType = typeof ExtraFileTypeSchema.infer

export const ExtraFileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'movieId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'movieFileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'relativePath?': 'string | null',
  'extension?': 'string | null',
  'languageTags?': 'string[] | null',
  'title?': 'string | null',
  'type?': ExtraFileTypeSchema,
  '+': 'reject',
})

export type ExtraFileResource = typeof ExtraFileResourceSchema.infer

export const FileDateTypeSchema = type("'none' | 'cinemas' | 'release'")

export type FileDateType = typeof FileDateTypeSchema.infer

export const FileSystemEntityTypeSchema = type("'parent' | 'drive' | 'folder' | 'file'")

export type FileSystemEntityType = typeof FileSystemEntityTypeSchema.infer

export const FileSystemMediaFileResourceSchema = type({
  'path?': 'string | null',
  'relativePath?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type FileSystemMediaFileResource = typeof FileSystemMediaFileResourceSchema.infer

export const FileSystemModelSchema = type({
  'type?': FileSystemEntityTypeSchema,
  'name?': 'string | null',
  'path?': 'string | null',
  'extension?': 'string | null',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lastModified?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type FileSystemModel = typeof FileSystemModelSchema.infer

export const FileSystemResultSchema = type({
  'parent?': 'string | null',
  'directories?': type(type(FileSystemModelSchema).array()).or('null'),
  'files?': type(type(FileSystemModelSchema).array()).or('null'),
  '+': 'reject',
})

export type FileSystemResult = typeof FileSystemResultSchema.infer

export const FileSystemTypeResourceSchema = type({
  'type?': FileSystemEntityTypeSchema,
  '+': 'reject',
})

export type FileSystemTypeResource = typeof FileSystemTypeResourceSchema.infer

export const HealthCheckResultSchema = type("'ok' | 'notice' | 'warning' | 'error'")

export type HealthCheckResult = typeof HealthCheckResultSchema.infer

export const HealthResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'source?': 'string | null',
  'type?': HealthCheckResultSchema,
  'message?': 'string | null',
  'wikiUrl?': 'string | null',
  '+': 'reject',
})

export type HealthResource = typeof HealthResourceSchema.infer

export const MovieHistoryEventTypeSchema = type(
  "'unknown' | 'grabbed' | 'downloadFolderImported' | 'downloadFailed' | 'movieFileDeleted' | 'movieFolderImported' | 'movieFileRenamed' | 'downloadIgnored'",
)

export type MovieHistoryEventType = typeof MovieHistoryEventTypeSchema.infer

export const HistoryResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'movieId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
  'eventType?': MovieHistoryEventTypeSchema,
  'data?': type(type({ '[string]': 'string | null' })).or('null'),
  'movie?': MovieResourceSchema,
  '+': 'reject',
})

export type HistoryResource = typeof HistoryResourceSchema.infer

export const HistoryResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(HistoryResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type HistoryResourcePagingResource = typeof HistoryResourcePagingResourceSchema.infer

export const UpdateMechanismSchema = type("'builtIn' | 'script' | 'external' | 'apt' | 'docker'")

export type UpdateMechanism = typeof UpdateMechanismSchema.infer

export const ProxyTypeSchema = type("'http' | 'socks4' | 'socks5'")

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
})

export type HostConfigResource = typeof HostConfigResourceSchema.infer

export const ImportListBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'tags?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'applyTags?': ApplyTagsSchema,
  'enabled?': 'boolean | null',
  'enableAuto?': 'boolean | null',
  'rootFolderPath?': 'string | null',
  'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'minimumAvailability?': MovieStatusTypeSchema,
  '+': 'reject',
})

export type ImportListBulkResource = typeof ImportListBulkResourceSchema.infer

export const ImportListConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'listSyncLevel?': 'string | null',
  '+': 'reject',
})

export type ImportListConfigResource = typeof ImportListConfigResourceSchema.infer

export const ImportListExclusionBulkResourceSchema = type({
  'ids?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  '+': 'reject',
})

export type ImportListExclusionBulkResource = typeof ImportListExclusionBulkResourceSchema.infer

export const ImportListExclusionResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  ImportListExclusionResourceSchema: {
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
    'presets?': 'ImportListExclusionResourceSchema[] | null',
    'tmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'movieTitle?': 'string | null',
    'movieYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
}).export().ImportListExclusionResourceSchema

export type ImportListExclusionResource = typeof ImportListExclusionResourceSchema.infer

export const ImportListExclusionResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(ImportListExclusionResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type ImportListExclusionResourcePagingResource =
  typeof ImportListExclusionResourcePagingResourceSchema.infer

export const MovieTranslationSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'movieMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'cleanTitle?': 'string | null',
  'overview?': 'string | null',
  'language?': LanguageSchema,
  '+': 'reject',
})

export type MovieTranslation = typeof MovieTranslationSchema.infer

export const MovieMetadataSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'images?': type(type(MediaCoverSchema).array()).or('null'),
  'genres?': 'string[] | null',
  'keywords?': 'string[] | null',
  'inCinemas?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'physicalRelease?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'digitalRelease?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'certification?': 'string | null',
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ratings?': RatingsSchema,
  'collectionTmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'collectionTitle?': 'string | null',
  'lastInfoSync?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'runtime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'website?': 'string | null',
  'imdbId?': 'string | null',
  'title?': 'string | null',
  'cleanTitle?': 'string | null',
  'sortTitle?': 'string | null',
  'status?': MovieStatusTypeSchema,
  'overview?': 'string | null',
  'alternativeTitles?': type(type(AlternativeTitleSchema).array()).or('null'),
  'translations?': type(type(MovieTranslationSchema).array()).or('null'),
  'secondaryYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'youTubeTrailerId?': 'string | null',
  'studio?': 'string | null',
  'originalTitle?': 'string | null',
  'cleanOriginalTitle?': 'string | null',
  'originalLanguage?': LanguageSchema,
  'recommendations?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'popularity?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'isRecentMovie?': 'boolean',
  '+': 'reject',
})

export type MovieMetadata = typeof MovieMetadataSchema.infer

export const MovieCollectionSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'cleanTitle?': 'string | null',
  'sortTitle?': 'string | null',
  'tmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'overview?': 'string | null',
  'monitored?': 'boolean',
  'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rootFolderPath?': 'string | null',
  'searchOnAdd?': 'boolean',
  'minimumAvailability?': MovieStatusTypeSchema,
  'lastInfoSync?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'images?': type(type(MediaCoverSchema).array()).or('null'),
  'added?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'movies?': type(type(MovieMetadataSchema).array()).or('null'),
  'tags?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  '+': 'reject',
})

export type MovieCollection = typeof MovieCollectionSchema.infer

export const ImportListMoviesResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'sortTitle?': 'string | null',
  'originalLanguage?': LanguageSchema,
  'status?': MovieStatusTypeSchema,
  'overview?': 'string | null',
  'inCinemas?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'physicalRelease?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'digitalRelease?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'images?': type(type(MediaCoverSchema).array()).or('null'),
  'website?': 'string | null',
  'remotePoster?': 'string | null',
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'youTubeTrailerId?': 'string | null',
  'studio?': 'string | null',
  'runtime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'imdbId?': 'string | null',
  'tmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'folder?': 'string | null',
  'certification?': 'string | null',
  'popularity?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'genres?': 'string[] | null',
  'ratings?': RatingsSchema,
  'collection?': MovieCollectionSchema,
  'isExcluded?': 'boolean',
  'isExisting?': 'boolean',
  'isTrending?': 'boolean',
  'isPopular?': 'boolean',
  'isRecommendation?': 'boolean',
  'lists?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  '+': 'reject',
})

export type ImportListMoviesResource = typeof ImportListMoviesResourceSchema.infer

export const ImportListTypeSchema = type(
  "'program' | 'tmdb' | 'trakt' | 'plex' | 'simkl' | 'other' | 'advanced'",
)

export type ImportListType = typeof ImportListTypeSchema.infer

export const ImportListResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  MonitorTypesSchema: MonitorTypesSchema,
  MovieStatusTypeSchema: MovieStatusTypeSchema,
  ImportListTypeSchema: ImportListTypeSchema,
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
    'enabled?': 'boolean',
    'enableAuto?': 'boolean',
    'monitor?': 'MonitorTypesSchema',
    'rootFolderPath?': 'string | null',
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'searchOnAdd?': 'boolean',
    'minimumAvailability?': 'MovieStatusTypeSchema',
    'listType?': 'ImportListTypeSchema',
    'listOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'minRefreshInterval?': 'string',
    '+': 'reject',
  },
}).export().ImportListResourceSchema

export type ImportListResource = typeof ImportListResourceSchema.infer

export const RejectionTypeSchema = type("'permanent' | 'temporary'")

export type RejectionType = typeof RejectionTypeSchema.infer

export const ImportRejectionResourceSchema = type({
  'reason?': 'string | null',
  'type?': RejectionTypeSchema,
  '+': 'reject',
})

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
  '+': 'reject',
})

export type IndexerBulkResource = typeof IndexerBulkResourceSchema.infer

export const IndexerConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minimumAge?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maximumSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'retention?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rssSyncInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'preferIndexerFlags?': 'boolean',
  'availabilityDelay?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'allowHardcodedSubs?': 'boolean',
  'whitelistedHardcodedSubs?': 'string | null',
  '+': 'reject',
})

export type IndexerConfigResource = typeof IndexerConfigResourceSchema.infer

export const IndexerFlagResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'nameLower?': 'string | null',
  '+': 'reject',
})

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
    'downloadClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
}).export().IndexerResourceSchema

export type IndexerResource = typeof IndexerResourceSchema.infer

export const LanguageResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'nameLower?': 'string | null',
  '+': 'reject',
})

export type LanguageResource = typeof LanguageResourceSchema.infer

export const LocalizationLanguageResourceSchema = type({
  'identifier?': 'string | null',
  '+': 'reject',
})

export type LocalizationLanguageResource = typeof LocalizationLanguageResourceSchema.infer

export const LogFileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filename?': 'string | null',
  'lastWriteTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'contentsUrl?': 'string | null',
  'downloadUrl?': 'string | null',
  '+': 'reject',
})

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
})

export type LogResource = typeof LogResourceSchema.infer

export const LogResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(LogResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type LogResourcePagingResource = typeof LogResourcePagingResourceSchema.infer

export const ManualImportReprocessResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'path?': 'string | null',
  'movieId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'movie?': MovieResourceSchema,
  'quality?': QualityModelSchema,
  'languages?': type(type(LanguageSchema).array()).or('null'),
  'releaseGroup?': 'string | null',
  'downloadId?': 'string | null',
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'indexerFlags?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rejections?': type(type(ImportRejectionResourceSchema).array()).or('null'),
  '+': 'reject',
})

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
  'movie?': MovieResourceSchema,
  'movieFileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'releaseGroup?': 'string | null',
  'quality?': QualityModelSchema,
  'languages?': type(type(LanguageSchema).array()).or('null'),
  'qualityWeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'downloadId?': 'string | null',
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'indexerFlags?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rejections?': type(type(ImportRejectionResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type ManualImportResource = typeof ManualImportResourceSchema.infer

export const ProperDownloadTypesSchema = type("'preferAndUpgrade' | 'doNotUpgrade' | 'doNotPrefer'")

export type ProperDownloadTypes = typeof ProperDownloadTypesSchema.infer

export const RescanAfterRefreshTypeSchema = type("'always' | 'afterManual' | 'never'")

export type RescanAfterRefreshType = typeof RescanAfterRefreshTypeSchema.infer

export const MediaManagementConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'autoUnmonitorPreviouslyDownloadedMovies?': 'boolean',
  'recycleBin?': 'string | null',
  'recycleBinCleanupDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'downloadPropersAndRepacks?': ProperDownloadTypesSchema,
  'createEmptyMovieFolders?': 'boolean',
  'deleteEmptyFolders?': 'boolean',
  'fileDate?': FileDateTypeSchema,
  'rescanAfterRefresh?': RescanAfterRefreshTypeSchema,
  'autoRenameFolders?': 'boolean',
  'pathsDefaultStatic?': 'boolean',
  'setPermissionsLinux?': 'boolean',
  'chmodFolder?': 'string | null',
  'chownGroup?': 'string | null',
  'skipFreeSpaceCheckWhenImporting?': 'boolean',
  'minimumFreeSpaceWhenImporting?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'copyUsingHardlinks?': 'boolean',
  'useScriptImport?': 'boolean',
  'scriptImportPath?': 'string | null',
  'importExtraFiles?': 'boolean',
  'extraFileExtensions?': 'string | null',
  'enableMediaInfo?': 'boolean',
  '+': 'reject',
})

export type MediaManagementConfigResource = typeof MediaManagementConfigResourceSchema.infer

export const TMDbCountryCodeSchema = type(
  "'au' | 'br' | 'ca' | 'fr' | 'de' | 'gb' | 'in' | 'ie' | 'it' | 'nz' | 'ro' | 'es' | 'us'",
)

export type TMDbCountryCode = typeof TMDbCountryCodeSchema.infer

export const MetadataConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'certificationCountry?': TMDbCountryCodeSchema,
  '+': 'reject',
})

export type MetadataConfigResource = typeof MetadataConfigResourceSchema.infer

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
}).export().MetadataResourceSchema

export type MetadataResource = typeof MetadataResourceSchema.infer

export const MovieEditorResourceSchema = type({
  'movieIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'monitored?': 'boolean | null',
  'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'minimumAvailability?': MovieStatusTypeSchema,
  'rootFolderPath?': 'string | null',
  'tags?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'applyTags?': ApplyTagsSchema,
  'moveFiles?': 'boolean',
  'deleteFiles?': 'boolean',
  'addImportExclusion?': 'boolean',
  '+': 'reject',
})

export type MovieEditorResource = typeof MovieEditorResourceSchema.infer

export const MovieFileListResourceSchema = type({
  'movieFileIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'languages?': type(type(LanguageSchema).array()).or('null'),
  'quality?': QualityModelSchema,
  'edition?': 'string | null',
  'releaseGroup?': 'string | null',
  'sceneName?': 'string | null',
  'indexerFlags?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type MovieFileListResource = typeof MovieFileListResourceSchema.infer

export const MovieFolderResourceSchema = type({ 'folder?': 'string | null', '+': 'reject' })

export type MovieFolderResource = typeof MovieFolderResourceSchema.infer

export const MovieResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(MovieResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type MovieResourcePagingResource = typeof MovieResourcePagingResourceSchema.infer

export const MovieRuntimeFormatTypeSchema = type("'hoursMinutes' | 'minutes'")

export type MovieRuntimeFormatType = typeof MovieRuntimeFormatTypeSchema.infer

export const NamingConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'renameMovies?': 'boolean',
  'replaceIllegalCharacters?': 'boolean',
  'colonReplacementFormat?': ColonReplacementFormatSchema,
  'standardMovieFormat?': 'string | null',
  'movieFolderFormat?': 'string | null',
  '+': 'reject',
})

export type NamingConfigResource = typeof NamingConfigResourceSchema.infer

export const NamingExampleResourceSchema = type({
  'movieExample?': 'string | null',
  'movieFolderExample?': 'string | null',
  '+': 'reject',
})

export type NamingExampleResource = typeof NamingExampleResourceSchema.infer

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
    'onRename?': 'boolean',
    'onMovieAdded?': 'boolean',
    'onMovieDelete?': 'boolean',
    'onMovieFileDelete?': 'boolean',
    'onMovieFileDeleteForUpgrade?': 'boolean',
    'onHealthIssue?': 'boolean',
    'includeHealthWarnings?': 'boolean',
    'onHealthRestored?': 'boolean',
    'onApplicationUpdate?': 'boolean',
    'onManualInteractionRequired?': 'boolean',
    'supportsOnGrab?': 'boolean',
    'supportsOnDownload?': 'boolean',
    'supportsOnUpgrade?': 'boolean',
    'supportsOnRename?': 'boolean',
    'supportsOnMovieAdded?': 'boolean',
    'supportsOnMovieDelete?': 'boolean',
    'supportsOnMovieFileDelete?': 'boolean',
    'supportsOnMovieFileDeleteForUpgrade?': 'boolean',
    'supportsOnHealthIssue?': 'boolean',
    'supportsOnHealthRestored?': 'boolean',
    'supportsOnApplicationUpdate?': 'boolean',
    'supportsOnManualInteractionRequired?': 'boolean',
    'testCommand?': 'string | null',
    '+': 'reject',
  },
}).export().NotificationResourceSchema

export type NotificationResource = typeof NotificationResourceSchema.infer

export const ParsedMovieInfoSchema = type({
  'movieTitles?': 'string[] | null',
  'originalTitle?': 'string | null',
  'releaseTitle?': 'string | null',
  'simpleReleaseTitle?': 'string | null',
  'quality?': QualityModelSchema,
  'languages?': type(type(LanguageSchema).array()).or('null'),
  'releaseGroup?': 'string | null',
  'releaseHash?': 'string | null',
  'edition?': 'string | null',
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'imdbId?': 'string | null',
  'tmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hardcodedSubs?': 'string | null',
  'movieTitle?': 'string | null',
  'primaryMovieTitle?': 'string | null',
  '+': 'reject',
})

export type ParsedMovieInfo = typeof ParsedMovieInfoSchema.infer

export const ParseResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'parsedMovieInfo?': ParsedMovieInfoSchema,
  'movie?': MovieResourceSchema,
  'languages?': type(type(LanguageSchema).array()).or('null'),
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ParseResource = typeof ParseResourceSchema.infer

export const PingResourceSchema = type({ 'status?': 'string | null', '+': 'reject' })

export type PingResource = typeof PingResourceSchema.infer

export const ProblemDetailsSchema = type({
  'type?': 'string | null',
  'title?': 'string | null',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'detail?': 'string | null',
  'instance?': 'string | null',
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['type', 'title', 'status', 'detail', 'instance'].includes(key) ||
      type('unknown').allows(value),
  ),
)

export type ProblemDetails = typeof ProblemDetailsSchema.infer

export const ProfileFormatItemResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'format?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'score?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ProfileFormatItemResource = typeof ProfileFormatItemResourceSchema.infer

export const SeveritySchema = type("'error' | 'warning' | 'info'")

export type Severity = typeof SeveritySchema.infer

export const ValidationFailureSchema = type({
  'propertyName?': 'string | null',
  'errorMessage?': 'string | null',
  'attemptedValue?': 'unknown',
  'customState?': 'unknown',
  'severity?': SeveritySchema,
  'errorCode?': 'string | null',
  'formattedMessageArguments?': 'unknown[] | null',
  'formattedMessagePlaceholderValues?': type(type({ '[string]': 'unknown' })).or('null'),
  '+': 'reject',
})

export type ValidationFailure = typeof ValidationFailureSchema.infer

export const ProviderTestAllResultSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isValid?': 'boolean',
  'validationFailures?': type(type(ValidationFailureSchema).array()).or('null'),
  '+': 'reject',
})

export type ProviderTestAllResult = typeof ProviderTestAllResultSchema.infer

export const QualityDefinitionLimitsResourceSchema = type({
  'min?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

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
})

export type QualityDefinitionResource = typeof QualityDefinitionResourceSchema.infer

export const QualityProfileQualityItemResourceSchema = scope({
  QualitySchema: QualitySchema,
  QualityProfileQualityItemResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'quality?': 'QualitySchema',
    'items?': 'QualityProfileQualityItemResourceSchema[] | null',
    'allowed?': 'boolean',
    '+': 'reject',
  },
}).export().QualityProfileQualityItemResourceSchema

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
  'language?': LanguageSchema,
  '+': 'reject',
})

export type QualityProfileResource = typeof QualityProfileResourceSchema.infer

export const QueueBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  '+': 'reject',
})

export type QueueBulkResource = typeof QueueBulkResourceSchema.infer

export const QueueStatusSchema = type(
  "'unknown' | 'queued' | 'paused' | 'downloading' | 'completed' | 'failed' | 'warning' | 'delay' | 'downloadClientUnavailable' | 'fallback'",
)

export type QueueStatus = typeof QueueStatusSchema.infer

export const TrackedDownloadStatusSchema = type("'ok' | 'warning' | 'error'")

export type TrackedDownloadStatus = typeof TrackedDownloadStatusSchema.infer

export const TrackedDownloadStateSchema = type(
  "'downloading' | 'importBlocked' | 'importPending' | 'importing' | 'imported' | 'failedPending' | 'failed' | 'ignored'",
)

export type TrackedDownloadState = typeof TrackedDownloadStateSchema.infer

export const TrackedDownloadStatusMessageSchema = type({
  'title?': 'string | null',
  'messages?': 'string[] | null',
  '+': 'reject',
})

export type TrackedDownloadStatusMessage = typeof TrackedDownloadStatusMessageSchema.infer

export const QueueResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'movieId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'movie?': MovieResourceSchema,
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
  'sizeleft?': 'number',
  'timeleft?': 'string | null',
  '+': 'reject',
})

export type QueueResource = typeof QueueResourceSchema.infer

export const QueueResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(QueueResourceSchema).array()).or('null'),
  '+': 'reject',
})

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
})

export type QueueStatusResource = typeof QueueStatusResourceSchema.infer

export const ReleaseHistoryResourceSchema = type({
  'grabbed?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'failed?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type ReleaseHistoryResource = typeof ReleaseHistoryResourceSchema.infer

export const ReleaseProfileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'enabled?': 'boolean',
  'required?': 'unknown',
  'ignored?': 'unknown',
  'indexerId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tags?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  '+': 'reject',
})

export type ReleaseProfileResource = typeof ReleaseProfileResourceSchema.infer

export const ReleaseResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'guid?': 'string | null',
  'quality?': QualityModelSchema,
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'history?': ReleaseHistoryResourceSchema,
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
  'sceneSource?': 'boolean',
  'movieTitles?': 'string[] | null',
  'languages?': type(type(LanguageSchema).array()).or('null'),
  'mappedMovieId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'approved?': 'boolean',
  'temporarilyRejected?': 'boolean',
  'rejected?': 'boolean',
  'tmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'imdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rejections?': 'string[] | null',
  'publishDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'commentUrl?': 'string | null',
  'downloadUrl?': 'string | null',
  'infoUrl?': 'string | null',
  'movieRequested?': 'boolean',
  'downloadAllowed?': 'boolean',
  'releaseWeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'edition?': 'string | null',
  'magnetUrl?': 'string | null',
  'infoHash?': 'string | null',
  'seeders?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'leechers?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'protocol?': DownloadProtocolSchema,
  'indexerFlags?': 'unknown',
  'movieId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'downloadClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'downloadClient?': 'string | null',
  'shouldOverride?': 'boolean | null',
  '+': 'reject',
})

export type ReleaseResource = typeof ReleaseResourceSchema.infer

export const RemotePathMappingResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'host?': 'string | null',
  'remotePath?': 'string | null',
  'localPath?': 'string | null',
  '+': 'reject',
})

export type RemotePathMappingResource = typeof RemotePathMappingResourceSchema.infer

export const RenameMovieResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'movieId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'movieFileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'existingPath?': 'string | null',
  'newPath?': 'string | null',
  '+': 'reject',
})

export type RenameMovieResource = typeof RenameMovieResourceSchema.infer

export const UnmappedFolderSchema = type({
  'name?': 'string | null',
  'path?': 'string | null',
  'relativePath?': 'string | null',
  '+': 'reject',
})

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
  'unmappedFolders?': type(type(UnmappedFolderSchema).array()).or('null'),
  '+': 'reject',
})

export type RootFolderResource = typeof RootFolderResourceSchema.infer

export const RuntimeModeSchema = type("'console' | 'service' | 'tray'")

export type RuntimeMode = typeof RuntimeModeSchema.infer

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
  'databaseType?': DatabaseTypeSchema,
  'databaseVersion?': 'string | null',
  'authentication?': AuthenticationTypeSchema,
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
  '+': 'reject',
})

export type SystemResource = typeof SystemResourceSchema.infer

export const SystemRestartResourceSchema = type({ 'restarting?': 'boolean', '+': 'reject' })

export type SystemRestartResource = typeof SystemRestartResourceSchema.infer

export const SystemShutdownResourceSchema = type({ 'shuttingDown?': 'boolean', '+': 'reject' })

export type SystemShutdownResource = typeof SystemShutdownResourceSchema.infer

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
  'releaseProfileIds?': type(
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
  'movieIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type TagDetailsResource = typeof TagDetailsResourceSchema.infer

export const TagResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'label?': 'string | null',
  '+': 'reject',
})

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
})

export type TaskResource = typeof TaskResourceSchema.infer

export const UiConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'firstDayOfWeek?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'calendarWeekColumnHeader?': 'string | null',
  'movieRuntimeFormat?': MovieRuntimeFormatTypeSchema,
  'shortDateFormat?': 'string | null',
  'longDateFormat?': 'string | null',
  'timeFormat?': 'string | null',
  'showRelativeDates?': 'boolean',
  'enableColorImpairedMode?': 'boolean',
  'movieInfoLanguage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'uiLanguage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'theme?': 'string | null',
  '+': 'reject',
})

export type UiConfigResource = typeof UiConfigResourceSchema.infer

export const UpdateChangesSchema = type({
  'new?': 'string[] | null',
  'fixed?': 'string[] | null',
  '+': 'reject',
})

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
})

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

export const getApiV3AlttitleHandler = defineHandler({
  query: {
    '~standard': type({
      'movieId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'movieMetadataId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(AlternativeTitleResourceSchema).array()['~standard'] },
})

export const getApiV3AlttitleIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AlternativeTitleResourceSchema['~standard'] },
})

export const getApiHandler = defineHandler({
  response: { '~standard': ApiInfoResourceSchema['~standard'] },
})

export const getApiV3AutotaggingHandler = defineHandler({
  response: { '~standard': type(AutoTaggingResourceSchema).array()['~standard'] },
})

export const postApiV3AutotaggingHandler = defineHandler({
  json: { '~standard': AutoTaggingResourceSchema['~standard'] },
  response: { '~standard': AutoTaggingResourceSchema['~standard'] },
})

export const getApiV3AutotaggingIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AutoTaggingResourceSchema['~standard'] },
})

export const putApiV3AutotaggingIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AutoTaggingResourceSchema['~standard'] },
  response: { '~standard': AutoTaggingResourceSchema['~standard'] },
})

export const deleteApiV3AutotaggingIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV3AutotaggingSchemaHandler = defineHandler({
  response: { '~standard': type(AutoTaggingSpecificationSchemaSchema).array()['~standard'] },
})

export const getApiV3SystemBackupHandler = defineHandler({
  response: { '~standard': type(BackupResourceSchema).array()['~standard'] },
})

export const deleteApiV3SystemBackupIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postApiV3SystemBackupRestoreIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BackupRestoreResourceSchema['~standard'] },
})

export const postApiV3SystemBackupRestoreUploadHandler = defineHandler({
  response: { '~standard': BackupRestoreResourceSchema['~standard'] },
})

export const getApiV3BlocklistHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sortKey?': 'string',
      'sortDirection?': SortDirectionSchema,
      'movieIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'protocols?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(DownloadProtocolSchema).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BlocklistResourcePagingResourceSchema['~standard'] },
})

export const getApiV3BlocklistMovieHandler = defineHandler({
  query: {
    '~standard': type({
      'movieId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(BlocklistResourceSchema).array()['~standard'] },
})

export const deleteApiV3BlocklistIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const deleteApiV3BlocklistBulkHandler = defineHandler({
  json: { '~standard': BlocklistBulkResourceSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getApiV3CalendarHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'unmonitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tags?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(MovieResourceSchema).array()['~standard'] },
})

export const getApiV3CollectionHandler = defineHandler({
  query: {
    '~standard': type({
      'tmdbId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(CollectionResourceSchema).array()['~standard'] },
})

export const putApiV3CollectionHandler = defineHandler({
  json: { '~standard': CollectionUpdateResourceSchema['~standard'] },
  response: { '~standard': type(CollectionResourceSchema).array()['~standard'] },
})

export const getApiV3CollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CollectionResourceSchema['~standard'] },
})

export const putApiV3CollectionIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CollectionResourceSchema['~standard'] },
  response: { '~standard': CollectionResourceSchema['~standard'] },
})

export const getApiV3CommandHandler = defineHandler({
  response: { '~standard': type(CommandResourceSchema).array()['~standard'] },
})

export const postApiV3CommandHandler = defineHandler({
  json: { '~standard': CommandResourceSchema['~standard'] },
  response: { '~standard': CommandResourceSchema['~standard'] },
})

export const getApiV3CommandIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CommandResourceSchema['~standard'] },
})

export const deleteApiV3CommandIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV3CreditHandler = defineHandler({
  query: {
    '~standard': type({
      'movieId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'movieMetadataId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(CreditResourceSchema).array()['~standard'] },
})

export const getApiV3CreditIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CreditResourceSchema['~standard'] },
})

export const getApiV3CustomfilterHandler = defineHandler({
  response: { '~standard': type(CustomFilterResourceSchema).array()['~standard'] },
})

export const postApiV3CustomfilterHandler = defineHandler({
  json: { '~standard': CustomFilterResourceSchema['~standard'] },
  response: { '~standard': CustomFilterResourceSchema['~standard'] },
})

export const getApiV3CustomfilterIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CustomFilterResourceSchema['~standard'] },
})

export const putApiV3CustomfilterIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CustomFilterResourceSchema['~standard'] },
  response: { '~standard': CustomFilterResourceSchema['~standard'] },
})

export const deleteApiV3CustomfilterIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV3CustomformatHandler = defineHandler({
  response: { '~standard': type(CustomFormatResourceSchema).array()['~standard'] },
})

export const postApiV3CustomformatHandler = defineHandler({
  json: { '~standard': CustomFormatResourceSchema['~standard'] },
  response: { '~standard': CustomFormatResourceSchema['~standard'] },
})

export const getApiV3CustomformatIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CustomFormatResourceSchema['~standard'] },
})

export const putApiV3CustomformatIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CustomFormatResourceSchema['~standard'] },
  response: { '~standard': CustomFormatResourceSchema['~standard'] },
})

export const deleteApiV3CustomformatIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const putApiV3CustomformatBulkHandler = defineHandler({
  json: { '~standard': CustomFormatBulkResourceSchema['~standard'] },
  response: { '~standard': type(CustomFormatResourceSchema).array()['~standard'] },
})

export const deleteApiV3CustomformatBulkHandler = defineHandler({
  json: { '~standard': CustomFormatBulkResourceSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getApiV3CustomformatSchemaHandler = defineHandler({
  response: { '~standard': type(CustomFormatSpecificationSchemaSchema).array()['~standard'] },
})

export const getApiV3WantedCutoffHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sortKey?': 'string',
      'sortDirection?': SortDirectionSchema,
      'monitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': MovieResourcePagingResourceSchema['~standard'] },
})

export const getApiV3DelayprofileHandler = defineHandler({
  response: { '~standard': type(DelayProfileResourceSchema).array()['~standard'] },
})

export const postApiV3DelayprofileHandler = defineHandler({
  json: { '~standard': DelayProfileResourceSchema['~standard'] },
  response: { '~standard': DelayProfileResourceSchema['~standard'] },
})

export const getApiV3DelayprofileIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': DelayProfileResourceSchema['~standard'] },
})

export const putApiV3DelayprofileIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': DelayProfileResourceSchema['~standard'] },
  response: { '~standard': DelayProfileResourceSchema['~standard'] },
})

export const deleteApiV3DelayprofileIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const putApiV3DelayprofileReorderIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'after?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(DelayProfileResourceSchema).array()['~standard'] },
})

export const getApiV3DiskspaceHandler = defineHandler({
  response: { '~standard': type(DiskSpaceResourceSchema).array()['~standard'] },
})

export const getApiV3DownloadclientHandler = defineHandler({
  response: { '~standard': type(DownloadClientResourceSchema).array()['~standard'] },
})

export const postApiV3DownloadclientHandler = defineHandler({
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': DownloadClientResourceSchema['~standard'] },
  response: { '~standard': DownloadClientResourceSchema['~standard'] },
})

export const getApiV3DownloadclientIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': DownloadClientResourceSchema['~standard'] },
})

export const putApiV3DownloadclientIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': DownloadClientResourceSchema['~standard'] },
  response: { '~standard': DownloadClientResourceSchema['~standard'] },
})

export const deleteApiV3DownloadclientIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putApiV3DownloadclientBulkHandler = defineHandler({
  json: { '~standard': DownloadClientBulkResourceSchema['~standard'] },
  response: { '~standard': type(DownloadClientResourceSchema).array()['~standard'] },
})

export const deleteApiV3DownloadclientBulkHandler = defineHandler({
  json: { '~standard': DownloadClientBulkResourceSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getApiV3DownloadclientSchemaHandler = defineHandler({
  response: { '~standard': type(DownloadClientResourceSchema).array()['~standard'] },
})

export const postApiV3DownloadclientTestHandler = defineHandler({
  query: {
    '~standard': type({
      'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': DownloadClientResourceSchema['~standard'] },
})

export const postApiV3DownloadclientTestallHandler = defineHandler({
  response: { '~standard': type(ProviderTestAllResultSchema).array()['~standard'] },
})

export const postApiV3DownloadclientActionNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': DownloadClientResourceSchema['~standard'] },
})

export const getApiV3ConfigDownloadclientHandler = defineHandler({
  response: { '~standard': DownloadClientConfigResourceSchema['~standard'] },
})

export const getApiV3ConfigDownloadclientIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': DownloadClientConfigResourceSchema['~standard'] },
})

export const putApiV3ConfigDownloadclientIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': DownloadClientConfigResourceSchema['~standard'] },
  response: { '~standard': DownloadClientConfigResourceSchema['~standard'] },
})

export const getApiV3ExtrafileHandler = defineHandler({
  query: {
    '~standard': type({
      'movieId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ExtraFileResourceSchema).array()['~standard'] },
})

export const getApiV3FilesystemHandler = defineHandler({
  query: {
    '~standard': type({
      'path?': 'string',
      'includeFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'allowFoldersWithoutTrailingSlashes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': FileSystemResultSchema['~standard'] },
})

export const getApiV3FilesystemTypeHandler = defineHandler({
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
  response: { '~standard': FileSystemTypeResourceSchema['~standard'] },
})

export const getApiV3FilesystemMediafilesHandler = defineHandler({
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
  response: { '~standard': type(FileSystemMediaFileResourceSchema).array()['~standard'] },
})

export const getApiV3HealthHandler = defineHandler({
  response: { '~standard': type(HealthResourceSchema).array()['~standard'] },
})

export const getApiV3HistoryHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sortKey?': 'string',
      'sortDirection?': SortDirectionSchema,
      'includeMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'eventType?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'downloadId?': 'string',
      'movieIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'languages?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'quality?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': HistoryResourcePagingResourceSchema['~standard'] },
})

export const getApiV3HistorySinceHandler = defineHandler({
  query: {
    '~standard': type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'eventType?': MovieHistoryEventTypeSchema,
      'includeMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(HistoryResourceSchema).array()['~standard'] },
})

export const getApiV3HistoryMovieHandler = defineHandler({
  query: {
    '~standard': type({
      'movieId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'eventType?': MovieHistoryEventTypeSchema,
      'includeMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(HistoryResourceSchema).array()['~standard'] },
})

export const postApiV3HistoryFailedIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getApiV3ConfigHostHandler = defineHandler({
  response: { '~standard': HostConfigResourceSchema['~standard'] },
})

export const getApiV3ConfigHostIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': HostConfigResourceSchema['~standard'] },
})

export const putApiV3ConfigHostIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': HostConfigResourceSchema['~standard'] },
  response: { '~standard': HostConfigResourceSchema['~standard'] },
})

export const getApiV3ImportlistHandler = defineHandler({
  response: { '~standard': type(ImportListResourceSchema).array()['~standard'] },
})

export const postApiV3ImportlistHandler = defineHandler({
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ImportListResourceSchema['~standard'] },
  response: { '~standard': ImportListResourceSchema['~standard'] },
})

export const getApiV3ImportlistIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ImportListResourceSchema['~standard'] },
})

export const putApiV3ImportlistIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ImportListResourceSchema['~standard'] },
  response: { '~standard': ImportListResourceSchema['~standard'] },
})

export const deleteApiV3ImportlistIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putApiV3ImportlistBulkHandler = defineHandler({
  json: { '~standard': ImportListBulkResourceSchema['~standard'] },
  response: { '~standard': type(ImportListResourceSchema).array()['~standard'] },
})

export const deleteApiV3ImportlistBulkHandler = defineHandler({
  json: { '~standard': ImportListBulkResourceSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getApiV3ImportlistSchemaHandler = defineHandler({
  response: { '~standard': type(ImportListResourceSchema).array()['~standard'] },
})

export const postApiV3ImportlistTestHandler = defineHandler({
  query: {
    '~standard': type({
      'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ImportListResourceSchema['~standard'] },
})

export const postApiV3ImportlistTestallHandler = defineHandler({
  response: { '~standard': type(ProviderTestAllResultSchema).array()['~standard'] },
})

export const postApiV3ImportlistActionNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': ImportListResourceSchema['~standard'] },
})

export const getApiV3ConfigImportlistHandler = defineHandler({
  response: { '~standard': ImportListConfigResourceSchema['~standard'] },
})

export const getApiV3ConfigImportlistIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ImportListConfigResourceSchema['~standard'] },
})

export const putApiV3ConfigImportlistIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ImportListConfigResourceSchema['~standard'] },
  response: { '~standard': ImportListConfigResourceSchema['~standard'] },
})

export const getApiV3ExclusionsHandler = defineHandler({
  response: { '~standard': type(ImportListExclusionResourceSchema).array()['~standard'] },
})

export const postApiV3ExclusionsHandler = defineHandler({
  json: { '~standard': ImportListExclusionResourceSchema['~standard'] },
  response: { '~standard': ImportListExclusionResourceSchema['~standard'] },
})

export const getApiV3ExclusionsPagedHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sortKey?': 'string',
      'sortDirection?': SortDirectionSchema,
    })['~standard'],
  },
  response: { '~standard': ImportListExclusionResourcePagingResourceSchema['~standard'] },
})

export const getApiV3ExclusionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ImportListExclusionResourceSchema['~standard'] },
})

export const putApiV3ExclusionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ImportListExclusionResourceSchema['~standard'] },
  response: { '~standard': ImportListExclusionResourceSchema['~standard'] },
})

export const deleteApiV3ExclusionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiV3ExclusionsBulkHandler = defineHandler({
  json: { '~standard': type(ImportListExclusionResourceSchema).array()['~standard'] },
  response: { '~standard': type(ImportListExclusionResourceSchema).array()['~standard'] },
})

export const deleteApiV3ExclusionsBulkHandler = defineHandler({
  json: { '~standard': ImportListExclusionBulkResourceSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getApiV3ImportlistMovieHandler = defineHandler({
  query: {
    '~standard': type({
      'includeRecommendations?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeTrending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includePopular?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(ImportListMoviesResourceSchema).array()['~standard'] },
})

export const postApiV3ImportlistMovieHandler = defineHandler({
  json: { '~standard': type(MovieResourceSchema).array()['~standard'] },
  response: { '~standard': type(MovieResourceSchema).array()['~standard'] },
})

export const getApiV3IndexerHandler = defineHandler({
  response: { '~standard': type(IndexerResourceSchema).array()['~standard'] },
})

export const postApiV3IndexerHandler = defineHandler({
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IndexerResourceSchema['~standard'] },
  response: { '~standard': IndexerResourceSchema['~standard'] },
})

export const getApiV3IndexerIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': IndexerResourceSchema['~standard'] },
})

export const putApiV3IndexerIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IndexerResourceSchema['~standard'] },
  response: { '~standard': IndexerResourceSchema['~standard'] },
})

export const deleteApiV3IndexerIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putApiV3IndexerBulkHandler = defineHandler({
  json: { '~standard': IndexerBulkResourceSchema['~standard'] },
  response: { '~standard': type(IndexerResourceSchema).array()['~standard'] },
})

export const deleteApiV3IndexerBulkHandler = defineHandler({
  json: { '~standard': IndexerBulkResourceSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getApiV3IndexerSchemaHandler = defineHandler({
  response: { '~standard': type(IndexerResourceSchema).array()['~standard'] },
})

export const postApiV3IndexerTestHandler = defineHandler({
  query: {
    '~standard': type({
      'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IndexerResourceSchema['~standard'] },
})

export const postApiV3IndexerTestallHandler = defineHandler({
  response: { '~standard': type(ProviderTestAllResultSchema).array()['~standard'] },
})

export const postApiV3IndexerActionNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': IndexerResourceSchema['~standard'] },
})

export const getApiV3ConfigIndexerHandler = defineHandler({
  response: { '~standard': IndexerConfigResourceSchema['~standard'] },
})

export const getApiV3ConfigIndexerIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': IndexerConfigResourceSchema['~standard'] },
})

export const putApiV3ConfigIndexerIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': IndexerConfigResourceSchema['~standard'] },
  response: { '~standard': IndexerConfigResourceSchema['~standard'] },
})

export const getApiV3IndexerflagHandler = defineHandler({
  response: { '~standard': type(IndexerFlagResourceSchema).array()['~standard'] },
})

export const getApiV3LanguageHandler = defineHandler({
  response: { '~standard': type(LanguageResourceSchema).array()['~standard'] },
})

export const getApiV3LanguageIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': LanguageResourceSchema['~standard'] },
})

export const getApiV3LocalizationHandler = defineHandler({})

export const getApiV3LocalizationLanguageHandler = defineHandler({
  response: { '~standard': LocalizationLanguageResourceSchema['~standard'] },
})

export const getApiV3LogHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sortKey?': 'string',
      'sortDirection?': SortDirectionSchema,
      'level?': 'string',
    })['~standard'],
  },
  response: { '~standard': LogResourcePagingResourceSchema['~standard'] },
})

export const getApiV3LogFileHandler = defineHandler({
  response: { '~standard': type(LogFileResourceSchema).array()['~standard'] },
})

export const getApiV3LogFileFilenameHandler = defineHandler({
  param: {
    '~standard': type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) })['~standard'],
  },
})

export const getApiV3ManualimportHandler = defineHandler({
  query: {
    '~standard': type({
      'folder?': 'string',
      'downloadId?': 'string',
      'movieId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filterExistingFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(ManualImportResourceSchema).array()['~standard'] },
})

export const postApiV3ManualimportHandler = defineHandler({
  json: { '~standard': type(ManualImportReprocessResourceSchema).array()['~standard'] },
  response: { '~standard': type(ManualImportReprocessResourceSchema).array()['~standard'] },
})

export const getApiV3MediacoverMovieIdFilenameHandler = defineHandler({
  param: {
    '~standard': type({
      movieId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      filename: type('string').and(/(.+)\.(jpg|png|gif)/),
    })['~standard'],
  },
})

export const getApiV3ConfigMediamanagementHandler = defineHandler({
  response: { '~standard': MediaManagementConfigResourceSchema['~standard'] },
})

export const getApiV3ConfigMediamanagementIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MediaManagementConfigResourceSchema['~standard'] },
})

export const putApiV3ConfigMediamanagementIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': MediaManagementConfigResourceSchema['~standard'] },
  response: { '~standard': MediaManagementConfigResourceSchema['~standard'] },
})

export const getApiV3MetadataHandler = defineHandler({
  response: { '~standard': type(MetadataResourceSchema).array()['~standard'] },
})

export const postApiV3MetadataHandler = defineHandler({
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': MetadataResourceSchema['~standard'] },
  response: { '~standard': MetadataResourceSchema['~standard'] },
})

export const getApiV3MetadataIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MetadataResourceSchema['~standard'] },
})

export const putApiV3MetadataIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': MetadataResourceSchema['~standard'] },
  response: { '~standard': MetadataResourceSchema['~standard'] },
})

export const deleteApiV3MetadataIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getApiV3MetadataSchemaHandler = defineHandler({
  response: { '~standard': type(MetadataResourceSchema).array()['~standard'] },
})

export const postApiV3MetadataTestHandler = defineHandler({
  query: {
    '~standard': type({
      'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': MetadataResourceSchema['~standard'] },
})

export const postApiV3MetadataTestallHandler = defineHandler({
  response: { '~standard': type(ProviderTestAllResultSchema).array()['~standard'] },
})

export const postApiV3MetadataActionNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': MetadataResourceSchema['~standard'] },
})

export const getApiV3ConfigMetadataHandler = defineHandler({
  response: { '~standard': MetadataConfigResourceSchema['~standard'] },
})

export const getApiV3ConfigMetadataIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MetadataConfigResourceSchema['~standard'] },
})

export const putApiV3ConfigMetadataIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': MetadataConfigResourceSchema['~standard'] },
  response: { '~standard': MetadataConfigResourceSchema['~standard'] },
})

export const getApiV3WantedMissingHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sortKey?': 'string',
      'sortDirection?': SortDirectionSchema,
      'monitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': MovieResourcePagingResourceSchema['~standard'] },
})

export const getApiV3MovieHandler = defineHandler({
  query: {
    '~standard': type({
      'tmdbId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'excludeLocalCovers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'languageId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(MovieResourceSchema).array()['~standard'] },
})

export const postApiV3MovieHandler = defineHandler({
  json: { '~standard': MovieResourceSchema['~standard'] },
  response: { '~standard': MovieResourceSchema['~standard'] },
})

export const getApiV3MovieIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MovieResourceSchema['~standard'] },
})

export const putApiV3MovieIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'moveFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': MovieResourceSchema['~standard'] },
  response: { '~standard': MovieResourceSchema['~standard'] },
})

export const deleteApiV3MovieIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'deleteFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'addImportExclusion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const putApiV3MovieEditorHandler = defineHandler({
  json: { '~standard': MovieEditorResourceSchema['~standard'] },
  response: { '~standard': type(MovieResourceSchema).array()['~standard'] },
})

export const deleteApiV3MovieEditorHandler = defineHandler({
  json: { '~standard': MovieEditorResourceSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getApiV3MoviefileHandler = defineHandler({
  query: {
    '~standard': type({
      'movieId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'movieFileIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(MovieFileResourceSchema).array()['~standard'] },
})

export const getApiV3MoviefileIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MovieFileResourceSchema['~standard'] },
})

export const putApiV3MoviefileIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': MovieFileResourceSchema['~standard'] },
  response: { '~standard': MovieFileResourceSchema['~standard'] },
})

export const deleteApiV3MoviefileIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const putApiV3MoviefileEditorHandler = defineHandler({
  json: { '~standard': MovieFileListResourceSchema['~standard'] },
  response: { '~standard': type(MovieFileResourceSchema).array()['~standard'] },
})

export const putApiV3MoviefileBulkHandler = defineHandler({
  json: { '~standard': type(MovieFileResourceSchema).array()['~standard'] },
  response: { '~standard': type(MovieFileResourceSchema).array()['~standard'] },
})

export const deleteApiV3MoviefileBulkHandler = defineHandler({
  json: { '~standard': MovieFileListResourceSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getApiV3MovieIdFolderHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MovieFolderResourceSchema['~standard'] },
})

export const postApiV3MovieImportHandler = defineHandler({
  json: { '~standard': type(MovieResourceSchema).array()['~standard'] },
  response: { '~standard': type(MovieResourceSchema).array()['~standard'] },
})

export const getApiV3MovieLookupTmdbHandler = defineHandler({
  query: {
    '~standard': type({
      'tmdbId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MovieResourceSchema['~standard'] },
})

export const getApiV3MovieLookupImdbHandler = defineHandler({
  query: { '~standard': type({ 'imdbId?': 'string' })['~standard'] },
  response: { '~standard': MovieResourceSchema['~standard'] },
})

export const getApiV3MovieLookupHandler = defineHandler({
  query: { '~standard': type({ 'term?': 'string' })['~standard'] },
  response: { '~standard': type(MovieResourceSchema).array()['~standard'] },
})

export const getApiV3ConfigNamingHandler = defineHandler({
  response: { '~standard': NamingConfigResourceSchema['~standard'] },
})

export const getApiV3ConfigNamingIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': NamingConfigResourceSchema['~standard'] },
})

export const putApiV3ConfigNamingIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': NamingConfigResourceSchema['~standard'] },
  response: { '~standard': NamingConfigResourceSchema['~standard'] },
})

export const getApiV3ConfigNamingExamplesHandler = defineHandler({
  query: {
    '~standard': type({
      'renameMovies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'replaceIllegalCharacters?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'colonReplacementFormat?': ColonReplacementFormatSchema,
      'standardMovieFormat?': 'string',
      'movieFolderFormat?': 'string',
      'id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'resourceName?': 'string',
    })['~standard'],
  },
  response: { '~standard': NamingExampleResourceSchema['~standard'] },
})

export const getApiV3NotificationHandler = defineHandler({
  response: { '~standard': type(NotificationResourceSchema).array()['~standard'] },
})

export const postApiV3NotificationHandler = defineHandler({
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': NotificationResourceSchema['~standard'] },
  response: { '~standard': NotificationResourceSchema['~standard'] },
})

export const getApiV3NotificationIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': NotificationResourceSchema['~standard'] },
})

export const putApiV3NotificationIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': NotificationResourceSchema['~standard'] },
  response: { '~standard': NotificationResourceSchema['~standard'] },
})

export const deleteApiV3NotificationIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getApiV3NotificationSchemaHandler = defineHandler({
  response: { '~standard': type(NotificationResourceSchema).array()['~standard'] },
})

export const postApiV3NotificationTestHandler = defineHandler({
  query: {
    '~standard': type({
      'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': NotificationResourceSchema['~standard'] },
})

export const postApiV3NotificationTestallHandler = defineHandler({
  response: { '~standard': type(ProviderTestAllResultSchema).array()['~standard'] },
})

export const postApiV3NotificationActionNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': NotificationResourceSchema['~standard'] },
})

export const getApiV3ParseHandler = defineHandler({
  query: { '~standard': type({ 'title?': 'string' })['~standard'] },
  response: { '~standard': ParseResourceSchema['~standard'] },
})

export const getApiV3QualitydefinitionIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': QualityDefinitionResourceSchema['~standard'] },
})

export const putApiV3QualitydefinitionIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': QualityDefinitionResourceSchema['~standard'] },
  response: { '~standard': QualityDefinitionResourceSchema['~standard'] },
})

export const getApiV3QualitydefinitionHandler = defineHandler({
  response: { '~standard': type(QualityDefinitionResourceSchema).array()['~standard'] },
})

export const putApiV3QualitydefinitionUpdateHandler = defineHandler({
  json: { '~standard': type(QualityDefinitionResourceSchema).array()['~standard'] },
  response: { '~standard': type(QualityDefinitionResourceSchema).array()['~standard'] },
})

export const getApiV3QualitydefinitionLimitsHandler = defineHandler({
  response: { '~standard': QualityDefinitionLimitsResourceSchema['~standard'] },
})

export const getApiV3QualityprofileHandler = defineHandler({
  response: { '~standard': type(QualityProfileResourceSchema).array()['~standard'] },
})

export const postApiV3QualityprofileHandler = defineHandler({
  json: { '~standard': QualityProfileResourceSchema['~standard'] },
  response: { '~standard': QualityProfileResourceSchema['~standard'] },
})

export const getApiV3QualityprofileIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': QualityProfileResourceSchema['~standard'] },
})

export const putApiV3QualityprofileIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': QualityProfileResourceSchema['~standard'] },
  response: { '~standard': QualityProfileResourceSchema['~standard'] },
})

export const deleteApiV3QualityprofileIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV3QualityprofileSchemaHandler = defineHandler({
  response: { '~standard': QualityProfileResourceSchema['~standard'] },
})

export const deleteApiV3QueueIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'removeFromClient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'blocklist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'skipRedownload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'changeCategory?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const deleteApiV3QueueBulkHandler = defineHandler({
  query: {
    '~standard': type({
      'removeFromClient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'blocklist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'skipRedownload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'changeCategory?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': QueueBulkResourceSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getApiV3QueueHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sortKey?': 'string',
      'sortDirection?': SortDirectionSchema,
      'includeUnknownMovieItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'movieIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'protocol?': DownloadProtocolSchema,
      'languages?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'quality?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(QueueStatusSchema).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': QueueResourcePagingResourceSchema['~standard'] },
})

export const postApiV3QueueGrabIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postApiV3QueueGrabBulkHandler = defineHandler({
  json: { '~standard': QueueBulkResourceSchema['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getApiV3QueueDetailsHandler = defineHandler({
  query: {
    '~standard': type({
      'movieId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'includeMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(QueueResourceSchema).array()['~standard'] },
})

export const getApiV3QueueStatusHandler = defineHandler({
  response: { '~standard': QueueStatusResourceSchema['~standard'] },
})

export const getApiV3ReleaseHandler = defineHandler({
  query: {
    '~standard': type({
      'movieId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ReleaseResourceSchema).array()['~standard'] },
})

export const postApiV3ReleaseHandler = defineHandler({
  json: { '~standard': ReleaseResourceSchema['~standard'] },
  response: { '~standard': ReleaseResourceSchema['~standard'] },
})

export const getApiV3ReleaseprofileHandler = defineHandler({
  response: { '~standard': type(ReleaseProfileResourceSchema).array()['~standard'] },
})

export const postApiV3ReleaseprofileHandler = defineHandler({
  json: { '~standard': ReleaseProfileResourceSchema['~standard'] },
  response: { '~standard': ReleaseProfileResourceSchema['~standard'] },
})

export const getApiV3ReleaseprofileIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ReleaseProfileResourceSchema['~standard'] },
})

export const putApiV3ReleaseprofileIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ReleaseProfileResourceSchema['~standard'] },
  response: { '~standard': ReleaseProfileResourceSchema['~standard'] },
})

export const deleteApiV3ReleaseprofileIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiV3ReleasePushHandler = defineHandler({
  json: { '~standard': ReleaseResourceSchema['~standard'] },
  response: { '~standard': type(ReleaseResourceSchema).array()['~standard'] },
})

export const getApiV3RemotepathmappingHandler = defineHandler({
  response: { '~standard': type(RemotePathMappingResourceSchema).array()['~standard'] },
})

export const postApiV3RemotepathmappingHandler = defineHandler({
  json: { '~standard': RemotePathMappingResourceSchema['~standard'] },
  response: { '~standard': RemotePathMappingResourceSchema['~standard'] },
})

export const getApiV3RemotepathmappingIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': RemotePathMappingResourceSchema['~standard'] },
})

export const putApiV3RemotepathmappingIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': RemotePathMappingResourceSchema['~standard'] },
  response: { '~standard': RemotePathMappingResourceSchema['~standard'] },
})

export const deleteApiV3RemotepathmappingIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV3RenameHandler = defineHandler({
  query: {
    '~standard': type({
      'movieId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(RenameMovieResourceSchema).array()['~standard'] },
})

export const getApiV3RootfolderHandler = defineHandler({
  response: { '~standard': type(RootFolderResourceSchema).array()['~standard'] },
})

export const postApiV3RootfolderHandler = defineHandler({
  json: { '~standard': RootFolderResourceSchema['~standard'] },
  response: { '~standard': RootFolderResourceSchema['~standard'] },
})

export const getApiV3RootfolderIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': RootFolderResourceSchema['~standard'] },
})

export const deleteApiV3RootfolderIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV3SystemStatusHandler = defineHandler({
  response: { '~standard': SystemResourceSchema['~standard'] },
})

export const getApiV3SystemRoutesHandler = defineHandler({})

export const getApiV3SystemRoutesDuplicateHandler = defineHandler({
  response: { '~standard': type({ '[string]': 'string[]' })['~standard'] },
})

export const postApiV3SystemShutdownHandler = defineHandler({
  response: { '~standard': SystemShutdownResourceSchema['~standard'] },
})

export const postApiV3SystemRestartHandler = defineHandler({
  response: { '~standard': SystemRestartResourceSchema['~standard'] },
})

export const getApiV3TagHandler = defineHandler({
  response: { '~standard': type(TagResourceSchema).array()['~standard'] },
})

export const postApiV3TagHandler = defineHandler({
  json: { '~standard': TagResourceSchema['~standard'] },
  response: { '~standard': TagResourceSchema['~standard'] },
})

export const getApiV3TagIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': TagResourceSchema['~standard'] },
})

export const putApiV3TagIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': TagResourceSchema['~standard'] },
  response: { '~standard': TagResourceSchema['~standard'] },
})

export const deleteApiV3TagIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV3TagDetailHandler = defineHandler({
  response: { '~standard': type(TagDetailsResourceSchema).array()['~standard'] },
})

export const getApiV3TagDetailIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': TagDetailsResourceSchema['~standard'] },
})

export const getApiV3SystemTaskHandler = defineHandler({
  response: { '~standard': type(TaskResourceSchema).array()['~standard'] },
})

export const getApiV3SystemTaskIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': TaskResourceSchema['~standard'] },
})

export const getApiV3ConfigUiIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': UiConfigResourceSchema['~standard'] },
})

export const putApiV3ConfigUiIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UiConfigResourceSchema['~standard'] },
  response: { '~standard': UiConfigResourceSchema['~standard'] },
})

export const getApiV3ConfigUiHandler = defineHandler({
  response: { '~standard': UiConfigResourceSchema['~standard'] },
})

export const getApiV3UpdateHandler = defineHandler({
  response: { '~standard': type(UpdateResourceSchema).array()['~standard'] },
})

export const getApiV3LogFileUpdateHandler = defineHandler({
  response: { '~standard': type(LogFileResourceSchema).array()['~standard'] },
})

export const getApiV3LogFileUpdateFilenameHandler = defineHandler({
  param: {
    '~standard': type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) })['~standard'],
  },
})

export const getLoginSsoHandler = defineHandler({
  query: {
    '~standard': type({
      'returnUrl?': 'string',
      'rememberMe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getLoginHandler = defineHandler({})

export const postLoginHandler = defineHandler({
  query: { '~standard': type({ 'returnUrl?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'username?': 'string',
      'password?': 'string',
      'rememberMe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getLogoutHandler = defineHandler({})

export const getFeedV3CalendarRadarrIcsHandler = defineHandler({
  query: {
    '~standard': type({
      'pastDays?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'futureDays?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tags?': 'string',
      'unmonitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'releaseTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CalendarReleaseTypeSchema).array(),
      ),
    })['~standard'],
  },
})

export const getPingHandler = defineHandler({
  response: { '~standard': PingResourceSchema['~standard'] },
})

export const headPingHandler = defineHandler({
  response: { '~standard': PingResourceSchema['~standard'] },
})

export const getLoggedoutHandler = defineHandler({})

export const getContentPathHandler = defineHandler({
  param: { '~standard': type({ path: type('string').and(/^(?!api\/).*/) })['~standard'] },
})

export const getHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
})

export const getPathHandler = defineHandler({
  param: { '~standard': type({ path: type('string').and(/^(?!(api|feed)\/).*/) })['~standard'] },
})
