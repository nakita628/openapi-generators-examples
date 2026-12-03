import { Schema, SchemaTransformation } from 'effect'

export const AddMovieMethodSchema = Schema.Literals(['manual', 'list', 'collection']).annotate({
  identifier: 'AddMovieMethod',
})

export type AddMovieMethod = Schema.Schema.Type<typeof AddMovieMethodSchema>

export const MonitorTypesSchema = Schema.Literals([
  'movieOnly',
  'movieAndCollection',
  'none',
]).annotate({ identifier: 'MonitorTypes' })

export type MonitorTypes = Schema.Schema.Type<typeof MonitorTypesSchema>

export const AddMovieOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    ignoreEpisodesWithFiles: Schema.optionalKey(Schema.Boolean),
    ignoreEpisodesWithoutFiles: Schema.optionalKey(Schema.Boolean),
    monitor: Schema.optionalKey(MonitorTypesSchema),
    searchForMovie: Schema.optionalKey(Schema.Boolean),
    addMethod: Schema.optionalKey(AddMovieMethodSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ignoreEpisodesWithFiles',
          'ignoreEpisodesWithoutFiles',
          'monitor',
          'searchForMovie',
          'addMethod',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AddMovieOptions' })

export type AddMovieOptions = Schema.Schema.Type<typeof AddMovieOptionsSchema>

export const SourceTypeSchema = Schema.Literals(['tmdb', 'mappings', 'user', 'indexer']).annotate({
  identifier: 'SourceType',
})

export type SourceType = Schema.Schema.Type<typeof SourceTypeSchema>

export const AlternativeTitleSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sourceType: Schema.optionalKey(SourceTypeSchema),
    movieMetadataId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cleanTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'sourceType', 'movieMetadataId', 'title', 'cleanTitle'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AlternativeTitle' })

export type AlternativeTitle = Schema.Schema.Type<typeof AlternativeTitleSchema>

export const AlternativeTitleResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sourceType: Schema.optionalKey(SourceTypeSchema),
    movieMetadataId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cleanTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'sourceType', 'movieMetadataId', 'title', 'cleanTitle'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AlternativeTitleResource' })

export type AlternativeTitleResource = Schema.Schema.Type<typeof AlternativeTitleResourceSchema>

export const ApiInfoResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    current: Schema.optionalKey(Schema.NullOr(Schema.String)),
    deprecated: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['current', 'deprecated'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ApiInfoResource' })

export type ApiInfoResource = Schema.Schema.Type<typeof ApiInfoResourceSchema>

export const ApplyTagsSchema = Schema.Literals(['add', 'remove', 'replace']).annotate({
  identifier: 'ApplyTags',
})

export type ApplyTags = Schema.Schema.Type<typeof ApplyTagsSchema>

export const AuthenticationRequiredTypeSchema = Schema.Literals([
  'enabled',
  'disabledForLocalAddresses',
  'disabledForLocalhost',
]).annotate({ identifier: 'AuthenticationRequiredType' })

export type AuthenticationRequiredType = Schema.Schema.Type<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = Schema.Literals([
  'none',
  'basic',
  'forms',
  'external',
  'oidc',
]).annotate({ identifier: 'AuthenticationType' })

export type AuthenticationType = Schema.Schema.Type<typeof AuthenticationTypeSchema>

export const SelectOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    hint: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dividerAfter: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['value', 'name', 'order', 'hint', 'dividerAfter'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SelectOption' })

export type SelectOption = Schema.Schema.Type<typeof SelectOptionSchema>

export const PrivacyLevelSchema = Schema.Literals([
  'normal',
  'password',
  'apiKey',
  'userName',
]).annotate({ identifier: 'PrivacyLevel' })

export type PrivacyLevel = Schema.Schema.Type<typeof PrivacyLevelSchema>

export const FieldSchema = Schema.StructWithRest(
  Schema.Struct({
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
    unit: Schema.optionalKey(Schema.NullOr(Schema.String)),
    helpText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    helpTextWarning: Schema.optionalKey(Schema.NullOr(Schema.String)),
    helpLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
    value: Schema.optionalKey(Schema.Unknown),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    advanced: Schema.optionalKey(Schema.Boolean),
    selectOptions: Schema.optionalKey(Schema.NullOr(Schema.Array(SelectOptionSchema))),
    selectOptionsProviderAction: Schema.optionalKey(Schema.NullOr(Schema.String)),
    section: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hidden: Schema.optionalKey(Schema.NullOr(Schema.String)),
    privacy: Schema.optionalKey(PrivacyLevelSchema),
    placeholder: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isFloat: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'order',
          'name',
          'label',
          'unit',
          'helpText',
          'helpTextWarning',
          'helpLink',
          'value',
          'type',
          'advanced',
          'selectOptions',
          'selectOptionsProviderAction',
          'section',
          'hidden',
          'privacy',
          'placeholder',
          'isFloat',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Field' })

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const AutoTaggingSpecificationSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    negate: Schema.optionalKey(Schema.Boolean),
    required: Schema.optionalKey(Schema.Boolean),
    fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'implementation',
          'implementationName',
          'negate',
          'required',
          'fields',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AutoTaggingSpecificationSchema' })

export type AutoTaggingSpecificationSchema = Schema.Schema.Type<
  typeof AutoTaggingSpecificationSchemaSchema
>

export const AutoTaggingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    removeTagsAutomatically: Schema.optionalKey(Schema.Boolean),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
    ),
    specifications: Schema.optionalKey(
      Schema.NullOr(Schema.Array(AutoTaggingSpecificationSchemaSchema)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'removeTagsAutomatically', 'tags', 'specifications'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AutoTaggingResource' })

export type AutoTaggingResource = Schema.Schema.Type<typeof AutoTaggingResourceSchema>

export const BackupTypeSchema = Schema.Literals(['scheduled', 'manual', 'update']).annotate({
  identifier: 'BackupType',
})

export type BackupType = Schema.Schema.Type<typeof BackupTypeSchema>

export const BackupResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(BackupTypeSchema),
    size: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'path', 'type', 'size', 'time'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BackupResource' })

export type BackupResource = Schema.Schema.Type<typeof BackupResourceSchema>

export const BackupRestoreErrorResourceSchema = Schema.StructWithRest(
  Schema.Struct({ error: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['error'].includes(key))))
  .annotate({ identifier: 'BackupRestoreErrorResource' })

export type BackupRestoreErrorResource = Schema.Schema.Type<typeof BackupRestoreErrorResourceSchema>

export const BackupRestoreResourceSchema = Schema.StructWithRest(
  Schema.Struct({ restartRequired: Schema.optionalKey(Schema.Boolean) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['restartRequired'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BackupRestoreResource' })

export type BackupRestoreResource = Schema.Schema.Type<typeof BackupRestoreResourceSchema>

export const BlocklistBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ids'].includes(key))))
  .annotate({ identifier: 'BlocklistBulkResource' })

export type BlocklistBulkResource = Schema.Schema.Type<typeof BlocklistBulkResourceSchema>

export const LanguageSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ identifier: 'Language' })

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const QualitySourceSchema = Schema.Literals([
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
]).annotate({ identifier: 'QualitySource' })

export type QualitySource = Schema.Schema.Type<typeof QualitySourceSchema>

export const ModifierSchema = Schema.Literals([
  'none',
  'regional',
  'screener',
  'rawhd',
  'brdisk',
  'remux',
]).annotate({ identifier: 'Modifier' })

export type Modifier = Schema.Schema.Type<typeof ModifierSchema>

export const QualitySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    source: Schema.optionalKey(QualitySourceSchema),
    resolution: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    modifier: Schema.optionalKey(ModifierSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'source', 'resolution', 'modifier'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Quality' })

export type Quality = Schema.Schema.Type<typeof QualitySchema>

export const RevisionSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    real: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isRepack: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['version', 'real', 'isRepack'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Revision' })

export type Revision = Schema.Schema.Type<typeof RevisionSchema>

export const QualityModelSchema = Schema.StructWithRest(
  Schema.Struct({
    quality: Schema.optionalKey(QualitySchema),
    revision: Schema.optionalKey(RevisionSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['quality', 'revision'].includes(key)),
    ),
  )
  .annotate({ identifier: 'QualityModel' })

export type QualityModel = Schema.Schema.Type<typeof QualityModelSchema>

type CustomFormatSpecificationSchemaType = {
  id?: number
  name?: string | null
  implementation?: string | null
  implementationName?: string | null
  infoLink?: string | null
  negate?: boolean
  required?: boolean
  fields?: readonly Schema.Schema.Type<typeof FieldSchema>[] | null
  presets?: readonly CustomFormatSpecificationSchemaType[] | null
}

export const CustomFormatSpecificationSchemaSchema: Schema.Codec<
  CustomFormatSpecificationSchemaType,
  unknown
> = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
    negate: Schema.optionalKey(Schema.Boolean),
    required: Schema.optionalKey(Schema.Boolean),
    fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
    presets: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => CustomFormatSpecificationSchemaSchema))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'implementation',
          'implementationName',
          'infoLink',
          'negate',
          'required',
          'fields',
          'presets',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CustomFormatSpecificationSchema' })

export type CustomFormatSpecificationSchema = Schema.Schema.Type<
  typeof CustomFormatSpecificationSchemaSchema
>

export const CustomFormatResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    includeCustomFormatWhenRenaming: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    specifications: Schema.optionalKey(
      Schema.NullOr(Schema.Array(CustomFormatSpecificationSchemaSchema)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'includeCustomFormatWhenRenaming', 'specifications'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CustomFormatResource' })

export type CustomFormatResource = Schema.Schema.Type<typeof CustomFormatResourceSchema>

export const DownloadProtocolSchema = Schema.Literals(['unknown', 'usenet', 'torrent']).annotate({
  identifier: 'DownloadProtocol',
})

export type DownloadProtocol = Schema.Schema.Type<typeof DownloadProtocolSchema>

export const MovieStatusTypeSchema = Schema.Literals([
  'tba',
  'announced',
  'inCinemas',
  'released',
  'deleted',
]).annotate({ identifier: 'MovieStatusType' })

export type MovieStatusType = Schema.Schema.Type<typeof MovieStatusTypeSchema>

export const MediaCoverTypesSchema = Schema.Literals([
  'unknown',
  'poster',
  'banner',
  'fanart',
  'screenshot',
  'headshot',
  'clearlogo',
]).annotate({ identifier: 'MediaCoverTypes' })

export type MediaCoverTypes = Schema.Schema.Type<typeof MediaCoverTypesSchema>

export const MediaCoverSchema = Schema.StructWithRest(
  Schema.Struct({
    coverType: Schema.optionalKey(MediaCoverTypesSchema),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    remoteUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['coverType', 'url', 'remoteUrl'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MediaCover' })

export type MediaCover = Schema.Schema.Type<typeof MediaCoverSchema>

export const RatingTypeSchema = Schema.Literals(['user', 'critic']).annotate({
  identifier: 'RatingType',
})

export type RatingType = Schema.Schema.Type<typeof RatingTypeSchema>

export const RatingChildSchema = Schema.StructWithRest(
  Schema.Struct({
    votes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    value: Schema.optionalKey(Schema.Number),
    type: Schema.optionalKey(RatingTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['votes', 'value', 'type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RatingChild' })

export type RatingChild = Schema.Schema.Type<typeof RatingChildSchema>

export const RatingsSchema = Schema.StructWithRest(
  Schema.Struct({
    imdb: Schema.optionalKey(RatingChildSchema),
    tmdb: Schema.optionalKey(RatingChildSchema),
    metacritic: Schema.optionalKey(RatingChildSchema),
    rottenTomatoes: Schema.optionalKey(RatingChildSchema),
    trakt: Schema.optionalKey(RatingChildSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['imdb', 'tmdb', 'metacritic', 'rottenTomatoes', 'trakt'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Ratings' })

export type Ratings = Schema.Schema.Type<typeof RatingsSchema>

export const MediaInfoAudioStreamResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    language: Schema.optionalKey(Schema.NullOr(Schema.String)),
    codec: Schema.optionalKey(Schema.NullOr(Schema.String)),
    profile: Schema.optionalKey(Schema.NullOr(Schema.String)),
    bitrate: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    channels: Schema.optionalKey(Schema.Number),
    channelPositions: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'language',
          'codec',
          'profile',
          'bitrate',
          'channels',
          'channelPositions',
          'title',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MediaInfoAudioStreamResource' })

export type MediaInfoAudioStreamResource = Schema.Schema.Type<
  typeof MediaInfoAudioStreamResourceSchema
>

export const MediaInfoSubtitleStreamResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    language: Schema.optionalKey(Schema.NullOr(Schema.String)),
    format: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    forced: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    hearingImpaired: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['language', 'format', 'title', 'forced', 'hearingImpaired'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MediaInfoSubtitleStreamResource' })

export type MediaInfoSubtitleStreamResource = Schema.Schema.Type<
  typeof MediaInfoSubtitleStreamResourceSchema
>

export const MediaInfoResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    audioBitrate: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ jsonSchemaDeprecated: true }),
    ),
    audioChannels: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaDeprecated: true })),
    audioCodec: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
    ),
    audioLanguages: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
    ),
    audioStreamCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaDeprecated: true }),
    ),
    videoBitDepth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    videoBitrate: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    videoCodec: Schema.optionalKey(Schema.NullOr(Schema.String)),
    videoFps: Schema.optionalKey(Schema.Number),
    videoDynamicRange: Schema.optionalKey(Schema.NullOr(Schema.String)),
    videoDynamicRangeType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resolution: Schema.optionalKey(Schema.NullOr(Schema.String)),
    runTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    scanType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    subtitles: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
    ),
    audioStreams: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MediaInfoAudioStreamResourceSchema)),
    ),
    subtitleStreams: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MediaInfoSubtitleStreamResourceSchema)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'audioBitrate',
          'audioChannels',
          'audioCodec',
          'audioLanguages',
          'audioStreamCount',
          'videoBitDepth',
          'videoBitrate',
          'videoCodec',
          'videoFps',
          'videoDynamicRange',
          'videoDynamicRangeType',
          'resolution',
          'runTime',
          'scanType',
          'subtitles',
          'audioStreams',
          'subtitleStreams',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MediaInfoResource' })

export type MediaInfoResource = Schema.Schema.Type<typeof MediaInfoResourceSchema>

export const MovieFileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    movieId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    relativePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    size: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    dateAdded: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    sceneName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    edition: Schema.optionalKey(Schema.NullOr(Schema.String)),
    languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
    quality: Schema.optionalKey(QualityModelSchema),
    customFormats: Schema.optionalKey(Schema.NullOr(Schema.Array(CustomFormatResourceSchema))),
    customFormatScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    indexerFlags: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    mediaInfo: Schema.optionalKey(MediaInfoResourceSchema),
    originalFilePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    qualityCutoffNotMet: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'movieId',
          'relativePath',
          'path',
          'size',
          'dateAdded',
          'sceneName',
          'releaseGroup',
          'edition',
          'languages',
          'quality',
          'customFormats',
          'customFormatScore',
          'indexerFlags',
          'mediaInfo',
          'originalFilePath',
          'qualityCutoffNotMet',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MovieFileResource' })

export type MovieFileResource = Schema.Schema.Type<typeof MovieFileResourceSchema>

export const MovieCollectionResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['title', 'tmdbId'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MovieCollectionResource' })

export type MovieCollectionResource = Schema.Schema.Type<typeof MovieCollectionResourceSchema>

export const MovieStatisticsResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    movieFileCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sizeOnDisk: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    releaseGroups: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    movieFileQualities: Schema.optionalKey(Schema.NullOr(Schema.Array(QualitySchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['movieFileCount', 'sizeOnDisk', 'releaseGroups', 'movieFileQualities'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MovieStatisticsResource' })

export type MovieStatisticsResource = Schema.Schema.Type<typeof MovieStatisticsResourceSchema>

export const MovieResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    originalTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    originalLanguage: Schema.optionalKey(LanguageSchema),
    alternateTitles: Schema.optionalKey(
      Schema.NullOr(Schema.Array(AlternativeTitleResourceSchema)),
    ),
    secondaryYear: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    secondaryYearSourceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sizeOnDisk: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    status: Schema.optionalKey(MovieStatusTypeSchema),
    overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
    inCinemas: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    physicalRelease: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    digitalRelease: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    releaseDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    physicalReleaseNote: Schema.optionalKey(Schema.NullOr(Schema.String)),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
    website: Schema.optionalKey(Schema.NullOr(Schema.String)),
    remotePoster: Schema.optionalKey(Schema.NullOr(Schema.String)),
    year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    youTubeTrailerId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    studio: Schema.optionalKey(Schema.NullOr(Schema.String)),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    hasFile: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    movieFileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    monitored: Schema.optionalKey(Schema.Boolean),
    minimumAvailability: Schema.optionalKey(MovieStatusTypeSchema),
    isAvailable: Schema.optionalKey(Schema.Boolean),
    folderName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    runtime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    cleanTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    imdbId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    titleSlug: Schema.optionalKey(Schema.NullOr(Schema.String)),
    rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    folder: Schema.optionalKey(Schema.NullOr(Schema.String)),
    certification: Schema.optionalKey(Schema.NullOr(Schema.String)),
    genres: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
    ),
    added: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    addOptions: Schema.optionalKey(AddMovieOptionsSchema),
    ratings: Schema.optionalKey(RatingsSchema),
    movieFile: Schema.optionalKey(MovieFileResourceSchema),
    collection: Schema.optionalKey(MovieCollectionResourceSchema),
    popularity: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    lastSearchTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    statistics: Schema.optionalKey(MovieStatisticsResourceSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'title',
          'originalTitle',
          'originalLanguage',
          'alternateTitles',
          'secondaryYear',
          'secondaryYearSourceId',
          'sortTitle',
          'sizeOnDisk',
          'status',
          'overview',
          'inCinemas',
          'physicalRelease',
          'digitalRelease',
          'releaseDate',
          'physicalReleaseNote',
          'images',
          'website',
          'remotePoster',
          'year',
          'youTubeTrailerId',
          'studio',
          'path',
          'qualityProfileId',
          'hasFile',
          'movieFileId',
          'monitored',
          'minimumAvailability',
          'isAvailable',
          'folderName',
          'runtime',
          'cleanTitle',
          'imdbId',
          'tmdbId',
          'titleSlug',
          'rootFolderPath',
          'folder',
          'certification',
          'genres',
          'keywords',
          'tags',
          'added',
          'addOptions',
          'ratings',
          'movieFile',
          'collection',
          'popularity',
          'lastSearchTime',
          'statistics',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MovieResource' })

export type MovieResource = Schema.Schema.Type<typeof MovieResourceSchema>

export const BlocklistResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    movieId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sourceTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
    quality: Schema.optionalKey(QualityModelSchema),
    customFormats: Schema.optionalKey(Schema.NullOr(Schema.Array(CustomFormatResourceSchema))),
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    protocol: Schema.optionalKey(DownloadProtocolSchema),
    indexer: Schema.optionalKey(Schema.NullOr(Schema.String)),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    movie: Schema.optionalKey(MovieResourceSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'movieId',
          'sourceTitle',
          'languages',
          'quality',
          'customFormats',
          'date',
          'protocol',
          'indexer',
          'message',
          'movie',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BlocklistResource' })

export type BlocklistResource = Schema.Schema.Type<typeof BlocklistResourceSchema>

export const SortDirectionSchema = Schema.Literals(['default', 'ascending', 'descending']).annotate(
  { identifier: 'SortDirection' },
)

export type SortDirection = Schema.Schema.Type<typeof SortDirectionSchema>

export const BlocklistResourcePagingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortDirection: Schema.optionalKey(SortDirectionSchema),
    totalRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    records: Schema.optionalKey(Schema.NullOr(Schema.Array(BlocklistResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['page', 'pageSize', 'sortKey', 'sortDirection', 'totalRecords', 'records'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BlocklistResourcePagingResource' })

export type BlocklistResourcePagingResource = Schema.Schema.Type<
  typeof BlocklistResourcePagingResourceSchema
>

export const CalendarReleaseTypeSchema = Schema.Literals([
  'cinemaRelease',
  'digitalRelease',
  'physicalRelease',
]).annotate({ identifier: 'CalendarReleaseType' })

export type CalendarReleaseType = Schema.Schema.Type<typeof CalendarReleaseTypeSchema>

export const CertificateValidationTypeSchema = Schema.Literals([
  'enabled',
  'disabledForLocalAddresses',
  'disabled',
]).annotate({ identifier: 'CertificateValidationType' })

export type CertificateValidationType = Schema.Schema.Type<typeof CertificateValidationTypeSchema>

export const CollectionMovieResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    tmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    imdbId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cleanTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(MovieStatusTypeSchema),
    overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
    runtime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
    year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    ratings: Schema.optionalKey(RatingsSchema),
    genres: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    folder: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isExisting: Schema.optionalKey(Schema.Boolean),
    isExcluded: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'tmdbId',
          'imdbId',
          'title',
          'cleanTitle',
          'sortTitle',
          'status',
          'overview',
          'runtime',
          'images',
          'year',
          'ratings',
          'genres',
          'folder',
          'isExisting',
          'isExcluded',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CollectionMovieResource' })

export type CollectionMovieResource = Schema.Schema.Type<typeof CollectionMovieResourceSchema>

export const CollectionResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
    overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
    monitored: Schema.optionalKey(Schema.Boolean),
    rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    searchOnAdd: Schema.optionalKey(Schema.Boolean),
    minimumAvailability: Schema.optionalKey(MovieStatusTypeSchema),
    movies: Schema.optionalKey(Schema.NullOr(Schema.Array(CollectionMovieResourceSchema))),
    missingMovies: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'title',
          'sortTitle',
          'tmdbId',
          'images',
          'overview',
          'monitored',
          'rootFolderPath',
          'qualityProfileId',
          'searchOnAdd',
          'minimumAvailability',
          'movies',
          'missingMovies',
          'tags',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CollectionResource' })

export type CollectionResource = Schema.Schema.Type<typeof CollectionResourceSchema>

export const CollectionUpdateResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    collectionIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    monitored: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    monitorMovies: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    searchOnAdd: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    qualityProfileId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    minimumAvailability: Schema.optionalKey(MovieStatusTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'collectionIds',
          'monitored',
          'monitorMovies',
          'searchOnAdd',
          'qualityProfileId',
          'rootFolderPath',
          'minimumAvailability',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CollectionUpdateResource' })

export type CollectionUpdateResource = Schema.Schema.Type<typeof CollectionUpdateResourceSchema>

export const ColonReplacementFormatSchema = Schema.Literals([
  'delete',
  'dash',
  'spaceDash',
  'spaceDashSpace',
  'smart',
]).annotate({ identifier: 'ColonReplacementFormat' })

export type ColonReplacementFormat = Schema.Schema.Type<typeof ColonReplacementFormatSchema>

export const CommandTriggerSchema = Schema.Literals([
  'unspecified',
  'manual',
  'scheduled',
]).annotate({ identifier: 'CommandTrigger' })

export type CommandTrigger = Schema.Schema.Type<typeof CommandTriggerSchema>

export const CommandSchema = Schema.StructWithRest(
  Schema.Struct({
    sendUpdatesToClient: Schema.optionalKey(Schema.Boolean),
    updateScheduledTask: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    completionMessage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ readOnly: true }),
    ),
    requiresDiskAccess: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    isExclusive: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    isTypeExclusive: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    isLongRunning: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    lastExecutionTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    lastStartTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    trigger: Schema.optionalKey(CommandTriggerSchema),
    suppressMessages: Schema.optionalKey(Schema.Boolean),
    clientUserAgent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'sendUpdatesToClient',
          'updateScheduledTask',
          'completionMessage',
          'requiresDiskAccess',
          'isExclusive',
          'isTypeExclusive',
          'isLongRunning',
          'name',
          'lastExecutionTime',
          'lastStartTime',
          'trigger',
          'suppressMessages',
          'clientUserAgent',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Command' })

export type Command = Schema.Schema.Type<typeof CommandSchema>

export const CommandPrioritySchema = Schema.Literals(['normal', 'high', 'low']).annotate({
  identifier: 'CommandPriority',
})

export type CommandPriority = Schema.Schema.Type<typeof CommandPrioritySchema>

export const CommandStatusSchema = Schema.Literals([
  'queued',
  'started',
  'completed',
  'failed',
  'aborted',
  'cancelled',
  'orphaned',
]).annotate({ identifier: 'CommandStatus' })

export type CommandStatus = Schema.Schema.Type<typeof CommandStatusSchema>

export const CommandResultSchema = Schema.Literals([
  'unknown',
  'successful',
  'unsuccessful',
]).annotate({ identifier: 'CommandResult' })

export type CommandResult = Schema.Schema.Type<typeof CommandResultSchema>

export const CommandResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    commandName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    body: Schema.optionalKey(CommandSchema),
    priority: Schema.optionalKey(CommandPrioritySchema),
    status: Schema.optionalKey(CommandStatusSchema),
    result: Schema.optionalKey(CommandResultSchema),
    queued: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    started: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    ended: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    duration: Schema.optionalKey(Schema.NullOr(Schema.String)),
    exception: Schema.optionalKey(Schema.NullOr(Schema.String)),
    trigger: Schema.optionalKey(CommandTriggerSchema),
    clientUserAgent: Schema.optionalKey(Schema.NullOr(Schema.String)),
    stateChangeTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    sendUpdatesToClient: Schema.optionalKey(Schema.Boolean),
    updateScheduledTask: Schema.optionalKey(Schema.Boolean),
    lastExecutionTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'commandName',
          'message',
          'body',
          'priority',
          'status',
          'result',
          'queued',
          'started',
          'ended',
          'duration',
          'exception',
          'trigger',
          'clientUserAgent',
          'stateChangeTime',
          'sendUpdatesToClient',
          'updateScheduledTask',
          'lastExecutionTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CommandResource' })

export type CommandResource = Schema.Schema.Type<typeof CommandResourceSchema>

export const CreditTypeSchema = Schema.Literals(['cast', 'crew']).annotate({
  identifier: 'CreditType',
})

export type CreditType = Schema.Schema.Type<typeof CreditTypeSchema>

export const CreditResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    personName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    creditTmdbId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    personTmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    movieMetadataId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
    department: Schema.optionalKey(Schema.NullOr(Schema.String)),
    job: Schema.optionalKey(Schema.NullOr(Schema.String)),
    character: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    type: Schema.optionalKey(CreditTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'personName',
          'creditTmdbId',
          'personTmdbId',
          'movieMetadataId',
          'images',
          'department',
          'job',
          'character',
          'order',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreditResource' })

export type CreditResource = Schema.Schema.Type<typeof CreditResourceSchema>

export const CustomFilterResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
    filters: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'type', 'label', 'filters'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CustomFilterResource' })

export type CustomFilterResource = Schema.Schema.Type<typeof CustomFilterResourceSchema>

export const CustomFormatBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
    ),
    includeCustomFormatWhenRenaming: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['ids', 'includeCustomFormatWhenRenaming'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CustomFormatBulkResource' })

export type CustomFormatBulkResource = Schema.Schema.Type<typeof CustomFormatBulkResourceSchema>

export const DatabaseTypeSchema = Schema.Literals(['sqLite', 'postgreSQL']).annotate({
  identifier: 'DatabaseType',
})

export type DatabaseType = Schema.Schema.Type<typeof DatabaseTypeSchema>

export const DelayProfileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    enableUsenet: Schema.optionalKey(Schema.Boolean),
    enableTorrent: Schema.optionalKey(Schema.Boolean),
    preferredProtocol: Schema.optionalKey(DownloadProtocolSchema),
    usenetDelay: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    torrentDelay: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bypassIfHighestQuality: Schema.optionalKey(Schema.Boolean),
    bypassIfAboveCustomFormatScore: Schema.optionalKey(Schema.Boolean),
    minimumCustomFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'enableUsenet',
          'enableTorrent',
          'preferredProtocol',
          'usenetDelay',
          'torrentDelay',
          'bypassIfHighestQuality',
          'bypassIfAboveCustomFormatScore',
          'minimumCustomFormatScore',
          'order',
          'tags',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DelayProfileResource' })

export type DelayProfileResource = Schema.Schema.Type<typeof DelayProfileResourceSchema>

export const DiskSpaceResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
    freeSpace: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    totalSpace: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'path', 'label', 'freeSpace', 'totalSpace'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DiskSpaceResource' })

export type DiskSpaceResource = Schema.Schema.Type<typeof DiskSpaceResourceSchema>

export const DownloadClientBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    applyTags: Schema.optionalKey(ApplyTagsSchema),
    enable: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    priority: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    removeCompletedDownloads: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    removeFailedDownloads: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ids',
          'tags',
          'applyTags',
          'enable',
          'priority',
          'removeCompletedDownloads',
          'removeFailedDownloads',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DownloadClientBulkResource' })

export type DownloadClientBulkResource = Schema.Schema.Type<typeof DownloadClientBulkResourceSchema>

export const DownloadClientConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    downloadClientWorkingFolders: Schema.optionalKey(Schema.NullOr(Schema.String)),
    enableCompletedDownloadHandling: Schema.optionalKey(Schema.Boolean),
    checkForFinishedDownloadInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    autoRedownloadFailed: Schema.optionalKey(Schema.Boolean),
    autoRedownloadFailedFromInteractiveSearch: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'downloadClientWorkingFolders',
          'enableCompletedDownloadHandling',
          'checkForFinishedDownloadInterval',
          'autoRedownloadFailed',
          'autoRedownloadFailedFromInteractiveSearch',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DownloadClientConfigResource' })

export type DownloadClientConfigResource = Schema.Schema.Type<
  typeof DownloadClientConfigResourceSchema
>

export const ProviderMessageTypeSchema = Schema.Literals(['info', 'warning', 'error']).annotate({
  identifier: 'ProviderMessageType',
})

export type ProviderMessageType = Schema.Schema.Type<typeof ProviderMessageTypeSchema>

export const ProviderMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(ProviderMessageTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['message', 'type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ProviderMessage' })

export type ProviderMessage = Schema.Schema.Type<typeof ProviderMessageSchema>

type DownloadClientResourceType = {
  id?: number
  name?: string | null
  fields?: readonly Schema.Schema.Type<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: Schema.Schema.Type<typeof ProviderMessageSchema>
  tags?: readonly number[] | null
  presets?: readonly DownloadClientResourceType[] | null
  enable?: boolean
  protocol?: Schema.Schema.Type<typeof DownloadProtocolSchema>
  priority?: number
  removeCompletedDownloads?: boolean
  removeFailedDownloads?: boolean
}

export const DownloadClientResourceSchema: Schema.Codec<DownloadClientResourceType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
      implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
      configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
      infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
      message: Schema.optionalKey(ProviderMessageSchema),
      tags: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
      ),
      presets: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => DownloadClientResourceSchema))),
      ),
      enable: Schema.optionalKey(Schema.Boolean),
      protocol: Schema.optionalKey(DownloadProtocolSchema),
      priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      removeCompletedDownloads: Schema.optionalKey(Schema.Boolean),
      removeFailedDownloads: Schema.optionalKey(Schema.Boolean),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'name',
            'fields',
            'implementationName',
            'implementation',
            'configContract',
            'infoLink',
            'message',
            'tags',
            'presets',
            'enable',
            'protocol',
            'priority',
            'removeCompletedDownloads',
            'removeFailedDownloads',
          ].includes(key),
        ),
      ),
    )
    .annotate({ identifier: 'DownloadClientResource' })

export type DownloadClientResource = Schema.Schema.Type<typeof DownloadClientResourceSchema>

export const ExtraFileTypeSchema = Schema.Literals(['subtitle', 'metadata', 'other']).annotate({
  identifier: 'ExtraFileType',
})

export type ExtraFileType = Schema.Schema.Type<typeof ExtraFileTypeSchema>

export const ExtraFileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    movieId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    movieFileId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    relativePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    extension: Schema.optionalKey(Schema.NullOr(Schema.String)),
    languageTags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(ExtraFileTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'movieId',
          'movieFileId',
          'relativePath',
          'extension',
          'languageTags',
          'title',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ExtraFileResource' })

export type ExtraFileResource = Schema.Schema.Type<typeof ExtraFileResourceSchema>

export const FileDateTypeSchema = Schema.Literals(['none', 'cinemas', 'release']).annotate({
  identifier: 'FileDateType',
})

export type FileDateType = Schema.Schema.Type<typeof FileDateTypeSchema>

export const FileSystemEntityTypeSchema = Schema.Literals([
  'parent',
  'drive',
  'folder',
  'file',
]).annotate({ identifier: 'FileSystemEntityType' })

export type FileSystemEntityType = Schema.Schema.Type<typeof FileSystemEntityTypeSchema>

export const FileSystemMediaFileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    relativePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['path', 'relativePath', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FileSystemMediaFileResource' })

export type FileSystemMediaFileResource = Schema.Schema.Type<
  typeof FileSystemMediaFileResourceSchema
>

export const FileSystemModelSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(FileSystemEntityTypeSchema),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    extension: Schema.optionalKey(Schema.NullOr(Schema.String)),
    size: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    lastModified: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['type', 'name', 'path', 'extension', 'size', 'lastModified'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FileSystemModel' })

export type FileSystemModel = Schema.Schema.Type<typeof FileSystemModelSchema>

export const FileSystemResultSchema = Schema.StructWithRest(
  Schema.Struct({
    parent: Schema.optionalKey(Schema.NullOr(Schema.String)),
    directories: Schema.optionalKey(Schema.NullOr(Schema.Array(FileSystemModelSchema))),
    files: Schema.optionalKey(Schema.NullOr(Schema.Array(FileSystemModelSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['parent', 'directories', 'files'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FileSystemResult' })

export type FileSystemResult = Schema.Schema.Type<typeof FileSystemResultSchema>

export const FileSystemTypeResourceSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.optionalKey(FileSystemEntityTypeSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))
  .annotate({ identifier: 'FileSystemTypeResource' })

export type FileSystemTypeResource = Schema.Schema.Type<typeof FileSystemTypeResourceSchema>

export const HealthCheckResultSchema = Schema.Literals([
  'ok',
  'notice',
  'warning',
  'error',
]).annotate({ identifier: 'HealthCheckResult' })

export type HealthCheckResult = Schema.Schema.Type<typeof HealthCheckResultSchema>

export const HealthResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    source: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(HealthCheckResultSchema),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    wikiUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'source', 'type', 'message', 'wikiUrl'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'HealthResource' })

export type HealthResource = Schema.Schema.Type<typeof HealthResourceSchema>

export const MovieHistoryEventTypeSchema = Schema.Literals([
  'unknown',
  'grabbed',
  'downloadFolderImported',
  'downloadFailed',
  'movieFileDeleted',
  'movieFolderImported',
  'movieFileRenamed',
  'downloadIgnored',
]).annotate({ identifier: 'MovieHistoryEventType' })

export type MovieHistoryEventType = Schema.Schema.Type<typeof MovieHistoryEventTypeSchema>

export const HistoryResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    movieId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sourceTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
    quality: Schema.optionalKey(QualityModelSchema),
    customFormats: Schema.optionalKey(Schema.NullOr(Schema.Array(CustomFormatResourceSchema))),
    customFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    qualityCutoffNotMet: Schema.optionalKey(Schema.Boolean),
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    downloadId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    eventType: Schema.optionalKey(MovieHistoryEventTypeSchema),
    data: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
    ),
    movie: Schema.optionalKey(MovieResourceSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'movieId',
          'sourceTitle',
          'languages',
          'quality',
          'customFormats',
          'customFormatScore',
          'qualityCutoffNotMet',
          'date',
          'downloadId',
          'eventType',
          'data',
          'movie',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'HistoryResource' })

export type HistoryResource = Schema.Schema.Type<typeof HistoryResourceSchema>

export const HistoryResourcePagingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortDirection: Schema.optionalKey(SortDirectionSchema),
    totalRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    records: Schema.optionalKey(Schema.NullOr(Schema.Array(HistoryResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['page', 'pageSize', 'sortKey', 'sortDirection', 'totalRecords', 'records'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'HistoryResourcePagingResource' })

export type HistoryResourcePagingResource = Schema.Schema.Type<
  typeof HistoryResourcePagingResourceSchema
>

export const UpdateMechanismSchema = Schema.Literals([
  'builtIn',
  'script',
  'external',
  'apt',
  'docker',
]).annotate({ identifier: 'UpdateMechanism' })

export type UpdateMechanism = Schema.Schema.Type<typeof UpdateMechanismSchema>

export const ProxyTypeSchema = Schema.Literals(['http', 'socks4', 'socks5']).annotate({
  identifier: 'ProxyType',
})

export type ProxyType = Schema.Schema.Type<typeof ProxyTypeSchema>

export const HostConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bindAddress: Schema.optionalKey(Schema.NullOr(Schema.String)),
    port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sslPort: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    enableSsl: Schema.optionalKey(Schema.Boolean),
    launchBrowser: Schema.optionalKey(Schema.Boolean),
    authenticationMethod: Schema.optionalKey(AuthenticationTypeSchema),
    authenticationRequired: Schema.optionalKey(AuthenticationRequiredTypeSchema),
    allowedHosts: Schema.optionalKey(Schema.NullOr(Schema.String)),
    analyticsEnabled: Schema.optionalKey(Schema.Boolean),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    password: Schema.optionalKey(Schema.NullOr(Schema.String)),
    passwordConfirmation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    oidcAuthority: Schema.optionalKey(Schema.NullOr(Schema.String)),
    oidcClientId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    oidcClientSecret: Schema.optionalKey(Schema.NullOr(Schema.String)),
    oidcUserIdentifier: Schema.optionalKey(Schema.NullOr(Schema.String)),
    oidcScopes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    logLevel: Schema.optionalKey(Schema.NullOr(Schema.String)),
    logSizeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    consoleLogLevel: Schema.optionalKey(Schema.NullOr(Schema.String)),
    branch: Schema.optionalKey(Schema.NullOr(Schema.String)),
    apiKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sslCertPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sslKeyPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sslCertPassword: Schema.optionalKey(Schema.NullOr(Schema.String)),
    urlBase: Schema.optionalKey(Schema.NullOr(Schema.String)),
    trustedNetworks: Schema.optionalKey(Schema.NullOr(Schema.String)),
    instanceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    applicationUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    updateAutomatically: Schema.optionalKey(Schema.Boolean),
    updateMechanism: Schema.optionalKey(UpdateMechanismSchema),
    updateScriptPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proxyEnabled: Schema.optionalKey(Schema.Boolean),
    proxyType: Schema.optionalKey(ProxyTypeSchema),
    proxyHostname: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proxyPort: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    proxyUsername: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proxyPassword: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proxyBypassFilter: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proxyBypassLocalAddresses: Schema.optionalKey(Schema.Boolean),
    certificateValidation: Schema.optionalKey(CertificateValidationTypeSchema),
    backupFolder: Schema.optionalKey(Schema.NullOr(Schema.String)),
    backupInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    backupRetention: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    trustCgnatIpAddresses: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'bindAddress',
          'port',
          'sslPort',
          'enableSsl',
          'launchBrowser',
          'authenticationMethod',
          'authenticationRequired',
          'allowedHosts',
          'analyticsEnabled',
          'username',
          'password',
          'passwordConfirmation',
          'oidcAuthority',
          'oidcClientId',
          'oidcClientSecret',
          'oidcUserIdentifier',
          'oidcScopes',
          'logLevel',
          'logSizeLimit',
          'consoleLogLevel',
          'branch',
          'apiKey',
          'sslCertPath',
          'sslKeyPath',
          'sslCertPassword',
          'urlBase',
          'trustedNetworks',
          'instanceName',
          'applicationUrl',
          'updateAutomatically',
          'updateMechanism',
          'updateScriptPath',
          'proxyEnabled',
          'proxyType',
          'proxyHostname',
          'proxyPort',
          'proxyUsername',
          'proxyPassword',
          'proxyBypassFilter',
          'proxyBypassLocalAddresses',
          'certificateValidation',
          'backupFolder',
          'backupInterval',
          'backupRetention',
          'trustCgnatIpAddresses',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'HostConfigResource' })

export type HostConfigResource = Schema.Schema.Type<typeof HostConfigResourceSchema>

export const ImportListBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    applyTags: Schema.optionalKey(ApplyTagsSchema),
    enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    enableAuto: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    qualityProfileId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    minimumAvailability: Schema.optionalKey(MovieStatusTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ids',
          'tags',
          'applyTags',
          'enabled',
          'enableAuto',
          'rootFolderPath',
          'qualityProfileId',
          'minimumAvailability',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ImportListBulkResource' })

export type ImportListBulkResource = Schema.Schema.Type<typeof ImportListBulkResourceSchema>

export const ImportListConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    listSyncLevel: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'listSyncLevel'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ImportListConfigResource' })

export type ImportListConfigResource = Schema.Schema.Type<typeof ImportListConfigResourceSchema>

export const ImportListExclusionBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ids'].includes(key))))
  .annotate({ identifier: 'ImportListExclusionBulkResource' })

export type ImportListExclusionBulkResource = Schema.Schema.Type<
  typeof ImportListExclusionBulkResourceSchema
>

type ImportListExclusionResourceType = {
  id?: number
  name?: string | null
  fields?: readonly Schema.Schema.Type<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: Schema.Schema.Type<typeof ProviderMessageSchema>
  tags?: readonly number[] | null
  presets?: readonly ImportListExclusionResourceType[] | null
  tmdbId?: number
  movieTitle?: string | null
  movieYear?: number
}

export const ImportListExclusionResourceSchema: Schema.Codec<
  ImportListExclusionResourceType,
  unknown
> = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
    implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
    infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
    message: Schema.optionalKey(ProviderMessageSchema),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
    ),
    presets: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => ImportListExclusionResourceSchema))),
    ),
    tmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    movieTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    movieYear: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'fields',
          'implementationName',
          'implementation',
          'configContract',
          'infoLink',
          'message',
          'tags',
          'presets',
          'tmdbId',
          'movieTitle',
          'movieYear',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ImportListExclusionResource' })

export type ImportListExclusionResource = Schema.Schema.Type<
  typeof ImportListExclusionResourceSchema
>

export const ImportListExclusionResourcePagingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortDirection: Schema.optionalKey(SortDirectionSchema),
    totalRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    records: Schema.optionalKey(Schema.NullOr(Schema.Array(ImportListExclusionResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['page', 'pageSize', 'sortKey', 'sortDirection', 'totalRecords', 'records'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ImportListExclusionResourcePagingResource' })

export type ImportListExclusionResourcePagingResource = Schema.Schema.Type<
  typeof ImportListExclusionResourcePagingResourceSchema
>

export const MovieTranslationSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    movieMetadataId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cleanTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
    language: Schema.optionalKey(LanguageSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'movieMetadataId', 'title', 'cleanTitle', 'overview', 'language'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MovieTranslation' })

export type MovieTranslation = Schema.Schema.Type<typeof MovieTranslationSchema>

export const MovieMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
    genres: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    inCinemas: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    physicalRelease: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    digitalRelease: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    certification: Schema.optionalKey(Schema.NullOr(Schema.String)),
    year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    ratings: Schema.optionalKey(RatingsSchema),
    collectionTmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    collectionTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastInfoSync: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    runtime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    website: Schema.optionalKey(Schema.NullOr(Schema.String)),
    imdbId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cleanTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(MovieStatusTypeSchema),
    overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
    alternativeTitles: Schema.optionalKey(Schema.NullOr(Schema.Array(AlternativeTitleSchema))),
    translations: Schema.optionalKey(Schema.NullOr(Schema.Array(MovieTranslationSchema))),
    secondaryYear: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    youTubeTrailerId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    studio: Schema.optionalKey(Schema.NullOr(Schema.String)),
    originalTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cleanOriginalTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    originalLanguage: Schema.optionalKey(LanguageSchema),
    recommendations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    popularity: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    isRecentMovie: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'tmdbId',
          'images',
          'genres',
          'keywords',
          'inCinemas',
          'physicalRelease',
          'digitalRelease',
          'certification',
          'year',
          'ratings',
          'collectionTmdbId',
          'collectionTitle',
          'lastInfoSync',
          'runtime',
          'website',
          'imdbId',
          'title',
          'cleanTitle',
          'sortTitle',
          'status',
          'overview',
          'alternativeTitles',
          'translations',
          'secondaryYear',
          'youTubeTrailerId',
          'studio',
          'originalTitle',
          'cleanOriginalTitle',
          'originalLanguage',
          'recommendations',
          'popularity',
          'isRecentMovie',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MovieMetadata' })

export type MovieMetadata = Schema.Schema.Type<typeof MovieMetadataSchema>

export const MovieCollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cleanTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
    monitored: Schema.optionalKey(Schema.Boolean),
    qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    searchOnAdd: Schema.optionalKey(Schema.Boolean),
    minimumAvailability: Schema.optionalKey(MovieStatusTypeSchema),
    lastInfoSync: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
    added: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    movies: Schema.optionalKey(Schema.NullOr(Schema.Array(MovieMetadataSchema))),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'title',
          'cleanTitle',
          'sortTitle',
          'tmdbId',
          'overview',
          'monitored',
          'qualityProfileId',
          'rootFolderPath',
          'searchOnAdd',
          'minimumAvailability',
          'lastInfoSync',
          'images',
          'added',
          'movies',
          'tags',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MovieCollection' })

export type MovieCollection = Schema.Schema.Type<typeof MovieCollectionSchema>

export const ImportListMoviesResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    originalLanguage: Schema.optionalKey(LanguageSchema),
    status: Schema.optionalKey(MovieStatusTypeSchema),
    overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
    inCinemas: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    physicalRelease: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    digitalRelease: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
    website: Schema.optionalKey(Schema.NullOr(Schema.String)),
    remotePoster: Schema.optionalKey(Schema.NullOr(Schema.String)),
    year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    youTubeTrailerId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    studio: Schema.optionalKey(Schema.NullOr(Schema.String)),
    runtime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    imdbId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    folder: Schema.optionalKey(Schema.NullOr(Schema.String)),
    certification: Schema.optionalKey(Schema.NullOr(Schema.String)),
    popularity: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    genres: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    ratings: Schema.optionalKey(RatingsSchema),
    collection: Schema.optionalKey(MovieCollectionSchema),
    isExcluded: Schema.optionalKey(Schema.Boolean),
    isExisting: Schema.optionalKey(Schema.Boolean),
    isTrending: Schema.optionalKey(Schema.Boolean),
    isPopular: Schema.optionalKey(Schema.Boolean),
    isRecommendation: Schema.optionalKey(Schema.Boolean),
    lists: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'title',
          'sortTitle',
          'originalLanguage',
          'status',
          'overview',
          'inCinemas',
          'physicalRelease',
          'digitalRelease',
          'images',
          'website',
          'remotePoster',
          'year',
          'youTubeTrailerId',
          'studio',
          'runtime',
          'imdbId',
          'tmdbId',
          'folder',
          'certification',
          'popularity',
          'genres',
          'ratings',
          'collection',
          'isExcluded',
          'isExisting',
          'isTrending',
          'isPopular',
          'isRecommendation',
          'lists',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ImportListMoviesResource' })

export type ImportListMoviesResource = Schema.Schema.Type<typeof ImportListMoviesResourceSchema>

export const ImportListTypeSchema = Schema.Literals([
  'program',
  'tmdb',
  'trakt',
  'plex',
  'simkl',
  'other',
  'advanced',
]).annotate({ identifier: 'ImportListType' })

export type ImportListType = Schema.Schema.Type<typeof ImportListTypeSchema>

type ImportListResourceType = {
  id?: number
  name?: string | null
  fields?: readonly Schema.Schema.Type<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: Schema.Schema.Type<typeof ProviderMessageSchema>
  tags?: readonly number[] | null
  presets?: readonly ImportListResourceType[] | null
  enabled?: boolean
  enableAuto?: boolean
  monitor?: Schema.Schema.Type<typeof MonitorTypesSchema>
  rootFolderPath?: string | null
  qualityProfileId?: number
  searchOnAdd?: boolean
  minimumAvailability?: Schema.Schema.Type<typeof MovieStatusTypeSchema>
  listType?: Schema.Schema.Type<typeof ImportListTypeSchema>
  listOrder?: number
  minRefreshInterval?: string
}

export const ImportListResourceSchema: Schema.Codec<ImportListResourceType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
      implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
      configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
      infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
      message: Schema.optionalKey(ProviderMessageSchema),
      tags: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
      ),
      presets: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => ImportListResourceSchema))),
      ),
      enabled: Schema.optionalKey(Schema.Boolean),
      enableAuto: Schema.optionalKey(Schema.Boolean),
      monitor: Schema.optionalKey(MonitorTypesSchema),
      rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
      qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      searchOnAdd: Schema.optionalKey(Schema.Boolean),
      minimumAvailability: Schema.optionalKey(MovieStatusTypeSchema),
      listType: Schema.optionalKey(ImportListTypeSchema),
      listOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      minRefreshInterval: Schema.optionalKey(Schema.String),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'name',
            'fields',
            'implementationName',
            'implementation',
            'configContract',
            'infoLink',
            'message',
            'tags',
            'presets',
            'enabled',
            'enableAuto',
            'monitor',
            'rootFolderPath',
            'qualityProfileId',
            'searchOnAdd',
            'minimumAvailability',
            'listType',
            'listOrder',
            'minRefreshInterval',
          ].includes(key),
        ),
      ),
    )
    .annotate({ identifier: 'ImportListResource' })

export type ImportListResource = Schema.Schema.Type<typeof ImportListResourceSchema>

export const RejectionTypeSchema = Schema.Literals(['permanent', 'temporary']).annotate({
  identifier: 'RejectionType',
})

export type RejectionType = Schema.Schema.Type<typeof RejectionTypeSchema>

export const ImportRejectionResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(RejectionTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['reason', 'type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ImportRejectionResource' })

export type ImportRejectionResource = Schema.Schema.Type<typeof ImportRejectionResourceSchema>

export const IndexerBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    applyTags: Schema.optionalKey(ApplyTagsSchema),
    enableRss: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    enableAutomaticSearch: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    enableInteractiveSearch: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    priority: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ids',
          'tags',
          'applyTags',
          'enableRss',
          'enableAutomaticSearch',
          'enableInteractiveSearch',
          'priority',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'IndexerBulkResource' })

export type IndexerBulkResource = Schema.Schema.Type<typeof IndexerBulkResourceSchema>

export const IndexerConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    minimumAge: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    maximumSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    retention: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    rssSyncInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    preferIndexerFlags: Schema.optionalKey(Schema.Boolean),
    availabilityDelay: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    allowHardcodedSubs: Schema.optionalKey(Schema.Boolean),
    whitelistedHardcodedSubs: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'minimumAge',
          'maximumSize',
          'retention',
          'rssSyncInterval',
          'preferIndexerFlags',
          'availabilityDelay',
          'allowHardcodedSubs',
          'whitelistedHardcodedSubs',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'IndexerConfigResource' })

export type IndexerConfigResource = Schema.Schema.Type<typeof IndexerConfigResourceSchema>

export const IndexerFlagResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nameLower: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'nameLower'].includes(key)),
    ),
  )
  .annotate({ identifier: 'IndexerFlagResource' })

