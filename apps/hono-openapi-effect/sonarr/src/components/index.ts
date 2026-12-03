import { Schema, SchemaTransformation } from 'effect'

export const MonitorTypesSchema = Schema.Literals([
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
]).annotate({ identifier: 'MonitorTypes' })

export type MonitorTypes = Schema.Schema.Type<typeof MonitorTypesSchema>

export const AddSeriesOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    ignoreEpisodesWithFiles: Schema.optionalKey(Schema.Boolean),
    ignoreEpisodesWithoutFiles: Schema.optionalKey(Schema.Boolean),
    monitor: Schema.optionalKey(MonitorTypesSchema),
    searchForMissingEpisodes: Schema.optionalKey(Schema.Boolean),
    searchForCutoffUnmetEpisodes: Schema.optionalKey(Schema.Boolean),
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
          'searchForMissingEpisodes',
          'searchForCutoffUnmetEpisodes',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AddSeriesOptions' })

export type AddSeriesOptions = Schema.Schema.Type<typeof AddSeriesOptionsSchema>

export const AlternateTitleResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seasonNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    sceneSeasonNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    sceneOrigin: Schema.optionalKey(Schema.NullOr(Schema.String)),
    comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['title', 'seasonNumber', 'sceneSeasonNumber', 'sceneOrigin', 'comment'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AlternateTitleResource' })

export type AlternateTitleResource = Schema.Schema.Type<typeof AlternateTitleResourceSchema>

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
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'name', 'order', 'hint'].includes(key)),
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
  'television',
  'televisionRaw',
  'web',
  'webRip',
  'dvd',
  'bluray',
  'blurayRaw',
]).annotate({ identifier: 'QualitySource' })

export type QualitySource = Schema.Schema.Type<typeof QualitySourceSchema>

export const QualitySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    source: Schema.optionalKey(QualitySourceSchema),
    resolution: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'source', 'resolution'].includes(key)),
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

export const SeriesStatusTypeSchema = Schema.Literals([
  'continuing',
  'ended',
  'upcoming',
  'deleted',
]).annotate({ identifier: 'SeriesStatusType' })

export type SeriesStatusType = Schema.Schema.Type<typeof SeriesStatusTypeSchema>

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

export const SeasonStatisticsResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    nextAiring: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    previousAiring: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    episodeFileCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    episodeCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalEpisodeCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
    percentOfEpisodes: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'nextAiring',
          'previousAiring',
          'episodeFileCount',
          'episodeCount',
          'totalEpisodeCount',
          'sizeOnDisk',
          'releaseGroups',
          'percentOfEpisodes',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SeasonStatisticsResource' })

export type SeasonStatisticsResource = Schema.Schema.Type<typeof SeasonStatisticsResourceSchema>

