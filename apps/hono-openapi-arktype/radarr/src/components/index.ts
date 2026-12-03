import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AddMovieMethodSchema = type("'manual' | 'list' | 'collection'").configure({
  ref: 'AddMovieMethod',
})

export type AddMovieMethod = typeof AddMovieMethodSchema.infer

export const MonitorTypesSchema = type("'movieOnly' | 'movieAndCollection' | 'none'").configure({
  ref: 'MonitorTypes',
})

export type MonitorTypes = typeof MonitorTypesSchema.infer

export const AddMovieOptionsSchema = type({
  'ignoreEpisodesWithFiles?': 'boolean',
  'ignoreEpisodesWithoutFiles?': 'boolean',
  'monitor?': MonitorTypesSchema,
  'searchForMovie?': 'boolean',
  'addMethod?': AddMovieMethodSchema,
  '+': 'reject',
}).configure({ ref: 'AddMovieOptions' })

export type AddMovieOptions = typeof AddMovieOptionsSchema.infer

export const SourceTypeSchema = type("'tmdb' | 'mappings' | 'user' | 'indexer'").configure({
  ref: 'SourceType',
})

export type SourceType = typeof SourceTypeSchema.infer

export const AlternativeTitleSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sourceType?': SourceTypeSchema,
  'movieMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'cleanTitle?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'AlternativeTitle' })

export type AlternativeTitle = typeof AlternativeTitleSchema.infer

export const AlternativeTitleResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sourceType?': SourceTypeSchema,
  'movieMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'cleanTitle?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'AlternativeTitleResource' })

export type AlternativeTitleResource = typeof AlternativeTitleResourceSchema.infer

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
  'dividerAfter?': 'boolean',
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

export const BackupRestoreErrorResourceSchema = type({
  'error?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'BackupRestoreErrorResource' })

export type BackupRestoreErrorResource = typeof BackupRestoreErrorResourceSchema.infer

export const BackupRestoreResourceSchema = type({
  'restartRequired?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'BackupRestoreResource' })

export type BackupRestoreResource = typeof BackupRestoreResourceSchema.infer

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
  "'unknown' | 'cam' | 'telesync' | 'telecine' | 'workprint' | 'dvd' | 'tv' | 'webdl' | 'webrip' | 'bluray'",
).configure({ ref: 'QualitySource' })

export type QualitySource = typeof QualitySourceSchema.infer

export const ModifierSchema = type(
  "'none' | 'regional' | 'screener' | 'rawhd' | 'brdisk' | 'remux'",
).configure({ ref: 'Modifier' })

export type Modifier = typeof ModifierSchema.infer

export const QualitySchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'source?': QualitySourceSchema,
  'resolution?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'modifier?': ModifierSchema,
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

export const MovieStatusTypeSchema = type(
  "'tba' | 'announced' | 'inCinemas' | 'released' | 'deleted'",
).configure({ ref: 'MovieStatusType' })

export type MovieStatusType = typeof MovieStatusTypeSchema.infer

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

export const RatingTypeSchema = type("'user' | 'critic'").configure({ ref: 'RatingType' })

export type RatingType = typeof RatingTypeSchema.infer

export const RatingChildSchema = type({
  'votes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'value?': 'number',
  'type?': RatingTypeSchema,
  '+': 'reject',
}).configure({ ref: 'RatingChild' })

export type RatingChild = typeof RatingChildSchema.infer

export const RatingsSchema = type({
  'imdb?': RatingChildSchema,
  'tmdb?': RatingChildSchema,
  'metacritic?': RatingChildSchema,
  'rottenTomatoes?': RatingChildSchema,
  'trakt?': RatingChildSchema,
  '+': 'reject',
}).configure({ ref: 'Ratings' })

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
}).configure({ ref: 'MediaInfoAudioStreamResource' })

export type MediaInfoAudioStreamResource = typeof MediaInfoAudioStreamResourceSchema.infer

export const MediaInfoSubtitleStreamResourceSchema = type({
  'language?': 'string | null',
  'format?': 'string | null',
  'title?': 'string | null',
  'forced?': 'boolean | null',
  'hearingImpaired?': 'boolean | null',
  '+': 'reject',
}).configure({ ref: 'MediaInfoSubtitleStreamResource' })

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
}).configure({ ref: 'MediaInfoResource' })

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
}).configure({ ref: 'MovieFileResource' })