export type IndexerFlagResource = Schema.Schema.Type<typeof IndexerFlagResourceSchema>

type IndexerResourceType = {
  id?: number
  name?: string | null
  fields?: readonly Schema.Schema.Type<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: Schema.Schema.Type<typeof ProviderMessageSchema>
  tags?: readonly number[] | null
  presets?: readonly IndexerResourceType[] | null
  enableRss?: boolean
  enableAutomaticSearch?: boolean
  enableInteractiveSearch?: boolean
  supportsRss?: boolean
  supportsSearch?: boolean
  protocol?: Schema.Schema.Type<typeof DownloadProtocolSchema>
  priority?: number
  downloadClientId?: number
}

export const IndexerResourceSchema: Schema.Codec<IndexerResourceType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
      implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
      configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
      infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
      message: Schema.optionalKey(ProviderMessageSchema),
      tags: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
      ),
      presets: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => IndexerResourceSchema))),
      ),
      enableRss: Schema.optionalKey(Schema.Boolean),
      enableAutomaticSearch: Schema.optionalKey(Schema.Boolean),
      enableInteractiveSearch: Schema.optionalKey(Schema.Boolean),
      supportsRss: Schema.optionalKey(Schema.Boolean),
      supportsSearch: Schema.optionalKey(Schema.Boolean),
      protocol: Schema.optionalKey(DownloadProtocolSchema),
      priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      downloadClientId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'name',
            'fields',
            'implementationName',
            'implementation',
            'configContract',
            'infoLink',
            'message',
            'tags',
            'presets',
            'enableRss',
            'enableAutomaticSearch',
            'enableInteractiveSearch',
            'supportsRss',
            'supportsSearch',
            'protocol',
            'priority',
            'downloadClientId',
          ].includes(key),
        ),
      ),
    )
    .annotate({ identifier: 'IndexerResource' })