export const SeasonResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    seasonNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    monitored: Schema.optionalKey(Schema.Boolean),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    statistics: Schema.optionalKey(SeasonStatisticsResourceSchema),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['seasonNumber', 'monitored', 'title', 'statistics', 'images'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SeasonResource' })

export type SeasonResource = Schema.Schema.Type<typeof SeasonResourceSchema>

export const SeasonTypeResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seasonNumbers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    episodeCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'type', 'seasonNumbers', 'episodeCount'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SeasonTypeResource' })

export type SeasonTypeResource = Schema.Schema.Type<typeof SeasonTypeResourceSchema>

export const SeriesTranslationResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    language: Schema.optionalKey(LanguageSchema),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['language', 'title', 'overview'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SeriesTranslationResource' })

export type SeriesTranslationResource = Schema.Schema.Type<typeof SeriesTranslationResourceSchema>

export const NewItemMonitorTypesSchema = Schema.Literals(['all', 'none']).annotate({
  identifier: 'NewItemMonitorTypes',
})

export type NewItemMonitorTypes = Schema.Schema.Type<typeof NewItemMonitorTypesSchema>

export const SeriesTypesSchema = Schema.Literals(['standard', 'daily', 'anime']).annotate({
  identifier: 'SeriesTypes',
})

export type SeriesTypes = Schema.Schema.Type<typeof SeriesTypesSchema>

export const SeriesFolderResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    language: Schema.optionalKey(LanguageSchema),
    folder: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['language', 'folder'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SeriesFolderResource' })

export type SeriesFolderResource = Schema.Schema.Type<typeof SeriesFolderResourceSchema>

export const RatingsSchema = Schema.StructWithRest(
  Schema.Struct({
    votes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    value: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['votes', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Ratings' })

export type Ratings = Schema.Schema.Type<typeof RatingsSchema>

export const SeriesStatisticsResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    seasonCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    episodeFileCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    episodeCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalEpisodeCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
    percentOfEpisodes: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'seasonCount',
          'episodeFileCount',
          'episodeCount',
          'totalEpisodeCount',
          'sizeOnDisk',
          'releaseGroups',
          'percentOfEpisodes',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SeriesStatisticsResource' })

export type SeriesStatisticsResource = Schema.Schema.Type<typeof SeriesStatisticsResourceSchema>

export const SeriesResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    alternateTitles: Schema.optionalKey(Schema.NullOr(Schema.Array(AlternateTitleResourceSchema))),
    sortTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(SeriesStatusTypeSchema),
    ended: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    profileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nextAiring: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    previousAiring: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    network: Schema.optionalKey(Schema.NullOr(Schema.String)),
    airTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
    language: Schema.optionalKey(LanguageSchema),
    originalLanguage: Schema.optionalKey(LanguageSchema),
    remotePoster: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seasonType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seasons: Schema.optionalKey(Schema.NullOr(Schema.Array(SeasonResourceSchema))),
    seasonTypes: Schema.optionalKey(Schema.NullOr(Schema.Array(SeasonTypeResourceSchema))),
    translations: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesTranslationResourceSchema))),
    year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pendingPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seasonFolder: Schema.optionalKey(Schema.Boolean),
    monitored: Schema.optionalKey(Schema.Boolean),
    monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
    useSceneNumbering: Schema.optionalKey(Schema.Boolean),
    runtime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tvdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tvRageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tvMazeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tmdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    firstAired: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    lastAired: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    seriesType: Schema.optionalKey(SeriesTypesSchema),
    cleanTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    originalTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cleanOriginalTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    imdbId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    titleSlug: Schema.optionalKey(Schema.NullOr(Schema.String)),
    rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    folder: Schema.optionalKey(Schema.NullOr(Schema.String)),
    folders: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesFolderResourceSchema))),
    certification: Schema.optionalKey(Schema.NullOr(Schema.String)),
    genres: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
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
    addOptions: Schema.optionalKey(AddSeriesOptionsSchema),
    ratings: Schema.optionalKey(RatingsSchema),
    statistics: Schema.optionalKey(SeriesStatisticsResourceSchema),
    episodesChanged: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    languageProfileId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        jsonSchemaDeprecated: true,
        readOnly: true,
      }),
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
          'alternateTitles',
          'sortTitle',
          'status',
          'ended',
          'profileName',
          'overview',
          'nextAiring',
          'previousAiring',
          'network',
          'airTime',
          'images',
          'language',
          'originalLanguage',
          'remotePoster',
          'seasonType',
          'seasons',
          'seasonTypes',
          'translations',
          'year',
          'path',
          'pendingPath',
          'qualityProfileId',
          'seasonFolder',
          'monitored',
          'monitorNewItems',
          'useSceneNumbering',
          'runtime',
          'tvdbId',
          'tvRageId',
          'tvMazeId',
          'tmdbId',
          'firstAired',
          'lastAired',
          'seriesType',
          'cleanTitle',
          'originalTitle',
          'cleanOriginalTitle',
          'imdbId',
          'titleSlug',
          'rootFolderPath',
          'folder',
          'folders',
          'certification',
          'genres',
          'tags',
          'added',
          'addOptions',
          'ratings',
          'statistics',
          'episodesChanged',
          'languageProfileId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SeriesResource' })

export type SeriesResource = Schema.Schema.Type<typeof SeriesResourceSchema>

export const BlocklistResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    episodeIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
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
    series: Schema.optionalKey(SeriesResourceSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'seriesId',
          'episodeIds',
          'sourceTitle',
          'languages',
          'quality',
          'customFormats',
          'date',
          'protocol',
          'indexer',
          'message',
          'series',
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

export const CertificateValidationTypeSchema = Schema.Literals([
  'enabled',
  'disabledForLocalAddresses',
  'disabled',
]).annotate({ identifier: 'CertificateValidationType' })

export type CertificateValidationType = Schema.Schema.Type<typeof CertificateValidationTypeSchema>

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
  'indeterminate',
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

export const EpisodeFileListResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    episodeFileIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
    quality: Schema.optionalKey(QualityModelSchema),
    sceneName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['episodeFileIds', 'languages', 'quality', 'sceneName', 'releaseGroup'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'EpisodeFileListResource' })

export type EpisodeFileListResource = Schema.Schema.Type<typeof EpisodeFileListResourceSchema>

export const ReleaseTypeSchema = Schema.Literals([
  'unknown',
  'singleEpisode',
  'multiEpisode',
  'seasonPack',
  'multiSeasonPack',
]).annotate({ identifier: 'ReleaseType' })

export type ReleaseType = Schema.Schema.Type<typeof ReleaseTypeSchema>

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
        ),
    ),
    audioChannels: Schema.optionalKey(Schema.Number),
    audioCodec: Schema.optionalKey(Schema.NullOr(Schema.String)),
    audioLanguages: Schema.optionalKey(Schema.NullOr(Schema.String)),
    audioStreamCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
    subtitles: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MediaInfoResource' })

export type MediaInfoResource = Schema.Schema.Type<typeof MediaInfoResourceSchema>