export type MovieFileResource = typeof MovieFileResourceSchema.infer

export const MovieCollectionResourceSchema = type({
  'title?': 'string | null',
  'tmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'MovieCollectionResource' })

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
}).configure({ ref: 'MovieStatisticsResource' })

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
}).configure({ ref: 'MovieResource' })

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

export const CalendarReleaseTypeSchema = type(
  "'cinemaRelease' | 'digitalRelease' | 'physicalRelease'",
).configure({ ref: 'CalendarReleaseType' })

export type CalendarReleaseType = typeof CalendarReleaseTypeSchema.infer

export const CertificateValidationTypeSchema = type(
  "'enabled' | 'disabledForLocalAddresses' | 'disabled'",
).configure({ ref: 'CertificateValidationType' })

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
}).configure({ ref: 'CollectionMovieResource' })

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
}).configure({ ref: 'CollectionResource' })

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
}).configure({ ref: 'CollectionUpdateResource' })

export type CollectionUpdateResource = typeof CollectionUpdateResourceSchema.infer

export const ColonReplacementFormatSchema = type(
  "'delete' | 'dash' | 'spaceDash' | 'spaceDashSpace' | 'smart'",
).configure({ ref: 'ColonReplacementFormat' })

export type ColonReplacementFormat = typeof ColonReplacementFormatSchema.infer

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

export const CommandResultSchema = type("'unknown' | 'successful' | 'unsuccessful'").configure({
  ref: 'CommandResult',
})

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

export const CreditTypeSchema = type("'cast' | 'crew'").configure({ ref: 'CreditType' })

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
}).configure({ ref: 'CreditResource' })

export type CreditResource = typeof CreditResourceSchema.infer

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
  'checkForFinishedDownloadInterval?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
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

export const ExtraFileTypeSchema = type("'subtitle' | 'metadata' | 'other'").configure({
  ref: 'ExtraFileType',
})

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
}).configure({ ref: 'ExtraFileResource' })

export type ExtraFileResource = typeof ExtraFileResourceSchema.infer

export const FileDateTypeSchema = type("'none' | 'cinemas' | 'release'").configure({
  ref: 'FileDateType',
})

export type FileDateType = typeof FileDateTypeSchema.infer

export const FileSystemEntityTypeSchema = type("'parent' | 'drive' | 'folder' | 'file'").configure({
  ref: 'FileSystemEntityType',
})

export type FileSystemEntityType = typeof FileSystemEntityTypeSchema.infer

export const FileSystemMediaFileResourceSchema = type({
  'path?': 'string | null',
  'relativePath?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'FileSystemMediaFileResource' })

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
}).configure({ ref: 'FileSystemModel' })

export type FileSystemModel = typeof FileSystemModelSchema.infer

export const FileSystemResultSchema = type({
  'parent?': 'string | null',
  'directories?': type(type(FileSystemModelSchema).array()).or('null'),
  'files?': type(type(FileSystemModelSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'FileSystemResult' })

export type FileSystemResult = typeof FileSystemResultSchema.infer

export const FileSystemTypeResourceSchema = type({
  'type?': FileSystemEntityTypeSchema,
  '+': 'reject',
}).configure({ ref: 'FileSystemTypeResource' })

export type FileSystemTypeResource = typeof FileSystemTypeResourceSchema.infer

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

export const MovieHistoryEventTypeSchema = type(
  "'unknown' | 'grabbed' | 'downloadFolderImported' | 'downloadFailed' | 'movieFileDeleted' | 'movieFolderImported' | 'movieFileRenamed' | 'downloadIgnored'",
).configure({ ref: 'MovieHistoryEventType' })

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
}).configure({ ref: 'ImportListBulkResource' })

export type ImportListBulkResource = typeof ImportListBulkResourceSchema.infer

export const ImportListConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'listSyncLevel?': 'string | null',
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
})
  .export()
  .ImportListExclusionResourceSchema.configure({ ref: 'ImportListExclusionResource' })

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

export const MovieTranslationSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'movieMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'cleanTitle?': 'string | null',
  'overview?': 'string | null',
  'language?': LanguageSchema,
  '+': 'reject',
}).configure({ ref: 'MovieTranslation' })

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
}).configure({ ref: 'MovieMetadata' })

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
}).configure({ ref: 'MovieCollection' })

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
}).configure({ ref: 'ImportListMoviesResource' })