export type IndexerResource = Schema.Schema.Type<typeof IndexerResourceSchema>

export const LanguageResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nameLower: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'nameLower'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LanguageResource' })

export type LanguageResource = Schema.Schema.Type<typeof LanguageResourceSchema>

export const LocalizationLanguageResourceSchema = Schema.StructWithRest(
  Schema.Struct({ identifier: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['identifier'].includes(key))),
  )
  .annotate({ identifier: 'LocalizationLanguageResource' })

export type LocalizationLanguageResource = Schema.Schema.Type<
  typeof LocalizationLanguageResourceSchema
>

export const LogFileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    filename: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastWriteTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    contentsUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    downloadUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'filename', 'lastWriteTime', 'contentsUrl', 'downloadUrl'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LogFileResource' })

export type LogFileResource = Schema.Schema.Type<typeof LogFileResourceSchema>

export const LogResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    exception: Schema.optionalKey(Schema.NullOr(Schema.String)),
    exceptionType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    level: Schema.optionalKey(Schema.NullOr(Schema.String)),
    logger: Schema.optionalKey(Schema.NullOr(Schema.String)),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    method: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'time',
          'exception',
          'exceptionType',
          'level',
          'logger',
          'message',
          'method',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LogResource' })

export type LogResource = Schema.Schema.Type<typeof LogResourceSchema>