export const EpisodeFileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seasonNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
    languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
    quality: Schema.optionalKey(QualityModelSchema),
    customFormats: Schema.optionalKey(Schema.NullOr(Schema.Array(CustomFormatResourceSchema))),
    customFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    indexerFlags: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    releaseType: Schema.optionalKey(ReleaseTypeSchema),
    mediaInfo: Schema.optionalKey(MediaInfoResourceSchema),
    qualityCutoffNotMet: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'seriesId',
          'seasonNumber',
          'relativePath',
          'path',
          'size',
          'dateAdded',
          'sceneName',
          'releaseGroup',
          'languages',
          'quality',
          'customFormats',
          'customFormatScore',
          'indexerFlags',
          'releaseType',
          'mediaInfo',
          'qualityCutoffNotMet',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'EpisodeFileResource' })

export type EpisodeFileResource = Schema.Schema.Type<typeof EpisodeFileResourceSchema>

export const EpisodeHistoryEventTypeSchema = Schema.Literals([
  'unknown',
  'grabbed',
  'seriesFolderImported',
  'downloadFolderImported',
  'downloadFailed',
  'episodeFileDeleted',
  'episodeFileRenamed',
  'downloadIgnored',
]).annotate({ identifier: 'EpisodeHistoryEventType' })

export type EpisodeHistoryEventType = Schema.Schema.Type<typeof EpisodeHistoryEventTypeSchema>

export const EpisodeResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tvdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    episodeFileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seasonNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    episodeNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    airDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    airDateUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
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
    runtime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    finaleType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
    episodeFile: Schema.optionalKey(EpisodeFileResourceSchema),
    hasFile: Schema.optionalKey(Schema.Boolean),
    monitored: Schema.optionalKey(Schema.Boolean),
    absoluteEpisodeNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    sceneAbsoluteEpisodeNumber: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())),
    ),
    sceneEpisodeNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    sceneSeasonNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    unverifiedSceneNumbering: Schema.optionalKey(Schema.Boolean),
    series: Schema.optionalKey(SeriesResourceSchema),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'seriesId',
          'tvdbId',
          'episodeFileId',
          'seasonNumber',
          'episodeNumber',
          'title',
          'airDate',
          'airDateUtc',
          'lastSearchTime',
          'runtime',
          'finaleType',
          'overview',
          'episodeFile',
          'hasFile',
          'monitored',
          'absoluteEpisodeNumber',
          'sceneAbsoluteEpisodeNumber',
          'sceneEpisodeNumber',
          'sceneSeasonNumber',
          'unverifiedSceneNumbering',
          'series',
          'images',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'EpisodeResource' })

export type EpisodeResource = Schema.Schema.Type<typeof EpisodeResourceSchema>

export const EpisodeResourcePagingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortDirection: Schema.optionalKey(SortDirectionSchema),
    totalRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    records: Schema.optionalKey(Schema.NullOr(Schema.Array(EpisodeResourceSchema))),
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
  .annotate({ identifier: 'EpisodeResourcePagingResource' })

export type EpisodeResourcePagingResource = Schema.Schema.Type<
  typeof EpisodeResourcePagingResourceSchema
>

export const EpisodeTitleRequiredTypeSchema = Schema.Literals([
  'always',
  'bulkSeasonReleases',
  'never',
]).annotate({ identifier: 'EpisodeTitleRequiredType' })

export type EpisodeTitleRequiredType = Schema.Schema.Type<typeof EpisodeTitleRequiredTypeSchema>

export const EpisodesMonitoredResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    episodeIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    monitored: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['episodeIds', 'monitored'].includes(key)),
    ),
  )
  .annotate({ identifier: 'EpisodesMonitoredResource' })

export type EpisodesMonitoredResource = Schema.Schema.Type<typeof EpisodesMonitoredResourceSchema>

export const FileDateTypeSchema = Schema.Literals(['none', 'localAirDate', 'utcAirDate']).annotate({
  identifier: 'FileDateType',
})

export type FileDateType = Schema.Schema.Type<typeof FileDateTypeSchema>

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

export const HistoryResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    episodeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
    eventType: Schema.optionalKey(EpisodeHistoryEventTypeSchema),
    data: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
    ),
    episode: Schema.optionalKey(EpisodeResourceSchema),
    series: Schema.optionalKey(SeriesResourceSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'episodeId',
          'seriesId',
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
          'episode',
          'series',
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

export const TagExistingTypeSchema = Schema.Literals(['none', 'add', 'sync']).annotate({
  identifier: 'TagExistingType',
})

export type TagExistingType = Schema.Schema.Type<typeof TagExistingTypeSchema>

export const ImportListBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    applyTags: Schema.optionalKey(ApplyTagsSchema),
    enableAutomaticAdd: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    qualityProfileId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    tagExisting: Schema.optionalKey(TagExistingTypeSchema),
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
          'enableAutomaticAdd',
          'rootFolderPath',
          'qualityProfileId',
          'tagExisting',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ImportListBulkResource' })

export type ImportListBulkResource = Schema.Schema.Type<typeof ImportListBulkResourceSchema>

export const ListSyncLevelTypeSchema = Schema.Literals([
  'disabled',
  'logOnly',
  'keepAndUnmonitor',
  'keepAndTag',
]).annotate({ identifier: 'ListSyncLevelType' })

export type ListSyncLevelType = Schema.Schema.Type<typeof ListSyncLevelTypeSchema>

export const ImportListConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    listSyncLevel: Schema.optionalKey(ListSyncLevelTypeSchema),
    listSyncTag: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'listSyncLevel', 'listSyncTag'].includes(key)),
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