export type ImportListMoviesResource = typeof ImportListMoviesResourceSchema.infer

export const ImportListTypeSchema = type(
  "'program' | 'tmdb' | 'trakt' | 'plex' | 'simkl' | 'other' | 'advanced'",
).configure({ ref: 'ImportListType' })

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
  '+': 'reject',
}).configure({ ref: 'IndexerBulkResource' })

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
    'downloadClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
})
  .export()
  .IndexerResourceSchema.configure({ ref: 'IndexerResource' })

export type IndexerResource = typeof IndexerResourceSchema.infer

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
}).configure({ ref: 'MediaManagementConfigResource' })

export type MediaManagementConfigResource = typeof MediaManagementConfigResourceSchema.infer

export const TMDbCountryCodeSchema = type(
  "'au' | 'br' | 'ca' | 'fr' | 'de' | 'gb' | 'in' | 'ie' | 'it' | 'nz' | 'ro' | 'es' | 'us'",
).configure({ ref: 'TMDbCountryCode' })

export type TMDbCountryCode = typeof TMDbCountryCodeSchema.infer

export const MetadataConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'certificationCountry?': TMDbCountryCodeSchema,
  '+': 'reject',
}).configure({ ref: 'MetadataConfigResource' })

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
})
  .export()
  .MetadataResourceSchema.configure({ ref: 'MetadataResource' })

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
}).configure({ ref: 'MovieEditorResource' })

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
}).configure({ ref: 'MovieFileListResource' })

export type MovieFileListResource = typeof MovieFileListResourceSchema.infer

export const MovieFolderResourceSchema = type({
  'folder?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'MovieFolderResource' })

export type MovieFolderResource = typeof MovieFolderResourceSchema.infer

export const MovieResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(MovieResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'MovieResourcePagingResource' })

export type MovieResourcePagingResource = typeof MovieResourcePagingResourceSchema.infer

export const MovieRuntimeFormatTypeSchema = type("'hoursMinutes' | 'minutes'").configure({
  ref: 'MovieRuntimeFormatType',
})

export type MovieRuntimeFormatType = typeof MovieRuntimeFormatTypeSchema.infer

export const NamingConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'renameMovies?': 'boolean',
  'replaceIllegalCharacters?': 'boolean',
  'colonReplacementFormat?': ColonReplacementFormatSchema,
  'standardMovieFormat?': 'string | null',
  'movieFolderFormat?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'NamingConfigResource' })

export type NamingConfigResource = typeof NamingConfigResourceSchema.infer

export const NamingExampleResourceSchema = type({
  'movieExample?': 'string | null',
  'movieFolderExample?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'NamingExampleResource' })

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
})
  .export()
  .NotificationResourceSchema.configure({ ref: 'NotificationResource' })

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
}).configure({ ref: 'ParsedMovieInfo' })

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

export const SeveritySchema = type("'error' | 'warning' | 'info'").configure({ ref: 'Severity' })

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
}).configure({ ref: 'ValidationFailure' })

export type ValidationFailure = typeof ValidationFailureSchema.infer

export const ProviderTestAllResultSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isValid?': 'boolean',
  'validationFailures?': type(type(ValidationFailureSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'ProviderTestAllResult' })

export type ProviderTestAllResult = typeof ProviderTestAllResultSchema.infer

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
  'language?': LanguageSchema,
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
}).configure({ ref: 'ReleaseHistoryResource' })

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
}).configure({ ref: 'ReleaseProfileResource' })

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

export const RenameMovieResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'movieId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'movieFileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'existingPath?': 'string | null',
  'newPath?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'RenameMovieResource' })

export type RenameMovieResource = typeof RenameMovieResourceSchema.infer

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
  'unmappedFolders?': type(type(UnmappedFolderSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'RootFolderResource' })

export type RootFolderResource = typeof RootFolderResourceSchema.infer

export const RuntimeModeSchema = type("'console' | 'service' | 'tray'").configure({
  ref: 'RuntimeMode',
})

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
}).configure({ ref: 'SystemResource' })

export type SystemResource = typeof SystemResourceSchema.infer

export const SystemRestartResourceSchema = type({
  'restarting?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'SystemRestartResource' })

export type SystemRestartResource = typeof SystemRestartResourceSchema.infer

export const SystemShutdownResourceSchema = type({
  'shuttingDown?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'SystemShutdownResource' })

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