export const LogResourcePagingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortDirection: Schema.optionalKey(SortDirectionSchema),
    totalRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    records: Schema.optionalKey(Schema.NullOr(Schema.Array(LogResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['page', 'pageSize', 'sortKey', 'sortDirection', 'totalRecords', 'records'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LogResourcePagingResource' })

export type LogResourcePagingResource = Schema.Schema.Type<typeof LogResourcePagingResourceSchema>

export const ManualImportReprocessResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    movieId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    movie: Schema.optionalKey(MovieResourceSchema),
    quality: Schema.optionalKey(QualityModelSchema),
    languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
    releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    downloadId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customFormats: Schema.optionalKey(Schema.NullOr(Schema.Array(CustomFormatResourceSchema))),
    customFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    indexerFlags: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    rejections: Schema.optionalKey(Schema.NullOr(Schema.Array(ImportRejectionResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'path',
          'movieId',
          'movie',
          'quality',
          'languages',
          'releaseGroup',
          'downloadId',
          'customFormats',
          'customFormatScore',
          'indexerFlags',
          'rejections',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ManualImportReprocessResource' })

export type ManualImportReprocessResource = Schema.Schema.Type<
  typeof ManualImportReprocessResourceSchema
>

export const ManualImportResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    relativePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    folderName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    size: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    movie: Schema.optionalKey(MovieResourceSchema),
    movieFileId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quality: Schema.optionalKey(QualityModelSchema),
    languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
    qualityWeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    downloadId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customFormats: Schema.optionalKey(Schema.NullOr(Schema.Array(CustomFormatResourceSchema))),
    customFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    indexerFlags: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    rejections: Schema.optionalKey(Schema.NullOr(Schema.Array(ImportRejectionResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'path',
          'relativePath',
          'folderName',
          'name',
          'size',
          'movie',
          'movieFileId',
          'releaseGroup',
          'quality',
          'languages',
          'qualityWeight',
          'downloadId',
          'customFormats',
          'customFormatScore',
          'indexerFlags',
          'rejections',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ManualImportResource' })

export type ManualImportResource = Schema.Schema.Type<typeof ManualImportResourceSchema>

export const ProperDownloadTypesSchema = Schema.Literals([
  'preferAndUpgrade',
  'doNotUpgrade',
  'doNotPrefer',
]).annotate({ identifier: 'ProperDownloadTypes' })

export type ProperDownloadTypes = Schema.Schema.Type<typeof ProperDownloadTypesSchema>

export const RescanAfterRefreshTypeSchema = Schema.Literals([
  'always',
  'afterManual',
  'never',
]).annotate({ identifier: 'RescanAfterRefreshType' })

export type RescanAfterRefreshType = Schema.Schema.Type<typeof RescanAfterRefreshTypeSchema>

export const MediaManagementConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    autoUnmonitorPreviouslyDownloadedMovies: Schema.optionalKey(Schema.Boolean),
    recycleBin: Schema.optionalKey(Schema.NullOr(Schema.String)),
    recycleBinCleanupDays: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    downloadPropersAndRepacks: Schema.optionalKey(ProperDownloadTypesSchema),
    createEmptyMovieFolders: Schema.optionalKey(Schema.Boolean),
    deleteEmptyFolders: Schema.optionalKey(Schema.Boolean),
    fileDate: Schema.optionalKey(FileDateTypeSchema),
    rescanAfterRefresh: Schema.optionalKey(RescanAfterRefreshTypeSchema),
    autoRenameFolders: Schema.optionalKey(Schema.Boolean),
    pathsDefaultStatic: Schema.optionalKey(Schema.Boolean),
    setPermissionsLinux: Schema.optionalKey(Schema.Boolean),
    chmodFolder: Schema.optionalKey(Schema.NullOr(Schema.String)),
    chownGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    skipFreeSpaceCheckWhenImporting: Schema.optionalKey(Schema.Boolean),
    minimumFreeSpaceWhenImporting: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    copyUsingHardlinks: Schema.optionalKey(Schema.Boolean),
    useScriptImport: Schema.optionalKey(Schema.Boolean),
    scriptImportPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    importExtraFiles: Schema.optionalKey(Schema.Boolean),
    extraFileExtensions: Schema.optionalKey(Schema.NullOr(Schema.String)),
    enableMediaInfo: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'autoUnmonitorPreviouslyDownloadedMovies',
          'recycleBin',
          'recycleBinCleanupDays',
          'downloadPropersAndRepacks',
          'createEmptyMovieFolders',
          'deleteEmptyFolders',
          'fileDate',
          'rescanAfterRefresh',
          'autoRenameFolders',
          'pathsDefaultStatic',
          'setPermissionsLinux',
          'chmodFolder',
          'chownGroup',
          'skipFreeSpaceCheckWhenImporting',
          'minimumFreeSpaceWhenImporting',
          'copyUsingHardlinks',
          'useScriptImport',
          'scriptImportPath',
          'importExtraFiles',
          'extraFileExtensions',
          'enableMediaInfo',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MediaManagementConfigResource' })

export type MediaManagementConfigResource = Schema.Schema.Type<
  typeof MediaManagementConfigResourceSchema
>

export const TMDbCountryCodeSchema = Schema.Literals([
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
]).annotate({ identifier: 'TMDbCountryCode' })

export type TMDbCountryCode = Schema.Schema.Type<typeof TMDbCountryCodeSchema>

export const MetadataConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    certificationCountry: Schema.optionalKey(TMDbCountryCodeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'certificationCountry'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MetadataConfigResource' })

export type MetadataConfigResource = Schema.Schema.Type<typeof MetadataConfigResourceSchema>

type MetadataResourceType = {
  id?: number
  name?: string | null
  fields?: readonly Schema.Schema.Type<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: Schema.Schema.Type<typeof ProviderMessageSchema>
  tags?: readonly number[] | null
  presets?: readonly MetadataResourceType[] | null
  enable?: boolean
}

export const MetadataResourceSchema: Schema.Codec<MetadataResourceType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
      implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
      configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
      infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
      message: Schema.optionalKey(ProviderMessageSchema),
      tags: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
      ),
      presets: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => MetadataResourceSchema))),
      ),
      enable: Schema.optionalKey(Schema.Boolean),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'name',
            'fields',
            'implementationName',
            'implementation',
            'configContract',
            'infoLink',
            'message',
            'tags',
            'presets',
            'enable',
          ].includes(key),
        ),
      ),
    )
    .annotate({ identifier: 'MetadataResource' })

export type MetadataResource = Schema.Schema.Type<typeof MetadataResourceSchema>

export const MovieEditorResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    movieIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    monitored: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    qualityProfileId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    minimumAvailability: Schema.optionalKey(MovieStatusTypeSchema),
    rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    applyTags: Schema.optionalKey(ApplyTagsSchema),
    moveFiles: Schema.optionalKey(Schema.Boolean),
    deleteFiles: Schema.optionalKey(Schema.Boolean),
    addImportExclusion: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'movieIds',
          'monitored',
          'qualityProfileId',
          'minimumAvailability',
          'rootFolderPath',
          'tags',
          'applyTags',
          'moveFiles',
          'deleteFiles',
          'addImportExclusion',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MovieEditorResource' })

export type MovieEditorResource = Schema.Schema.Type<typeof MovieEditorResourceSchema>

export const MovieFileListResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    movieFileIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
    quality: Schema.optionalKey(QualityModelSchema),
    edition: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sceneName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    indexerFlags: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'movieFileIds',
          'languages',
          'quality',
          'edition',
          'releaseGroup',
          'sceneName',
          'indexerFlags',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MovieFileListResource' })

export type MovieFileListResource = Schema.Schema.Type<typeof MovieFileListResourceSchema>

export const MovieFolderResourceSchema = Schema.StructWithRest(
  Schema.Struct({ folder: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['folder'].includes(key))))
  .annotate({ identifier: 'MovieFolderResource' })

export type MovieFolderResource = Schema.Schema.Type<typeof MovieFolderResourceSchema>

export const MovieResourcePagingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortDirection: Schema.optionalKey(SortDirectionSchema),
    totalRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    records: Schema.optionalKey(Schema.NullOr(Schema.Array(MovieResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['page', 'pageSize', 'sortKey', 'sortDirection', 'totalRecords', 'records'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MovieResourcePagingResource' })

export type MovieResourcePagingResource = Schema.Schema.Type<
  typeof MovieResourcePagingResourceSchema
>

export const MovieRuntimeFormatTypeSchema = Schema.Literals(['hoursMinutes', 'minutes']).annotate({
  identifier: 'MovieRuntimeFormatType',
})

export type MovieRuntimeFormatType = Schema.Schema.Type<typeof MovieRuntimeFormatTypeSchema>

export const NamingConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    renameMovies: Schema.optionalKey(Schema.Boolean),
    replaceIllegalCharacters: Schema.optionalKey(Schema.Boolean),
    colonReplacementFormat: Schema.optionalKey(ColonReplacementFormatSchema),
    standardMovieFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    movieFolderFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'renameMovies',
          'replaceIllegalCharacters',
          'colonReplacementFormat',
          'standardMovieFormat',
          'movieFolderFormat',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'NamingConfigResource' })

export type NamingConfigResource = Schema.Schema.Type<typeof NamingConfigResourceSchema>

export const NamingExampleResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    movieExample: Schema.optionalKey(Schema.NullOr(Schema.String)),
    movieFolderExample: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['movieExample', 'movieFolderExample'].includes(key)),
    ),
  )
  .annotate({ identifier: 'NamingExampleResource' })

export type NamingExampleResource = Schema.Schema.Type<typeof NamingExampleResourceSchema>

type NotificationResourceType = {
  id?: number
  name?: string | null
  fields?: readonly Schema.Schema.Type<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: Schema.Schema.Type<typeof ProviderMessageSchema>
  tags?: readonly number[] | null
  presets?: readonly NotificationResourceType[] | null
  link?: string | null
  onGrab?: boolean
  onDownload?: boolean
  onUpgrade?: boolean
  onRename?: boolean
  onMovieAdded?: boolean
  onMovieDelete?: boolean
  onMovieFileDelete?: boolean
  onMovieFileDeleteForUpgrade?: boolean
  onHealthIssue?: boolean
  includeHealthWarnings?: boolean
  onHealthRestored?: boolean
  onApplicationUpdate?: boolean
  onManualInteractionRequired?: boolean
  supportsOnGrab?: boolean
  supportsOnDownload?: boolean
  supportsOnUpgrade?: boolean
  supportsOnRename?: boolean
  supportsOnMovieAdded?: boolean
  supportsOnMovieDelete?: boolean
  supportsOnMovieFileDelete?: boolean
  supportsOnMovieFileDeleteForUpgrade?: boolean
  supportsOnHealthIssue?: boolean
  supportsOnHealthRestored?: boolean
  supportsOnApplicationUpdate?: boolean
  supportsOnManualInteractionRequired?: boolean
  testCommand?: string | null
}

export const NotificationResourceSchema: Schema.Codec<NotificationResourceType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
      implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
      configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
      infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
      message: Schema.optionalKey(ProviderMessageSchema),
      tags: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
      ),
      presets: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => NotificationResourceSchema))),
      ),
      link: Schema.optionalKey(Schema.NullOr(Schema.String)),
      onGrab: Schema.optionalKey(Schema.Boolean),
      onDownload: Schema.optionalKey(Schema.Boolean),
      onUpgrade: Schema.optionalKey(Schema.Boolean),
      onRename: Schema.optionalKey(Schema.Boolean),
      onMovieAdded: Schema.optionalKey(Schema.Boolean),
      onMovieDelete: Schema.optionalKey(Schema.Boolean),
      onMovieFileDelete: Schema.optionalKey(Schema.Boolean),
      onMovieFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
      onHealthIssue: Schema.optionalKey(Schema.Boolean),
      includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
      onHealthRestored: Schema.optionalKey(Schema.Boolean),
      onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
      onManualInteractionRequired: Schema.optionalKey(Schema.Boolean),
      supportsOnGrab: Schema.optionalKey(Schema.Boolean),
      supportsOnDownload: Schema.optionalKey(Schema.Boolean),
      supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
      supportsOnRename: Schema.optionalKey(Schema.Boolean),
      supportsOnMovieAdded: Schema.optionalKey(Schema.Boolean),
      supportsOnMovieDelete: Schema.optionalKey(Schema.Boolean),
      supportsOnMovieFileDelete: Schema.optionalKey(Schema.Boolean),
      supportsOnMovieFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
      supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
      supportsOnHealthRestored: Schema.optionalKey(Schema.Boolean),
      supportsOnApplicationUpdate: Schema.optionalKey(Schema.Boolean),
      supportsOnManualInteractionRequired: Schema.optionalKey(Schema.Boolean),
      testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'name',
            'fields',
            'implementationName',
            'implementation',
            'configContract',
            'infoLink',
            'message',
            'tags',
            'presets',
            'link',
            'onGrab',
            'onDownload',
            'onUpgrade',
            'onRename',
            'onMovieAdded',
            'onMovieDelete',
            'onMovieFileDelete',
            'onMovieFileDeleteForUpgrade',
            'onHealthIssue',
            'includeHealthWarnings',
            'onHealthRestored',
            'onApplicationUpdate',
            'onManualInteractionRequired',
            'supportsOnGrab',
            'supportsOnDownload',
            'supportsOnUpgrade',
            'supportsOnRename',
            'supportsOnMovieAdded',
            'supportsOnMovieDelete',
            'supportsOnMovieFileDelete',
            'supportsOnMovieFileDeleteForUpgrade',
            'supportsOnHealthIssue',
            'supportsOnHealthRestored',
            'supportsOnApplicationUpdate',
            'supportsOnManualInteractionRequired',
            'testCommand',
          ].includes(key),
        ),
      ),
    )
    .annotate({ identifier: 'NotificationResource' })