export const ImportListExclusionResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tvdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'tvdbId', 'title'].includes(key)),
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

export const ImportListTypeSchema = Schema.Literals([
  'program',
  'plex',
  'trakt',
  'simkl',
  'tmdb',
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
  enableAutomaticAdd?: boolean
  searchForMissingEpisodes?: boolean
  shouldMonitor?: Schema.Schema.Type<typeof MonitorTypesSchema>
  monitorNewItems?: Schema.Schema.Type<typeof NewItemMonitorTypesSchema>
  rootFolderPath?: string | null
  qualityProfileId?: number
  seriesType?: Schema.Schema.Type<typeof SeriesTypesSchema>
  language?: Schema.Schema.Type<typeof LanguageSchema>
  seasonFolder?: boolean
  listType?: Schema.Schema.Type<typeof ImportListTypeSchema>
  listOrder?: number
  minRefreshInterval?: string
  tagExisting?: Schema.Schema.Type<typeof TagExistingTypeSchema>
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
      enableAutomaticAdd: Schema.optionalKey(Schema.Boolean),
      searchForMissingEpisodes: Schema.optionalKey(Schema.Boolean),
      shouldMonitor: Schema.optionalKey(MonitorTypesSchema),
      monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
      rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
      qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      seriesType: Schema.optionalKey(SeriesTypesSchema),
      language: Schema.optionalKey(LanguageSchema),
      seasonFolder: Schema.optionalKey(Schema.Boolean),
      listType: Schema.optionalKey(ImportListTypeSchema),
      listOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      minRefreshInterval: Schema.optionalKey(Schema.String),
      tagExisting: Schema.optionalKey(TagExistingTypeSchema),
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
            'enableAutomaticAdd',
            'searchForMissingEpisodes',
            'shouldMonitor',
            'monitorNewItems',
            'rootFolderPath',
            'qualityProfileId',
            'seriesType',
            'language',
            'seasonFolder',
            'listType',
            'listOrder',
            'minRefreshInterval',
            'tagExisting',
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
    seasonSearchMaximumSingleEpisodeAge: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())),
    ),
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
          'seasonSearchMaximumSingleEpisodeAge',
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
    retention: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    maximumSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    rssSyncInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'minimumAge', 'retention', 'maximumSize', 'rssSyncInterval'].includes(key),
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
  seasonSearchMaximumSingleEpisodeAge?: number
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
      seasonSearchMaximumSingleEpisodeAge: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()),
      ),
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
            'seasonSearchMaximumSingleEpisodeAge',
            'downloadClientId',
          ].includes(key),
        ),
      ),
    )
    .annotate({ identifier: 'IndexerResource' })

export type IndexerResource = Schema.Schema.Type<typeof IndexerResourceSchema>

export const LanguageProfileItemResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    language: Schema.optionalKey(LanguageSchema),
    allowed: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'language', 'allowed'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LanguageProfileItemResource' })

export type LanguageProfileItemResource = Schema.Schema.Type<
  typeof LanguageProfileItemResourceSchema
>

export const LanguageProfileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    upgradeAllowed: Schema.optionalKey(Schema.Boolean),
    cutoff: Schema.optionalKey(LanguageSchema),
    languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageProfileItemResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'upgradeAllowed', 'cutoff', 'languages'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LanguageProfileResource' })

export type LanguageProfileResource = Schema.Schema.Type<typeof LanguageProfileResourceSchema>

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

export const LocalizationResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    strings: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'strings'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LocalizationResource' })

export type LocalizationResource = Schema.Schema.Type<typeof LocalizationResourceSchema>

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
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seasonNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    episodes: Schema.optionalKey(Schema.NullOr(Schema.Array(EpisodeResourceSchema))),
    episodeIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    quality: Schema.optionalKey(QualityModelSchema),
    languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
    releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    downloadId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customFormats: Schema.optionalKey(Schema.NullOr(Schema.Array(CustomFormatResourceSchema))),
    customFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    indexerFlags: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    releaseType: Schema.optionalKey(ReleaseTypeSchema),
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
          'seriesId',
          'seasonNumber',
          'episodes',
          'episodeIds',
          'quality',
          'languages',
          'releaseGroup',
          'downloadId',
          'customFormats',
          'customFormatScore',
          'indexerFlags',
          'releaseType',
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
    series: Schema.optionalKey(SeriesResourceSchema),
    seasonNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    episodes: Schema.optionalKey(Schema.NullOr(Schema.Array(EpisodeResourceSchema))),
    episodeFileId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quality: Schema.optionalKey(QualityModelSchema),
    languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
    qualityWeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    downloadId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customFormats: Schema.optionalKey(Schema.NullOr(Schema.Array(CustomFormatResourceSchema))),
    customFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    indexerFlags: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    releaseType: Schema.optionalKey(ReleaseTypeSchema),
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
          'series',
          'seasonNumber',
          'episodes',
          'episodeFileId',
          'releaseGroup',
          'quality',
          'languages',
          'qualityWeight',
          'downloadId',
          'customFormats',
          'customFormatScore',
          'indexerFlags',
          'releaseType',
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

export const SeasonPackUpgradeTypeSchema = Schema.Literals(['all', 'threshold', 'any']).annotate({
  identifier: 'SeasonPackUpgradeType',
})

export type SeasonPackUpgradeType = Schema.Schema.Type<typeof SeasonPackUpgradeTypeSchema>

export const MediaManagementConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    autoUnmonitorPreviouslyDownloadedEpisodes: Schema.optionalKey(Schema.Boolean),
    recycleBin: Schema.optionalKey(Schema.NullOr(Schema.String)),
    recycleBinCleanupDays: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    downloadPropersAndRepacks: Schema.optionalKey(ProperDownloadTypesSchema),
    createEmptySeriesFolders: Schema.optionalKey(Schema.Boolean),
    deleteEmptyFolders: Schema.optionalKey(Schema.Boolean),
    fileDate: Schema.optionalKey(FileDateTypeSchema),
    rescanAfterRefresh: Schema.optionalKey(RescanAfterRefreshTypeSchema),
    setPermissionsLinux: Schema.optionalKey(Schema.Boolean),
    chmodFolder: Schema.optionalKey(Schema.NullOr(Schema.String)),
    chownGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    episodeTitleRequired: Schema.optionalKey(EpisodeTitleRequiredTypeSchema),
    skipFreeSpaceCheckWhenGrabbing: Schema.optionalKey(Schema.Boolean),
    skipFreeSpaceCheckWhenImporting: Schema.optionalKey(Schema.Boolean),
    minimumFreeSpaceWhenImporting: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    copyUsingHardlinks: Schema.optionalKey(Schema.Boolean),
    useScriptImport: Schema.optionalKey(Schema.Boolean),
    scriptImportPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    importExtraFiles: Schema.optionalKey(Schema.Boolean),
    extraFileExtensions: Schema.optionalKey(Schema.NullOr(Schema.String)),
    enableMediaInfo: Schema.optionalKey(Schema.Boolean),
    userRejectedExtensions: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seasonPackUpgrade: Schema.optionalKey(SeasonPackUpgradeTypeSchema),
    seasonPackUpgradeThreshold: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'autoUnmonitorPreviouslyDownloadedEpisodes',
          'recycleBin',
          'recycleBinCleanupDays',
          'downloadPropersAndRepacks',
          'createEmptySeriesFolders',
          'deleteEmptyFolders',
          'fileDate',
          'rescanAfterRefresh',
          'setPermissionsLinux',
          'chmodFolder',
          'chownGroup',
          'episodeTitleRequired',
          'skipFreeSpaceCheckWhenGrabbing',
          'skipFreeSpaceCheckWhenImporting',
          'minimumFreeSpaceWhenImporting',
          'copyUsingHardlinks',
          'useScriptImport',
          'scriptImportPath',
          'importExtraFiles',
          'extraFileExtensions',
          'enableMediaInfo',
          'userRejectedExtensions',
          'seasonPackUpgrade',
          'seasonPackUpgradeThreshold',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MediaManagementConfigResource' })

export type MediaManagementConfigResource = Schema.Schema.Type<
  typeof MediaManagementConfigResourceSchema
>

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

export const MonitoringOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    ignoreEpisodesWithFiles: Schema.optionalKey(Schema.Boolean),
    ignoreEpisodesWithoutFiles: Schema.optionalKey(Schema.Boolean),
    monitor: Schema.optionalKey(MonitorTypesSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['ignoreEpisodesWithFiles', 'ignoreEpisodesWithoutFiles', 'monitor'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MonitoringOptions' })

export type MonitoringOptions = Schema.Schema.Type<typeof MonitoringOptionsSchema>

export const NamingConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    renameEpisodes: Schema.optionalKey(Schema.Boolean),
    replaceIllegalCharacters: Schema.optionalKey(Schema.Boolean),
    colonReplacementFormat: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    customColonReplacementFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    multiEpisodeStyle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    standardEpisodeFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dailyEpisodeFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    animeEpisodeFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesFolderFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seasonFolderFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    specialsFolderFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'renameEpisodes',
          'replaceIllegalCharacters',
          'colonReplacementFormat',
          'customColonReplacementFormat',
          'multiEpisodeStyle',
          'standardEpisodeFormat',
          'dailyEpisodeFormat',
          'animeEpisodeFormat',
          'seriesFolderFormat',
          'seasonFolderFormat',
          'specialsFolderFormat',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'NamingConfigResource' })