export type NotificationResource = Schema.Schema.Type<typeof NotificationResourceSchema>

export const ParsedMovieInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    movieTitles: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    originalTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    simpleReleaseTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quality: Schema.optionalKey(QualityModelSchema),
    languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
    releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
    edition: Schema.optionalKey(Schema.NullOr(Schema.String)),
    year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    imdbId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    hardcodedSubs: Schema.optionalKey(Schema.NullOr(Schema.String)),
    movieTitle: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    primaryMovieTitle: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'movieTitles',
          'originalTitle',
          'releaseTitle',
          'simpleReleaseTitle',
          'quality',
          'languages',
          'releaseGroup',
          'releaseHash',
          'edition',
          'year',
          'imdbId',
          'tmdbId',
          'hardcodedSubs',
          'movieTitle',
          'primaryMovieTitle',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ParsedMovieInfo' })

export type ParsedMovieInfo = Schema.Schema.Type<typeof ParsedMovieInfoSchema>

export const ParseResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    parsedMovieInfo: Schema.optionalKey(ParsedMovieInfoSchema),
    movie: Schema.optionalKey(MovieResourceSchema),
    languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
    customFormats: Schema.optionalKey(Schema.NullOr(Schema.Array(CustomFormatResourceSchema))),
    customFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'title',
          'parsedMovieInfo',
          'movie',
          'languages',
          'customFormats',
          'customFormatScore',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ParseResource' })

export type ParseResource = Schema.Schema.Type<typeof ParseResourceSchema>

export const PingResourceSchema = Schema.StructWithRest(
  Schema.Struct({ status: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['status'].includes(key))))
  .annotate({ identifier: 'PingResource' })

export type PingResource = Schema.Schema.Type<typeof PingResourceSchema>

export const ProblemDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    detail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    instance: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['type', 'title', 'status', 'detail', 'instance'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({ identifier: 'ProblemDetails' })

export type ProblemDetails = Schema.Schema.Type<typeof ProblemDetailsSchema>

export const ProfileFormatItemResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    format: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    score: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'format', 'name', 'score'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ProfileFormatItemResource' })

export type ProfileFormatItemResource = Schema.Schema.Type<typeof ProfileFormatItemResourceSchema>

export const SeveritySchema = Schema.Literals(['error', 'warning', 'info']).annotate({
  identifier: 'Severity',
})

export type Severity = Schema.Schema.Type<typeof SeveritySchema>

export const ValidationFailureSchema = Schema.StructWithRest(
  Schema.Struct({
    propertyName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    errorMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    attemptedValue: Schema.optionalKey(Schema.Unknown),
    customState: Schema.optionalKey(Schema.Unknown),
    severity: Schema.optionalKey(SeveritySchema),
    errorCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    formattedMessageArguments: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Unknown)).annotate({ jsonSchemaDeprecated: true }),
    ),
    formattedMessagePlaceholderValues: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'propertyName',
          'errorMessage',
          'attemptedValue',
          'customState',
          'severity',
          'errorCode',
          'formattedMessageArguments',
          'formattedMessagePlaceholderValues',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ValidationFailure' })

export type ValidationFailure = Schema.Schema.Type<typeof ValidationFailureSchema>

export const ProviderTestAllResultSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isValid: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    validationFailures: Schema.optionalKey(Schema.NullOr(Schema.Array(ValidationFailureSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'isValid', 'validationFailures'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ProviderTestAllResult' })

export type ProviderTestAllResult = Schema.Schema.Type<typeof ProviderTestAllResultSchema>

export const QualityDefinitionLimitsResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    min: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['min', 'max'].includes(key))),
  )
  .annotate({ identifier: 'QualityDefinitionLimitsResource' })

export type QualityDefinitionLimitsResource = Schema.Schema.Type<
  typeof QualityDefinitionLimitsResourceSchema
>

export const QualityDefinitionResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    quality: Schema.optionalKey(QualitySchema),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    weight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    minSize: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    maxSize: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    preferredSize: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'quality', 'title', 'weight', 'minSize', 'maxSize', 'preferredSize'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'QualityDefinitionResource' })