export type NamingConfigResource = Schema.Schema.Type<typeof NamingConfigResourceSchema>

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
  onImportComplete?: boolean
  onRename?: boolean
  onSeriesAdd?: boolean
  onSeriesDelete?: boolean
  onEpisodeFileDelete?: boolean
  onEpisodeFileDeleteForUpgrade?: boolean
  onHealthIssue?: boolean
  includeHealthWarnings?: boolean
  onHealthRestored?: boolean
  onApplicationUpdate?: boolean
  onManualInteractionRequired?: boolean
  supportsOnGrab?: boolean
  supportsOnDownload?: boolean
  supportsOnUpgrade?: boolean
  supportsOnImportComplete?: boolean
  supportsOnRename?: boolean
  supportsOnSeriesAdd?: boolean
  supportsOnSeriesDelete?: boolean
  supportsOnEpisodeFileDelete?: boolean
  supportsOnEpisodeFileDeleteForUpgrade?: boolean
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
      onImportComplete: Schema.optionalKey(Schema.Boolean),
      onRename: Schema.optionalKey(Schema.Boolean),
      onSeriesAdd: Schema.optionalKey(Schema.Boolean),
      onSeriesDelete: Schema.optionalKey(Schema.Boolean),
      onEpisodeFileDelete: Schema.optionalKey(Schema.Boolean),
      onEpisodeFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
      onHealthIssue: Schema.optionalKey(Schema.Boolean),
      includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
      onHealthRestored: Schema.optionalKey(Schema.Boolean),
      onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
      onManualInteractionRequired: Schema.optionalKey(Schema.Boolean),
      supportsOnGrab: Schema.optionalKey(Schema.Boolean),
      supportsOnDownload: Schema.optionalKey(Schema.Boolean),
      supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
      supportsOnImportComplete: Schema.optionalKey(Schema.Boolean),
      supportsOnRename: Schema.optionalKey(Schema.Boolean),
      supportsOnSeriesAdd: Schema.optionalKey(Schema.Boolean),
      supportsOnSeriesDelete: Schema.optionalKey(Schema.Boolean),
      supportsOnEpisodeFileDelete: Schema.optionalKey(Schema.Boolean),
      supportsOnEpisodeFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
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
            'onImportComplete',
            'onRename',
            'onSeriesAdd',
            'onSeriesDelete',
            'onEpisodeFileDelete',
            'onEpisodeFileDeleteForUpgrade',
            'onHealthIssue',
            'includeHealthWarnings',
            'onHealthRestored',
            'onApplicationUpdate',
            'onManualInteractionRequired',
            'supportsOnGrab',
            'supportsOnDownload',
            'supportsOnUpgrade',
            'supportsOnImportComplete',
            'supportsOnRename',
            'supportsOnSeriesAdd',
            'supportsOnSeriesDelete',
            'supportsOnEpisodeFileDelete',
            'supportsOnEpisodeFileDeleteForUpgrade',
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