export type QualityDefinitionResource = Schema.Schema.Type<typeof QualityDefinitionResourceSchema>

type QualityProfileQualityItemResourceType = {
  id?: number
  name?: string | null
  quality?: Schema.Schema.Type<typeof QualitySchema>
  items?: readonly QualityProfileQualityItemResourceType[] | null
  allowed?: boolean
}

export const QualityProfileQualityItemResourceSchema: Schema.Codec<
  QualityProfileQualityItemResourceType,
  unknown
> = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quality: Schema.optionalKey(QualitySchema),
    items: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => QualityProfileQualityItemResourceSchema))),
    ),
    allowed: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'quality', 'items', 'allowed'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'QualityProfileQualityItemResource' })

export type QualityProfileQualityItemResource = Schema.Schema.Type<
  typeof QualityProfileQualityItemResourceSchema
>

export const QualityProfileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    upgradeAllowed: Schema.optionalKey(Schema.Boolean),
    cutoff: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(QualityProfileQualityItemResourceSchema))),
    minFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    cutoffFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    minUpgradeFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    formatItems: Schema.optionalKey(Schema.NullOr(Schema.Array(ProfileFormatItemResourceSchema))),
    language: Schema.optionalKey(LanguageSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'upgradeAllowed',
          'cutoff',
          'items',
          'minFormatScore',
          'cutoffFormatScore',
          'minUpgradeFormatScore',
          'formatItems',
          'language',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'QualityProfileResource' })

export type QualityProfileResource = Schema.Schema.Type<typeof QualityProfileResourceSchema>

export const QueueBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ids'].includes(key))))
  .annotate({ identifier: 'QueueBulkResource' })

export type QueueBulkResource = Schema.Schema.Type<typeof QueueBulkResourceSchema>

export const QueueStatusSchema = Schema.Literals([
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
]).annotate({ identifier: 'QueueStatus' })

export type QueueStatus = Schema.Schema.Type<typeof QueueStatusSchema>

export const TrackedDownloadStatusSchema = Schema.Literals(['ok', 'warning', 'error']).annotate({
  identifier: 'TrackedDownloadStatus',
})

export type TrackedDownloadStatus = Schema.Schema.Type<typeof TrackedDownloadStatusSchema>

export const TrackedDownloadStateSchema = Schema.Literals([
  'downloading',
  'importBlocked',
  'importPending',
  'importing',
  'imported',
  'failedPending',
  'failed',
  'ignored',
]).annotate({ identifier: 'TrackedDownloadState' })

export type TrackedDownloadState = Schema.Schema.Type<typeof TrackedDownloadStateSchema>

export const TrackedDownloadStatusMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    messages: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['title', 'messages'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TrackedDownloadStatusMessage' })

export type TrackedDownloadStatusMessage = Schema.Schema.Type<
  typeof TrackedDownloadStatusMessageSchema
>

export const QueueResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    movieId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    movie: Schema.optionalKey(MovieResourceSchema),
    languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
    quality: Schema.optionalKey(QualityModelSchema),
    customFormats: Schema.optionalKey(Schema.NullOr(Schema.Array(CustomFormatResourceSchema))),
    customFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    size: Schema.optionalKey(Schema.Number),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    estimatedCompletionTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    added: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    status: Schema.optionalKey(QueueStatusSchema),
    trackedDownloadStatus: Schema.optionalKey(TrackedDownloadStatusSchema),
    trackedDownloadState: Schema.optionalKey(TrackedDownloadStateSchema),
    statusMessages: Schema.optionalKey(
      Schema.NullOr(Schema.Array(TrackedDownloadStatusMessageSchema)),
    ),
    errorMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    downloadId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    protocol: Schema.optionalKey(DownloadProtocolSchema),
    downloadClient: Schema.optionalKey(Schema.NullOr(Schema.String)),
    downloadClientHasPostImportCategory: Schema.optionalKey(Schema.Boolean),
    indexer: Schema.optionalKey(Schema.NullOr(Schema.String)),
    outputPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sizeleft: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaDeprecated: true })),
    timeleft: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'movieId',
          'movie',
          'languages',
          'quality',
          'customFormats',
          'customFormatScore',
          'size',
          'title',
          'estimatedCompletionTime',
          'added',
          'status',
          'trackedDownloadStatus',
          'trackedDownloadState',
          'statusMessages',
          'errorMessage',
          'downloadId',
          'protocol',
          'downloadClient',
          'downloadClientHasPostImportCategory',
          'indexer',
          'outputPath',
          'sizeleft',
          'timeleft',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'QueueResource' })

export type QueueResource = Schema.Schema.Type<typeof QueueResourceSchema>