export const SeriesTitleInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    titleWithoutYear: Schema.optionalKey(Schema.NullOr(Schema.String)),
    year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    allTitles: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['title', 'titleWithoutYear', 'year', 'allTitles'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SeriesTitleInfo' })

export type SeriesTitleInfo = Schema.Schema.Type<typeof SeriesTitleInfoSchema>

export const ParsedEpisodeInfoResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    releaseTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesTitleInfo: Schema.optionalKey(SeriesTitleInfoSchema),
    quality: Schema.optionalKey(QualityModelSchema),
    seasonNumbers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    seasonNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    episodeNumbers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    absoluteEpisodeNumbers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    specialAbsoluteEpisodeNumbers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number))),
    airDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
    fullSeason: Schema.optionalKey(Schema.Boolean),
    isPartialSeason: Schema.optionalKey(Schema.Boolean),
    isMultiSeason: Schema.optionalKey(Schema.Boolean),
    isSeasonExtra: Schema.optionalKey(Schema.Boolean),
    isSplitEpisode: Schema.optionalKey(Schema.Boolean),
    isMiniSeries: Schema.optionalKey(Schema.Boolean),
    special: Schema.optionalKey(Schema.Boolean),
    releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seasonPart: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    releaseTokens: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dailyPart: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    isDaily: Schema.optionalKey(Schema.Boolean),
    isAbsoluteNumbering: Schema.optionalKey(Schema.Boolean),
    isPossibleSpecialEpisode: Schema.optionalKey(Schema.Boolean),
    isPossibleSceneSeasonSpecial: Schema.optionalKey(Schema.Boolean),
    releaseType: Schema.optionalKey(ReleaseTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'releaseTitle',
          'seriesTitle',
          'seriesTitleInfo',
          'quality',
          'seasonNumbers',
          'seasonNumber',
          'episodeNumbers',
          'absoluteEpisodeNumbers',
          'specialAbsoluteEpisodeNumbers',
          'airDate',
          'languages',
          'fullSeason',
          'isPartialSeason',
          'isMultiSeason',
          'isSeasonExtra',
          'isSplitEpisode',
          'isMiniSeries',
          'special',
          'releaseGroup',
          'releaseHash',
          'seasonPart',
          'releaseTokens',
          'dailyPart',
          'isDaily',
          'isAbsoluteNumbering',
          'isPossibleSpecialEpisode',
          'isPossibleSceneSeasonSpecial',
          'releaseType',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ParsedEpisodeInfoResource' })

export type ParsedEpisodeInfoResource = Schema.Schema.Type<typeof ParsedEpisodeInfoResourceSchema>

export const ParseResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    parsedEpisodeInfo: Schema.optionalKey(ParsedEpisodeInfoResourceSchema),
    series: Schema.optionalKey(SeriesResourceSchema),
    episodes: Schema.optionalKey(Schema.NullOr(Schema.Array(EpisodeResourceSchema))),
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
          'parsedEpisodeInfo',
          'series',
          'episodes',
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
  minSize?: number | null
  maxSize?: number | null
  preferredSize?: number | null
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
    minSize: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    maxSize: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    preferredSize: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'quality',
          'items',
          'allowed',
          'minSize',
          'maxSize',
          'preferredSize',
        ].includes(key),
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
    seriesId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    episodeId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    seasonNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    series: Schema.optionalKey(SeriesResourceSchema),
    episode: Schema.optionalKey(EpisodeResourceSchema),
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
    episodeHasFile: Schema.optionalKey(Schema.Boolean),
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
          'seriesId',
          'episodeId',
          'seasonNumber',
          'series',
          'episode',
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
          'episodeHasFile',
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

export const ReleaseEpisodeResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seasonNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    episodeNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    absoluteEpisodeNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'seasonNumber', 'episodeNumber', 'absoluteEpisodeNumber', 'title'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ReleaseEpisodeResource' })

export type ReleaseEpisodeResource = Schema.Schema.Type<typeof ReleaseEpisodeResourceSchema>

export const ReleaseProfileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    enabled: Schema.optionalKey(Schema.Boolean),
    required: Schema.optionalKey(Schema.Unknown),
    ignored: Schema.optionalKey(Schema.Unknown),
    airDateRestriction: Schema.optionalKey(Schema.Boolean),
    airDateGracePeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    allowSeasonPackWithoutAllEpisodesAired: Schema.optionalKey(Schema.Boolean),
    indexerId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
    ),
    excludedTags: Schema.optionalKey(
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
          'name',
          'enabled',
          'required',
          'ignored',
          'airDateRestriction',
          'airDateGracePeriod',
          'allowSeasonPackWithoutAllEpisodesAired',
          'indexerId',
          'tags',
          'excludedTags',
        ].includes(key),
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
    fullSeason: Schema.optionalKey(Schema.Boolean),
    sceneSource: Schema.optionalKey(Schema.Boolean),
    seasonNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seasonNumbers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
    languageWeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    airDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    episodeNumbers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    absoluteEpisodeNumbers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    mappedSeasonNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    mappedEpisodeNumbers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    mappedAbsoluteEpisodeNumbers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    mappedSeriesId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    mappedEpisodeInfo: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ReleaseEpisodeResourceSchema)),
    ),
    approved: Schema.optionalKey(Schema.Boolean),
    temporarilyRejected: Schema.optionalKey(Schema.Boolean),
    rejected: Schema.optionalKey(Schema.Boolean),
    tvdbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tvRageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    imdbId: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
    episodeRequested: Schema.optionalKey(Schema.Boolean),
    downloadAllowed: Schema.optionalKey(Schema.Boolean),
    releaseWeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    customFormats: Schema.optionalKey(Schema.NullOr(Schema.Array(CustomFormatResourceSchema))),
    customFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sceneMapping: Schema.optionalKey(AlternateTitleResourceSchema),
    magnetUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    infoHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seeders: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    leechers: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    protocol: Schema.optionalKey(DownloadProtocolSchema),
    indexerFlags: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isDaily: Schema.optionalKey(Schema.Boolean),
    isAbsoluteNumbering: Schema.optionalKey(Schema.Boolean),
    isPossibleSpecialEpisode: Schema.optionalKey(Schema.Boolean),
    special: Schema.optionalKey(Schema.Boolean),
    seriesId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    episodeId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    episodeIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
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
          'fullSeason',
          'sceneSource',
          'seasonNumber',
          'seasonNumbers',
          'languages',
          'languageWeight',
          'airDate',
          'seriesTitle',
          'episodeNumbers',
          'absoluteEpisodeNumbers',
          'mappedSeasonNumber',
          'mappedEpisodeNumbers',
          'mappedAbsoluteEpisodeNumbers',
          'mappedSeriesId',
          'mappedEpisodeInfo',
          'approved',
          'temporarilyRejected',
          'rejected',
          'tvdbId',
          'tvRageId',
          'imdbId',
          'rejections',
          'publishDate',
          'commentUrl',
          'downloadUrl',
          'infoUrl',
          'episodeRequested',
          'downloadAllowed',
          'releaseWeight',
          'customFormats',
          'customFormatScore',
          'sceneMapping',
          'magnetUrl',
          'infoHash',
          'seeders',
          'leechers',
          'protocol',
          'indexerFlags',
          'isDaily',
          'isAbsoluteNumbering',
          'isPossibleSpecialEpisode',
          'special',
          'seriesId',
          'episodeId',
          'episodeIds',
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