export const QueueResourcePagingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortDirection: Schema.optionalKey(SortDirectionSchema),
    totalRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    records: Schema.optionalKey(Schema.NullOr(Schema.Array(QueueResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['page', 'pageSize', 'sortKey', 'sortDirection', 'totalRecords', 'records'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'QueueResourcePagingResource' })

export type QueueResourcePagingResource = Schema.Schema.Type<
  typeof QueueResourcePagingResourceSchema
>

export const QueueStatusResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    unknownCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    errors: Schema.optionalKey(Schema.Boolean),
    warnings: Schema.optionalKey(Schema.Boolean),
    unknownErrors: Schema.optionalKey(Schema.Boolean),
    unknownWarnings: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'totalCount',
          'count',
          'unknownCount',
          'errors',
          'warnings',
          'unknownErrors',
          'unknownWarnings',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'QueueStatusResource' })

export type QueueStatusResource = Schema.Schema.Type<typeof QueueStatusResourceSchema>

export const ReleaseHistoryResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    grabbed: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    failed: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['grabbed', 'failed'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ReleaseHistoryResource' })

export type ReleaseHistoryResource = Schema.Schema.Type<typeof ReleaseHistoryResourceSchema>

export const ReleaseProfileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    enabled: Schema.optionalKey(Schema.Boolean),
    required: Schema.optionalKey(Schema.Unknown),
    ignored: Schema.optionalKey(Schema.Unknown),
    indexerId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'enabled', 'required', 'ignored', 'indexerId', 'tags'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ReleaseProfileResource' })

export type ReleaseProfileResource = Schema.Schema.Type<typeof ReleaseProfileResourceSchema>

export const ReleaseResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    guid: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quality: Schema.optionalKey(QualityModelSchema),
    customFormats: Schema.optionalKey(Schema.NullOr(Schema.Array(CustomFormatResourceSchema))),
    customFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    history: Schema.optionalKey(ReleaseHistoryResourceSchema),
    qualityWeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    age: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    ageHours: Schema.optionalKey(Schema.Number),
    ageMinutes: Schema.optionalKey(Schema.Number),
    size: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    indexerId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    indexer: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    subGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sceneSource: Schema.optionalKey(Schema.Boolean),
    movieTitles: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
    mappedMovieId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    approved: Schema.optionalKey(Schema.Boolean),
    temporarilyRejected: Schema.optionalKey(Schema.Boolean),
    rejected: Schema.optionalKey(Schema.Boolean),
    tmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    imdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    rejections: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    publishDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    commentUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    downloadUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    infoUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    movieRequested: Schema.optionalKey(Schema.Boolean),
    downloadAllowed: Schema.optionalKey(Schema.Boolean),
    releaseWeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    edition: Schema.optionalKey(Schema.NullOr(Schema.String)),
    magnetUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    infoHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seeders: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    leechers: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    protocol: Schema.optionalKey(DownloadProtocolSchema),
    indexerFlags: Schema.optionalKey(Schema.Unknown),
    movieId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    downloadClientId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    downloadClient: Schema.optionalKey(Schema.NullOr(Schema.String)),
    shouldOverride: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'guid',
          'quality',
          'customFormats',
          'customFormatScore',
          'history',
          'qualityWeight',
          'age',
          'ageHours',
          'ageMinutes',
          'size',
          'indexerId',
          'indexer',
          'releaseGroup',
          'subGroup',
          'releaseHash',
          'title',
          'sceneSource',
          'movieTitles',
          'languages',
          'mappedMovieId',
          'approved',
          'temporarilyRejected',
          'rejected',
          'tmdbId',
          'imdbId',
          'rejections',
          'publishDate',
          'commentUrl',
          'downloadUrl',
          'infoUrl',
          'movieRequested',
          'downloadAllowed',
          'releaseWeight',
          'edition',
          'magnetUrl',
          'infoHash',
          'seeders',
          'leechers',
          'protocol',
          'indexerFlags',
          'movieId',
          'downloadClientId',
          'downloadClient',
          'shouldOverride',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ReleaseResource' })

export type ReleaseResource = Schema.Schema.Type<typeof ReleaseResourceSchema>

export const RemotePathMappingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    host: Schema.optionalKey(Schema.NullOr(Schema.String)),
    remotePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    localPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'host', 'remotePath', 'localPath'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RemotePathMappingResource' })

export type RemotePathMappingResource = Schema.Schema.Type<typeof RemotePathMappingResourceSchema>

export const RenameMovieResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    movieId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    movieFileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    existingPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    newPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'movieId', 'movieFileId', 'existingPath', 'newPath'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RenameMovieResource' })

export type RenameMovieResource = Schema.Schema.Type<typeof RenameMovieResourceSchema>

export const UnmappedFolderSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    relativePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'path', 'relativePath'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UnmappedFolder' })

export type UnmappedFolder = Schema.Schema.Type<typeof UnmappedFolderSchema>

export const RootFolderResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    accessible: Schema.optionalKey(Schema.Boolean),
    freeSpace: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    unmappedFolders: Schema.optionalKey(Schema.NullOr(Schema.Array(UnmappedFolderSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'path', 'accessible', 'freeSpace', 'unmappedFolders'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RootFolderResource' })

export type RootFolderResource = Schema.Schema.Type<typeof RootFolderResourceSchema>

export const RuntimeModeSchema = Schema.Literals(['console', 'service', 'tray']).annotate({
  identifier: 'RuntimeMode',
})

export type RuntimeMode = Schema.Schema.Type<typeof RuntimeModeSchema>

export const SystemResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    appName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    instanceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    version: Schema.optionalKey(Schema.NullOr(Schema.String)),
    buildTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    isDebug: Schema.optionalKey(Schema.Boolean),
    isProduction: Schema.optionalKey(Schema.Boolean),
    isAdmin: Schema.optionalKey(Schema.Boolean),
    isUserInteractive: Schema.optionalKey(Schema.Boolean),
    startupPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    appData: Schema.optionalKey(Schema.NullOr(Schema.String)),
    osName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    osVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isNetCore: Schema.optionalKey(Schema.Boolean),
    isLinux: Schema.optionalKey(Schema.Boolean),
    isOsx: Schema.optionalKey(Schema.Boolean),
    isWindows: Schema.optionalKey(Schema.Boolean),
    isDocker: Schema.optionalKey(Schema.Boolean),
    isContainerized: Schema.optionalKey(Schema.Boolean),
    mode: Schema.optionalKey(RuntimeModeSchema),
    branch: Schema.optionalKey(Schema.NullOr(Schema.String)),
    databaseType: Schema.optionalKey(DatabaseTypeSchema),
    databaseVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authentication: Schema.optionalKey(AuthenticationTypeSchema),
    migrationVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    urlBase: Schema.optionalKey(Schema.NullOr(Schema.String)),
    runtimeVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    runtimeName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    packageVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    packageAuthor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    packageUpdateMechanism: Schema.optionalKey(UpdateMechanismSchema),
    packageUpdateMechanismMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'appName',
          'instanceName',
          'version',
          'buildTime',
          'isDebug',
          'isProduction',
          'isAdmin',
          'isUserInteractive',
          'startupPath',
          'appData',
          'osName',
          'osVersion',
          'isNetCore',
          'isLinux',
          'isOsx',
          'isWindows',
          'isDocker',
          'isContainerized',
          'mode',
          'branch',
          'databaseType',
          'databaseVersion',
          'authentication',
          'migrationVersion',
          'urlBase',
          'runtimeVersion',
          'runtimeName',
          'startTime',
          'packageVersion',
          'packageAuthor',
          'packageUpdateMechanism',
          'packageUpdateMechanismMessage',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SystemResource' })

export type SystemResource = Schema.Schema.Type<typeof SystemResourceSchema>

export const SystemRestartResourceSchema = Schema.StructWithRest(
  Schema.Struct({ restarting: Schema.optionalKey(Schema.Boolean) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['restarting'].includes(key))),
  )
  .annotate({ identifier: 'SystemRestartResource' })

export type SystemRestartResource = Schema.Schema.Type<typeof SystemRestartResourceSchema>

export const SystemShutdownResourceSchema = Schema.StructWithRest(
  Schema.Struct({ shuttingDown: Schema.optionalKey(Schema.Boolean) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['shuttingDown'].includes(key))),
  )
  .annotate({ identifier: 'SystemShutdownResource' })

export type SystemShutdownResource = Schema.Schema.Type<typeof SystemShutdownResourceSchema>

export const TagDetailsResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
    delayProfileIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    importListIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    notificationIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    releaseProfileIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    indexerIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    downloadClientIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    autoTagIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    movieIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'label',
          'delayProfileIds',
          'importListIds',
          'notificationIds',
          'releaseProfileIds',
          'indexerIds',
          'downloadClientIds',
          'autoTagIds',
          'movieIds',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TagDetailsResource' })

export type TagDetailsResource = Schema.Schema.Type<typeof TagDetailsResourceSchema>

export const TagResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'label'].includes(key))),
  )
  .annotate({ identifier: 'TagResource' })

export type TagResource = Schema.Schema.Type<typeof TagResourceSchema>

export const TaskResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    taskName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    interval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lastExecution: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastStartTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    nextExecution: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastDuration: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'taskName',
          'interval',
          'lastExecution',
          'lastStartTime',
          'nextExecution',
          'lastDuration',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TaskResource' })

export type TaskResource = Schema.Schema.Type<typeof TaskResourceSchema>

export const UiConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    firstDayOfWeek: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    calendarWeekColumnHeader: Schema.optionalKey(Schema.NullOr(Schema.String)),
    movieRuntimeFormat: Schema.optionalKey(MovieRuntimeFormatTypeSchema),
    shortDateFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    longDateFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timeFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    showRelativeDates: Schema.optionalKey(Schema.Boolean),
    enableColorImpairedMode: Schema.optionalKey(Schema.Boolean),
    movieInfoLanguage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    uiLanguage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    theme: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'firstDayOfWeek',
          'calendarWeekColumnHeader',
          'movieRuntimeFormat',
          'shortDateFormat',
          'longDateFormat',
          'timeFormat',
          'showRelativeDates',
          'enableColorImpairedMode',
          'movieInfoLanguage',
          'uiLanguage',
          'theme',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UiConfigResource' })

export type UiConfigResource = Schema.Schema.Type<typeof UiConfigResourceSchema>

export const UpdateChangesSchema = Schema.StructWithRest(
  Schema.Struct({
    new: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    fixed: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['new', 'fixed'].includes(key))),
  )
  .annotate({ identifier: 'UpdateChanges' })

export type UpdateChanges = Schema.Schema.Type<typeof UpdateChangesSchema>

export const UpdateResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    version: Schema.optionalKey(Schema.NullOr(Schema.String)),
    branch: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    fileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    installed: Schema.optionalKey(Schema.Boolean),
    installedOn: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    installable: Schema.optionalKey(Schema.Boolean),
    latest: Schema.optionalKey(Schema.Boolean),
    changes: Schema.optionalKey(UpdateChangesSchema),
    hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'version',
          'branch',
          'releaseDate',
          'fileName',
          'url',
          'installed',
          'installedOn',
          'installable',
          'latest',
          'changes',
          'hash',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateResource' })

export type UpdateResource = Schema.Schema.Type<typeof UpdateResourceSchema>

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