export const RenameEpisodeResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seasonNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    episodeNumbers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    episodeFileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    existingPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    newPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'seriesId',
          'seasonNumber',
          'episodeNumbers',
          'episodeFileId',
          'existingPath',
          'newPath',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RenameEpisodeResource' })

export type RenameEpisodeResource = Schema.Schema.Type<typeof RenameEpisodeResourceSchema>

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
    totalSpace: Schema.optionalKey(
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
        ['id', 'path', 'accessible', 'freeSpace', 'totalSpace', 'unmappedFolders'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RootFolderResource' })

export type RootFolderResource = Schema.Schema.Type<typeof RootFolderResourceSchema>

export const RuntimeModeSchema = Schema.Literals(['console', 'service', 'tray']).annotate({
  identifier: 'RuntimeMode',
})

export type RuntimeMode = Schema.Schema.Type<typeof RuntimeModeSchema>

export const SeasonPassSeriesResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    monitored: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    seasons: Schema.optionalKey(Schema.NullOr(Schema.Array(SeasonResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'monitored', 'seasons'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SeasonPassSeriesResource' })

export type SeasonPassSeriesResource = Schema.Schema.Type<typeof SeasonPassSeriesResourceSchema>

export const SeasonPassResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    series: Schema.optionalKey(Schema.NullOr(Schema.Array(SeasonPassSeriesResourceSchema))),
    monitoringOptions: Schema.optionalKey(MonitoringOptionsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['series', 'monitoringOptions'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SeasonPassResource' })

export type SeasonPassResource = Schema.Schema.Type<typeof SeasonPassResourceSchema>

export const SeriesEditorResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    monitored: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
    qualityProfileId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    language: Schema.optionalKey(LanguageSchema),
    seriesType: Schema.optionalKey(SeriesTypesSchema),
    seasonFolder: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    applyTags: Schema.optionalKey(ApplyTagsSchema),
    moveFiles: Schema.optionalKey(Schema.Boolean),
    deleteFiles: Schema.optionalKey(Schema.Boolean),
    addImportListExclusion: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'seriesIds',
          'monitored',
          'monitorNewItems',
          'qualityProfileId',
          'language',
          'seriesType',
          'seasonFolder',
          'rootFolderPath',
          'tags',
          'applyTags',
          'moveFiles',
          'deleteFiles',
          'addImportListExclusion',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SeriesEditorResource' })

export type SeriesEditorResource = Schema.Schema.Type<typeof SeriesEditorResourceSchema>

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
    authentication: Schema.optionalKey(AuthenticationTypeSchema),
    sqliteVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
    databaseVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    databaseType: Schema.optionalKey(DatabaseTypeSchema),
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
          'authentication',
          'sqliteVersion',
          'migrationVersion',
          'urlBase',
          'runtimeVersion',
          'runtimeName',
          'startTime',
          'packageVersion',
          'packageAuthor',
          'packageUpdateMechanism',
          'packageUpdateMechanismMessage',
          'databaseVersion',
          'databaseType',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SystemResource' })

export type SystemResource = Schema.Schema.Type<typeof SystemResourceSchema>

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
    restrictionIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    excludedReleaseProfileIds: Schema.optionalKey(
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
    seriesIds: Schema.optionalKey(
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
          'restrictionIds',
          'excludedReleaseProfileIds',
          'indexerIds',
          'downloadClientIds',
          'autoTagIds',
          'seriesIds',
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
    shortDateFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    longDateFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timeFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timeZone: Schema.optionalKey(Schema.NullOr(Schema.String)),
    showRelativeDates: Schema.optionalKey(Schema.Boolean),
    enableColorImpairedMode: Schema.optionalKey(Schema.Boolean),
    theme: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uiLanguage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
          'shortDateFormat',
          'longDateFormat',
          'timeFormat',
          'timeZone',
          'showRelativeDates',
          'enableColorImpairedMode',
          'theme',
          'uiLanguage',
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
