import { Schema, SchemaTransformation } from 'effect'

export const DynamicDayOfWeekSchema = Schema.Literals([
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Everyday',
  'Weekday',
  'Weekend',
])
  .annotate({
    description: 'An enum that represents a day of the week, weekdays, weekends, or all days.',
  })
  .annotate({ identifier: 'DynamicDayOfWeek' })

export type DynamicDayOfWeek = Schema.Schema.Type<typeof DynamicDayOfWeekSchema>

export const AccessScheduleSchema = Schema.StructWithRest(
  Schema.Struct({
    DayOfWeek: DynamicDayOfWeekSchema,
    EndHour: Schema.Number.annotate({ description: 'Gets or sets the end hour.' }),
    Id: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Gets or sets the id of this instance.',
      readOnly: true,
    }),
    StartHour: Schema.Number.annotate({ description: 'Gets or sets the start hour.' }),
    UserId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Gets or sets the id of the associated user.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['DayOfWeek', 'EndHour', 'Id', 'StartHour', 'UserId'].includes(key),
      ),
    ),
  )
  .annotate({ description: "An entity representing a user's access schedule." })
  .annotate({ identifier: 'AccessSchedule' })

export type AccessSchedule = Schema.Schema.Type<typeof AccessScheduleSchema>

export const LogLevelSchema = Schema.Literals([
  'Trace',
  'Debug',
  'Information',
  'Warning',
  'Error',
  'Critical',
  'None',
]).annotate({ identifier: 'LogLevel' })

export type LogLevel = Schema.Schema.Type<typeof LogLevelSchema>

export const ActivityLogEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    Date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the date.' }),
    ),
    Id: Schema.optionalKey(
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
        .annotate({ description: 'Gets or sets the identifier.' }),
    ),
    ItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the item identifier.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    Overview: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the overview.' }),
    ),
    Severity: Schema.optionalKey(LogLevelSchema),
    ShortOverview: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the short overview.' }),
    ),
    Type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the type.' }),
    ),
    UserId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the user identifier.',
      }),
    ),
    UserPrimaryImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the user primary image tag.',
        jsonSchemaDeprecated: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Date',
          'Id',
          'ItemId',
          'Name',
          'Overview',
          'Severity',
          'ShortOverview',
          'Type',
          'UserId',
          'UserPrimaryImageTag',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ActivityLogEntry' })

export type ActivityLogEntry = Schema.Schema.Type<typeof ActivityLogEntrySchema>

export const ActivityLogEntryQueryResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Items: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ActivityLogEntrySchema)).annotate({
        description: 'Gets or sets the items.',
      }),
    ),
    StartIndex: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The index of the first record in Items.',
      }),
    ),
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of records available.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Items', 'StartIndex', 'TotalRecordCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ActivityLogEntryQueryResult' })

export type ActivityLogEntryQueryResult = Schema.Schema.Type<
  typeof ActivityLogEntryQueryResultSchema
>

export const MediaPathInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    NetworkPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Path: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['NetworkPath', 'Path'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MediaPathInfo' })

export type MediaPathInfo = Schema.Schema.Type<typeof MediaPathInfoSchema>

export const ImageTypeSchema = Schema.Literals([
  'Primary',
  'Art',
  'Backdrop',
  'Banner',
  'Logo',
  'Thumb',
  'Disc',
  'Box',
  'Screenshot',
  'Menu',
  'Chapter',
  'BoxRear',
  'Profile',
])
  .annotate({ description: 'Enum ImageType.' })
  .annotate({ identifier: 'ImageType' })

export type ImageType = Schema.Schema.Type<typeof ImageTypeSchema>

export const ImageOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    Limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Gets or sets the limit.' }),
    ),
    MinWidth: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the minimum width.',
      }),
    ),
    Type: Schema.optionalKey(ImageTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Limit', 'MinWidth', 'Type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ImageOption' })

export type ImageOption = Schema.Schema.Type<typeof ImageOptionSchema>

export const TypeOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    ImageFetcherOrder: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    ImageFetchers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    ImageOptions: Schema.optionalKey(Schema.NullOr(Schema.Array(ImageOptionSchema))),
    MetadataFetcherOrder: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    MetadataFetchers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ImageFetcherOrder',
          'ImageFetchers',
          'ImageOptions',
          'MetadataFetcherOrder',
          'MetadataFetchers',
          'Type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TypeOptions' })

export type TypeOptions = Schema.Schema.Type<typeof TypeOptionsSchema>

export const LibraryOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    AutomaticRefreshIntervalDays: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    DisabledLocalMetadataReaders: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    DisabledSubtitleFetchers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    EnableAutomaticSeriesGrouping: Schema.optionalKey(Schema.Boolean),
    EnableChapterImageExtraction: Schema.optionalKey(Schema.Boolean),
    EnableEmbeddedEpisodeInfos: Schema.optionalKey(Schema.Boolean),
    EnableEmbeddedTitles: Schema.optionalKey(Schema.Boolean),
    EnableInternetProviders: Schema.optionalKey(Schema.Boolean),
    EnablePhotos: Schema.optionalKey(Schema.Boolean),
    EnableRealtimeMonitor: Schema.optionalKey(Schema.Boolean),
    ExtractChapterImagesDuringLibraryScan: Schema.optionalKey(Schema.Boolean),
    LocalMetadataReaderOrder: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    MetadataSavers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    PathInfos: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaPathInfoSchema))),
    PreferredMetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the preferred metadata language.',
      }),
    ),
    RequirePerfectSubtitleMatch: Schema.optionalKey(Schema.Boolean),
    SaveLocalMetadata: Schema.optionalKey(Schema.Boolean),
    SaveSubtitlesWithMedia: Schema.optionalKey(Schema.Boolean),
    SeasonZeroDisplayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    SkipSubtitlesIfAudioTrackMatches: Schema.optionalKey(Schema.Boolean),
    SkipSubtitlesIfEmbeddedSubtitlesPresent: Schema.optionalKey(Schema.Boolean),
    SubtitleDownloadLanguages: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    SubtitleFetcherOrder: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    TypeOptions: Schema.optionalKey(Schema.NullOr(Schema.Array(TypeOptionsSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AutomaticRefreshIntervalDays',
          'DisabledLocalMetadataReaders',
          'DisabledSubtitleFetchers',
          'EnableAutomaticSeriesGrouping',
          'EnableChapterImageExtraction',
          'EnableEmbeddedEpisodeInfos',
          'EnableEmbeddedTitles',
          'EnableInternetProviders',
          'EnablePhotos',
          'EnableRealtimeMonitor',
          'ExtractChapterImagesDuringLibraryScan',
          'LocalMetadataReaderOrder',
          'MetadataCountryCode',
          'MetadataSavers',
          'PathInfos',
          'PreferredMetadataLanguage',
          'RequirePerfectSubtitleMatch',
          'SaveLocalMetadata',
          'SaveSubtitlesWithMedia',
          'SeasonZeroDisplayName',
          'SkipSubtitlesIfAudioTrackMatches',
          'SkipSubtitlesIfEmbeddedSubtitlesPresent',
          'SubtitleDownloadLanguages',
          'SubtitleFetcherOrder',
          'TypeOptions',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LibraryOptions' })

export type LibraryOptions = Schema.Schema.Type<typeof LibraryOptionsSchema>

export const AddVirtualFolderDtoSchema = Schema.StructWithRest(
  Schema.Struct({ LibraryOptions: Schema.optionalKey(LibraryOptionsSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['LibraryOptions'].includes(key)),
    ),
  )
  .annotate({ description: 'Add virtual folder dto.' })
  .annotate({ identifier: 'AddVirtualFolderDto' })

export type AddVirtualFolderDto = Schema.Schema.Type<typeof AddVirtualFolderDtoSchema>

export const SongInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Album: Schema.optionalKey(Schema.NullOr(Schema.String)),
    AlbumArtists: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    Artists: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    IsAutomated: Schema.optionalKey(Schema.Boolean),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    ParentIndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    PremiereDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Album',
          'AlbumArtists',
          'Artists',
          'IndexNumber',
          'IsAutomated',
          'MetadataCountryCode',
          'MetadataLanguage',
          'Name',
          'ParentIndexNumber',
          'Path',
          'PremiereDate',
          'ProviderIds',
          'Year',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SongInfo' })

export type SongInfo = Schema.Schema.Type<typeof SongInfoSchema>

export const AlbumInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    AlbumArtists: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the album artist.',
      }),
    ),
    ArtistProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'Gets or sets the artist provider ids.',
      }),
    ),
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    IsAutomated: Schema.optionalKey(Schema.Boolean),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    ParentIndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    PremiereDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    SongInfos: Schema.optionalKey(Schema.NullOr(Schema.Array(SongInfoSchema))),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AlbumArtists',
          'ArtistProviderIds',
          'IndexNumber',
          'IsAutomated',
          'MetadataCountryCode',
          'MetadataLanguage',
          'Name',
          'ParentIndexNumber',
          'Path',
          'PremiereDate',
          'ProviderIds',
          'SongInfos',
          'Year',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AlbumInfo' })

export type AlbumInfo = Schema.Schema.Type<typeof AlbumInfoSchema>

export const AlbumInfoRemoteSearchQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    IncludeDisabledProviders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    SearchInfo: Schema.optionalKey(AlbumInfoSchema),
    SearchProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Will only search within the given provider when set.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['IncludeDisabledProviders', 'ItemId', 'SearchInfo', 'SearchProviderName'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AlbumInfoRemoteSearchQuery' })

export type AlbumInfoRemoteSearchQuery = Schema.Schema.Type<typeof AlbumInfoRemoteSearchQuerySchema>

export const DayOfWeekSchema = Schema.Literals([
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]).annotate({ identifier: 'DayOfWeek' })

export type DayOfWeek = Schema.Schema.Type<typeof DayOfWeekSchema>

export const NameGuidPairSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['Id', 'Name'].includes(key))),
  )
  .annotate({ identifier: 'NameGuidPair' })

export type NameGuidPair = Schema.Schema.Type<typeof NameGuidPairSchema>

export const ProgramAudioSchema = Schema.Literals([
  'Mono',
  'Stereo',
  'Dolby',
  'DolbyDigital',
  'Thx',
  'Atmos',
]).annotate({ identifier: 'ProgramAudio' })

export type ProgramAudio = Schema.Schema.Type<typeof ProgramAudioSchema>

export const ChannelTypeSchema = Schema.Literals(['TV', 'Radio'])
  .annotate({ description: 'Enum ChannelType.' })
  .annotate({ identifier: 'ChannelType' })

export type ChannelType = Schema.Schema.Type<typeof ChannelTypeSchema>

export const ChapterInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    ImageDateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ImagePath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the image path.' }),
    ),
    ImageTag: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    StartPositionTicks: Schema.optionalKey(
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
        .annotate({ description: 'Gets or sets the start position ticks.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['ImageDateModified', 'ImagePath', 'ImageTag', 'Name', 'StartPositionTicks'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class ChapterInfo.' })
  .annotate({ identifier: 'ChapterInfo' })

export type ChapterInfo = Schema.Schema.Type<typeof ChapterInfoSchema>

export const ExternalUrlSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    Url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the type of the item.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['Name', 'Url'].includes(key))),
  )
  .annotate({ identifier: 'ExternalUrl' })

export type ExternalUrl = Schema.Schema.Type<typeof ExternalUrlSchema>

export const ImageOrientationSchema = Schema.Literals([
  'TopLeft',
  'TopRight',
  'BottomRight',
  'BottomLeft',
  'LeftTop',
  'RightTop',
  'RightBottom',
  'LeftBottom',
]).annotate({ identifier: 'ImageOrientation' })

export type ImageOrientation = Schema.Schema.Type<typeof ImageOrientationSchema>

export const IsoTypeSchema = Schema.Literals(['Dvd', 'BluRay'])
  .annotate({ description: 'Enum IsoType.' })
  .annotate({ identifier: 'IsoType' })

export type IsoType = Schema.Schema.Type<typeof IsoTypeSchema>

export const LocationTypeSchema = Schema.Literals(['FileSystem', 'Remote', 'Virtual', 'Offline'])
  .annotate({ description: 'Enum LocationType.' })
  .annotate({ identifier: 'LocationType' })

export type LocationType = Schema.Schema.Type<typeof LocationTypeSchema>

export const MetadataFieldSchema = Schema.Literals([
  'Cast',
  'Genres',
  'ProductionLocations',
  'Studios',
  'Tags',
  'Name',
  'Overview',
  'Runtime',
  'OfficialRating',
])
  .annotate({ description: 'Enum MetadataFields.' })
  .annotate({ identifier: 'MetadataField' })

export type MetadataField = Schema.Schema.Type<typeof MetadataFieldSchema>

export const MediaProtocolSchema = Schema.Literals([
  'File',
  'Http',
  'Rtmp',
  'Rtsp',
  'Udp',
  'Rtp',
  'Ftp',
]).annotate({ identifier: 'MediaProtocol' })

export type MediaProtocol = Schema.Schema.Type<typeof MediaProtocolSchema>

export const MediaAttachmentSchema = Schema.StructWithRest(
  Schema.Struct({
    Codec: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the codec.' }),
    ),
    CodecTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the codec tag.' }),
    ),
    Comment: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the comment.' }),
    ),
    DeliveryUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the delivery URL.' }),
    ),
    FileName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the filename.' }),
    ),
    Index: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Gets or sets the index.' }),
    ),
    MimeType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the MIME type.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Codec', 'CodecTag', 'Comment', 'DeliveryUrl', 'FileName', 'Index', 'MimeType'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'Class MediaAttachment.' })
  .annotate({ identifier: 'MediaAttachment' })

export type MediaAttachment = Schema.Schema.Type<typeof MediaAttachmentSchema>

export const SubtitleDeliveryMethodSchema = Schema.Literals([
  'Encode',
  'Embed',
  'External',
  'Hls',
]).annotate({ identifier: 'SubtitleDeliveryMethod' })

export type SubtitleDeliveryMethod = Schema.Schema.Type<typeof SubtitleDeliveryMethodSchema>

export const MediaStreamTypeSchema = Schema.Literals([
  'Audio',
  'Video',
  'Subtitle',
  'EmbeddedImage',
])
  .annotate({ description: 'Enum MediaStreamType.' })
  .annotate({ identifier: 'MediaStreamType' })

export type MediaStreamType = Schema.Schema.Type<typeof MediaStreamTypeSchema>

export const MediaStreamSchema = Schema.StructWithRest(
  Schema.Struct({
    AspectRatio: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the aspect ratio.' }),
    ),
    AverageFrameRate: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({ description: 'Gets or sets the average frame rate.' }),
    ),
    BitDepth: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the bit depth.',
      }),
    ),
    BitRate: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the bit rate.',
      }),
    ),
    ChannelLayout: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the channel layout.' }),
    ),
    Channels: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the channels.',
      }),
    ),
    Codec: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the codec.' }),
    ),
    CodecTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the codec tag.' }),
    ),
    CodecTimeBase: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the codec time base.' }),
    ),
    ColorPrimaries: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the color primaries.' }),
    ),
    ColorRange: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the color range.' }),
    ),
    ColorSpace: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the color space.' }),
    ),
    ColorTransfer: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the color transfer.' }),
    ),
    Comment: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the comment.' }),
    ),
    DeliveryMethod: Schema.optionalKey(SubtitleDeliveryMethodSchema),
    DeliveryUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the delivery URL.' }),
    ),
    DisplayTitle: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    Height: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the height.',
      }),
    ),
    Index: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Gets or sets the index.' }),
    ),
    IsAVC: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    IsAnamorphic: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets a value indicating whether this instance is anamorphic.',
      }),
    ),
    IsDefault: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is default.',
      }),
    ),
    IsExternal: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is external.',
      }),
    ),
    IsExternalUrl: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is external URL.',
      }),
    ),
    IsForced: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is forced.',
      }),
    ),
    IsInterlaced: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is interlaced.',
      }),
    ),
    IsTextSubtitleStream: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    Language: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the language.' }),
    ),
    Level: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ description: 'Gets or sets the level.' }),
    ),
    NalLengthSize: Schema.optionalKey(Schema.NullOr(Schema.String)),
    PacketLength: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the length of the packet.',
      }),
    ),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the filename.' }),
    ),
    PixelFormat: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the pixel format.' }),
    ),
    Profile: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the profile.' }),
    ),
    RealFrameRate: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({ description: 'Gets or sets the real frame rate.' }),
    ),
    RefFrames: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the reference frames.',
      }),
    ),
    SampleRate: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the sample rate.',
      }),
    ),
    Score: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the score.',
      }),
    ),
    SupportsExternalStream: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [supports external stream].',
      }),
    ),
    TimeBase: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the time base.' }),
    ),
    Title: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the title.' }),
    ),
    Type: Schema.optionalKey(MediaStreamTypeSchema),
    VideoRange: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the video range.',
        readOnly: true,
      }),
    ),
    Width: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the width.',
      }),
    ),
    localizedDefault: Schema.optionalKey(Schema.NullOr(Schema.String)),
    localizedForced: Schema.optionalKey(Schema.NullOr(Schema.String)),
    localizedUndefined: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AspectRatio',
          'AverageFrameRate',
          'BitDepth',
          'BitRate',
          'ChannelLayout',
          'Channels',
          'Codec',
          'CodecTag',
          'CodecTimeBase',
          'ColorPrimaries',
          'ColorRange',
          'ColorSpace',
          'ColorTransfer',
          'Comment',
          'DeliveryMethod',
          'DeliveryUrl',
          'DisplayTitle',
          'Height',
          'Index',
          'IsAVC',
          'IsAnamorphic',
          'IsDefault',
          'IsExternal',
          'IsExternalUrl',
          'IsForced',
          'IsInterlaced',
          'IsTextSubtitleStream',
          'Language',
          'Level',
          'NalLengthSize',
          'PacketLength',
          'Path',
          'PixelFormat',
          'Profile',
          'RealFrameRate',
          'RefFrames',
          'SampleRate',
          'Score',
          'SupportsExternalStream',
          'TimeBase',
          'Title',
          'Type',
          'VideoRange',
          'Width',
          'localizedDefault',
          'localizedForced',
          'localizedUndefined',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class MediaStream.' })
  .annotate({ identifier: 'MediaStream' })

export type MediaStream = Schema.Schema.Type<typeof MediaStreamSchema>

export const TransportStreamTimestampSchema = Schema.Literals(['None', 'Zero', 'Valid']).annotate({
  identifier: 'TransportStreamTimestamp',
})

export type TransportStreamTimestamp = Schema.Schema.Type<typeof TransportStreamTimestampSchema>

export const MediaSourceTypeSchema = Schema.Literals([
  'Default',
  'Grouping',
  'Placeholder',
]).annotate({ identifier: 'MediaSourceType' })

export type MediaSourceType = Schema.Schema.Type<typeof MediaSourceTypeSchema>

export const Video3DFormatSchema = Schema.Literals([
  'HalfSideBySide',
  'FullSideBySide',
  'FullTopAndBottom',
  'HalfTopAndBottom',
  'MVC',
]).annotate({ identifier: 'Video3DFormat' })

export type Video3DFormat = Schema.Schema.Type<typeof Video3DFormatSchema>

export const VideoTypeSchema = Schema.Literals(['VideoFile', 'Iso', 'Dvd', 'BluRay'])
  .annotate({ description: 'Enum VideoType.' })
  .annotate({ identifier: 'VideoType' })

export type VideoType = Schema.Schema.Type<typeof VideoTypeSchema>

export const MediaSourceInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    AnalyzeDurationMs: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    Bitrate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    BufferMs: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    Container: Schema.optionalKey(Schema.NullOr(Schema.String)),
    DefaultAudioStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())),
    ),
    DefaultSubtitleStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())),
    ),
    ETag: Schema.optionalKey(Schema.NullOr(Schema.String)),
    EncoderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    EncoderProtocol: Schema.optionalKey(MediaProtocolSchema),
    Formats: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    GenPtsInput: Schema.optionalKey(Schema.Boolean),
    Id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    IgnoreDts: Schema.optionalKey(Schema.Boolean),
    IgnoreIndex: Schema.optionalKey(Schema.Boolean),
    IsInfiniteStream: Schema.optionalKey(Schema.Boolean),
    IsRemote: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Differentiate internet url vs local network.' }),
    ),
    IsoType: Schema.optionalKey(IsoTypeSchema),
    LiveStreamId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    MediaAttachments: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaAttachmentSchema))),
    MediaStreams: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaStreamSchema))),
    Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    OpenToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Protocol: Schema.optionalKey(MediaProtocolSchema),
    ReadAtNativeFramerate: Schema.optionalKey(Schema.Boolean),
    RequiredHttpHeaders: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)),
    ),
    RequiresClosing: Schema.optionalKey(Schema.Boolean),
    RequiresLooping: Schema.optionalKey(Schema.Boolean),
    RequiresOpening: Schema.optionalKey(Schema.Boolean),
    RunTimeTicks: Schema.optionalKey(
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
    Size: Schema.optionalKey(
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
    SupportsDirectPlay: Schema.optionalKey(Schema.Boolean),
    SupportsDirectStream: Schema.optionalKey(Schema.Boolean),
    SupportsProbing: Schema.optionalKey(Schema.Boolean),
    SupportsTranscoding: Schema.optionalKey(Schema.Boolean),
    Timestamp: Schema.optionalKey(TransportStreamTimestampSchema),
    TranscodingContainer: Schema.optionalKey(Schema.NullOr(Schema.String)),
    TranscodingSubProtocol: Schema.optionalKey(Schema.NullOr(Schema.String)),
    TranscodingUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Type: Schema.optionalKey(MediaSourceTypeSchema),
    Video3DFormat: Schema.optionalKey(Video3DFormatSchema),
    VideoType: Schema.optionalKey(VideoTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AnalyzeDurationMs',
          'Bitrate',
          'BufferMs',
          'Container',
          'DefaultAudioStreamIndex',
          'DefaultSubtitleStreamIndex',
          'ETag',
          'EncoderPath',
          'EncoderProtocol',
          'Formats',
          'GenPtsInput',
          'Id',
          'IgnoreDts',
          'IgnoreIndex',
          'IsInfiniteStream',
          'IsRemote',
          'IsoType',
          'LiveStreamId',
          'MediaAttachments',
          'MediaStreams',
          'Name',
          'OpenToken',
          'Path',
          'Protocol',
          'ReadAtNativeFramerate',
          'RequiredHttpHeaders',
          'RequiresClosing',
          'RequiresLooping',
          'RequiresOpening',
          'RunTimeTicks',
          'Size',
          'SupportsDirectPlay',
          'SupportsDirectStream',
          'SupportsProbing',
          'SupportsTranscoding',
          'Timestamp',
          'TranscodingContainer',
          'TranscodingSubProtocol',
          'TranscodingUrl',
          'Type',
          'Video3DFormat',
          'VideoType',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MediaSourceInfo' })

export type MediaSourceInfo = Schema.Schema.Type<typeof MediaSourceInfoSchema>

export const BaseItemPersonSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the identifier.' }),
    ),
    ImageBlurHashes: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          Art: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Backdrop: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Banner: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Box: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          BoxRear: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Chapter: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Disc: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Logo: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Menu: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Primary: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Profile: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Screenshot: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Thumb: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ).annotate({ description: 'Gets or sets the primary image blurhash.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    PrimaryImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the primary image tag.' }),
    ),
    Role: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the role.' }),
    ),
    Type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the type.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Id', 'ImageBlurHashes', 'Name', 'PrimaryImageTag', 'Role', 'Type'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'This is used by the api to get information about a Person within a BaseItem.',
  })
  .annotate({ identifier: 'BaseItemPerson' })

export type BaseItemPerson = Schema.Schema.Type<typeof BaseItemPersonSchema>

export const PlayAccessSchema = Schema.Literals(['Full', 'None']).annotate({
  identifier: 'PlayAccess',
})

export type PlayAccess = Schema.Schema.Type<typeof PlayAccessSchema>

export const MediaUrlSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['Name', 'Url'].includes(key))),
  )
  .annotate({ identifier: 'MediaUrl' })

export type MediaUrl = Schema.Schema.Type<typeof MediaUrlSchema>

export const UserItemDataDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    IsFavorite: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is favorite.',
      }),
    ),
    ItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the item identifier.' }),
    ),
    Key: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the key.' }),
    ),
    LastPlayedDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the last played date.' }),
    ),
    Likes: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is likes.',
      }),
    ),
    PlayCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the play count.',
      }),
    ),
    PlaybackPositionTicks: Schema.optionalKey(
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
        .annotate({ description: 'Gets or sets the playback position ticks.' }),
    ),
    Played: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is played.',
      }),
    ),
    PlayedPercentage: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ description: 'Gets or sets the played percentage.' }),
    ),
    Rating: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ description: 'Gets or sets the rating.' }),
    ),
    UnplayedItemCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the unplayed item count.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'IsFavorite',
          'ItemId',
          'Key',
          'LastPlayedDate',
          'Likes',
          'PlayCount',
          'PlaybackPositionTicks',
          'Played',
          'PlayedPercentage',
          'Rating',
          'UnplayedItemCount',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class UserItemDataDto.' })
  .annotate({ identifier: 'UserItemDataDto' })

export type UserItemDataDto = Schema.Schema.Type<typeof UserItemDataDtoSchema>

type BaseItemDtoType = {
  AirDays?: readonly Schema.Schema.Type<typeof DayOfWeekSchema>[] | null
  AirTime?: string | null
  AirsAfterSeasonNumber?: number | null
  AirsBeforeEpisodeNumber?: number | null
  AirsBeforeSeasonNumber?: number | null
  Album?: string | null
  AlbumArtist?: string | null
  AlbumArtists?: readonly Schema.Schema.Type<typeof NameGuidPairSchema>[] | null
  AlbumCount?: number | null
  AlbumId?: string | null
  AlbumPrimaryImageTag?: string | null
  Altitude?: number | null
  Aperture?: number | null
  ArtistCount?: number | null
  ArtistItems?: readonly Schema.Schema.Type<typeof NameGuidPairSchema>[] | null
  Artists?: readonly string[] | null
  AspectRatio?: string | null
  Audio?: Schema.Schema.Type<typeof ProgramAudioSchema>
  BackdropImageTags?: readonly string[] | null
  CameraMake?: string | null
  CameraModel?: string | null
  CanDelete?: boolean | null
  CanDownload?: boolean | null
  ChannelId?: string | null
  ChannelName?: string | null
  ChannelNumber?: string | null
  ChannelPrimaryImageTag?: string | null
  ChannelType?: Schema.Schema.Type<typeof ChannelTypeSchema>
  Chapters?: readonly Schema.Schema.Type<typeof ChapterInfoSchema>[] | null
  ChildCount?: number | null
  CollectionType?: string | null
  CommunityRating?: number | null
  CompletionPercentage?: number | null
  Container?: string | null
  CriticRating?: number | null
  CumulativeRunTimeTicks?: number | null
  CurrentProgram?: BaseItemDtoType
  CustomRating?: string | null
  DateCreated?: string | null
  DateLastMediaAdded?: string | null
  DisplayOrder?: string | null
  DisplayPreferencesId?: string | null
  EnableMediaSourceDisplay?: boolean | null
  EndDate?: string | null
  EpisodeCount?: number | null
  EpisodeTitle?: string | null
  Etag?: string | null
  ExposureTime?: number | null
  ExternalUrls?: readonly Schema.Schema.Type<typeof ExternalUrlSchema>[] | null
  ExtraType?: string | null
  FocalLength?: number | null
  ForcedSortName?: string | null
  GenreItems?: readonly Schema.Schema.Type<typeof NameGuidPairSchema>[] | null
  Genres?: readonly string[] | null
  HasSubtitles?: boolean | null
  Height?: number | null
  Id?: string
  ImageBlurHashes?: {
    Art?: { [key: string]: string }
    Backdrop?: { [key: string]: string }
    Banner?: { [key: string]: string }
    Box?: { [key: string]: string }
    BoxRear?: { [key: string]: string }
    Chapter?: { [key: string]: string }
    Disc?: { [key: string]: string }
    Logo?: { [key: string]: string }
    Menu?: { [key: string]: string }
    Primary?: { [key: string]: string }
    Profile?: { [key: string]: string }
    Screenshot?: { [key: string]: string }
    Thumb?: { [key: string]: string }
  } | null
  ImageOrientation?: Schema.Schema.Type<typeof ImageOrientationSchema>
  ImageTags?: { [key: string]: string } | null
  IndexNumber?: number | null
  IndexNumberEnd?: number | null
  IsFolder?: boolean | null
  IsHD?: boolean | null
  IsKids?: boolean | null
  IsLive?: boolean | null
  IsMovie?: boolean | null
  IsNews?: boolean | null
  IsPlaceHolder?: boolean | null
  IsPremiere?: boolean | null
  IsRepeat?: boolean | null
  IsSeries?: boolean | null
  IsSports?: boolean | null
  IsoSpeedRating?: number | null
  IsoType?: Schema.Schema.Type<typeof IsoTypeSchema>
  Latitude?: number | null
  LocalTrailerCount?: number | null
  LocationType?: Schema.Schema.Type<typeof LocationTypeSchema>
  LockData?: boolean | null
  LockedFields?: readonly Schema.Schema.Type<typeof MetadataFieldSchema>[] | null
  Longitude?: number | null
  MediaSourceCount?: number | null
  MediaSources?: readonly Schema.Schema.Type<typeof MediaSourceInfoSchema>[] | null
  MediaStreams?: readonly Schema.Schema.Type<typeof MediaStreamSchema>[] | null
  MediaType?: string | null
  MovieCount?: number | null
  MusicVideoCount?: number | null
  Name?: string | null
  Number?: string | null
  OfficialRating?: string | null
  OriginalTitle?: string | null
  Overview?: string | null
  ParentArtImageTag?: string | null
  ParentArtItemId?: string | null
  ParentBackdropImageTags?: readonly string[] | null
  ParentBackdropItemId?: string | null
  ParentId?: string | null
  ParentIndexNumber?: number | null
  ParentLogoImageTag?: string | null
  ParentLogoItemId?: string | null
  ParentPrimaryImageItemId?: string | null
  ParentPrimaryImageTag?: string | null
  ParentThumbImageTag?: string | null
  ParentThumbItemId?: string | null
  PartCount?: number | null
  Path?: string | null
  People?: readonly Schema.Schema.Type<typeof BaseItemPersonSchema>[] | null
  PlayAccess?: Schema.Schema.Type<typeof PlayAccessSchema>
  PlaylistItemId?: string | null
  PreferredMetadataCountryCode?: string | null
  PreferredMetadataLanguage?: string | null
  PremiereDate?: string | null
  PrimaryImageAspectRatio?: number | null
  ProductionLocations?: readonly string[] | null
  ProductionYear?: number | null
  ProgramCount?: number | null
  ProgramId?: string | null
  ProviderIds?: { [key: string]: string } | null
  RecursiveItemCount?: number | null
  RemoteTrailers?: readonly Schema.Schema.Type<typeof MediaUrlSchema>[] | null
  RunTimeTicks?: number | null
  ScreenshotImageTags?: readonly string[] | null
  SeasonId?: string | null
  SeasonName?: string | null
  SeriesCount?: number | null
  SeriesId?: string | null
  SeriesName?: string | null
  SeriesPrimaryImageTag?: string | null
  SeriesStudio?: string | null
  SeriesThumbImageTag?: string | null
  SeriesTimerId?: string | null
  ServerId?: string | null
  ShutterSpeed?: number | null
  Software?: string | null
  SongCount?: number | null
  SortName?: string | null
  SourceType?: string | null
  SpecialFeatureCount?: number | null
  StartDate?: string | null
  Status?: string | null
  Studios?: readonly Schema.Schema.Type<typeof NameGuidPairSchema>[] | null
  SupportsSync?: boolean | null
  Taglines?: readonly string[] | null
  Tags?: readonly string[] | null
  TimerId?: string | null
  TrailerCount?: number | null
  Type?: string | null
  UserData?: Schema.Schema.Type<typeof UserItemDataDtoSchema>
  Video3DFormat?: Schema.Schema.Type<typeof Video3DFormatSchema>
  VideoType?: Schema.Schema.Type<typeof VideoTypeSchema>
  Width?: number | null
}

export const BaseItemDtoSchema: Schema.Codec<BaseItemDtoType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    AirDays: Schema.optionalKey(
      Schema.NullOr(Schema.Array(DayOfWeekSchema)).annotate({
        description: 'Gets or sets the air days.',
      }),
    ),
    AirTime: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the air time.' }),
    ),
    AirsAfterSeasonNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    AirsBeforeEpisodeNumber: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())),
    ),
    AirsBeforeSeasonNumber: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())),
    ),
    Album: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the album.' }),
    ),
    AlbumArtist: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the album artist.' }),
    ),
    AlbumArtists: Schema.optionalKey(
      Schema.NullOr(Schema.Array(NameGuidPairSchema)).annotate({
        description: 'Gets or sets the album artists.',
      }),
    ),
    AlbumCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the album count.',
      }),
    ),
    AlbumId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the album id.',
      }),
    ),
    AlbumPrimaryImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the album image tag.' }),
    ),
    Altitude: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    Aperture: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    ArtistCount: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    ArtistItems: Schema.optionalKey(
      Schema.NullOr(Schema.Array(NameGuidPairSchema)).annotate({
        description: 'Gets or sets the artist items.',
      }),
    ),
    Artists: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the artists.',
      }),
    ),
    AspectRatio: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the aspect ratio.' }),
    ),
    Audio: Schema.optionalKey(ProgramAudioSchema),
    BackdropImageTags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the backdrop image tags.',
      }),
    ),
    CameraMake: Schema.optionalKey(Schema.NullOr(Schema.String)),
    CameraModel: Schema.optionalKey(Schema.NullOr(Schema.String)),
    CanDelete: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    CanDownload: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    ChannelId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the channel identifier.',
      }),
    ),
    ChannelName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ChannelNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ChannelPrimaryImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the channel primary image tag.',
      }),
    ),
    ChannelType: Schema.optionalKey(ChannelTypeSchema),
    Chapters: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ChapterInfoSchema)).annotate({
        description: 'Gets or sets the chapters.',
      }),
    ),
    ChildCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the child count.',
      }),
    ),
    CollectionType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the type of the collection.',
      }),
    ),
    CommunityRating: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({ description: 'Gets or sets the community rating.' }),
    ),
    CompletionPercentage: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Gets or sets the completion percentage.',
      }),
    ),
    Container: Schema.optionalKey(Schema.NullOr(Schema.String)),
    CriticRating: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({ description: 'Gets or sets the critic rating.' }),
    ),
    CumulativeRunTimeTicks: Schema.optionalKey(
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
      ).annotate({ description: 'Gets or sets the cumulative run time ticks.' }),
    ),
    CurrentProgram: Schema.optionalKey(Schema.suspend(() => BaseItemDtoSchema)),
    CustomRating: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the custom rating.' }),
    ),
    DateCreated: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the date created.' }),
    ),
    DateLastMediaAdded: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    DisplayOrder: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the display order.' }),
    ),
    DisplayPreferencesId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the display preferences id.',
      }),
    ),
    EnableMediaSourceDisplay: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    EndDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the end date.' }),
    ),
    EpisodeCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the episode count.',
      }),
    ),
    EpisodeTitle: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the episode title.' }),
    ),
    Etag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the etag.' }),
    ),
    ExposureTime: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    ExternalUrls: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ExternalUrlSchema)).annotate({
        description: 'Gets or sets the external urls.',
      }),
    ),
    ExtraType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    FocalLength: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    ForcedSortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    GenreItems: Schema.optionalKey(Schema.NullOr(Schema.Array(NameGuidPairSchema))),
    Genres: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the genres.',
      }),
    ),
    HasSubtitles: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    Height: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    Id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the id.' }),
    ),
    ImageBlurHashes: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          Art: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Backdrop: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Banner: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Box: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          BoxRear: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Chapter: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Disc: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Logo: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Menu: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Primary: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Profile: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Screenshot: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Thumb: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ).annotate({
        description:
          'Gets or sets the blurhashes for the image tags.\r\nMaps image type to dictionary mapping image tag to blurhash value.',
      }),
    ),
    ImageOrientation: Schema.optionalKey(ImageOrientationSchema),
    ImageTags: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'Gets or sets the image tags.',
      }),
    ),
    IndexNumber: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the index number.',
      }),
    ),
    IndexNumberEnd: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the index number end.',
      }),
    ),
    IsFolder: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is folder.',
      }),
    ),
    IsHD: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is HD.',
      }),
    ),
    IsKids: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is kids.',
      }),
    ),
    IsLive: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is live.',
      }),
    ),
    IsMovie: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is movie.',
      }),
    ),
    IsNews: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is news.',
      }),
    ),
    IsPlaceHolder: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is place holder.',
      }),
    ),
    IsPremiere: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is premiere.',
      }),
    ),
    IsRepeat: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is repeat.',
      }),
    ),
    IsSeries: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is series.',
      }),
    ),
    IsSports: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is sports.',
      }),
    ),
    IsoSpeedRating: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    IsoType: Schema.optionalKey(IsoTypeSchema),
    Latitude: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    LocalTrailerCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the local trailer count.',
      }),
    ),
    LocationType: Schema.optionalKey(LocationTypeSchema),
    LockData: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether [enable internet providers].',
      }),
    ),
    LockedFields: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MetadataFieldSchema)).annotate({
        description: 'Gets or sets the locked fields.',
      }),
    ),
    Longitude: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    MediaSourceCount: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    MediaSources: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MediaSourceInfoSchema)).annotate({
        description: 'Gets or sets the media versions.',
      }),
    ),
    MediaStreams: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MediaStreamSchema)).annotate({
        description: 'Gets or sets the media streams.',
      }),
    ),
    MediaType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the type of the media.' }),
    ),
    MovieCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the movie count.',
      }),
    ),
    MusicVideoCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the music video count.',
      }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    Number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the number.' }),
    ),
    OfficialRating: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the official rating.' }),
    ),
    OriginalTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Overview: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the overview.' }),
    ),
    ParentArtImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the parent art image tag.',
      }),
    ),
    ParentArtItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'If the item does not have a art, this will hold the Id of the Parent that has one.',
      }),
    ),
    ParentBackdropImageTags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the parent backdrop image tags.',
      }),
    ),
    ParentBackdropItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
      }),
    ),
    ParentId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the parent id.',
      }),
    ),
    ParentIndexNumber: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the parent index number.',
      }),
    ),
    ParentLogoImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the parent logo image tag.',
      }),
    ),
    ParentLogoItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'If the item does not have a logo, this will hold the Id of the Parent that has one.',
      }),
    ),
    ParentPrimaryImageItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the parent primary image item identifier.',
      }),
    ),
    ParentPrimaryImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the parent primary image tag.',
      }),
    ),
    ParentThumbImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the parent thumb image tag.',
      }),
    ),
    ParentThumbItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the parent thumb item id.',
      }),
    ),
    PartCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the part count.',
      }),
    ),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    People: Schema.optionalKey(
      Schema.NullOr(Schema.Array(BaseItemPersonSchema)).annotate({
        description: 'Gets or sets the people.',
      }),
    ),
    PlayAccess: Schema.optionalKey(PlayAccessSchema),
    PlaylistItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the playlist item identifier.',
      }),
    ),
    PreferredMetadataCountryCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    PreferredMetadataLanguage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    PremiereDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the premiere date.' }),
    ),
    PrimaryImageAspectRatio: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Gets or sets the primary image aspect ratio, after image enhancements.',
      }),
    ),
    ProductionLocations: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    ProductionYear: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the production year.',
      }),
    ),
    ProgramCount: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    ProgramId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the program identifier.',
      }),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    RecursiveItemCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the recursive item count.',
      }),
    ),
    RemoteTrailers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MediaUrlSchema)).annotate({
        description: 'Gets or sets the trailer urls.',
      }),
    ),
    RunTimeTicks: Schema.optionalKey(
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
      ).annotate({ description: 'Gets or sets the run time ticks.' }),
    ),
    ScreenshotImageTags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the screenshot image tags.',
      }),
    ),
    SeasonId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the season identifier.',
      }),
    ),
    SeasonName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the season.',
      }),
    ),
    SeriesCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the series count.',
      }),
    ),
    SeriesId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the series id.',
      }),
    ),
    SeriesName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the series.',
      }),
    ),
    SeriesPrimaryImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the series primary image tag.',
      }),
    ),
    SeriesStudio: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the series studio.' }),
    ),
    SeriesThumbImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the series thumb image tag.',
      }),
    ),
    SeriesTimerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the series timer identifier.',
      }),
    ),
    ServerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the server identifier.' }),
    ),
    ShutterSpeed: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    Software: Schema.optionalKey(Schema.NullOr(Schema.String)),
    SongCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the song count.',
      }),
    ),
    SortName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name of the sort.' }),
    ),
    SourceType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the type of the source.',
      }),
    ),
    SpecialFeatureCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the special feature count.',
      }),
    ),
    StartDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'The start date of the recording, in UTC.' }),
    ),
    Status: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the status.' }),
    ),
    Studios: Schema.optionalKey(
      Schema.NullOr(Schema.Array(NameGuidPairSchema)).annotate({
        description: 'Gets or sets the studios.',
      }),
    ),
    SupportsSync: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether [supports synchronize].',
      }),
    ),
    Taglines: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the taglines.',
      }),
    ),
    Tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the tags.',
      }),
    ),
    TimerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the timer identifier.' }),
    ),
    TrailerCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the trailer count.',
      }),
    ),
    Type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the type.' }),
    ),
    UserData: Schema.optionalKey(UserItemDataDtoSchema),
    Video3DFormat: Schema.optionalKey(Video3DFormatSchema),
    VideoType: Schema.optionalKey(VideoTypeSchema),
    Width: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AirDays',
          'AirTime',
          'AirsAfterSeasonNumber',
          'AirsBeforeEpisodeNumber',
          'AirsBeforeSeasonNumber',
          'Album',
          'AlbumArtist',
          'AlbumArtists',
          'AlbumCount',
          'AlbumId',
          'AlbumPrimaryImageTag',
          'Altitude',
          'Aperture',
          'ArtistCount',
          'ArtistItems',
          'Artists',
          'AspectRatio',
          'Audio',
          'BackdropImageTags',
          'CameraMake',
          'CameraModel',
          'CanDelete',
          'CanDownload',
          'ChannelId',
          'ChannelName',
          'ChannelNumber',
          'ChannelPrimaryImageTag',
          'ChannelType',
          'Chapters',
          'ChildCount',
          'CollectionType',
          'CommunityRating',
          'CompletionPercentage',
          'Container',
          'CriticRating',
          'CumulativeRunTimeTicks',
          'CurrentProgram',
          'CustomRating',
          'DateCreated',
          'DateLastMediaAdded',
          'DisplayOrder',
          'DisplayPreferencesId',
          'EnableMediaSourceDisplay',
          'EndDate',
          'EpisodeCount',
          'EpisodeTitle',
          'Etag',
          'ExposureTime',
          'ExternalUrls',
          'ExtraType',
          'FocalLength',
          'ForcedSortName',
          'GenreItems',
          'Genres',
          'HasSubtitles',
          'Height',
          'Id',
          'ImageBlurHashes',
          'ImageOrientation',
          'ImageTags',
          'IndexNumber',
          'IndexNumberEnd',
          'IsFolder',
          'IsHD',
          'IsKids',
          'IsLive',
          'IsMovie',
          'IsNews',
          'IsPlaceHolder',
          'IsPremiere',
          'IsRepeat',
          'IsSeries',
          'IsSports',
          'IsoSpeedRating',
          'IsoType',
          'Latitude',
          'LocalTrailerCount',
          'LocationType',
          'LockData',
          'LockedFields',
          'Longitude',
          'MediaSourceCount',
          'MediaSources',
          'MediaStreams',
          'MediaType',
          'MovieCount',
          'MusicVideoCount',
          'Name',
          'Number',
          'OfficialRating',
          'OriginalTitle',
          'Overview',
          'ParentArtImageTag',
          'ParentArtItemId',
          'ParentBackdropImageTags',
          'ParentBackdropItemId',
          'ParentId',
          'ParentIndexNumber',
          'ParentLogoImageTag',
          'ParentLogoItemId',
          'ParentPrimaryImageItemId',
          'ParentPrimaryImageTag',
          'ParentThumbImageTag',
          'ParentThumbItemId',
          'PartCount',
          'Path',
          'People',
          'PlayAccess',
          'PlaylistItemId',
          'PreferredMetadataCountryCode',
          'PreferredMetadataLanguage',
          'PremiereDate',
          'PrimaryImageAspectRatio',
          'ProductionLocations',
          'ProductionYear',
          'ProgramCount',
          'ProgramId',
          'ProviderIds',
          'RecursiveItemCount',
          'RemoteTrailers',
          'RunTimeTicks',
          'ScreenshotImageTags',
          'SeasonId',
          'SeasonName',
          'SeriesCount',
          'SeriesId',
          'SeriesName',
          'SeriesPrimaryImageTag',
          'SeriesStudio',
          'SeriesThumbImageTag',
          'SeriesTimerId',
          'ServerId',
          'ShutterSpeed',
          'Software',
          'SongCount',
          'SortName',
          'SourceType',
          'SpecialFeatureCount',
          'StartDate',
          'Status',
          'Studios',
          'SupportsSync',
          'Taglines',
          'Tags',
          'TimerId',
          'TrailerCount',
          'Type',
          'UserData',
          'Video3DFormat',
          'VideoType',
          'Width',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'This is strictly used as a data transfer object from the api layer.\r\nThis holds information about a BaseItem in a format that is convenient for the client.',
  })
  .annotate({ identifier: 'BaseItemDto' })

export type BaseItemDto = Schema.Schema.Type<typeof BaseItemDtoSchema>

export const ThemeMediaResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Items: Schema.optionalKey(
      Schema.NullOr(Schema.Array(BaseItemDtoSchema)).annotate({
        description: 'Gets or sets the items.',
      }),
    ),
    OwnerId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the owner id.' }),
    ),
    StartIndex: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The index of the first record in Items.',
      }),
    ),
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of records available.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Items', 'OwnerId', 'StartIndex', 'TotalRecordCount'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class ThemeMediaResult.' })
  .annotate({ identifier: 'ThemeMediaResult' })

export type ThemeMediaResult = Schema.Schema.Type<typeof ThemeMediaResultSchema>

export const AllThemeMediaResultSchema = Schema.StructWithRest(
  Schema.Struct({
    SoundtrackSongsResult: Schema.optionalKey(ThemeMediaResultSchema),
    ThemeSongsResult: Schema.optionalKey(ThemeMediaResultSchema),
    ThemeVideosResult: Schema.optionalKey(ThemeMediaResultSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['SoundtrackSongsResult', 'ThemeSongsResult', 'ThemeVideosResult'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AllThemeMediaResult' })

export type AllThemeMediaResult = Schema.Schema.Type<typeof AllThemeMediaResultSchema>

export const ArchitectureSchema = Schema.Literals(['X86', 'X64', 'Arm', 'Arm64', 'Wasm']).annotate({
  identifier: 'Architecture',
})

export type Architecture = Schema.Schema.Type<typeof ArchitectureSchema>

export const ArtistInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    IsAutomated: Schema.optionalKey(Schema.Boolean),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    ParentIndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    PremiereDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    SongInfos: Schema.optionalKey(Schema.NullOr(Schema.Array(SongInfoSchema))),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'IndexNumber',
          'IsAutomated',
          'MetadataCountryCode',
          'MetadataLanguage',
          'Name',
          'ParentIndexNumber',
          'Path',
          'PremiereDate',
          'ProviderIds',
          'SongInfos',
          'Year',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ArtistInfo' })

export type ArtistInfo = Schema.Schema.Type<typeof ArtistInfoSchema>

export const ArtistInfoRemoteSearchQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    IncludeDisabledProviders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    SearchInfo: Schema.optionalKey(ArtistInfoSchema),
    SearchProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Will only search within the given provider when set.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['IncludeDisabledProviders', 'ItemId', 'SearchInfo', 'SearchProviderName'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ArtistInfoRemoteSearchQuery' })

export type ArtistInfoRemoteSearchQuery = Schema.Schema.Type<
  typeof ArtistInfoRemoteSearchQuerySchema
>

export const AuthenticateUserByNameSchema = Schema.StructWithRest(
  Schema.Struct({
    Password: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the sha1-hashed password.',
      }),
    ),
    Pw: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the plain text password.',
      }),
    ),
    Username: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the username.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Password', 'Pw', 'Username'].includes(key)),
    ),
  )
  .annotate({ description: 'The authenticate user by name request body.' })
  .annotate({ identifier: 'AuthenticateUserByName' })

export type AuthenticateUserByName = Schema.Schema.Type<typeof AuthenticateUserByNameSchema>

export const AuthenticationInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    AccessToken: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the access token.' }),
    ),
    AppName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the application.',
      }),
    ),
    AppVersion: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the application version.',
      }),
    ),
    DateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the date created.' }),
    ),
    DateLastActivity: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    DateRevoked: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the date revoked.' }),
    ),
    DeviceId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the device identifier.' }),
    ),
    DeviceName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the device.',
      }),
    ),
    Id: Schema.optionalKey(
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
        .annotate({ description: 'Gets or sets the identifier.' }),
    ),
    IsActive: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is active.',
      }),
    ),
    UserId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the user identifier.',
      }),
    ),
    UserName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AccessToken',
          'AppName',
          'AppVersion',
          'DateCreated',
          'DateLastActivity',
          'DateRevoked',
          'DeviceId',
          'DeviceName',
          'Id',
          'IsActive',
          'UserId',
          'UserName',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AuthenticationInfo' })

export type AuthenticationInfo = Schema.Schema.Type<typeof AuthenticationInfoSchema>

export const AuthenticationInfoQueryResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Items: Schema.optionalKey(
      Schema.NullOr(Schema.Array(AuthenticationInfoSchema)).annotate({
        description: 'Gets or sets the items.',
      }),
    ),
    StartIndex: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The index of the first record in Items.',
      }),
    ),
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of records available.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Items', 'StartIndex', 'TotalRecordCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AuthenticationInfoQueryResult' })

export type AuthenticationInfoQueryResult = Schema.Schema.Type<
  typeof AuthenticationInfoQueryResultSchema
>

export const SessionUserInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    UserId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the user identifier.',
      }),
    ),
    UserName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name of the user.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['UserId', 'UserName'].includes(key)),
    ),
  )
  .annotate({ description: 'Class SessionUserInfo.' })
  .annotate({ identifier: 'SessionUserInfo' })

export type SessionUserInfo = Schema.Schema.Type<typeof SessionUserInfoSchema>

export const ProfileConditionTypeSchema = Schema.Literals([
  'Equals',
  'NotEquals',
  'LessThanEqual',
  'GreaterThanEqual',
  'EqualsAny',
]).annotate({ identifier: 'ProfileConditionType' })

export type ProfileConditionType = Schema.Schema.Type<typeof ProfileConditionTypeSchema>

export const ProfileConditionValueSchema = Schema.Literals([
  'AudioChannels',
  'AudioBitrate',
  'AudioProfile',
  'Width',
  'Height',
  'Has64BitOffsets',
  'PacketLength',
  'VideoBitDepth',
  'VideoBitrate',
  'VideoFramerate',
  'VideoLevel',
  'VideoProfile',
  'VideoTimestamp',
  'IsAnamorphic',
  'RefFrames',
  'NumAudioStreams',
  'NumVideoStreams',
  'IsSecondaryAudio',
  'VideoCodecTag',
  'IsAvc',
  'IsInterlaced',
  'AudioSampleRate',
  'AudioBitDepth',
]).annotate({ identifier: 'ProfileConditionValue' })

export type ProfileConditionValue = Schema.Schema.Type<typeof ProfileConditionValueSchema>

export const ProfileConditionSchema = Schema.StructWithRest(
  Schema.Struct({
    Condition: Schema.optionalKey(ProfileConditionTypeSchema),
    IsRequired: Schema.optionalKey(Schema.Boolean),
    Property: Schema.optionalKey(ProfileConditionValueSchema),
    Value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Condition', 'IsRequired', 'Property', 'Value'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ProfileCondition' })

export type ProfileCondition = Schema.Schema.Type<typeof ProfileConditionSchema>

export const CodecTypeSchema = Schema.Literals(['Video', 'VideoAudio', 'Audio']).annotate({
  identifier: 'CodecType',
})

export type CodecType = Schema.Schema.Type<typeof CodecTypeSchema>

export const CodecProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    ApplyConditions: Schema.optionalKey(Schema.NullOr(Schema.Array(ProfileConditionSchema))),
    Codec: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Conditions: Schema.optionalKey(Schema.NullOr(Schema.Array(ProfileConditionSchema))),
    Container: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Type: Schema.optionalKey(CodecTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['ApplyConditions', 'Codec', 'Conditions', 'Container', 'Type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CodecProfile' })

export type CodecProfile = Schema.Schema.Type<typeof CodecProfileSchema>

export const DlnaProfileTypeSchema = Schema.Literals(['Audio', 'Video', 'Photo']).annotate({
  identifier: 'DlnaProfileType',
})

export type DlnaProfileType = Schema.Schema.Type<typeof DlnaProfileTypeSchema>

export const ContainerProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    Conditions: Schema.optionalKey(Schema.NullOr(Schema.Array(ProfileConditionSchema))),
    Container: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Type: Schema.optionalKey(DlnaProfileTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Conditions', 'Container', 'Type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ContainerProfile' })

export type ContainerProfile = Schema.Schema.Type<typeof ContainerProfileSchema>

export const DirectPlayProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    AudioCodec: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Container: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Type: Schema.optionalKey(DlnaProfileTypeSchema),
    VideoCodec: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['AudioCodec', 'Container', 'Type', 'VideoCodec'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DirectPlayProfile' })

export type DirectPlayProfile = Schema.Schema.Type<typeof DirectPlayProfileSchema>

export const HeaderMatchTypeSchema = Schema.Literals(['Equals', 'Regex', 'Substring']).annotate({
  identifier: 'HeaderMatchType',
})

export type HeaderMatchType = Schema.Schema.Type<typeof HeaderMatchTypeSchema>

export const HttpHeaderInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Match: Schema.optionalKey(HeaderMatchTypeSchema),
    Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Match', 'Name', 'Value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'HttpHeaderInfo' })

export type HttpHeaderInfo = Schema.Schema.Type<typeof HttpHeaderInfoSchema>

export const DeviceIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    FriendlyName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the friendly.',
      }),
    ),
    Headers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(HttpHeaderInfoSchema)).annotate({
        description: 'Gets or sets the headers.',
      }),
    ),
    Manufacturer: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the manufacturer.' }),
    ),
    ManufacturerUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the manufacturer URL.' }),
    ),
    ModelDescription: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the model description.' }),
    ),
    ModelName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name of the model.' }),
    ),
    ModelNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the model number.' }),
    ),
    ModelUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the model URL.' }),
    ),
    SerialNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the serial number.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'FriendlyName',
          'Headers',
          'Manufacturer',
          'ManufacturerUrl',
          'ModelDescription',
          'ModelName',
          'ModelNumber',
          'ModelUrl',
          'SerialNumber',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DeviceIdentification' })

export type DeviceIdentification = Schema.Schema.Type<typeof DeviceIdentificationSchema>

export const ResponseProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    AudioCodec: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Conditions: Schema.optionalKey(Schema.NullOr(Schema.Array(ProfileConditionSchema))),
    Container: Schema.optionalKey(Schema.NullOr(Schema.String)),
    MimeType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    OrgPn: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Type: Schema.optionalKey(DlnaProfileTypeSchema),
    VideoCodec: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AudioCodec',
          'Conditions',
          'Container',
          'MimeType',
          'OrgPn',
          'Type',
          'VideoCodec',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ResponseProfile' })

export type ResponseProfile = Schema.Schema.Type<typeof ResponseProfileSchema>

export const SubtitleProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    Container: Schema.optionalKey(Schema.NullOr(Schema.String)),
    DidlMode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Format: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Language: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Method: Schema.optionalKey(SubtitleDeliveryMethodSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Container', 'DidlMode', 'Format', 'Language', 'Method'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SubtitleProfile' })

export type SubtitleProfile = Schema.Schema.Type<typeof SubtitleProfileSchema>

export const EncodingContextSchema = Schema.Literals(['Streaming', 'Static']).annotate({
  identifier: 'EncodingContext',
})

export type EncodingContext = Schema.Schema.Type<typeof EncodingContextSchema>

export const TranscodeSeekInfoSchema = Schema.Literals(['Auto', 'Bytes']).annotate({
  identifier: 'TranscodeSeekInfo',
})

export type TranscodeSeekInfo = Schema.Schema.Type<typeof TranscodeSeekInfoSchema>

export const TranscodingProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    AudioCodec: Schema.optionalKey(Schema.NullOr(Schema.String)),
    BreakOnNonKeyFrames: Schema.optionalKey(Schema.Boolean),
    Container: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Context: Schema.optionalKey(EncodingContextSchema),
    CopyTimestamps: Schema.optionalKey(Schema.Boolean),
    EnableMpegtsM2TsMode: Schema.optionalKey(Schema.Boolean),
    EnableSubtitlesInManifest: Schema.optionalKey(Schema.Boolean),
    EstimateContentLength: Schema.optionalKey(Schema.Boolean),
    MaxAudioChannels: Schema.optionalKey(Schema.NullOr(Schema.String)),
    MinSegments: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    Protocol: Schema.optionalKey(Schema.NullOr(Schema.String)),
    SegmentLength: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    TranscodeSeekInfo: Schema.optionalKey(TranscodeSeekInfoSchema),
    Type: Schema.optionalKey(DlnaProfileTypeSchema),
    VideoCodec: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AudioCodec',
          'BreakOnNonKeyFrames',
          'Container',
          'Context',
          'CopyTimestamps',
          'EnableMpegtsM2TsMode',
          'EnableSubtitlesInManifest',
          'EstimateContentLength',
          'MaxAudioChannels',
          'MinSegments',
          'Protocol',
          'SegmentLength',
          'TranscodeSeekInfo',
          'Type',
          'VideoCodec',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TranscodingProfile' })

export type TranscodingProfile = Schema.Schema.Type<typeof TranscodingProfileSchema>

export const XmlAttributeSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the attribute.',
      }),
    ),
    Value: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the value of the attribute.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Name', 'Value'].includes(key)),
    ),
  )
  .annotate({ description: 'Defines the MediaBrowser.Model.Dlna.XmlAttribute.' })
  .annotate({ identifier: 'XmlAttribute' })

export type XmlAttribute = Schema.Schema.Type<typeof XmlAttributeSchema>

export const DeviceProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    AlbumArtPn: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the AlbumArtPn.' }),
    ),
    CodecProfiles: Schema.optionalKey(
      Schema.NullOr(Schema.Array(CodecProfileSchema)).annotate({
        description: 'Gets or sets the CodecProfiles.',
      }),
    ),
    ContainerProfiles: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ContainerProfileSchema)).annotate({
        description: 'Gets or sets the ContainerProfiles.',
      }),
    ),
    DirectPlayProfiles: Schema.optionalKey(
      Schema.NullOr(Schema.Array(DirectPlayProfileSchema)).annotate({
        description: 'Gets or sets the direct play profiles.',
      }),
    ),
    EnableAlbumArtInDidl: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether EnableAlbumArtInDidl.',
      }),
    ),
    EnableMSMediaReceiverRegistrar: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether EnableMSMediaReceiverRegistrar.',
      }),
    ),
    EnableSingleAlbumArtLimit: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether EnableSingleAlbumArtLimit.',
      }),
    ),
    EnableSingleSubtitleLimit: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether EnableSingleSubtitleLimit.',
      }),
    ),
    FriendlyName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the FriendlyName.' }),
    ),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the Id.' }),
    ),
    Identification: Schema.optionalKey(DeviceIdentificationSchema),
    IgnoreTranscodeByteRangeRequests: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether IgnoreTranscodeByteRangeRequests.',
      }),
    ),
    Manufacturer: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the Manufacturer.' }),
    ),
    ManufacturerUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the ManufacturerUrl.' }),
    ),
    MaxAlbumArtHeight: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the MaxAlbumArtHeight.',
      }),
    ),
    MaxAlbumArtWidth: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the MaxAlbumArtWidth.',
      }),
    ),
    MaxIconHeight: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the MaxIconHeight.',
      }),
    ),
    MaxIconWidth: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the MaxIconWidth.',
      }),
    ),
    MaxStaticBitrate: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the MaxStaticBitrate.',
      }),
    ),
    MaxStaticMusicBitrate: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the MaxStaticMusicBitrate.',
      }),
    ),
    MaxStreamingBitrate: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the MaxStreamingBitrate.',
      }),
    ),
    ModelDescription: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the ModelDescription.' }),
    ),
    ModelName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the ModelName.' }),
    ),
    ModelNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the ModelNumber.' }),
    ),
    ModelUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the ModelUrl.' }),
    ),
    MusicStreamingTranscodingBitrate: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the MusicStreamingTranscodingBitrate.',
      }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the Name.' }),
    ),
    ProtocolInfo: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the ProtocolInfo.' }),
    ),
    RequiresPlainFolders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether RequiresPlainFolders.',
      }),
    ),
    RequiresPlainVideoItems: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether RequiresPlainVideoItems.',
      }),
    ),
    ResponseProfiles: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ResponseProfileSchema)).annotate({
        description: 'Gets or sets the ResponseProfiles.',
      }),
    ),
    SerialNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the SerialNumber.' }),
    ),
    SonyAggregationFlags: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Gets or sets the content of the aggregationFlags element in the urn:schemas-sonycom:av namespace.',
      }),
    ),
    SubtitleProfiles: Schema.optionalKey(
      Schema.NullOr(Schema.Array(SubtitleProfileSchema)).annotate({
        description: 'Gets or sets the SubtitleProfiles.',
      }),
    ),
    SupportedMediaTypes: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the SupportedMediaTypes.',
      }),
    ),
    TimelineOffsetSeconds: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the TimelineOffsetSeconds.',
      }),
    ),
    TranscodingProfiles: Schema.optionalKey(
      Schema.NullOr(Schema.Array(TranscodingProfileSchema)).annotate({
        description: 'Gets or sets the transcoding profiles.',
      }),
    ),
    UserId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the UserId.' }),
    ),
    XmlRootAttributes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(XmlAttributeSchema)).annotate({
        description: 'Gets or sets the XmlRootAttributes.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AlbumArtPn',
          'CodecProfiles',
          'ContainerProfiles',
          'DirectPlayProfiles',
          'EnableAlbumArtInDidl',
          'EnableMSMediaReceiverRegistrar',
          'EnableSingleAlbumArtLimit',
          'EnableSingleSubtitleLimit',
          'FriendlyName',
          'Id',
          'Identification',
          'IgnoreTranscodeByteRangeRequests',
          'Manufacturer',
          'ManufacturerUrl',
          'MaxAlbumArtHeight',
          'MaxAlbumArtWidth',
          'MaxIconHeight',
          'MaxIconWidth',
          'MaxStaticBitrate',
          'MaxStaticMusicBitrate',
          'MaxStreamingBitrate',
          'ModelDescription',
          'ModelName',
          'ModelNumber',
          'ModelUrl',
          'MusicStreamingTranscodingBitrate',
          'Name',
          'ProtocolInfo',
          'RequiresPlainFolders',
          'RequiresPlainVideoItems',
          'ResponseProfiles',
          'SerialNumber',
          'SonyAggregationFlags',
          'SubtitleProfiles',
          'SupportedMediaTypes',
          'TimelineOffsetSeconds',
          'TranscodingProfiles',
          'UserId',
          'XmlRootAttributes',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Defines the MediaBrowser.Model.Dlna.DeviceProfile.' })
  .annotate({ identifier: 'DeviceProfile' })

export type DeviceProfile = Schema.Schema.Type<typeof DeviceProfileSchema>

export const GeneralCommandTypeSchema = Schema.Literals([
  'MoveUp',
  'MoveDown',
  'MoveLeft',
  'MoveRight',
  'PageUp',
  'PageDown',
  'PreviousLetter',
  'NextLetter',
  'ToggleOsd',
  'ToggleContextMenu',
  'Select',
  'Back',
  'TakeScreenshot',
  'SendKey',
  'SendString',
  'GoHome',
  'GoToSettings',
  'VolumeUp',
  'VolumeDown',
  'Mute',
  'Unmute',
  'ToggleMute',
  'SetVolume',
  'SetAudioStreamIndex',
  'SetSubtitleStreamIndex',
  'ToggleFullscreen',
  'DisplayContent',
  'GoToSearch',
  'DisplayMessage',
  'SetRepeatMode',
  'ChannelUp',
  'ChannelDown',
  'Guide',
  'ToggleStats',
  'PlayMediaSource',
  'PlayTrailers',
  'SetShuffleQueue',
  'PlayState',
  'PlayNext',
  'ToggleOsdMenu',
  'Play',
])
  .annotate({ description: 'This exists simply to identify a set of known commands.' })
  .annotate({ identifier: 'GeneralCommandType' })

export type GeneralCommandType = Schema.Schema.Type<typeof GeneralCommandTypeSchema>

export const ClientCapabilitiesSchema = Schema.StructWithRest(
  Schema.Struct({
    AppStoreUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    DeviceProfile: Schema.optionalKey(DeviceProfileSchema),
    IconUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    MessageCallbackUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    PlayableMediaTypes: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    SupportedCommands: Schema.optionalKey(Schema.NullOr(Schema.Array(GeneralCommandTypeSchema))),
    SupportsContentUploading: Schema.optionalKey(Schema.Boolean),
    SupportsMediaControl: Schema.optionalKey(Schema.Boolean),
    SupportsPersistentIdentifier: Schema.optionalKey(Schema.Boolean),
    SupportsSync: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AppStoreUrl',
          'DeviceProfile',
          'IconUrl',
          'MessageCallbackUrl',
          'PlayableMediaTypes',
          'SupportedCommands',
          'SupportsContentUploading',
          'SupportsMediaControl',
          'SupportsPersistentIdentifier',
          'SupportsSync',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ClientCapabilities' })

export type ClientCapabilities = Schema.Schema.Type<typeof ClientCapabilitiesSchema>

export const BaseItemSchema = Schema.StructWithRest(
  Schema.Struct({
    Container: Schema.optionalKey(Schema.NullOr(Schema.String)),
    DateLastSaved: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ExtraIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID())))),
    Height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    IsHD: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    IsShortcut: Schema.optionalKey(Schema.Boolean),
    RemoteTrailers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MediaUrlSchema)).annotate({
        description: 'Gets or sets the remote trailers.',
      }),
    ),
    ShortcutPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Size: Schema.optionalKey(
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
    SupportsExternalTransfer: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    Width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Container',
          'DateLastSaved',
          'ExtraIds',
          'Height',
          'IsHD',
          'IsShortcut',
          'RemoteTrailers',
          'ShortcutPath',
          'Size',
          'SupportsExternalTransfer',
          'Width',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class BaseItem.' })
  .annotate({ identifier: 'BaseItem' })

export type BaseItem = Schema.Schema.Type<typeof BaseItemSchema>

export const QueueItemSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    PlaylistItemId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Id', 'PlaylistItemId'].includes(key)),
    ),
  )
  .annotate({ identifier: 'QueueItem' })

export type QueueItem = Schema.Schema.Type<typeof QueueItemSchema>

export const PlayMethodSchema = Schema.Literals([
  'Transcode',
  'DirectStream',
  'DirectPlay',
]).annotate({ identifier: 'PlayMethod' })

export type PlayMethod = Schema.Schema.Type<typeof PlayMethodSchema>

export const RepeatModeSchema = Schema.Literals(['RepeatNone', 'RepeatAll', 'RepeatOne']).annotate({
  identifier: 'RepeatMode',
})

export type RepeatMode = Schema.Schema.Type<typeof RepeatModeSchema>

export const PlayerStateInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    AudioStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the index of the now playing audio stream.',
      }),
    ),
    CanSeek: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance can seek.',
      }),
    ),
    IsMuted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is muted.',
      }),
    ),
    IsPaused: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is paused.',
      }),
    ),
    MediaSourceId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the now playing media version identifier.',
      }),
    ),
    PlayMethod: Schema.optionalKey(PlayMethodSchema),
    PositionTicks: Schema.optionalKey(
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
      ).annotate({ description: 'Gets or sets the now playing position ticks.' }),
    ),
    RepeatMode: Schema.optionalKey(RepeatModeSchema),
    SubtitleStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the index of the now playing subtitle stream.',
      }),
    ),
    VolumeLevel: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the volume level.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AudioStreamIndex',
          'CanSeek',
          'IsMuted',
          'IsPaused',
          'MediaSourceId',
          'PlayMethod',
          'PositionTicks',
          'RepeatMode',
          'SubtitleStreamIndex',
          'VolumeLevel',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PlayerStateInfo' })

export type PlayerStateInfo = Schema.Schema.Type<typeof PlayerStateInfoSchema>

export const TranscodeReasonSchema = Schema.Literals([
  'ContainerNotSupported',
  'VideoCodecNotSupported',
  'AudioCodecNotSupported',
  'ContainerBitrateExceedsLimit',
  'AudioBitrateNotSupported',
  'AudioChannelsNotSupported',
  'VideoResolutionNotSupported',
  'UnknownVideoStreamInfo',
  'UnknownAudioStreamInfo',
  'AudioProfileNotSupported',
  'AudioSampleRateNotSupported',
  'AnamorphicVideoNotSupported',
  'InterlacedVideoNotSupported',
  'SecondaryAudioNotSupported',
  'RefFramesNotSupported',
  'VideoBitDepthNotSupported',
  'VideoBitrateNotSupported',
  'VideoFramerateNotSupported',
  'VideoLevelNotSupported',
  'VideoProfileNotSupported',
  'AudioBitDepthNotSupported',
  'SubtitleCodecNotSupported',
  'DirectPlayError',
]).annotate({ identifier: 'TranscodeReason' })

export type TranscodeReason = Schema.Schema.Type<typeof TranscodeReasonSchema>

export const TranscodingInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    AudioChannels: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    AudioCodec: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Bitrate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    CompletionPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    Container: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Framerate: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    ),
    Height: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    IsAudioDirect: Schema.optionalKey(Schema.Boolean),
    IsVideoDirect: Schema.optionalKey(Schema.Boolean),
    TranscodeReasons: Schema.optionalKey(Schema.NullOr(Schema.Array(TranscodeReasonSchema))),
    VideoCodec: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Width: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AudioChannels',
          'AudioCodec',
          'Bitrate',
          'CompletionPercentage',
          'Container',
          'Framerate',
          'Height',
          'IsAudioDirect',
          'IsVideoDirect',
          'TranscodeReasons',
          'VideoCodec',
          'Width',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TranscodingInfo' })

export type TranscodingInfo = Schema.Schema.Type<typeof TranscodingInfoSchema>

export const SessionInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    AdditionalUsers: Schema.optionalKey(Schema.NullOr(Schema.Array(SessionUserInfoSchema))),
    ApplicationVersion: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the application version.',
      }),
    ),
    Capabilities: Schema.optionalKey(ClientCapabilitiesSchema),
    Client: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the type of the client.',
      }),
    ),
    DeviceId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the device id.' }),
    ),
    DeviceName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the device.',
      }),
    ),
    DeviceType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the type of the device.',
      }),
    ),
    FullNowPlayingItem: Schema.optionalKey(BaseItemSchema),
    HasCustomDeviceName: Schema.optionalKey(Schema.Boolean),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the id.' }),
    ),
    IsActive: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets a value indicating whether this instance is active.',
        readOnly: true,
      }),
    ),
    LastActivityDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the last activity date.' }),
    ),
    LastPlaybackCheckIn: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the last playback check in.' }),
    ),
    NowPlayingItem: Schema.optionalKey(BaseItemDtoSchema),
    NowPlayingQueue: Schema.optionalKey(Schema.NullOr(Schema.Array(QueueItemSchema))),
    NowViewingItem: Schema.optionalKey(BaseItemDtoSchema),
    PlayState: Schema.optionalKey(PlayerStateInfoSchema),
    PlayableMediaTypes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the playable media types.',
        readOnly: true,
      }),
    ),
    PlaylistItemId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    RemoteEndPoint: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the remote end point.' }),
    ),
    ServerId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    SupportedCommands: Schema.optionalKey(
      Schema.NullOr(Schema.Array(GeneralCommandTypeSchema)).annotate({
        description: 'Gets or sets the supported commands.',
        readOnly: true,
      }),
    ),
    SupportsMediaControl: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    SupportsRemoteControl: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    TranscodingInfo: Schema.optionalKey(TranscodingInfoSchema),
    UserId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the user id.' }),
    ),
    UserName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the username.' }),
    ),
    UserPrimaryImageTag: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AdditionalUsers',
          'ApplicationVersion',
          'Capabilities',
          'Client',
          'DeviceId',
          'DeviceName',
          'DeviceType',
          'FullNowPlayingItem',
          'HasCustomDeviceName',
          'Id',
          'IsActive',
          'LastActivityDate',
          'LastPlaybackCheckIn',
          'NowPlayingItem',
          'NowPlayingQueue',
          'NowViewingItem',
          'PlayState',
          'PlayableMediaTypes',
          'PlaylistItemId',
          'RemoteEndPoint',
          'ServerId',
          'SupportedCommands',
          'SupportsMediaControl',
          'SupportsRemoteControl',
          'TranscodingInfo',
          'UserId',
          'UserName',
          'UserPrimaryImageTag',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class SessionInfo.' })
  .annotate({ identifier: 'SessionInfo' })

export type SessionInfo = Schema.Schema.Type<typeof SessionInfoSchema>

export const SubtitlePlaybackModeSchema = Schema.Literals([
  'Default',
  'Always',
  'OnlyForced',
  'None',
  'Smart',
])
  .annotate({ description: 'An enum representing a subtitle playback mode.' })
  .annotate({ identifier: 'SubtitlePlaybackMode' })

export type SubtitlePlaybackMode = Schema.Schema.Type<typeof SubtitlePlaybackModeSchema>

export const UserConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    AudioLanguagePreference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the audio language preference.',
      }),
    ),
    DisplayCollectionsView: Schema.optionalKey(Schema.Boolean),
    DisplayMissingEpisodes: Schema.optionalKey(Schema.Boolean),
    EnableLocalPassword: Schema.optionalKey(Schema.Boolean),
    EnableNextEpisodeAutoPlay: Schema.optionalKey(Schema.Boolean),
    GroupedFolders: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    HidePlayedInLatest: Schema.optionalKey(Schema.Boolean),
    LatestItemsExcludes: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    MyMediaExcludes: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    OrderedViews: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    PlayDefaultAudioTrack: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [play default audio track].',
      }),
    ),
    RememberAudioSelections: Schema.optionalKey(Schema.Boolean),
    RememberSubtitleSelections: Schema.optionalKey(Schema.Boolean),
    SubtitleLanguagePreference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the subtitle language preference.',
      }),
    ),
    SubtitleMode: Schema.optionalKey(SubtitlePlaybackModeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AudioLanguagePreference',
          'DisplayCollectionsView',
          'DisplayMissingEpisodes',
          'EnableLocalPassword',
          'EnableNextEpisodeAutoPlay',
          'GroupedFolders',
          'HidePlayedInLatest',
          'LatestItemsExcludes',
          'MyMediaExcludes',
          'OrderedViews',
          'PlayDefaultAudioTrack',
          'RememberAudioSelections',
          'RememberSubtitleSelections',
          'SubtitleLanguagePreference',
          'SubtitleMode',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class UserConfiguration.' })
  .annotate({ identifier: 'UserConfiguration' })

export type UserConfiguration = Schema.Schema.Type<typeof UserConfigurationSchema>

export const UnratedItemSchema = Schema.Literals([
  'Movie',
  'Trailer',
  'Series',
  'Music',
  'Book',
  'LiveTvChannel',
  'LiveTvProgram',
  'ChannelContent',
  'Other',
])
  .annotate({ description: 'An enum representing an unrated item.' })
  .annotate({ identifier: 'UnratedItem' })

export type UnratedItem = Schema.Schema.Type<typeof UnratedItemSchema>

export const SyncPlayUserAccessTypeSchema = Schema.Literals([
  'CreateAndJoinGroups',
  'JoinGroups',
  'None',
])
  .annotate({ description: 'Enum SyncPlayUserAccessType.' })
  .annotate({ identifier: 'SyncPlayUserAccessType' })

export type SyncPlayUserAccessType = Schema.Schema.Type<typeof SyncPlayUserAccessTypeSchema>

export const UserPolicySchema = Schema.StructWithRest(
  Schema.Struct({
    AccessSchedules: Schema.optionalKey(Schema.NullOr(Schema.Array(AccessScheduleSchema))),
    AuthenticationProviderId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    BlockUnratedItems: Schema.optionalKey(Schema.NullOr(Schema.Array(UnratedItemSchema))),
    BlockedChannels: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))),
    ),
    BlockedMediaFolders: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))),
    ),
    BlockedTags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    EnableAllChannels: Schema.optionalKey(Schema.Boolean),
    EnableAllDevices: Schema.optionalKey(Schema.Boolean),
    EnableAllFolders: Schema.optionalKey(Schema.Boolean),
    EnableAudioPlaybackTranscoding: Schema.optionalKey(Schema.Boolean),
    EnableContentDeletion: Schema.optionalKey(Schema.Boolean),
    EnableContentDeletionFromFolders: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)),
    ),
    EnableContentDownloading: Schema.optionalKey(Schema.Boolean),
    EnableLiveTvAccess: Schema.optionalKey(Schema.Boolean),
    EnableLiveTvManagement: Schema.optionalKey(Schema.Boolean),
    EnableMediaConversion: Schema.optionalKey(Schema.Boolean),
    EnableMediaPlayback: Schema.optionalKey(Schema.Boolean),
    EnablePlaybackRemuxing: Schema.optionalKey(Schema.Boolean),
    EnablePublicSharing: Schema.optionalKey(Schema.Boolean),
    EnableRemoteAccess: Schema.optionalKey(Schema.Boolean),
    EnableRemoteControlOfOtherUsers: Schema.optionalKey(Schema.Boolean),
    EnableSharedDeviceControl: Schema.optionalKey(Schema.Boolean),
    EnableSyncTranscoding: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [enable synchronize].',
      }),
    ),
    EnableUserPreferenceAccess: Schema.optionalKey(Schema.Boolean),
    EnableVideoPlaybackTranscoding: Schema.optionalKey(Schema.Boolean),
    EnabledChannels: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))),
    ),
    EnabledDevices: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    EnabledFolders: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))),
    ),
    ForceRemoteSourceTranscoding: Schema.optionalKey(Schema.Boolean),
    InvalidLoginAttemptCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    IsAdministrator: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is administrator.',
      }),
    ),
    IsDisabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is disabled.',
      }),
    ),
    IsHidden: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is hidden.',
      }),
    ),
    LoginAttemptsBeforeLockout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    MaxActiveSessions: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    MaxParentalRating: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the max parental rating.',
      }),
    ),
    PasswordResetProviderId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    RemoteClientBitrateLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    SyncPlayAccess: Schema.optionalKey(SyncPlayUserAccessTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AccessSchedules',
          'AuthenticationProviderId',
          'BlockUnratedItems',
          'BlockedChannels',
          'BlockedMediaFolders',
          'BlockedTags',
          'EnableAllChannels',
          'EnableAllDevices',
          'EnableAllFolders',
          'EnableAudioPlaybackTranscoding',
          'EnableContentDeletion',
          'EnableContentDeletionFromFolders',
          'EnableContentDownloading',
          'EnableLiveTvAccess',
          'EnableLiveTvManagement',
          'EnableMediaConversion',
          'EnableMediaPlayback',
          'EnablePlaybackRemuxing',
          'EnablePublicSharing',
          'EnableRemoteAccess',
          'EnableRemoteControlOfOtherUsers',
          'EnableSharedDeviceControl',
          'EnableSyncTranscoding',
          'EnableUserPreferenceAccess',
          'EnableVideoPlaybackTranscoding',
          'EnabledChannels',
          'EnabledDevices',
          'EnabledFolders',
          'ForceRemoteSourceTranscoding',
          'InvalidLoginAttemptCount',
          'IsAdministrator',
          'IsDisabled',
          'IsHidden',
          'LoginAttemptsBeforeLockout',
          'MaxActiveSessions',
          'MaxParentalRating',
          'PasswordResetProviderId',
          'RemoteClientBitrateLimit',
          'SyncPlayAccess',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UserPolicy' })

export type UserPolicy = Schema.Schema.Type<typeof UserPolicySchema>

export const UserDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Configuration: Schema.optionalKey(UserConfigurationSchema),
    EnableAutoLogin: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets whether async login is enabled or not.',
      }),
    ),
    HasConfiguredEasyPassword: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether this instance has configured easy password.',
      }),
    ),
    HasConfiguredPassword: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether this instance has configured password.',
      }),
    ),
    HasPassword: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance has password.',
      }),
    ),
    Id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the id.' }),
    ),
    LastActivityDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the last activity date.' }),
    ),
    LastLoginDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the last login date.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    Policy: Schema.optionalKey(UserPolicySchema),
    PrimaryImageAspectRatio: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Gets or sets the primary image aspect ratio.',
      }),
    ),
    PrimaryImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the primary image tag.' }),
    ),
    ServerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the server identifier.' }),
    ),
    ServerName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Gets or sets the name of the server.\r\nThis is not used by the server and is for client-side usage only.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Configuration',
          'EnableAutoLogin',
          'HasConfiguredEasyPassword',
          'HasConfiguredPassword',
          'HasPassword',
          'Id',
          'LastActivityDate',
          'LastLoginDate',
          'Name',
          'Policy',
          'PrimaryImageAspectRatio',
          'PrimaryImageTag',
          'ServerId',
          'ServerName',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class UserDto.' })
  .annotate({ identifier: 'UserDto' })

export type UserDto = Schema.Schema.Type<typeof UserDtoSchema>

export const AuthenticationResultSchema = Schema.StructWithRest(
  Schema.Struct({
    AccessToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ServerId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    SessionInfo: Schema.optionalKey(SessionInfoSchema),
    User: Schema.optionalKey(UserDtoSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['AccessToken', 'ServerId', 'SessionInfo', 'User'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AuthenticationResult' })

export type AuthenticationResult = Schema.Schema.Type<typeof AuthenticationResultSchema>

export const BaseItemDtoQueryResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Items: Schema.optionalKey(
      Schema.NullOr(Schema.Array(BaseItemDtoSchema)).annotate({
        description: 'Gets or sets the items.',
      }),
    ),
    StartIndex: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The index of the first record in Items.',
      }),
    ),
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of records available.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Items', 'StartIndex', 'TotalRecordCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BaseItemDtoQueryResult' })

export type BaseItemDtoQueryResult = Schema.Schema.Type<typeof BaseItemDtoQueryResultSchema>

export const BasePluginConfigurationSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
  .annotate({ description: 'Class BasePluginConfiguration.' })
  .annotate({ identifier: 'BasePluginConfiguration' })

export type BasePluginConfiguration = Schema.Schema.Type<typeof BasePluginConfigurationSchema>

export const BookInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    IsAutomated: Schema.optionalKey(Schema.Boolean),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    ParentIndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    PremiereDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    SeriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'IndexNumber',
          'IsAutomated',
          'MetadataCountryCode',
          'MetadataLanguage',
          'Name',
          'ParentIndexNumber',
          'Path',
          'PremiereDate',
          'ProviderIds',
          'SeriesName',
          'Year',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BookInfo' })

export type BookInfo = Schema.Schema.Type<typeof BookInfoSchema>

export const BookInfoRemoteSearchQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    IncludeDisabledProviders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    SearchInfo: Schema.optionalKey(BookInfoSchema),
    SearchProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Will only search within the given provider when set.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['IncludeDisabledProviders', 'ItemId', 'SearchInfo', 'SearchProviderName'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BookInfoRemoteSearchQuery' })

export type BookInfoRemoteSearchQuery = Schema.Schema.Type<typeof BookInfoRemoteSearchQuerySchema>

export const BoxSetInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    IsAutomated: Schema.optionalKey(Schema.Boolean),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    ParentIndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    PremiereDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'IndexNumber',
          'IsAutomated',
          'MetadataCountryCode',
          'MetadataLanguage',
          'Name',
          'ParentIndexNumber',
          'Path',
          'PremiereDate',
          'ProviderIds',
          'Year',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BoxSetInfo' })

export type BoxSetInfo = Schema.Schema.Type<typeof BoxSetInfoSchema>

export const BoxSetInfoRemoteSearchQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    IncludeDisabledProviders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    SearchInfo: Schema.optionalKey(BoxSetInfoSchema),
    SearchProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Will only search within the given provider when set.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['IncludeDisabledProviders', 'ItemId', 'SearchInfo', 'SearchProviderName'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BoxSetInfoRemoteSearchQuery' })

export type BoxSetInfoRemoteSearchQuery = Schema.Schema.Type<
  typeof BoxSetInfoRemoteSearchQuerySchema
>

export const BrandingOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    CustomCss: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the custom CSS.' }),
    ),
    LoginDisclaimer: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the login disclaimer.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['CustomCss', 'LoginDisclaimer'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BrandingOptions' })

export type BrandingOptions = Schema.Schema.Type<typeof BrandingOptionsSchema>

export const BufferRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    IsPlaying: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether the client playback is unpaused.',
      }),
    ),
    PlaylistItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the playlist item identifier of the playing item.',
      }),
    ),
    PositionTicks: Schema.optionalKey(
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
        .annotate({ description: 'Gets or sets the position ticks.' }),
    ),
    When: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets when the request has been made by the client.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['IsPlaying', 'PlaylistItemId', 'PositionTicks', 'When'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class BufferRequestDto.' })
  .annotate({ identifier: 'BufferRequestDto' })

export type BufferRequestDto = Schema.Schema.Type<typeof BufferRequestDtoSchema>

export const ChannelMediaContentTypeSchema = Schema.Literals([
  'Clip',
  'Podcast',
  'Trailer',
  'Movie',
  'Episode',
  'Song',
  'MovieExtra',
  'TvExtra',
]).annotate({ identifier: 'ChannelMediaContentType' })

export type ChannelMediaContentType = Schema.Schema.Type<typeof ChannelMediaContentTypeSchema>

export const ChannelItemSortFieldSchema = Schema.Literals([
  'Name',
  'CommunityRating',
  'PremiereDate',
  'DateCreated',
  'Runtime',
  'PlayCount',
  'CommunityPlayCount',
]).annotate({ identifier: 'ChannelItemSortField' })

export type ChannelItemSortField = Schema.Schema.Type<typeof ChannelItemSortFieldSchema>

export const ChannelMediaTypeSchema = Schema.Literals(['Audio', 'Video', 'Photo']).annotate({
  identifier: 'ChannelMediaType',
})

export type ChannelMediaType = Schema.Schema.Type<typeof ChannelMediaTypeSchema>

export const ChannelFeaturesSchema = Schema.StructWithRest(
  Schema.Struct({
    AutoRefreshLevels: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the automatic refresh levels.',
      }),
    ),
    CanFilter: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance can filter.',
      }),
    ),
    CanSearch: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance can search.',
      }),
    ),
    ContentTypes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ChannelMediaContentTypeSchema)).annotate({
        description: 'Gets or sets the content types.',
      }),
    ),
    DefaultSortFields: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ChannelItemSortFieldSchema)).annotate({
        description: 'Gets or sets the default sort orders.',
      }),
    ),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the identifier.' }),
    ),
    MaxPageSize: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description:
          'Represents the maximum number of records the channel allows retrieving at a time.',
      }),
    ),
    MediaTypes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ChannelMediaTypeSchema)).annotate({
        description: 'Gets or sets the media types.',
      }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    SupportsContentDownloading: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [supports content downloading].',
      }),
    ),
    SupportsLatestMedia: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [supports latest media].',
      }),
    ),
    SupportsSortOrderToggle: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if a sort ascending/descending toggle is supported or not.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AutoRefreshLevels',
          'CanFilter',
          'CanSearch',
          'ContentTypes',
          'DefaultSortFields',
          'Id',
          'MaxPageSize',
          'MediaTypes',
          'Name',
          'SupportsContentDownloading',
          'SupportsLatestMedia',
          'SupportsSortOrderToggle',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ChannelFeatures' })

export type ChannelFeatures = Schema.Schema.Type<typeof ChannelFeaturesSchema>

export const NameValuePairSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    Value: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the value.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Name', 'Value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'NameValuePair' })

export type NameValuePair = Schema.Schema.Type<typeof NameValuePairSchema>

export const NameIdPairSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the identifier.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['Id', 'Name'].includes(key))),
  )
  .annotate({ identifier: 'NameIdPair' })

export type NameIdPair = Schema.Schema.Type<typeof NameIdPairSchema>

export const TunerChannelMappingSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ProviderChannelId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ProviderChannelName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Id', 'Name', 'ProviderChannelId', 'ProviderChannelName'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TunerChannelMapping' })

export type TunerChannelMapping = Schema.Schema.Type<typeof TunerChannelMappingSchema>

export const ChannelMappingOptionsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Mappings: Schema.optionalKey(
      Schema.NullOr(Schema.Array(NameValuePairSchema)).annotate({
        description: 'Gets or sets list of mappings.',
      }),
    ),
    ProviderChannels: Schema.optionalKey(
      Schema.NullOr(Schema.Array(NameIdPairSchema)).annotate({
        description: 'Gets or sets list of provider channels.',
      }),
    ),
    ProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets provider name.' }),
    ),
    TunerChannels: Schema.optionalKey(
      Schema.NullOr(Schema.Array(TunerChannelMappingSchema)).annotate({
        description: 'Gets or sets list of tuner channels.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Mappings', 'ProviderChannels', 'ProviderName', 'TunerChannels'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Channel mapping options dto.' })
  .annotate({ identifier: 'ChannelMappingOptionsDto' })

export type ChannelMappingOptionsDto = Schema.Schema.Type<typeof ChannelMappingOptionsDtoSchema>

export const ClientCapabilitiesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    AppStoreUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the app store url.' }),
    ),
    DeviceProfile: Schema.optionalKey(DeviceProfileSchema),
    IconUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the icon url.' }),
    ),
    MessageCallbackUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the message callback url.',
      }),
    ),
    PlayableMediaTypes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the list of playable media types.',
      }),
    ),
    SupportedCommands: Schema.optionalKey(
      Schema.NullOr(Schema.Array(GeneralCommandTypeSchema)).annotate({
        description: 'Gets or sets the list of supported commands.',
      }),
    ),
    SupportsContentUploading: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether session supports content uploading.',
      }),
    ),
    SupportsMediaControl: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether session supports media control.',
      }),
    ),
    SupportsPersistentIdentifier: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether session supports a persistent identifier.',
      }),
    ),
    SupportsSync: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether session supports sync.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AppStoreUrl',
          'DeviceProfile',
          'IconUrl',
          'MessageCallbackUrl',
          'PlayableMediaTypes',
          'SupportedCommands',
          'SupportsContentUploading',
          'SupportsMediaControl',
          'SupportsPersistentIdentifier',
          'SupportsSync',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Client capabilities dto.' })
  .annotate({ identifier: 'ClientCapabilitiesDto' })

export type ClientCapabilitiesDto = Schema.Schema.Type<typeof ClientCapabilitiesDtoSchema>

export const CollectionCreationResultSchema = Schema.StructWithRest(
  Schema.Struct({ Id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Id'].includes(key))))
  .annotate({ identifier: 'CollectionCreationResult' })

export type CollectionCreationResult = Schema.Schema.Type<typeof CollectionCreationResultSchema>

export const ConfigurationPageTypeSchema = Schema.Literals(['PluginConfiguration', 'None'])
  .annotate({ description: 'Enum ConfigurationPageType.' })
  .annotate({ identifier: 'ConfigurationPageType' })

export type ConfigurationPageType = Schema.Schema.Type<typeof ConfigurationPageTypeSchema>

export const ConfigurationPageInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    ConfigurationPageType: Schema.optionalKey(ConfigurationPageTypeSchema),
    DisplayName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the display name.' }),
    ),
    EnableInMainMenu: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether the configurations page is enabled in the main menu.',
      }),
    ),
    MenuIcon: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the menu icon.' }),
    ),
    MenuSection: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the menu section.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    PluginId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the plugin id.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ConfigurationPageType',
          'DisplayName',
          'EnableInMainMenu',
          'MenuIcon',
          'MenuSection',
          'Name',
          'PluginId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The configuration page info.' })
  .annotate({ identifier: 'ConfigurationPageInfo' })

export type ConfigurationPageInfo = Schema.Schema.Type<typeof ConfigurationPageInfoSchema>

export const ControlResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    Headers: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({ readOnly: true }),
    ),
    IsSuccessful: Schema.optionalKey(Schema.Boolean),
    Xml: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Headers', 'IsSuccessful', 'Xml'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ControlResponse' })

export type ControlResponse = Schema.Schema.Type<typeof ControlResponseSchema>

export const CountryInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    DisplayName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the display name.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    ThreeLetterISORegionName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the three letter ISO region.',
      }),
    ),
    TwoLetterISORegionName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the two letter ISO region.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['DisplayName', 'Name', 'ThreeLetterISORegionName', 'TwoLetterISORegionName'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class CountryInfo.' })
  .annotate({ identifier: 'CountryInfo' })

export type CountryInfo = Schema.Schema.Type<typeof CountryInfoSchema>

export const CreatePlaylistDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
        description: 'Gets or sets item ids to add to the playlist.',
      }),
    ),
    MediaType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the media type.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the new playlist.',
      }),
    ),
    UserId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the user id.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Ids', 'MediaType', 'Name', 'UserId'].includes(key)),
    ),
  )
  .annotate({ description: 'Create new playlist dto.' })
  .annotate({ identifier: 'CreatePlaylistDto' })

export type CreatePlaylistDto = Schema.Schema.Type<typeof CreatePlaylistDtoSchema>

export const CreateUserByNameSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the username.' }),
    ),
    Password: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the password.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Name', 'Password'].includes(key)),
    ),
  )
  .annotate({ description: 'The create user by name request body.' })
  .annotate({ identifier: 'CreateUserByName' })

export type CreateUserByName = Schema.Schema.Type<typeof CreateUserByNameSchema>

export const CultureDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    DisplayName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the display name.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    ThreeLetterISOLanguageName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the three letter ISO language.',
        readOnly: true,
      }),
    ),
    ThreeLetterISOLanguageNames: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    TwoLetterISOLanguageName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the two letter ISO language.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'DisplayName',
          'Name',
          'ThreeLetterISOLanguageName',
          'ThreeLetterISOLanguageNames',
          'TwoLetterISOLanguageName',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class CultureDto.' })
  .annotate({ identifier: 'CultureDto' })

export type CultureDto = Schema.Schema.Type<typeof CultureDtoSchema>

export const DayPatternSchema = Schema.Literals(['Daily', 'Weekdays', 'Weekends']).annotate({
  identifier: 'DayPattern',
})

export type DayPattern = Schema.Schema.Type<typeof DayPatternSchema>

export const DefaultDirectoryBrowserInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Path'].includes(key))))
  .annotate({ description: 'Default directory browser info.' })
  .annotate({ identifier: 'DefaultDirectoryBrowserInfoDto' })

export type DefaultDirectoryBrowserInfoDto = Schema.Schema.Type<
  typeof DefaultDirectoryBrowserInfoDtoSchema
>

export const DeviceInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    AppName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the application.',
      }),
    ),
    AppVersion: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the application version.',
      }),
    ),
    Capabilities: Schema.optionalKey(ClientCapabilitiesSchema),
    DateLastActivity: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the date last modified.' }),
    ),
    IconUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the identifier.' }),
    ),
    LastUserId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the last user identifier.',
      }),
    ),
    LastUserName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the last name of the user.',
      }),
    ),
    Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AppName',
          'AppVersion',
          'Capabilities',
          'DateLastActivity',
          'IconUrl',
          'Id',
          'LastUserId',
          'LastUserName',
          'Name',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DeviceInfo' })

export type DeviceInfo = Schema.Schema.Type<typeof DeviceInfoSchema>

export const DeviceInfoQueryResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Items: Schema.optionalKey(
      Schema.NullOr(Schema.Array(DeviceInfoSchema)).annotate({
        description: 'Gets or sets the items.',
      }),
    ),
    StartIndex: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The index of the first record in Items.',
      }),
    ),
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of records available.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Items', 'StartIndex', 'TotalRecordCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DeviceInfoQueryResult' })

export type DeviceInfoQueryResult = Schema.Schema.Type<typeof DeviceInfoQueryResultSchema>

export const DeviceOptionsSchema = Schema.StructWithRest(
  Schema.Struct({ CustomName: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['CustomName'].includes(key))),
  )
  .annotate({ identifier: 'DeviceOptions' })

export type DeviceOptions = Schema.Schema.Type<typeof DeviceOptionsSchema>

export const DeviceProfileTypeSchema = Schema.Literals(['System', 'User']).annotate({
  identifier: 'DeviceProfileType',
})

export type DeviceProfileType = Schema.Schema.Type<typeof DeviceProfileTypeSchema>

export const DeviceProfileInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the identifier.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    Type: Schema.optionalKey(DeviceProfileTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Id', 'Name', 'Type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DeviceProfileInfo' })

export type DeviceProfileInfo = Schema.Schema.Type<typeof DeviceProfileInfoSchema>

export const ScrollDirectionSchema = Schema.Literals(['Horizontal', 'Vertical'])
  .annotate({ description: 'An enum representing the axis that should be scrolled.' })
  .annotate({ identifier: 'ScrollDirection' })

export type ScrollDirection = Schema.Schema.Type<typeof ScrollDirectionSchema>

export const SortOrderSchema = Schema.Literals(['Ascending', 'Descending'])
  .annotate({ description: 'An enum representing the sorting order.' })
  .annotate({ identifier: 'SortOrder' })

export type SortOrder = Schema.Schema.Type<typeof SortOrderSchema>

export const DisplayPreferencesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Client: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the client.' }),
    ),
    CustomPrefs: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'Gets or sets the custom prefs.',
      }),
    ),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the user id.' }),
    ),
    IndexBy: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the index by.' }),
    ),
    PrimaryImageHeight: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the height of the primary image.',
      }),
    ),
    PrimaryImageWidth: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the width of the primary image.',
      }),
    ),
    RememberIndexing: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [remember indexing].',
      }),
    ),
    RememberSorting: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [remember sorting].',
      }),
    ),
    ScrollDirection: Schema.optionalKey(ScrollDirectionSchema),
    ShowBackdrop: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether to show backdrops on this item.',
      }),
    ),
    ShowSidebar: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [show sidebar].',
      }),
    ),
    SortBy: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the sort by.' }),
    ),
    SortOrder: Schema.optionalKey(SortOrderSchema),
    ViewType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the type of the view.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Client',
          'CustomPrefs',
          'Id',
          'IndexBy',
          'PrimaryImageHeight',
          'PrimaryImageWidth',
          'RememberIndexing',
          'RememberSorting',
          'ScrollDirection',
          'ShowBackdrop',
          'ShowSidebar',
          'SortBy',
          'SortOrder',
          'ViewType',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Defines the display preferences for any item that supports them (usually Folders).',
  })
  .annotate({ identifier: 'DisplayPreferencesDto' })

export type DisplayPreferencesDto = Schema.Schema.Type<typeof DisplayPreferencesDtoSchema>

export const EndPointInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    IsInNetwork: Schema.optionalKey(Schema.Boolean),
    IsLocal: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['IsInNetwork', 'IsLocal'].includes(key)),
    ),
  )
  .annotate({ identifier: 'EndPointInfo' })

export type EndPointInfo = Schema.Schema.Type<typeof EndPointInfoSchema>

export const ExternalIdMediaTypeSchema = Schema.Literals([
  'Album',
  'AlbumArtist',
  'Artist',
  'BoxSet',
  'Episode',
  'Movie',
  'OtherArtist',
  'Person',
  'ReleaseGroup',
  'Season',
  'Series',
  'Track',
])
  .annotate({
    description: 'The specific media type of an MediaBrowser.Model.Providers.ExternalIdInfo.',
  })
  .annotate({ identifier: 'ExternalIdMediaType' })

export type ExternalIdMediaType = Schema.Schema.Type<typeof ExternalIdMediaTypeSchema>

export const ExternalIdInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Key: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Gets or sets the unique key for this id. This key should be unique across all providers.',
      }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Gets or sets the display name of the external id provider (IE: IMDB, MusicBrainz, etc).',
      }),
    ),
    Type: Schema.optionalKey(ExternalIdMediaTypeSchema),
    UrlFormatString: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the URL format string.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Key', 'Name', 'Type', 'UrlFormatString'].includes(key)),
    ),
  )
  .annotate({
    description: 'Represents the external id information for serialization to the client.',
  })
  .annotate({ identifier: 'ExternalIdInfo' })

export type ExternalIdInfo = Schema.Schema.Type<typeof ExternalIdInfoSchema>

export const FFmpegLocationSchema = Schema.Literals([
  'NotFound',
  'SetByArgument',
  'Custom',
  'System',
])
  .annotate({ description: 'Enum describing the location of the FFmpeg tool.' })
  .annotate({ identifier: 'FFmpegLocation' })

export type FFmpegLocation = Schema.Schema.Type<typeof FFmpegLocationSchema>

export const FileSystemEntryTypeSchema = Schema.Literals([
  'File',
  'Directory',
  'NetworkComputer',
  'NetworkShare',
])
  .annotate({ description: 'Enum FileSystemEntryType.' })
  .annotate({ identifier: 'FileSystemEntryType' })

export type FileSystemEntryType = Schema.Schema.Type<typeof FileSystemEntryTypeSchema>

export const FileSystemEntryInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets the name.', readOnly: true }),
    ),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets the path.', readOnly: true }),
    ),
    Type: Schema.optionalKey(FileSystemEntryTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Name', 'Path', 'Type'].includes(key)),
    ),
  )
  .annotate({ description: 'Class FileSystemEntryInfo.' })
  .annotate({ identifier: 'FileSystemEntryInfo' })

export type FileSystemEntryInfo = Schema.Schema.Type<typeof FileSystemEntryInfoSchema>

export const FontFileSchema = Schema.StructWithRest(
  Schema.Struct({
    DateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the date created.' }),
    ),
    DateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the date modified.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    Size: Schema.optionalKey(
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
        .annotate({ description: 'Gets or sets the size.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['DateCreated', 'DateModified', 'Name', 'Size'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class FontFile.' })
  .annotate({ identifier: 'FontFile' })

export type FontFile = Schema.Schema.Type<typeof FontFileSchema>

export const ForgotPasswordActionSchema = Schema.Literals([
  'ContactAdmin',
  'PinCode',
  'InNetworkRequired',
]).annotate({ identifier: 'ForgotPasswordAction' })

export type ForgotPasswordAction = Schema.Schema.Type<typeof ForgotPasswordActionSchema>

export const ForgotPasswordDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    EnteredUsername: Schema.String.annotate({
      description: 'Gets or sets the entered username to have its password reset.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['EnteredUsername'].includes(key)),
    ),
  )
  .annotate({ description: 'Forgot Password request body DTO.' })
  .annotate({ identifier: 'ForgotPasswordDto' })

export type ForgotPasswordDto = Schema.Schema.Type<typeof ForgotPasswordDtoSchema>

export const ForgotPasswordResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Action: Schema.optionalKey(ForgotPasswordActionSchema),
    PinExpirationDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the pin expiration date.' }),
    ),
    PinFile: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the pin file.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Action', 'PinExpirationDate', 'PinFile'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ForgotPasswordResult' })

export type ForgotPasswordResult = Schema.Schema.Type<typeof ForgotPasswordResultSchema>

export const GeneralCommandSchema = Schema.StructWithRest(
  Schema.Struct({
    Arguments: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
    ControllingUserId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    Name: Schema.optionalKey(GeneralCommandTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Arguments', 'ControllingUserId', 'Name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GeneralCommand' })

export type GeneralCommand = Schema.Schema.Type<typeof GeneralCommandSchema>

export const ItemFieldsSchema = Schema.Literals([
  'AirTime',
  'CanDelete',
  'CanDownload',
  'ChannelInfo',
  'Chapters',
  'ChildCount',
  'CumulativeRunTimeTicks',
  'CustomRating',
  'DateCreated',
  'DateLastMediaAdded',
  'DisplayPreferencesId',
  'Etag',
  'ExternalUrls',
  'Genres',
  'HomePageUrl',
  'ItemCounts',
  'MediaSourceCount',
  'MediaSources',
  'OriginalTitle',
  'Overview',
  'ParentId',
  'Path',
  'People',
  'PlayAccess',
  'ProductionLocations',
  'ProviderIds',
  'PrimaryImageAspectRatio',
  'RecursiveItemCount',
  'Settings',
  'ScreenshotImageTags',
  'SeriesPrimaryImage',
  'SeriesStudio',
  'SortName',
  'SpecialEpisodeNumbers',
  'Studios',
  'BasicSyncInfo',
  'SyncInfo',
  'Taglines',
  'Tags',
  'RemoteTrailers',
  'MediaStreams',
  'SeasonUserData',
  'ServiceName',
  'ThemeSongIds',
  'ThemeVideoIds',
  'ExternalEtag',
  'PresentationUniqueKey',
  'InheritedParentalRatingValue',
  'ExternalSeriesId',
  'SeriesPresentationUniqueKey',
  'DateLastRefreshed',
  'DateLastSaved',
  'RefreshState',
  'ChannelImage',
  'EnableMediaSourceDisplay',
  'Width',
  'Height',
  'ExtraIds',
  'LocalTrailerCount',
  'IsHD',
  'SpecialFeatureCount',
])
  .annotate({ description: 'Used to control the data that gets attached to DtoBaseItems.' })
  .annotate({ identifier: 'ItemFields' })

export type ItemFields = Schema.Schema.Type<typeof ItemFieldsSchema>

export const GetProgramsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    ChannelIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
        description: 'Gets or sets the channels to return guide information for.',
      }),
    ),
    EnableImageTypes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ImageTypeSchema)).annotate({
        description: 'Gets or sets the image types to include in the output.\r\nOptional.',
      }),
    ),
    EnableImages: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets include image information in output.\r\nOptional.',
      }),
    ),
    EnableTotalRecordCount: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether retrieve total record count.',
      }),
    ),
    EnableUserData: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets include user data.\r\nOptional.',
      }),
    ),
    Fields: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ItemFieldsSchema)).annotate({
        description:
          'Gets or sets specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.\r\nOptional.',
      }),
    ),
    GenreIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
        description: 'Gets or sets the genre ids to return guide information for.',
      }),
    ),
    Genres: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the genres to return guide information for.',
      }),
    ),
    HasAired: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Gets or sets filter by programs that have completed airing, or not.\r\nOptional.',
      }),
    ),
    ImageTypeLimit: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description:
          'Gets or sets the max number of images to return, per image type.\r\nOptional.',
      }),
    ),
    IsAiring: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Gets or sets filter by programs that are currently airing, or not.\r\nOptional.',
      }),
    ),
    IsKids: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets filter for kids.\r\nOptional.',
      }),
    ),
    IsMovie: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets filter for movies.\r\nOptional.',
      }),
    ),
    IsNews: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets filter for news.\r\nOptional.',
      }),
    ),
    IsSeries: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets filter for series.\r\nOptional.',
      }),
    ),
    IsSports: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets filter for sports.\r\nOptional.',
      }),
    ),
    LibrarySeriesId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets filter by library series id.\r\nOptional.',
      }),
    ),
    Limit: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the maximum number of records to return.\r\nOptional.',
      }),
    ),
    MaxEndDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the maximum premiere end date.\r\nOptional.' }),
    ),
    MaxStartDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the maximum premiere start date.\r\nOptional.' }),
    ),
    MinEndDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the minimum premiere end date.\r\nOptional.' }),
    ),
    MinStartDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the minimum premiere start date.\r\nOptional.' }),
    ),
    SeriesTimerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets filter by series timer id.\r\nOptional.',
      }),
    ),
    SortBy: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Gets or sets specify one or more sort orders, comma delimited. Options: Name, StartDate.\r\nOptional.',
      }),
    ),
    SortOrder: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets sort Order - Ascending,Descending.',
      }),
    ),
    StartIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description:
          'Gets or sets the record index to start at. All items with a lower index will be dropped from the results.\r\nOptional.',
      }),
    ),
    UserId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets optional. Filter by user id.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ChannelIds',
          'EnableImageTypes',
          'EnableImages',
          'EnableTotalRecordCount',
          'EnableUserData',
          'Fields',
          'GenreIds',
          'Genres',
          'HasAired',
          'ImageTypeLimit',
          'IsAiring',
          'IsKids',
          'IsMovie',
          'IsNews',
          'IsSeries',
          'IsSports',
          'LibrarySeriesId',
          'Limit',
          'MaxEndDate',
          'MaxStartDate',
          'MinEndDate',
          'MinStartDate',
          'SeriesTimerId',
          'SortBy',
          'SortOrder',
          'StartIndex',
          'UserId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Get programs dto.' })
  .annotate({ identifier: 'GetProgramsDto' })

export type GetProgramsDto = Schema.Schema.Type<typeof GetProgramsDtoSchema>

export const GroupStateTypeSchema = Schema.Literals(['Idle', 'Waiting', 'Paused', 'Playing'])
  .annotate({ description: 'Enum GroupState.' })
  .annotate({ identifier: 'GroupStateType' })

export type GroupStateType = Schema.Schema.Type<typeof GroupStateTypeSchema>

export const GroupInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    GroupId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets the group identifier.',
        readOnly: true,
      }),
    ),
    GroupName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets the group name.',
        readOnly: true,
      }),
    ),
    LastUpdatedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets the date when this DTO has been created.', readOnly: true }),
    ),
    Participants: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets the participants.',
        readOnly: true,
      }),
    ),
    State: Schema.optionalKey(GroupStateTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['GroupId', 'GroupName', 'LastUpdatedAt', 'Participants', 'State'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class GroupInfoDto.' })
  .annotate({ identifier: 'GroupInfoDto' })

export type GroupInfoDto = Schema.Schema.Type<typeof GroupInfoDtoSchema>

export const GroupQueueModeSchema = Schema.Literals(['Queue', 'QueueNext'])
  .annotate({ description: 'Enum GroupQueueMode.' })
  .annotate({ identifier: 'GroupQueueMode' })

export type GroupQueueMode = Schema.Schema.Type<typeof GroupQueueModeSchema>

export const GroupRepeatModeSchema = Schema.Literals(['RepeatOne', 'RepeatAll', 'RepeatNone'])
  .annotate({ description: 'Enum GroupRepeatMode.' })
  .annotate({ identifier: 'GroupRepeatMode' })

export type GroupRepeatMode = Schema.Schema.Type<typeof GroupRepeatModeSchema>

export const GroupShuffleModeSchema = Schema.Literals(['Sorted', 'Shuffle'])
  .annotate({ description: 'Enum GroupShuffleMode.' })
  .annotate({ identifier: 'GroupShuffleMode' })

export type GroupShuffleMode = Schema.Schema.Type<typeof GroupShuffleModeSchema>

export const GroupUpdateTypeSchema = Schema.Literals([
  'UserJoined',
  'UserLeft',
  'GroupJoined',
  'GroupLeft',
  'StateUpdate',
  'PlayQueue',
  'NotInGroup',
  'GroupDoesNotExist',
  'CreateGroupDenied',
  'JoinGroupDenied',
  'LibraryAccessDenied',
])
  .annotate({ description: 'Enum GroupUpdateType.' })
  .annotate({ identifier: 'GroupUpdateType' })

export type GroupUpdateType = Schema.Schema.Type<typeof GroupUpdateTypeSchema>

export const GuideInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    EndDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the end date.' }),
    ),
    StartDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the start date.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['EndDate', 'StartDate'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GuideInfo' })

export type GuideInfo = Schema.Schema.Type<typeof GuideInfoSchema>

export const VersionSchema = Schema.StructWithRest(
  Schema.Struct({
    Build: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
    Major: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
    MajorRevision: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true }),
    ),
    Minor: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
    MinorRevision: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true }),
    ),
    Revision: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Build', 'Major', 'MajorRevision', 'Minor', 'MinorRevision', 'Revision'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Version' })

export type Version = Schema.Schema.Type<typeof VersionSchema>

export const IPluginSchema = Schema.StructWithRest(
  Schema.Struct({
    AssemblyFilePath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets the path to the assembly file.',
        readOnly: true,
      }),
    ),
    CanUninstall: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets a value indicating whether the plugin can be uninstalled.',
        readOnly: true,
      }),
    ),
    DataFolderPath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Gets the full path to the data folder, where the plugin can store any miscellaneous files needed.',
        readOnly: true,
      }),
    ),
    Description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets the Description.',
        readOnly: true,
      }),
    ),
    Id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets the unique id.',
        readOnly: true,
      }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets the name of the plugin.',
        readOnly: true,
      }),
    ),
    Version: Schema.optionalKey(VersionSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AssemblyFilePath',
          'CanUninstall',
          'DataFolderPath',
          'Description',
          'Id',
          'Name',
          'Version',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Defines the MediaBrowser.Common.Plugins.IPlugin.' })
  .annotate({ identifier: 'IPlugin' })

export type IPlugin = Schema.Schema.Type<typeof IPluginSchema>

export const IgnoreWaitRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    IgnoreWait: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether the client should be ignored.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['IgnoreWait'].includes(key))),
  )
  .annotate({ description: 'Class IgnoreWaitRequestDto.' })
  .annotate({ identifier: 'IgnoreWaitRequestDto' })

export type IgnoreWaitRequestDto = Schema.Schema.Type<typeof IgnoreWaitRequestDtoSchema>

export const ImageByNameInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Context: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the context.' }),
    ),
    FileLength: Schema.optionalKey(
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
        .annotate({ description: 'Gets or sets the length of the file.' }),
    ),
    Format: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the format.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    Theme: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the theme.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Context', 'FileLength', 'Format', 'Name', 'Theme'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ImageByNameInfo' })

export type ImageByNameInfo = Schema.Schema.Type<typeof ImageByNameInfoSchema>

export const ImageFormatSchema = Schema.Literals(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp'])
  .annotate({ description: 'Enum ImageOutputFormat.' })
  .annotate({ identifier: 'ImageFormat' })

export type ImageFormat = Schema.Schema.Type<typeof ImageFormatSchema>

export const ImageInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    BlurHash: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the blurhash.' }),
    ),
    Height: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the height.',
      }),
    ),
    ImageIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the index of the image.',
      }),
    ),
    ImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the image tag.' }),
    ),
    ImageType: Schema.optionalKey(ImageTypeSchema),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    Size: Schema.optionalKey(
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
        .annotate({ description: 'Gets or sets the size.' }),
    ),
    Width: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the width.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'BlurHash',
          'Height',
          'ImageIndex',
          'ImageTag',
          'ImageType',
          'Path',
          'Size',
          'Width',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class ImageInfo.' })
  .annotate({ identifier: 'ImageInfo' })

export type ImageInfo = Schema.Schema.Type<typeof ImageInfoSchema>

export const ImageProviderInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets the name.', readOnly: true }),
    ),
    SupportedImages: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ImageTypeSchema)).annotate({
        description: 'Gets the supported image types.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Name', 'SupportedImages'].includes(key)),
    ),
  )
  .annotate({ description: 'Class ImageProviderInfo.' })
  .annotate({ identifier: 'ImageProviderInfo' })

export type ImageProviderInfo = Schema.Schema.Type<typeof ImageProviderInfoSchema>

export const ImageSavingConventionSchema = Schema.Literals(['Legacy', 'Compatible']).annotate({
  identifier: 'ImageSavingConvention',
})

export type ImageSavingConvention = Schema.Schema.Type<typeof ImageSavingConventionSchema>

export const InstallationInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Changelog: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the changelog for this version.',
      }),
    ),
    Checksum: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets a checksum for the binary.',
      }),
    ),
    Guid: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the Id.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    SourceUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the source URL.' }),
    ),
    Version: Schema.optionalKey(VersionSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Changelog', 'Checksum', 'Guid', 'Name', 'SourceUrl', 'Version'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class InstallationInfo.' })
  .annotate({ identifier: 'InstallationInfo' })

export type InstallationInfo = Schema.Schema.Type<typeof InstallationInfoSchema>

export const ItemCountsSchema = Schema.StructWithRest(
  Schema.Struct({
    AlbumCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the album count.',
      }),
    ),
    ArtistCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the artist count.',
      }),
    ),
    BookCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the book count.',
      }),
    ),
    BoxSetCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the box set count.',
      }),
    ),
    EpisodeCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the episode count.',
      }),
    ),
    ItemCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the item count.',
      }),
    ),
    MovieCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the movie count.',
      }),
    ),
    MusicVideoCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the music video count.',
      }),
    ),
    ProgramCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the program count.',
      }),
    ),
    SeriesCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the series count.',
      }),
    ),
    SongCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the song count.',
      }),
    ),
    TrailerCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the trailer count.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AlbumCount',
          'ArtistCount',
          'BookCount',
          'BoxSetCount',
          'EpisodeCount',
          'ItemCount',
          'MovieCount',
          'MusicVideoCount',
          'ProgramCount',
          'SeriesCount',
          'SongCount',
          'TrailerCount',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class LibrarySummary.' })
  .annotate({ identifier: 'ItemCounts' })

export type ItemCounts = Schema.Schema.Type<typeof ItemCountsSchema>

export const ItemFilterSchema = Schema.Literals([
  'IsFolder',
  'IsNotFolder',
  'IsUnplayed',
  'IsPlayed',
  'IsFavorite',
  'IsResumable',
  'Likes',
  'Dislikes',
  'IsFavoriteOrLikes',
])
  .annotate({ description: 'Enum ItemFilter.' })
  .annotate({ identifier: 'ItemFilter' })

export type ItemFilter = Schema.Schema.Type<typeof ItemFilterSchema>

export const JoinGroupRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    GroupId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the group identifier.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['GroupId'].includes(key))))
  .annotate({ description: 'Class JoinGroupRequestDto.' })
  .annotate({ identifier: 'JoinGroupRequestDto' })

export type JoinGroupRequestDto = Schema.Schema.Type<typeof JoinGroupRequestDtoSchema>

export const KeepUntilSchema = Schema.Literals([
  'UntilDeleted',
  'UntilSpaceNeeded',
  'UntilWatched',
  'UntilDate',
]).annotate({ identifier: 'KeepUntil' })

export type KeepUntil = Schema.Schema.Type<typeof KeepUntilSchema>

export const LibraryOptionInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    DefaultEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether default enabled.',
      }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets name.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['DefaultEnabled', 'Name'].includes(key)),
    ),
  )
  .annotate({ description: 'Library option info dto.' })
  .annotate({ identifier: 'LibraryOptionInfoDto' })

export type LibraryOptionInfoDto = Schema.Schema.Type<typeof LibraryOptionInfoDtoSchema>

export const LibraryTypeOptionsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    DefaultImageOptions: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ImageOptionSchema)).annotate({
        description: 'Gets or sets the default image options.',
      }),
    ),
    ImageFetchers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(LibraryOptionInfoDtoSchema)).annotate({
        description: 'Gets or sets the image fetchers.',
      }),
    ),
    MetadataFetchers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(LibraryOptionInfoDtoSchema)).annotate({
        description: 'Gets or sets the metadata fetchers.',
      }),
    ),
    SupportedImageTypes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ImageTypeSchema)).annotate({
        description: 'Gets or sets the supported image types.',
      }),
    ),
    Type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the type.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'DefaultImageOptions',
          'ImageFetchers',
          'MetadataFetchers',
          'SupportedImageTypes',
          'Type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Library type options dto.' })
  .annotate({ identifier: 'LibraryTypeOptionsDto' })

export type LibraryTypeOptionsDto = Schema.Schema.Type<typeof LibraryTypeOptionsDtoSchema>

export const LibraryOptionsResultDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    MetadataReaders: Schema.optionalKey(
      Schema.NullOr(Schema.Array(LibraryOptionInfoDtoSchema)).annotate({
        description: 'Gets or sets the metadata readers.',
      }),
    ),
    MetadataSavers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(LibraryOptionInfoDtoSchema)).annotate({
        description: 'Gets or sets the metadata savers.',
      }),
    ),
    SubtitleFetchers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(LibraryOptionInfoDtoSchema)).annotate({
        description: 'Gets or sets the subtitle fetchers.',
      }),
    ),
    TypeOptions: Schema.optionalKey(
      Schema.NullOr(Schema.Array(LibraryTypeOptionsDtoSchema)).annotate({
        description: 'Gets or sets the type options.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['MetadataReaders', 'MetadataSavers', 'SubtitleFetchers', 'TypeOptions'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Library options result dto.' })
  .annotate({ identifier: 'LibraryOptionsResultDto' })

export type LibraryOptionsResultDto = Schema.Schema.Type<typeof LibraryOptionsResultDtoSchema>

export const LibraryUpdateInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    CollectionFolders: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    FoldersAddedTo: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the folders added to.',
      }),
    ),
    FoldersRemovedFrom: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the folders removed from.',
      }),
    ),
    IsEmpty: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    ItemsAdded: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the items added.',
      }),
    ),
    ItemsRemoved: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the items removed.',
      }),
    ),
    ItemsUpdated: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the items updated.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'CollectionFolders',
          'FoldersAddedTo',
          'FoldersRemovedFrom',
          'IsEmpty',
          'ItemsAdded',
          'ItemsRemoved',
          'ItemsUpdated',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class LibraryUpdateInfo.' })
  .annotate({ identifier: 'LibraryUpdateInfo' })

export type LibraryUpdateInfo = Schema.Schema.Type<typeof LibraryUpdateInfoSchema>

export const ListingsProviderInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    ChannelMappings: Schema.optionalKey(Schema.NullOr(Schema.Array(NameValuePairSchema))),
    Country: Schema.optionalKey(Schema.NullOr(Schema.String)),
    EnableAllTuners: Schema.optionalKey(Schema.Boolean),
    EnabledTuners: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    Id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    KidsCategories: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    ListingsId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    MovieCategories: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    MoviePrefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
    NewsCategories: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    Password: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    PreferredLanguage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    SportsCategories: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    UserAgent: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ZipCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ChannelMappings',
          'Country',
          'EnableAllTuners',
          'EnabledTuners',
          'Id',
          'KidsCategories',
          'ListingsId',
          'MovieCategories',
          'MoviePrefix',
          'NewsCategories',
          'Password',
          'Path',
          'PreferredLanguage',
          'SportsCategories',
          'Type',
          'UserAgent',
          'Username',
          'ZipCode',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ListingsProviderInfo' })

export type ListingsProviderInfo = Schema.Schema.Type<typeof ListingsProviderInfoSchema>

export const LiveStreamResponseSchema = Schema.StructWithRest(
  Schema.Struct({ MediaSource: Schema.optionalKey(MediaSourceInfoSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['MediaSource'].includes(key))),
  )
  .annotate({ identifier: 'LiveStreamResponse' })

export type LiveStreamResponse = Schema.Schema.Type<typeof LiveStreamResponseSchema>

export const LiveTvServiceStatusSchema = Schema.Literals(['Ok', 'Unavailable']).annotate({
  identifier: 'LiveTvServiceStatus',
})

export type LiveTvServiceStatus = Schema.Schema.Type<typeof LiveTvServiceStatusSchema>

export const LiveTvServiceInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    HasUpdateAvailable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance has update available.',
      }),
    ),
    HomePageUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the home page URL.' }),
    ),
    IsVisible: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is visible.',
      }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    Status: Schema.optionalKey(LiveTvServiceStatusSchema),
    StatusMessage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the status message.' }),
    ),
    Tuners: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    Version: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the version.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'HasUpdateAvailable',
          'HomePageUrl',
          'IsVisible',
          'Name',
          'Status',
          'StatusMessage',
          'Tuners',
          'Version',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class ServiceInfo.' })
  .annotate({ identifier: 'LiveTvServiceInfo' })

export type LiveTvServiceInfo = Schema.Schema.Type<typeof LiveTvServiceInfoSchema>

export const LiveTvInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    EnabledUsers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the enabled users.',
      }),
    ),
    IsEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is enabled.',
      }),
    ),
    Services: Schema.optionalKey(
      Schema.NullOr(Schema.Array(LiveTvServiceInfoSchema)).annotate({
        description: 'Gets or sets the services.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['EnabledUsers', 'IsEnabled', 'Services'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LiveTvInfo' })

export type LiveTvInfo = Schema.Schema.Type<typeof LiveTvInfoSchema>

export const LocalizationOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Name', 'Value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LocalizationOption' })

export type LocalizationOption = Schema.Schema.Type<typeof LocalizationOptionSchema>

export const LogFileSchema = Schema.StructWithRest(
  Schema.Struct({
    DateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the date created.' }),
    ),
    DateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the date modified.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    Size: Schema.optionalKey(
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
        .annotate({ description: 'Gets or sets the size.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['DateCreated', 'DateModified', 'Name', 'Size'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LogFile' })

export type LogFile = Schema.Schema.Type<typeof LogFileSchema>

export const MediaEncoderPathDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets media encoder path.' }),
    ),
    PathType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets media encoder path type.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Path', 'PathType'].includes(key)),
    ),
  )
  .annotate({ description: 'Media Encoder Path Dto.' })
  .annotate({ identifier: 'MediaEncoderPathDto' })

export type MediaEncoderPathDto = Schema.Schema.Type<typeof MediaEncoderPathDtoSchema>

export const MediaPathDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.String.annotate({ description: 'Gets or sets the name of the library.' }),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path to add.' }),
    ),
    PathInfo: Schema.optionalKey(MediaPathInfoSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Name', 'Path', 'PathInfo'].includes(key)),
    ),
  )
  .annotate({ description: 'Media Path dto.' })
  .annotate({ identifier: 'MediaPathDto' })

export type MediaPathDto = Schema.Schema.Type<typeof MediaPathDtoSchema>

export const MediaUpdateInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets media path.' }),
    ),
    UpdateType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets media update type.\r\nCreated, Modified, Deleted.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Path', 'UpdateType'].includes(key)),
    ),
  )
  .annotate({ description: 'Media Update Info Dto.' })
  .annotate({ identifier: 'MediaUpdateInfoDto' })

export type MediaUpdateInfoDto = Schema.Schema.Type<typeof MediaUpdateInfoDtoSchema>

export const ParentalRatingSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    Value: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Gets or sets the value.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Name', 'Value'].includes(key)),
    ),
  )
  .annotate({ description: 'Class ParentalRating.' })
  .annotate({ identifier: 'ParentalRating' })

export type ParentalRating = Schema.Schema.Type<typeof ParentalRatingSchema>

export const MetadataEditorInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    ContentType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ContentTypeOptions: Schema.optionalKey(Schema.NullOr(Schema.Array(NameValuePairSchema))),
    Countries: Schema.optionalKey(Schema.NullOr(Schema.Array(CountryInfoSchema))),
    Cultures: Schema.optionalKey(Schema.NullOr(Schema.Array(CultureDtoSchema))),
    ExternalIdInfos: Schema.optionalKey(Schema.NullOr(Schema.Array(ExternalIdInfoSchema))),
    ParentalRatingOptions: Schema.optionalKey(Schema.NullOr(Schema.Array(ParentalRatingSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ContentType',
          'ContentTypeOptions',
          'Countries',
          'Cultures',
          'ExternalIdInfos',
          'ParentalRatingOptions',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MetadataEditorInfo' })

export type MetadataEditorInfo = Schema.Schema.Type<typeof MetadataEditorInfoSchema>

export const MetadataOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    DisabledImageFetchers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    DisabledMetadataFetchers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    DisabledMetadataSavers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    ImageFetcherOrder: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    ItemType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    LocalMetadataReaderOrder: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    MetadataFetcherOrder: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'DisabledImageFetchers',
          'DisabledMetadataFetchers',
          'DisabledMetadataSavers',
          'ImageFetcherOrder',
          'ItemType',
          'LocalMetadataReaderOrder',
          'MetadataFetcherOrder',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class MetadataOptions.' })
  .annotate({ identifier: 'MetadataOptions' })

export type MetadataOptions = Schema.Schema.Type<typeof MetadataOptionsSchema>

export const MetadataRefreshModeSchema = Schema.Literals([
  'None',
  'ValidationOnly',
  'Default',
  'FullRefresh',
]).annotate({ identifier: 'MetadataRefreshMode' })

export type MetadataRefreshMode = Schema.Schema.Type<typeof MetadataRefreshModeSchema>

export const MovePlaylistItemRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    NewIndex: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the new position.',
      }),
    ),
    PlaylistItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the playlist identifier of the item.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['NewIndex', 'PlaylistItemId'].includes(key)),
    ),
  )
  .annotate({ description: 'Class MovePlaylistItemRequestDto.' })
  .annotate({ identifier: 'MovePlaylistItemRequestDto' })

export type MovePlaylistItemRequestDto = Schema.Schema.Type<typeof MovePlaylistItemRequestDtoSchema>

export const MovieInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    IsAutomated: Schema.optionalKey(Schema.Boolean),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    ParentIndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    PremiereDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'IndexNumber',
          'IsAutomated',
          'MetadataCountryCode',
          'MetadataLanguage',
          'Name',
          'ParentIndexNumber',
          'Path',
          'PremiereDate',
          'ProviderIds',
          'Year',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MovieInfo' })

export type MovieInfo = Schema.Schema.Type<typeof MovieInfoSchema>

export const MovieInfoRemoteSearchQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    IncludeDisabledProviders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    SearchInfo: Schema.optionalKey(MovieInfoSchema),
    SearchProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Will only search within the given provider when set.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['IncludeDisabledProviders', 'ItemId', 'SearchInfo', 'SearchProviderName'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MovieInfoRemoteSearchQuery' })

export type MovieInfoRemoteSearchQuery = Schema.Schema.Type<typeof MovieInfoRemoteSearchQuerySchema>

export const MusicVideoInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Artists: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    IsAutomated: Schema.optionalKey(Schema.Boolean),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    ParentIndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    PremiereDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Artists',
          'IndexNumber',
          'IsAutomated',
          'MetadataCountryCode',
          'MetadataLanguage',
          'Name',
          'ParentIndexNumber',
          'Path',
          'PremiereDate',
          'ProviderIds',
          'Year',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MusicVideoInfo' })

export type MusicVideoInfo = Schema.Schema.Type<typeof MusicVideoInfoSchema>

export const MusicVideoInfoRemoteSearchQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    IncludeDisabledProviders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    SearchInfo: Schema.optionalKey(MusicVideoInfoSchema),
    SearchProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Will only search within the given provider when set.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['IncludeDisabledProviders', 'ItemId', 'SearchInfo', 'SearchProviderName'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MusicVideoInfoRemoteSearchQuery' })

export type MusicVideoInfoRemoteSearchQuery = Schema.Schema.Type<
  typeof MusicVideoInfoRemoteSearchQuerySchema
>

export const NewGroupRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    GroupName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the group name.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['GroupName'].includes(key))),
  )
  .annotate({ description: 'Class NewGroupRequestDto.' })
  .annotate({ identifier: 'NewGroupRequestDto' })

export type NewGroupRequestDto = Schema.Schema.Type<typeof NewGroupRequestDtoSchema>

export const NextItemRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    PlaylistItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the playing item identifier.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['PlaylistItemId'].includes(key)),
    ),
  )
  .annotate({ description: 'Class NextItemRequestDto.' })
  .annotate({ identifier: 'NextItemRequestDto' })

export type NextItemRequestDto = Schema.Schema.Type<typeof NextItemRequestDtoSchema>

export const NotificationLevelSchema = Schema.Literals(['Normal', 'Warning', 'Error']).annotate({
  identifier: 'NotificationLevel',
})

export type NotificationLevel = Schema.Schema.Type<typeof NotificationLevelSchema>

export const NotificationDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the notification date.' }),
    ),
    Description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "Gets or sets the notification's description. Defaults to an empty string.",
      }),
    ),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the notification ID. Defaults to an empty string.',
      }),
    ),
    IsRead: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether the notification has been read. Defaults to false.',
      }),
    ),
    Level: Schema.optionalKey(NotificationLevelSchema),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "Gets or sets the notification's name. Defaults to an empty string.",
      }),
    ),
    Url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "Gets or sets the notification's URL. Defaults to an empty string.",
      }),
    ),
    UserId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "Gets or sets the notification's user ID. Defaults to an empty string.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Date', 'Description', 'Id', 'IsRead', 'Level', 'Name', 'Url', 'UserId'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The notification DTO.' })
  .annotate({ identifier: 'NotificationDto' })

export type NotificationDto = Schema.Schema.Type<typeof NotificationDtoSchema>

export const NotificationResultDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Notifications: Schema.optionalKey(
      Schema.NullOr(Schema.Array(NotificationDtoSchema)).annotate({
        description: 'Gets or sets the current page of notifications.',
      }),
    ),
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the total number of notifications.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Notifications', 'TotalRecordCount'].includes(key)),
    ),
  )
  .annotate({ description: 'A list of notifications with the total record count for pagination.' })
  .annotate({ identifier: 'NotificationResultDto' })

export type NotificationResultDto = Schema.Schema.Type<typeof NotificationResultDtoSchema>

export const NotificationTypeInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Category: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Enabled: Schema.optionalKey(Schema.Boolean),
    IsBasedOnUserEvent: Schema.optionalKey(Schema.Boolean),
    Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Category', 'Enabled', 'IsBasedOnUserEvent', 'Name', 'Type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'NotificationTypeInfo' })

export type NotificationTypeInfo = Schema.Schema.Type<typeof NotificationTypeInfoSchema>

export const NotificationsSummaryDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    MaxUnreadNotificationLevel: Schema.optionalKey(NotificationLevelSchema),
    UnreadCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the number of unread notifications.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['MaxUnreadNotificationLevel', 'UnreadCount'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The notification summary DTO.' })
  .annotate({ identifier: 'NotificationsSummaryDto' })

export type NotificationsSummaryDto = Schema.Schema.Type<typeof NotificationsSummaryDtoSchema>

export const ObjectGroupUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(Schema.Unknown).annotate({
        description: 'Gets the update data.',
        readOnly: true,
      }),
    ),
    GroupId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets the group identifier.',
        readOnly: true,
      }),
    ),
    Type: Schema.optionalKey(GroupUpdateTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'GroupId', 'Type'].includes(key)),
    ),
  )
  .annotate({ description: 'Class GroupUpdate.' })
  .annotate({ identifier: 'ObjectGroupUpdate' })

export type ObjectGroupUpdate = Schema.Schema.Type<typeof ObjectGroupUpdateSchema>

export const OpenLiveStreamDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    AudioStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the audio stream index.',
      }),
    ),
    DeviceProfile: Schema.optionalKey(DeviceProfileSchema),
    DirectPlayProtocols: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MediaProtocolSchema)).annotate({
        description: 'Gets or sets the device play protocols.',
      }),
    ),
    EnableDirectPlay: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether to enable direct play.',
      }),
    ),
    EnableDirectStream: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether to enale direct stream.',
      }),
    ),
    ItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the item id.',
      }),
    ),
    MaxAudioChannels: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the max audio channels.',
      }),
    ),
    MaxStreamingBitrate: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the max streaming bitrate.',
      }),
    ),
    OpenToken: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the open token.' }),
    ),
    PlaySessionId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the play session id.' }),
    ),
    StartTimeTicks: Schema.optionalKey(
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
      ).annotate({ description: 'Gets or sets the start time in ticks.' }),
    ),
    SubtitleStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the subtitle stream index.',
      }),
    ),
    UserId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the user id.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AudioStreamIndex',
          'DeviceProfile',
          'DirectPlayProtocols',
          'EnableDirectPlay',
          'EnableDirectStream',
          'ItemId',
          'MaxAudioChannels',
          'MaxStreamingBitrate',
          'OpenToken',
          'PlaySessionId',
          'StartTimeTicks',
          'SubtitleStreamIndex',
          'UserId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Open live stream dto.' })
  .annotate({ identifier: 'OpenLiveStreamDto' })

export type OpenLiveStreamDto = Schema.Schema.Type<typeof OpenLiveStreamDtoSchema>

export const VersionInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    VersionNumber: Schema.optionalKey(VersionSchema),
    changelog: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the changelog for this version.',
      }),
    ),
    checksum: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets a checksum for the binary.',
      }),
    ),
    repositoryName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the repository name.' }),
    ),
    repositoryUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the repository url.' }),
    ),
    sourceUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the source URL.' }),
    ),
    targetAbi: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the ABI that this version was built against.',
      }),
    ),
    timestamp: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets a timestamp of when the binary was built.',
      }),
    ),
    version: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the version.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'VersionNumber',
          'changelog',
          'checksum',
          'repositoryName',
          'repositoryUrl',
          'sourceUrl',
          'targetAbi',
          'timestamp',
          'version',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Defines the MediaBrowser.Model.Updates.VersionInfo class.' })
  .annotate({ identifier: 'VersionInfo' })

export type VersionInfo = Schema.Schema.Type<typeof VersionInfoSchema>

export const PackageInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the category.' }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Gets or sets a long description of the plugin containing features or helpful explanations.',
      }),
    ),
    guid: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Gets or sets the guid of the assembly associated with this plugin.\r\nThis is used to identify the proper item for automatic updates.',
      }),
    ),
    imageUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the image url for the package.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    overview: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets a short overview of what the plugin does.',
      }),
    ),
    owner: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the owner.' }),
    ),
    versions: Schema.optionalKey(
      Schema.NullOr(Schema.Array(VersionInfoSchema)).annotate({
        description: 'Gets or sets the versions.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'category',
          'description',
          'guid',
          'imageUrl',
          'name',
          'overview',
          'owner',
          'versions',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class PackageInfo.' })
  .annotate({ identifier: 'PackageInfo' })

export type PackageInfo = Schema.Schema.Type<typeof PackageInfoSchema>

export const PathSubstitutionSchema = Schema.StructWithRest(
  Schema.Struct({
    From: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the value to substitute.',
      }),
    ),
    To: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the value to substitution with.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['From', 'To'].includes(key))),
  )
  .annotate({ description: 'Defines the MediaBrowser.Model.Configuration.PathSubstitution.' })
  .annotate({ identifier: 'PathSubstitution' })

export type PathSubstitution = Schema.Schema.Type<typeof PathSubstitutionSchema>

export const PersonLookupInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    IsAutomated: Schema.optionalKey(Schema.Boolean),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    ParentIndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    PremiereDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'IndexNumber',
          'IsAutomated',
          'MetadataCountryCode',
          'MetadataLanguage',
          'Name',
          'ParentIndexNumber',
          'Path',
          'PremiereDate',
          'ProviderIds',
          'Year',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PersonLookupInfo' })

export type PersonLookupInfo = Schema.Schema.Type<typeof PersonLookupInfoSchema>

export const PersonLookupInfoRemoteSearchQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    IncludeDisabledProviders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    SearchInfo: Schema.optionalKey(PersonLookupInfoSchema),
    SearchProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Will only search within the given provider when set.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['IncludeDisabledProviders', 'ItemId', 'SearchInfo', 'SearchProviderName'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PersonLookupInfoRemoteSearchQuery' })

export type PersonLookupInfoRemoteSearchQuery = Schema.Schema.Type<
  typeof PersonLookupInfoRemoteSearchQuerySchema
>

export const PinRedeemResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Success: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Users.PinRedeemResult is success.',
      }),
    ),
    UsersReset: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the users reset.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Success', 'UsersReset'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PinRedeemResult' })

export type PinRedeemResult = Schema.Schema.Type<typeof PinRedeemResultSchema>

export const PingRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Ping: Schema.optionalKey(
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
        .annotate({ description: 'Gets or sets the ping time.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Ping'].includes(key))))
  .annotate({ description: 'Class PingRequestDto.' })
  .annotate({ identifier: 'PingRequestDto' })

export type PingRequestDto = Schema.Schema.Type<typeof PingRequestDtoSchema>

export const PlayCommandSchema = Schema.Literals([
  'PlayNow',
  'PlayNext',
  'PlayLast',
  'PlayInstantMix',
  'PlayShuffle',
])
  .annotate({ description: 'Enum PlayCommand.' })
  .annotate({ identifier: 'PlayCommand' })

export type PlayCommand = Schema.Schema.Type<typeof PlayCommandSchema>

export const PlayRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    AudioStreamIndex: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    ControllingUserId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the controlling user identifier.',
      }),
    ),
    ItemIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
        description: 'Gets or sets the item ids.',
      }),
    ),
    MediaSourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    PlayCommand: Schema.optionalKey(PlayCommandSchema),
    StartIndex: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    StartPositionTicks: Schema.optionalKey(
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
      ).annotate({
        description:
          'Gets or sets the start position ticks that the first item should be played at.',
      }),
    ),
    SubtitleStreamIndex: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AudioStreamIndex',
          'ControllingUserId',
          'ItemIds',
          'MediaSourceId',
          'PlayCommand',
          'StartIndex',
          'StartPositionTicks',
          'SubtitleStreamIndex',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class PlayRequest.' })
  .annotate({ identifier: 'PlayRequest' })

export type PlayRequest = Schema.Schema.Type<typeof PlayRequestSchema>

export const PlayRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    PlayingItemPosition: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the position of the playing item in the queue.',
      }),
    ),
    PlayingQueue: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
        description: 'Gets or sets the playing queue.',
      }),
    ),
    StartPositionTicks: Schema.optionalKey(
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
        .annotate({ description: 'Gets or sets the start position ticks.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['PlayingItemPosition', 'PlayingQueue', 'StartPositionTicks'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class PlayRequestDto.' })
  .annotate({ identifier: 'PlayRequestDto' })

export type PlayRequestDto = Schema.Schema.Type<typeof PlayRequestDtoSchema>

export const PlaybackErrorCodeSchema = Schema.Literals([
  'NotAllowed',
  'NoCompatibleStream',
  'RateLimitExceeded',
]).annotate({ identifier: 'PlaybackErrorCode' })

export type PlaybackErrorCode = Schema.Schema.Type<typeof PlaybackErrorCodeSchema>

export const PlaybackInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    AllowAudioStreamCopy: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether to allow audio stream copy.',
      }),
    ),
    AllowVideoStreamCopy: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether to enable video stream copy.',
      }),
    ),
    AudioStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the audio stream index.',
      }),
    ),
    AutoOpenLiveStream: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether to auto open the live stream.',
      }),
    ),
    DeviceProfile: Schema.optionalKey(DeviceProfileSchema),
    EnableDirectPlay: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether to enable direct play.',
      }),
    ),
    EnableDirectStream: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether to enable direct stream.',
      }),
    ),
    EnableTranscoding: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether to enable transcoding.',
      }),
    ),
    LiveStreamId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the live stream id.' }),
    ),
    MaxAudioChannels: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the max audio channels.',
      }),
    ),
    MaxStreamingBitrate: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the max streaming bitrate.',
      }),
    ),
    MediaSourceId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the media source id.' }),
    ),
    StartTimeTicks: Schema.optionalKey(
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
      ).annotate({ description: 'Gets or sets the start time in ticks.' }),
    ),
    SubtitleStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the subtitle stream index.',
      }),
    ),
    UserId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the playback userId.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AllowAudioStreamCopy',
          'AllowVideoStreamCopy',
          'AudioStreamIndex',
          'AutoOpenLiveStream',
          'DeviceProfile',
          'EnableDirectPlay',
          'EnableDirectStream',
          'EnableTranscoding',
          'LiveStreamId',
          'MaxAudioChannels',
          'MaxStreamingBitrate',
          'MediaSourceId',
          'StartTimeTicks',
          'SubtitleStreamIndex',
          'UserId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Plabyback info dto.' })
  .annotate({ identifier: 'PlaybackInfoDto' })

export type PlaybackInfoDto = Schema.Schema.Type<typeof PlaybackInfoDtoSchema>

export const PlaybackInfoResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    ErrorCode: Schema.optionalKey(PlaybackErrorCodeSchema),
    MediaSources: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MediaSourceInfoSchema)).annotate({
        description: 'Gets or sets the media sources.',
      }),
    ),
    PlaySessionId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the play session identifier.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['ErrorCode', 'MediaSources', 'PlaySessionId'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class PlaybackInfoResponse.' })
  .annotate({ identifier: 'PlaybackInfoResponse' })

export type PlaybackInfoResponse = Schema.Schema.Type<typeof PlaybackInfoResponseSchema>

export const PlaybackProgressInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    AspectRatio: Schema.optionalKey(Schema.NullOr(Schema.String)),
    AudioStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the index of the audio stream.',
      }),
    ),
    Brightness: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    CanSeek: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance can seek.',
      }),
    ),
    IsMuted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is muted.',
      }),
    ),
    IsPaused: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is paused.',
      }),
    ),
    Item: Schema.optionalKey(BaseItemDtoSchema),
    ItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the item identifier.',
      }),
    ),
    LiveStreamId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the live stream identifier.',
      }),
    ),
    MediaSourceId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the media version identifier.',
      }),
    ),
    NowPlayingQueue: Schema.optionalKey(Schema.NullOr(Schema.Array(QueueItemSchema))),
    PlayMethod: Schema.optionalKey(PlayMethodSchema),
    PlaySessionId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the play session identifier.',
      }),
    ),
    PlaybackStartTimeTicks: Schema.optionalKey(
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
    PlaylistItemId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    PositionTicks: Schema.optionalKey(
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
      ).annotate({ description: 'Gets or sets the position ticks.' }),
    ),
    RepeatMode: Schema.optionalKey(RepeatModeSchema),
    SessionId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the session id.' }),
    ),
    SubtitleStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the index of the subtitle stream.',
      }),
    ),
    VolumeLevel: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the volume level.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AspectRatio',
          'AudioStreamIndex',
          'Brightness',
          'CanSeek',
          'IsMuted',
          'IsPaused',
          'Item',
          'ItemId',
          'LiveStreamId',
          'MediaSourceId',
          'NowPlayingQueue',
          'PlayMethod',
          'PlaySessionId',
          'PlaybackStartTimeTicks',
          'PlaylistItemId',
          'PositionTicks',
          'RepeatMode',
          'SessionId',
          'SubtitleStreamIndex',
          'VolumeLevel',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class PlaybackProgressInfo.' })
  .annotate({ identifier: 'PlaybackProgressInfo' })

export type PlaybackProgressInfo = Schema.Schema.Type<typeof PlaybackProgressInfoSchema>

export const PlaybackStartInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    AspectRatio: Schema.optionalKey(Schema.NullOr(Schema.String)),
    AudioStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the index of the audio stream.',
      }),
    ),
    Brightness: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    CanSeek: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance can seek.',
      }),
    ),
    IsMuted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is muted.',
      }),
    ),
    IsPaused: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is paused.',
      }),
    ),
    Item: Schema.optionalKey(BaseItemDtoSchema),
    ItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the item identifier.',
      }),
    ),
    LiveStreamId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the live stream identifier.',
      }),
    ),
    MediaSourceId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the media version identifier.',
      }),
    ),
    NowPlayingQueue: Schema.optionalKey(Schema.NullOr(Schema.Array(QueueItemSchema))),
    PlayMethod: Schema.optionalKey(PlayMethodSchema),
    PlaySessionId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the play session identifier.',
      }),
    ),
    PlaybackStartTimeTicks: Schema.optionalKey(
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
    PlaylistItemId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    PositionTicks: Schema.optionalKey(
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
      ).annotate({ description: 'Gets or sets the position ticks.' }),
    ),
    RepeatMode: Schema.optionalKey(RepeatModeSchema),
    SessionId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the session id.' }),
    ),
    SubtitleStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the index of the subtitle stream.',
      }),
    ),
    VolumeLevel: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the volume level.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AspectRatio',
          'AudioStreamIndex',
          'Brightness',
          'CanSeek',
          'IsMuted',
          'IsPaused',
          'Item',
          'ItemId',
          'LiveStreamId',
          'MediaSourceId',
          'NowPlayingQueue',
          'PlayMethod',
          'PlaySessionId',
          'PlaybackStartTimeTicks',
          'PlaylistItemId',
          'PositionTicks',
          'RepeatMode',
          'SessionId',
          'SubtitleStreamIndex',
          'VolumeLevel',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class PlaybackStartInfo.' })
  .annotate({ identifier: 'PlaybackStartInfo' })

export type PlaybackStartInfo = Schema.Schema.Type<typeof PlaybackStartInfoSchema>

export const PlaybackStopInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Failed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Session.PlaybackStopInfo is failed.',
      }),
    ),
    Item: Schema.optionalKey(BaseItemDtoSchema),
    ItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the item identifier.',
      }),
    ),
    LiveStreamId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the live stream identifier.',
      }),
    ),
    MediaSourceId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the media version identifier.',
      }),
    ),
    NextMediaType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    NowPlayingQueue: Schema.optionalKey(Schema.NullOr(Schema.Array(QueueItemSchema))),
    PlaySessionId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the play session identifier.',
      }),
    ),
    PlaylistItemId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    PositionTicks: Schema.optionalKey(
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
      ).annotate({ description: 'Gets or sets the position ticks.' }),
    ),
    SessionId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the session id.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Failed',
          'Item',
          'ItemId',
          'LiveStreamId',
          'MediaSourceId',
          'NextMediaType',
          'NowPlayingQueue',
          'PlaySessionId',
          'PlaylistItemId',
          'PositionTicks',
          'SessionId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class PlaybackStopInfo.' })
  .annotate({ identifier: 'PlaybackStopInfo' })

export type PlaybackStopInfo = Schema.Schema.Type<typeof PlaybackStopInfoSchema>

export const PlaylistCreationResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Id'].includes(key))))
  .annotate({ identifier: 'PlaylistCreationResult' })

export type PlaylistCreationResult = Schema.Schema.Type<typeof PlaylistCreationResultSchema>

export const PlaystateCommandSchema = Schema.Literals([
  'Stop',
  'Pause',
  'Unpause',
  'NextTrack',
  'PreviousTrack',
  'Seek',
  'Rewind',
  'FastForward',
  'PlayPause',
])
  .annotate({ description: 'Enum PlaystateCommand.' })
  .annotate({ identifier: 'PlaystateCommand' })

export type PlaystateCommand = Schema.Schema.Type<typeof PlaystateCommandSchema>

export const PlaystateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    Command: Schema.optionalKey(PlaystateCommandSchema),
    ControllingUserId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the controlling user identifier.',
      }),
    ),
    SeekPositionTicks: Schema.optionalKey(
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
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Command', 'ControllingUserId', 'SeekPositionTicks'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PlaystateRequest' })

export type PlaystateRequest = Schema.Schema.Type<typeof PlaystateRequestSchema>

export const PluginStatusSchema = Schema.Literals([
  'Active',
  'Restart',
  'Deleted',
  'Superceded',
  'Malfunctioned',
  'NotSupported',
  'Disabled',
])
  .annotate({ description: 'Plugin load status.' })
  .annotate({ identifier: 'PluginStatus' })

export type PluginStatus = Schema.Schema.Type<typeof PluginStatusSchema>

export const PluginInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    CanUninstall: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether the plugin can be uninstalled.',
      }),
    ),
    ConfigurationFileName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the configuration file.',
      }),
    ),
    Description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the description.' }),
    ),
    HasImage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this plugin has a valid image.',
      }),
    ),
    Id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the unique id.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    Status: Schema.optionalKey(PluginStatusSchema),
    Version: Schema.optionalKey(VersionSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'CanUninstall',
          'ConfigurationFileName',
          'Description',
          'HasImage',
          'Id',
          'Name',
          'Status',
          'Version',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'This is a serializable stub class that is used by the api to provide information about installed plugins.',
  })
  .annotate({ identifier: 'PluginInfo' })

export type PluginInfo = Schema.Schema.Type<typeof PluginInfoSchema>

export const PluginSecurityInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    IsMbSupporter: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether is mb supporter.',
      }),
    ),
    SupporterKey: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the supporter key.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['IsMbSupporter', 'SupporterKey'].includes(key)),
    ),
  )
  .annotate({ description: 'Plugin security info.' })
  .annotate({ identifier: 'PluginSecurityInfo' })

export type PluginSecurityInfo = Schema.Schema.Type<typeof PluginSecurityInfoSchema>

export const PreviousItemRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    PlaylistItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the playing item identifier.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['PlaylistItemId'].includes(key)),
    ),
  )
  .annotate({ description: 'Class PreviousItemRequestDto.' })
  .annotate({ identifier: 'PreviousItemRequestDto' })

export type PreviousItemRequestDto = Schema.Schema.Type<typeof PreviousItemRequestDtoSchema>

export const ProblemDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    detail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    instance: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({ identifier: 'ProblemDetails' })

export type ProblemDetails = Schema.Schema.Type<typeof ProblemDetailsSchema>

export const PublicSystemInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the id.' }),
    ),
    LocalAddress: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the local address.' }),
    ),
    OperatingSystem: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the operating system.' }),
    ),
    ProductName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the product name. This is the AssemblyProduct name.',
      }),
    ),
    ServerName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the server.',
      }),
    ),
    StartupWizardCompleted: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether the startup wizard is completed.',
      }),
    ),
    Version: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the server version.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Id',
          'LocalAddress',
          'OperatingSystem',
          'ProductName',
          'ServerName',
          'StartupWizardCompleted',
          'Version',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PublicSystemInfo' })

export type PublicSystemInfo = Schema.Schema.Type<typeof PublicSystemInfoSchema>

export const QueryFiltersSchema = Schema.StructWithRest(
  Schema.Struct({
    Genres: Schema.optionalKey(Schema.NullOr(Schema.Array(NameGuidPairSchema))),
    Tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Genres', 'Tags'].includes(key)),
    ),
  )
  .annotate({ identifier: 'QueryFilters' })

export type QueryFilters = Schema.Schema.Type<typeof QueryFiltersSchema>

export const QueryFiltersLegacySchema = Schema.StructWithRest(
  Schema.Struct({
    Genres: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    OfficialRatings: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    Tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    Years: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Genres', 'OfficialRatings', 'Tags', 'Years'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'QueryFiltersLegacy' })

export type QueryFiltersLegacy = Schema.Schema.Type<typeof QueryFiltersLegacySchema>

export const QueueRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    ItemIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
        description: 'Gets or sets the items to enqueue.',
      }),
    ),
    Mode: Schema.optionalKey(GroupQueueModeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['ItemIds', 'Mode'].includes(key)),
    ),
  )
  .annotate({ description: 'Class QueueRequestDto.' })
  .annotate({ identifier: 'QueueRequestDto' })

export type QueueRequestDto = Schema.Schema.Type<typeof QueueRequestDtoSchema>

export const QuickConnectDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Token: Schema.String.annotate({ description: 'Gets or sets the quick connect token.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Token'].includes(key))))
  .annotate({ description: 'The quick connect request body.' })
  .annotate({ identifier: 'QuickConnectDto' })

export type QuickConnectDto = Schema.Schema.Type<typeof QuickConnectDtoSchema>

export const QuickConnectResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Authenticated: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets a value indicating whether this request is authorized.',
        readOnly: true,
      }),
    ),
    Authentication: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the private access token.',
      }),
    ),
    Code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Gets or sets the user facing code used so the user can quickly differentiate this request from others.',
      }),
    ),
    DateAdded: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the DateTime that this request was created.' }),
    ),
    Error: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets an error message.' }),
    ),
    Secret: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Gets or sets the secret value used to uniquely identify this request. Can be used to retrieve authentication information.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Authenticated', 'Authentication', 'Code', 'DateAdded', 'Error', 'Secret'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Stores the result of an incoming quick connect request.' })
  .annotate({ identifier: 'QuickConnectResult' })

export type QuickConnectResult = Schema.Schema.Type<typeof QuickConnectResultSchema>

export const QuickConnectStateSchema = Schema.Literals(['Unavailable', 'Available', 'Active'])
  .annotate({ description: 'Quick connect state.' })
  .annotate({ identifier: 'QuickConnectState' })

export type QuickConnectState = Schema.Schema.Type<typeof QuickConnectStateSchema>

export const RatingTypeSchema = Schema.Literals(['Score', 'Likes']).annotate({
  identifier: 'RatingType',
})

export type RatingType = Schema.Schema.Type<typeof RatingTypeSchema>

export const ReadyRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    IsPlaying: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether the client playback is unpaused.',
      }),
    ),
    PlaylistItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the playlist item identifier of the playing item.',
      }),
    ),
    PositionTicks: Schema.optionalKey(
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
        .annotate({ description: 'Gets or sets the position ticks.' }),
    ),
    When: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets when the request has been made by the client.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['IsPlaying', 'PlaylistItemId', 'PositionTicks', 'When'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class ReadyRequest.' })
  .annotate({ identifier: 'ReadyRequestDto' })

export type ReadyRequestDto = Schema.Schema.Type<typeof ReadyRequestDtoSchema>

export const RecommendationTypeSchema = Schema.Literals([
  'SimilarToRecentlyPlayed',
  'SimilarToLikedItem',
  'HasDirectorFromRecentlyPlayed',
  'HasActorFromRecentlyPlayed',
  'HasLikedDirector',
  'HasLikedActor',
]).annotate({ identifier: 'RecommendationType' })

export type RecommendationType = Schema.Schema.Type<typeof RecommendationTypeSchema>

export const RecommendationDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    BaselineItemName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    CategoryId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    Items: Schema.optionalKey(Schema.NullOr(Schema.Array(BaseItemDtoSchema))),
    RecommendationType: Schema.optionalKey(RecommendationTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['BaselineItemName', 'CategoryId', 'Items', 'RecommendationType'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RecommendationDto' })

export type RecommendationDto = Schema.Schema.Type<typeof RecommendationDtoSchema>

export const RecordingStatusSchema = Schema.Literals([
  'New',
  'InProgress',
  'Completed',
  'Cancelled',
  'ConflictedOk',
  'ConflictedNotOk',
  'Error',
]).annotate({ identifier: 'RecordingStatus' })

export type RecordingStatus = Schema.Schema.Type<typeof RecordingStatusSchema>

export const RemoteImageInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    CommunityRating: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ description: 'Gets or sets the community rating.' }),
    ),
    Height: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the height.',
      }),
    ),
    Language: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the language.' }),
    ),
    ProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the provider.',
      }),
    ),
    RatingType: Schema.optionalKey(RatingTypeSchema),
    ThumbnailUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets a url used for previewing a smaller version.',
      }),
    ),
    Type: Schema.optionalKey(ImageTypeSchema),
    Url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the URL.' }),
    ),
    VoteCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the vote count.',
      }),
    ),
    Width: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the width.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'CommunityRating',
          'Height',
          'Language',
          'ProviderName',
          'RatingType',
          'ThumbnailUrl',
          'Type',
          'Url',
          'VoteCount',
          'Width',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class RemoteImageInfo.' })
  .annotate({ identifier: 'RemoteImageInfo' })

export type RemoteImageInfo = Schema.Schema.Type<typeof RemoteImageInfoSchema>

export const RemoteImageResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Images: Schema.optionalKey(
      Schema.NullOr(Schema.Array(RemoteImageInfoSchema)).annotate({
        description: 'Gets or sets the images.',
      }),
    ),
    Providers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the providers.',
      }),
    ),
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the total record count.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Images', 'Providers', 'TotalRecordCount'].includes(key)),
    ),
  )
  .annotate({ description: 'Class RemoteImageResult.' })
  .annotate({ identifier: 'RemoteImageResult' })

export type RemoteImageResult = Schema.Schema.Type<typeof RemoteImageResultSchema>

type RemoteSearchResultType = {
  AlbumArtist?: RemoteSearchResultType
  Artists?: readonly RemoteSearchResultType[] | null
  ImageUrl?: string | null
  IndexNumber?: number | null
  IndexNumberEnd?: number | null
  Name?: string | null
  Overview?: string | null
  ParentIndexNumber?: number | null
  PremiereDate?: string | null
  ProductionYear?: number | null
  ProviderIds?: { [key: string]: string } | null
  SearchProviderName?: string | null
}

export const RemoteSearchResultSchema: Schema.Codec<RemoteSearchResultType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      AlbumArtist: Schema.optionalKey(Schema.suspend(() => RemoteSearchResultSchema)),
      Artists: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => RemoteSearchResultSchema))),
      ),
      ImageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
      IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
      IndexNumberEnd: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
      Name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
      ),
      Overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
      ParentIndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
      PremiereDate: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      ProductionYear: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
          description: 'Gets or sets the year.',
        }),
      ),
      ProviderIds: Schema.optionalKey(
        Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
          description: 'Gets or sets the provider ids.',
        }),
      ),
      SearchProviderName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'AlbumArtist',
            'Artists',
            'ImageUrl',
            'IndexNumber',
            'IndexNumberEnd',
            'Name',
            'Overview',
            'ParentIndexNumber',
            'PremiereDate',
            'ProductionYear',
            'ProviderIds',
            'SearchProviderName',
          ].includes(key),
        ),
      ),
    )
    .annotate({ identifier: 'RemoteSearchResult' })

export type RemoteSearchResult = Schema.Schema.Type<typeof RemoteSearchResultSchema>

export const RemoteSubtitleInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Author: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
    CommunityRating: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    ),
    DateCreated: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    DownloadCount: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    Format: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    IsHashMatch: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ProviderName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ThreeLetterISOLanguageName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Author',
          'Comment',
          'CommunityRating',
          'DateCreated',
          'DownloadCount',
          'Format',
          'Id',
          'IsHashMatch',
          'Name',
          'ProviderName',
          'ThreeLetterISOLanguageName',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RemoteSubtitleInfo' })

export type RemoteSubtitleInfo = Schema.Schema.Type<typeof RemoteSubtitleInfoSchema>

export const RemoveFromPlaylistRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    PlaylistItemIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
        description: 'Gets or sets the playlist identifiers ot the items.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['PlaylistItemIds'].includes(key)),
    ),
  )
  .annotate({ description: 'Class RemoveFromPlaylistRequestDto.' })
  .annotate({ identifier: 'RemoveFromPlaylistRequestDto' })

export type RemoveFromPlaylistRequestDto = Schema.Schema.Type<
  typeof RemoveFromPlaylistRequestDtoSchema
>

export const RepositoryInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether the repository is enabled.',
      }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    Url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the URL.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Enabled', 'Name', 'Url'].includes(key)),
    ),
  )
  .annotate({ description: 'Class RepositoryInfo.' })
  .annotate({ identifier: 'RepositoryInfo' })

export type RepositoryInfo = Schema.Schema.Type<typeof RepositoryInfoSchema>

export const SearchHintSchema = Schema.StructWithRest(
  Schema.Struct({
    Album: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the album.' }),
    ),
    AlbumArtist: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the album artist.' }),
    ),
    AlbumId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    Artists: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the artists.',
      }),
    ),
    BackdropImageItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the backdrop image item identifier.',
      }),
    ),
    BackdropImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the backdrop image tag.',
      }),
    ),
    ChannelId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the channel identifier.',
      }),
    ),
    ChannelName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the channel.',
      }),
    ),
    EndDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    EpisodeCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the episode count.',
      }),
    ),
    Id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    IndexNumber: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the index number.',
      }),
    ),
    IsFolder: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    ItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the item id.' }),
    ),
    MatchedTerm: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the matched term.' }),
    ),
    MediaType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the type of the media.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    ParentIndexNumber: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the parent index number.',
      }),
    ),
    PrimaryImageAspectRatio: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Gets or sets the primary image aspect ratio.',
      }),
    ),
    PrimaryImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the image tag.' }),
    ),
    ProductionYear: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the production year.',
      }),
    ),
    RunTimeTicks: Schema.optionalKey(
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
      ).annotate({ description: 'Gets or sets the run time ticks.' }),
    ),
    Series: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the series.' }),
    ),
    SongCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the song count.',
      }),
    ),
    StartDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    Status: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ThumbImageItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the thumb image item identifier.',
      }),
    ),
    ThumbImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the thumb image tag.' }),
    ),
    Type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the type.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Album',
          'AlbumArtist',
          'AlbumId',
          'Artists',
          'BackdropImageItemId',
          'BackdropImageTag',
          'ChannelId',
          'ChannelName',
          'EndDate',
          'EpisodeCount',
          'Id',
          'IndexNumber',
          'IsFolder',
          'ItemId',
          'MatchedTerm',
          'MediaType',
          'Name',
          'ParentIndexNumber',
          'PrimaryImageAspectRatio',
          'PrimaryImageTag',
          'ProductionYear',
          'RunTimeTicks',
          'Series',
          'SongCount',
          'StartDate',
          'Status',
          'ThumbImageItemId',
          'ThumbImageTag',
          'Type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class SearchHintResult.' })
  .annotate({ identifier: 'SearchHint' })

export type SearchHint = Schema.Schema.Type<typeof SearchHintSchema>

export const SearchHintResultSchema = Schema.StructWithRest(
  Schema.Struct({
    SearchHints: Schema.optionalKey(
      Schema.NullOr(Schema.Array(SearchHintSchema)).annotate({
        description: 'Gets or sets the search hints.',
      }),
    ),
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the total record count.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['SearchHints', 'TotalRecordCount'].includes(key)),
    ),
  )
  .annotate({ description: 'Class SearchHintResult.' })
  .annotate({ identifier: 'SearchHintResult' })

export type SearchHintResult = Schema.Schema.Type<typeof SearchHintResultSchema>

export const SeekRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    PositionTicks: Schema.optionalKey(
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
        .annotate({ description: 'Gets or sets the position ticks.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['PositionTicks'].includes(key)),
    ),
  )
  .annotate({ description: 'Class SeekRequestDto.' })
  .annotate({ identifier: 'SeekRequestDto' })

export type SeekRequestDto = Schema.Schema.Type<typeof SeekRequestDtoSchema>

export const SendCommandTypeSchema = Schema.Literals(['Unpause', 'Pause', 'Stop', 'Seek'])
  .annotate({ description: 'Enum SendCommandType.' })
  .annotate({ identifier: 'SendCommandType' })

export type SendCommandType = Schema.Schema.Type<typeof SendCommandTypeSchema>

export const SendCommandSchema = Schema.StructWithRest(
  Schema.Struct({
    Command: Schema.optionalKey(SendCommandTypeSchema),
    EmittedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'Gets the UTC time when this command has been emitted.',
        readOnly: true,
      }),
    ),
    GroupId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets the group identifier.',
        readOnly: true,
      }),
    ),
    PlaylistItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets the playlist identifier of the playing item.',
        readOnly: true,
      }),
    ),
    PositionTicks: Schema.optionalKey(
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
      ).annotate({ description: 'Gets the position ticks.', readOnly: true }),
    ),
    When: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the UTC time when to execute the command.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Command', 'EmittedAt', 'GroupId', 'PlaylistItemId', 'PositionTicks', 'When'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'Class SendCommand.' })
  .annotate({ identifier: 'SendCommand' })

export type SendCommand = Schema.Schema.Type<typeof SendCommandSchema>

export const SeriesInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    IsAutomated: Schema.optionalKey(Schema.Boolean),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    ParentIndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    PremiereDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'IndexNumber',
          'IsAutomated',
          'MetadataCountryCode',
          'MetadataLanguage',
          'Name',
          'ParentIndexNumber',
          'Path',
          'PremiereDate',
          'ProviderIds',
          'Year',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SeriesInfo' })

export type SeriesInfo = Schema.Schema.Type<typeof SeriesInfoSchema>

export const SeriesInfoRemoteSearchQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    IncludeDisabledProviders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    SearchInfo: Schema.optionalKey(SeriesInfoSchema),
    SearchProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Will only search within the given provider when set.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['IncludeDisabledProviders', 'ItemId', 'SearchInfo', 'SearchProviderName'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SeriesInfoRemoteSearchQuery' })

export type SeriesInfoRemoteSearchQuery = Schema.Schema.Type<
  typeof SeriesInfoRemoteSearchQuerySchema
>

export const SeriesStatusSchema = Schema.Literals(['Continuing', 'Ended'])
  .annotate({ description: 'Enum SeriesStatus.' })
  .annotate({ identifier: 'SeriesStatus' })

export type SeriesStatus = Schema.Schema.Type<typeof SeriesStatusSchema>

export const SeriesTimerInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    ChannelId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'ChannelId of the recording.' }),
    ),
    ChannelName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'ChannelName of the recording.' }),
    ),
    ChannelPrimaryImageTag: Schema.optionalKey(Schema.NullOr(Schema.String)),
    DayPattern: Schema.optionalKey(DayPatternSchema),
    Days: Schema.optionalKey(
      Schema.NullOr(Schema.Array(DayOfWeekSchema)).annotate({
        description: 'Gets or sets the days.',
      }),
    ),
    EndDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The end date of the recording, in UTC.' }),
    ),
    ExternalChannelId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the external channel identifier.',
      }),
    ),
    ExternalId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the external identifier.',
      }),
    ),
    ExternalProgramId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the external program identifier.',
      }),
    ),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the recording.' }),
    ),
    ImageTags: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'Gets or sets the image tags.',
      }),
    ),
    IsPostPaddingRequired: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether this instance is post padding required.',
      }),
    ),
    IsPrePaddingRequired: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether this instance is pre padding required.',
      }),
    ),
    KeepUntil: Schema.optionalKey(KeepUntilSchema),
    KeepUpTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Name of the recording.' }),
    ),
    Overview: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Description of the recording.' }),
    ),
    ParentBackdropImageTags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the parent backdrop image tags.',
      }),
    ),
    ParentBackdropItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
      }),
    ),
    ParentPrimaryImageItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the parent primary image item identifier.',
      }),
    ),
    ParentPrimaryImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the parent primary image tag.',
      }),
    ),
    ParentThumbImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the parent thumb image tag.',
      }),
    ),
    ParentThumbItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the parent thumb item id.',
      }),
    ),
    PostPaddingSeconds: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the post padding seconds.',
      }),
    ),
    PrePaddingSeconds: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the pre padding seconds.',
      }),
    ),
    Priority: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Gets or sets the priority.' }),
    ),
    ProgramId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the program identifier.',
      }),
    ),
    RecordAnyChannel: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [record any channel].',
      }),
    ),
    RecordAnyTime: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [record any time].',
      }),
    ),
    RecordNewOnly: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [record new only].',
      }),
    ),
    ServerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the server identifier.' }),
    ),
    ServiceName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the service.',
      }),
    ),
    SkipEpisodesInLibrary: Schema.optionalKey(Schema.Boolean),
    StartDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The start date of the recording, in UTC.' }),
    ),
    Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ChannelId',
          'ChannelName',
          'ChannelPrimaryImageTag',
          'DayPattern',
          'Days',
          'EndDate',
          'ExternalChannelId',
          'ExternalId',
          'ExternalProgramId',
          'Id',
          'ImageTags',
          'IsPostPaddingRequired',
          'IsPrePaddingRequired',
          'KeepUntil',
          'KeepUpTo',
          'Name',
          'Overview',
          'ParentBackdropImageTags',
          'ParentBackdropItemId',
          'ParentPrimaryImageItemId',
          'ParentPrimaryImageTag',
          'ParentThumbImageTag',
          'ParentThumbItemId',
          'PostPaddingSeconds',
          'PrePaddingSeconds',
          'Priority',
          'ProgramId',
          'RecordAnyChannel',
          'RecordAnyTime',
          'RecordNewOnly',
          'ServerId',
          'ServiceName',
          'SkipEpisodesInLibrary',
          'StartDate',
          'Type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class SeriesTimerInfoDto.' })
  .annotate({ identifier: 'SeriesTimerInfoDto' })

export type SeriesTimerInfoDto = Schema.Schema.Type<typeof SeriesTimerInfoDtoSchema>

export const SeriesTimerInfoDtoQueryResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Items: Schema.optionalKey(
      Schema.NullOr(Schema.Array(SeriesTimerInfoDtoSchema)).annotate({
        description: 'Gets or sets the items.',
      }),
    ),
    StartIndex: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The index of the first record in Items.',
      }),
    ),
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of records available.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Items', 'StartIndex', 'TotalRecordCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SeriesTimerInfoDtoQueryResult' })

export type SeriesTimerInfoDtoQueryResult = Schema.Schema.Type<
  typeof SeriesTimerInfoDtoQueryResultSchema
>

export const ServerConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    ActivityLogRetentionDays: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the number of days we should retain activity logs.',
      }),
    ),
    AutoDiscovery: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether Autodiscovery is enabled.',
      }),
    ),
    AutoDiscoveryTracing: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether Autodiscovery tracing is enabled.',
      }),
    ),
    BaseUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    CachePath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the cache path.' }),
    ),
    CertificatePassword: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Gets or sets the password required to access the X.509 certificate data in the file specified by MediaBrowser.Model.Configuration.ServerConfiguration.CertificatePath.',
      }),
    ),
    CertificatePath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the filesystem path of an X.509 certificate to use for SSL.',
      }),
    ),
    CodecsUsed: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    ContentTypes: Schema.optionalKey(Schema.NullOr(Schema.Array(NameValuePairSchema))),
    CorsHosts: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the cors hosts.',
      }),
    ),
    DisableLiveTvChannelUserDataName: Schema.optionalKey(Schema.Boolean),
    DisablePluginImages: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether plugin image should be disabled.',
      }),
    ),
    DisplaySpecialsWithinSeasons: Schema.optionalKey(Schema.Boolean),
    EnableCaseSensitiveItemIds: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [enable case sensitive item ids].',
      }),
    ),
    EnableDashboardResponseCaching: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether [enable dashboard response caching].\r\nAllows potential contributors without visual studio to modify production dashboard code and test changes.',
      }),
    ),
    EnableExternalContentInSuggestions: Schema.optionalKey(Schema.Boolean),
    EnableFolderView: Schema.optionalKey(Schema.Boolean),
    EnableGroupingIntoCollections: Schema.optionalKey(Schema.Boolean),
    EnableHttps: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether to use HTTPS.',
      }),
    ),
    EnableIPV4: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether IPV4 capability is enabled.',
      }),
    ),
    EnableIPV6: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether IPV6 capability is enabled.',
      }),
    ),
    EnableMetrics: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether to enable prometheus metrics exporting.',
      }),
    ),
    EnableMultiSocketBinding: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets a value indicating whether multi-socket binding is available.',
        readOnly: true,
      }),
    ),
    EnableNewOmdbSupport: Schema.optionalKey(Schema.Boolean),
    EnableNormalizedItemByNameIds: Schema.optionalKey(Schema.Boolean),
    EnableRemoteAccess: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether access outside of the LAN is permitted.',
      }),
    ),
    EnableSSDPTracing: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether detailed ssdp logs are sent to the console/log.\r\n"Emby.Dlna": "Debug" must be set in logging.default.json for this property to work.',
      }),
    ),
    EnableSimpleArtistDetection: Schema.optionalKey(Schema.Boolean),
    EnableSlowResponseWarning: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether slow server responses should be logged as a warning.',
      }),
    ),
    EnableUPnP: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether to enable automatic port forwarding.',
      }),
    ),
    GatewayMonitorPeriod: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Gets or sets the time (in seconds) between the pings of SSDP gateway monitor.',
      }),
    ),
    HDHomerunPortRange: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the ports that HDHomerun uses.',
      }),
    ),
    HttpServerPortNumber: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the HTTP server port number.',
      }),
    ),
    HttpsPortNumber: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the HTTPS server port number.',
      }),
    ),
    IgnoreVirtualInterfaces: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether address names that match MediaBrowser.Model.Configuration.ServerConfiguration.VirtualInterfaceNames should be Ignore for the purposes of binding.',
      }),
    ),
    ImageExtractionTimeoutMs: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    ImageSavingConvention: Schema.optionalKey(ImageSavingConventionSchema),
    IsPortAuthorized: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is port authorized.',
      }),
    ),
    IsRemoteIPFilterBlacklist: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether <seealso cref="P:MediaBrowser.Model.Configuration.ServerConfiguration.RemoteIPFilter" /> contains a blacklist or a whitelist. Default is a whitelist.',
      }),
    ),
    IsStartupWizardCompleted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is first run.',
      }),
    ),
    KnownProxies: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the known proxies.',
      }),
    ),
    LibraryMetadataRefreshConcurrency: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the how many metadata refreshes can run concurrently.',
      }),
    ),
    LibraryMonitorDelay: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Gets or sets the delay in seconds that we will wait after a file system change to try and discover what has been added/removed\r\nSome delay is necessary with some items because their creation is not atomic.  It involves the creation of several\r\ndifferent directories and files.',
      }),
    ),
    LibraryScanFanoutConcurrency: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the how the library scan fans out.',
      }),
    ),
    LocalNetworkAddresses: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description:
          'Gets or sets the interface addresses which Jellyfin will bind to. If empty, all interfaces will be used.',
      }),
    ),
    LocalNetworkSubnets: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the subnets that are deemed to make up the LAN.',
      }),
    ),
    LogFileRetentionDays: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the number of days we should retain log files.',
      }),
    ),
    MaxAudiobookResume: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Gets or sets the remaining minutes of a book that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
      }),
    ),
    MaxResumePct: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Gets or sets the maximum percentage of an item that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
      }),
    ),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    MetadataNetworkPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    MetadataOptions: Schema.optionalKey(Schema.NullOr(Schema.Array(MetadataOptionsSchema))),
    MetadataPath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata path.' }),
    ),
    MinAudiobookResume: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Gets or sets the minimum minutes of a book that must be played in order for playstate to be updated.',
      }),
    ),
    MinResumeDurationSeconds: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Gets or sets the minimum duration that an item must have in order to be eligible for playstate updates..',
      }),
    ),
    MinResumePct: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Gets or sets the minimum percentage of an item that must be played in order for playstate to be updated.',
      }),
    ),
    PathSubstitutions: Schema.optionalKey(Schema.NullOr(Schema.Array(PathSubstitutionSchema))),
    PluginRepositories: Schema.optionalKey(Schema.NullOr(Schema.Array(RepositoryInfoSchema))),
    PreferredMetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the preferred metadata language.',
      }),
    ),
    PreviousVersion: Schema.optionalKey(VersionSchema),
    PreviousVersionStr: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "Gets or sets the stringified PreviousVersion to be stored/loaded,\r\nbecause System.Version itself isn't xml-serializable.",
      }),
    ),
    PublicHttpsPort: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the public HTTPS port.',
      }),
    ),
    PublicPort: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the public mapped port.',
      }),
    ),
    PublishedServerUriBySubnet: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets PublishedServerUri to advertise for specific subnets.',
      }),
    ),
    QuickConnectAvailable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether quick connect is available for use on this server.',
      }),
    ),
    RemoteClientBitrateLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    RemoteIPFilter: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description:
          'Gets or sets the filter for remote IP connectivity. Used in conjuntion with <seealso cref="P:MediaBrowser.Model.Configuration.ServerConfiguration.IsRemoteIPFilterBlacklist" />.',
      }),
    ),
    RemoveOldPlugins: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether older plugins should automatically be deleted from the plugin folder.',
      }),
    ),
    RequireHttps: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether the server should force connections over HTTPS.',
      }),
    ),
    SSDPTracingFilter: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Gets or sets a value indicating whether an IP address is to be used to filter the detailed ssdp logs that are being sent to the console/log.\r\nIf the setting "Emby.Dlna": "Debug" msut be set in logging.default.json for this property to work.',
      }),
    ),
    SaveMetadataHidden: Schema.optionalKey(Schema.Boolean),
    ServerName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    SkipDeserializationForBasicTypes: Schema.optionalKey(Schema.Boolean),
    SlowResponseThresholdMs: Schema.optionalKey(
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
        .annotate({
          description: 'Gets or sets the threshold for the slow response time warning in ms.',
        }),
    ),
    SortRemoveCharacters: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets characters to be removed from strings to create a sort name.',
      }),
    ),
    SortRemoveWords: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets words to be removed from strings to create a sort name.',
      }),
    ),
    SortReplaceCharacters: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description:
          "Gets or sets characters to be replaced with a ' ' in strings to create a sort name.",
      }),
    ),
    TrustAllIP6Interfaces: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether all IPv6 interfaces should be treated as on the internal network.\r\nDepending on the address range implemented ULA ranges might not be used.',
      }),
    ),
    UDPPortRange: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets client udp port range.' }),
    ),
    UDPSendCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the number of times SSDP UDP messages are sent.',
      }),
    ),
    UDPSendDelay: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the delay between each groups of SSDP messages (in ms).',
      }),
    ),
    UICulture: Schema.optionalKey(Schema.NullOr(Schema.String)),
    UPnPCreateHttpPortMap: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether the http port should be mapped as part of UPnP automatic port forwarding.',
      }),
    ),
    UninstalledPlugins: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    VirtualInterfaceNames: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Gets or sets a value indicating the interfaces that should be ignored. The list can be comma separated. <seealso cref="P:MediaBrowser.Model.Configuration.ServerConfiguration.IgnoreVirtualInterfaces" />.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ActivityLogRetentionDays',
          'AutoDiscovery',
          'AutoDiscoveryTracing',
          'BaseUrl',
          'CachePath',
          'CertificatePassword',
          'CertificatePath',
          'CodecsUsed',
          'ContentTypes',
          'CorsHosts',
          'DisableLiveTvChannelUserDataName',
          'DisablePluginImages',
          'DisplaySpecialsWithinSeasons',
          'EnableCaseSensitiveItemIds',
          'EnableDashboardResponseCaching',
          'EnableExternalContentInSuggestions',
          'EnableFolderView',
          'EnableGroupingIntoCollections',
          'EnableHttps',
          'EnableIPV4',
          'EnableIPV6',
          'EnableMetrics',
          'EnableMultiSocketBinding',
          'EnableNewOmdbSupport',
          'EnableNormalizedItemByNameIds',
          'EnableRemoteAccess',
          'EnableSSDPTracing',
          'EnableSimpleArtistDetection',
          'EnableSlowResponseWarning',
          'EnableUPnP',
          'GatewayMonitorPeriod',
          'HDHomerunPortRange',
          'HttpServerPortNumber',
          'HttpsPortNumber',
          'IgnoreVirtualInterfaces',
          'ImageExtractionTimeoutMs',
          'ImageSavingConvention',
          'IsPortAuthorized',
          'IsRemoteIPFilterBlacklist',
          'IsStartupWizardCompleted',
          'KnownProxies',
          'LibraryMetadataRefreshConcurrency',
          'LibraryMonitorDelay',
          'LibraryScanFanoutConcurrency',
          'LocalNetworkAddresses',
          'LocalNetworkSubnets',
          'LogFileRetentionDays',
          'MaxAudiobookResume',
          'MaxResumePct',
          'MetadataCountryCode',
          'MetadataNetworkPath',
          'MetadataOptions',
          'MetadataPath',
          'MinAudiobookResume',
          'MinResumeDurationSeconds',
          'MinResumePct',
          'PathSubstitutions',
          'PluginRepositories',
          'PreferredMetadataLanguage',
          'PreviousVersion',
          'PreviousVersionStr',
          'PublicHttpsPort',
          'PublicPort',
          'PublishedServerUriBySubnet',
          'QuickConnectAvailable',
          'RemoteClientBitrateLimit',
          'RemoteIPFilter',
          'RemoveOldPlugins',
          'RequireHttps',
          'SSDPTracingFilter',
          'SaveMetadataHidden',
          'ServerName',
          'SkipDeserializationForBasicTypes',
          'SlowResponseThresholdMs',
          'SortRemoveCharacters',
          'SortRemoveWords',
          'SortReplaceCharacters',
          'TrustAllIP6Interfaces',
          'UDPPortRange',
          'UDPSendCount',
          'UDPSendDelay',
          'UICulture',
          'UPnPCreateHttpPortMap',
          'UninstalledPlugins',
          'VirtualInterfaceNames',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents the server configuration.' })
  .annotate({ identifier: 'ServerConfiguration' })

export type ServerConfiguration = Schema.Schema.Type<typeof ServerConfigurationSchema>

export const SetChannelMappingDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    ProviderChannelId: Schema.String.annotate({
      description: 'Gets or sets the provider channel id.',
    }),
    ProviderId: Schema.String.annotate({ description: 'Gets or sets the provider id.' }),
    TunerChannelId: Schema.String.annotate({ description: 'Gets or sets the tuner channel id.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['ProviderChannelId', 'ProviderId', 'TunerChannelId'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Set channel mapping dto.' })
  .annotate({ identifier: 'SetChannelMappingDto' })

export type SetChannelMappingDto = Schema.Schema.Type<typeof SetChannelMappingDtoSchema>

export const SetPlaylistItemRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    PlaylistItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the playlist identifier of the playing item.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['PlaylistItemId'].includes(key)),
    ),
  )
  .annotate({ description: 'Class SetPlaylistItemRequestDto.' })
  .annotate({ identifier: 'SetPlaylistItemRequestDto' })

export type SetPlaylistItemRequestDto = Schema.Schema.Type<typeof SetPlaylistItemRequestDtoSchema>

export const SetRepeatModeRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({ Mode: Schema.optionalKey(GroupRepeatModeSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Mode'].includes(key))))
  .annotate({ description: 'Class SetRepeatModeRequestDto.' })
  .annotate({ identifier: 'SetRepeatModeRequestDto' })

export type SetRepeatModeRequestDto = Schema.Schema.Type<typeof SetRepeatModeRequestDtoSchema>

export const SetShuffleModeRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({ Mode: Schema.optionalKey(GroupShuffleModeSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Mode'].includes(key))))
  .annotate({ description: 'Class SetShuffleModeRequestDto.' })
  .annotate({ identifier: 'SetShuffleModeRequestDto' })

export type SetShuffleModeRequestDto = Schema.Schema.Type<typeof SetShuffleModeRequestDtoSchema>

export const SpecialViewOptionDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets view option id.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets view option name.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['Id', 'Name'].includes(key))),
  )
  .annotate({ description: 'Special view option dto.' })
  .annotate({ identifier: 'SpecialViewOptionDto' })

export type SpecialViewOptionDto = Schema.Schema.Type<typeof SpecialViewOptionDtoSchema>

export const StartupConfigurationDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    PreferredMetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the preferred language for the metadata.',
      }),
    ),
    UICulture: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets UI language culture.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['MetadataCountryCode', 'PreferredMetadataLanguage', 'UICulture'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The startup configuration DTO.' })
  .annotate({ identifier: 'StartupConfigurationDto' })

export type StartupConfigurationDto = Schema.Schema.Type<typeof StartupConfigurationDtoSchema>

export const StartupRemoteAccessDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    EnableAutomaticPortMapping: Schema.Boolean.annotate({
      description: 'Gets or sets a value indicating whether enable automatic port mapping.',
    }),
    EnableRemoteAccess: Schema.Boolean.annotate({
      description: 'Gets or sets a value indicating whether enable remote access.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['EnableAutomaticPortMapping', 'EnableRemoteAccess'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Startup remote access dto.' })
  .annotate({ identifier: 'StartupRemoteAccessDto' })

export type StartupRemoteAccessDto = Schema.Schema.Type<typeof StartupRemoteAccessDtoSchema>

export const StartupUserDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the username.' }),
    ),
    Password: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: "Gets or sets the user's password." }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Name', 'Password'].includes(key)),
    ),
  )
  .annotate({ description: 'The startup user DTO.' })
  .annotate({ identifier: 'StartupUserDto' })

export type StartupUserDto = Schema.Schema.Type<typeof StartupUserDtoSchema>

export const SystemInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    CachePath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the cache path.' }),
    ),
    CanLaunchWebBrowser: Schema.optionalKey(Schema.Boolean),
    CanSelfRestart: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance can self restart.',
      }),
    ),
    CompletedInstallations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(InstallationInfoSchema)).annotate({
        description: 'Gets or sets the completed installations.',
      }),
    ),
    EncoderLocation: Schema.optionalKey(FFmpegLocationSchema),
    HasPendingRestart: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance has pending restart.',
      }),
    ),
    HasUpdateAvailable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance has update available.',
      }),
    ),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the id.' }),
    ),
    InternalMetadataPath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the internal metadata path.',
      }),
    ),
    IsShuttingDown: Schema.optionalKey(Schema.Boolean),
    ItemsByNamePath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the items by name path.',
      }),
    ),
    LocalAddress: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the local address.' }),
    ),
    LogPath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the log path.' }),
    ),
    OperatingSystem: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the operating system.' }),
    ),
    OperatingSystemDisplayName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the display name of the operating system.',
      }),
    ),
    PackageName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Get or sets the package name.' }),
    ),
    ProductName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the product name. This is the AssemblyProduct name.',
      }),
    ),
    ProgramDataPath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the program data path.' }),
    ),
    ServerName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the server.',
      }),
    ),
    StartupWizardCompleted: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether the startup wizard is completed.',
      }),
    ),
    SupportsLibraryMonitor: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [supports library monitor].',
      }),
    ),
    SystemArchitecture: Schema.optionalKey(ArchitectureSchema),
    TranscodingTempPath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the transcode path.' }),
    ),
    Version: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the server version.' }),
    ),
    WebPath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the web UI resources path.',
      }),
    ),
    WebSocketPortNumber: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the web socket port number.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'CachePath',
          'CanLaunchWebBrowser',
          'CanSelfRestart',
          'CompletedInstallations',
          'EncoderLocation',
          'HasPendingRestart',
          'HasUpdateAvailable',
          'Id',
          'InternalMetadataPath',
          'IsShuttingDown',
          'ItemsByNamePath',
          'LocalAddress',
          'LogPath',
          'OperatingSystem',
          'OperatingSystemDisplayName',
          'PackageName',
          'ProductName',
          'ProgramDataPath',
          'ServerName',
          'StartupWizardCompleted',
          'SupportsLibraryMonitor',
          'SystemArchitecture',
          'TranscodingTempPath',
          'Version',
          'WebPath',
          'WebSocketPortNumber',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class SystemInfo.' })
  .annotate({ identifier: 'SystemInfo' })

export type SystemInfo = Schema.Schema.Type<typeof SystemInfoSchema>

export const TaskCompletionStatusSchema = Schema.Literals([
  'Completed',
  'Failed',
  'Cancelled',
  'Aborted',
])
  .annotate({ description: 'Enum TaskCompletionStatus.' })
  .annotate({ identifier: 'TaskCompletionStatus' })

export type TaskCompletionStatus = Schema.Schema.Type<typeof TaskCompletionStatusSchema>

export const TaskResultSchema = Schema.StructWithRest(
  Schema.Struct({
    EndTimeUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the end time UTC.' }),
    ),
    ErrorMessage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the error message.' }),
    ),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the id.' }),
    ),
    Key: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the key.' }),
    ),
    LongErrorMessage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the long error message.',
      }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    StartTimeUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the start time UTC.' }),
    ),
    Status: Schema.optionalKey(TaskCompletionStatusSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'EndTimeUtc',
          'ErrorMessage',
          'Id',
          'Key',
          'LongErrorMessage',
          'Name',
          'StartTimeUtc',
          'Status',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class TaskExecutionInfo.' })
  .annotate({ identifier: 'TaskResult' })

export type TaskResult = Schema.Schema.Type<typeof TaskResultSchema>

export const TaskStateSchema = Schema.Literals(['Idle', 'Cancelling', 'Running'])
  .annotate({ description: 'Enum TaskState.' })
  .annotate({ identifier: 'TaskState' })

export type TaskState = Schema.Schema.Type<typeof TaskStateSchema>

export const TaskTriggerInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    DayOfWeek: Schema.optionalKey(DayOfWeekSchema),
    IntervalTicks: Schema.optionalKey(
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
      ).annotate({ description: 'Gets or sets the interval.' }),
    ),
    MaxRuntimeTicks: Schema.optionalKey(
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
      ).annotate({ description: 'Gets or sets the maximum runtime ticks.' }),
    ),
    TimeOfDayTicks: Schema.optionalKey(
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
      ).annotate({ description: 'Gets or sets the time of day.' }),
    ),
    Type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the type.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['DayOfWeek', 'IntervalTicks', 'MaxRuntimeTicks', 'TimeOfDayTicks', 'Type'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class TaskTriggerInfo.' })
  .annotate({ identifier: 'TaskTriggerInfo' })

export type TaskTriggerInfo = Schema.Schema.Type<typeof TaskTriggerInfoSchema>

export const TaskInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Category: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the category.' }),
    ),
    CurrentProgressPercentage: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ description: 'Gets or sets the progress.' }),
    ),
    Description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the description.' }),
    ),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the id.' }),
    ),
    IsHidden: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is hidden.',
      }),
    ),
    Key: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the key.' }),
    ),
    LastExecutionResult: Schema.optionalKey(TaskResultSchema),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    State: Schema.optionalKey(TaskStateSchema),
    Triggers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(TaskTriggerInfoSchema)).annotate({
        description: 'Gets or sets the triggers.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Category',
          'CurrentProgressPercentage',
          'Description',
          'Id',
          'IsHidden',
          'Key',
          'LastExecutionResult',
          'Name',
          'State',
          'Triggers',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class TaskInfo.' })
  .annotate({ identifier: 'TaskInfo' })

export type TaskInfo = Schema.Schema.Type<typeof TaskInfoSchema>

export const TimerEventInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    ProgramId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Id', 'ProgramId'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TimerEventInfo' })

export type TimerEventInfo = Schema.Schema.Type<typeof TimerEventInfoSchema>

export const TimerInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    ChannelId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'ChannelId of the recording.' }),
    ),
    ChannelName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'ChannelName of the recording.' }),
    ),
    ChannelPrimaryImageTag: Schema.optionalKey(Schema.NullOr(Schema.String)),
    EndDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The end date of the recording, in UTC.' }),
    ),
    ExternalChannelId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the external channel identifier.',
      }),
    ),
    ExternalId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the external identifier.',
      }),
    ),
    ExternalProgramId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the external program identifier.',
      }),
    ),
    ExternalSeriesTimerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the external series timer identifier.',
      }),
    ),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the recording.' }),
    ),
    IsPostPaddingRequired: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether this instance is post padding required.',
      }),
    ),
    IsPrePaddingRequired: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether this instance is pre padding required.',
      }),
    ),
    KeepUntil: Schema.optionalKey(KeepUntilSchema),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Name of the recording.' }),
    ),
    Overview: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Description of the recording.' }),
    ),
    ParentBackdropImageTags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the parent backdrop image tags.',
      }),
    ),
    ParentBackdropItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
      }),
    ),
    PostPaddingSeconds: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the post padding seconds.',
      }),
    ),
    PrePaddingSeconds: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the pre padding seconds.',
      }),
    ),
    Priority: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Gets or sets the priority.' }),
    ),
    ProgramId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the program identifier.',
      }),
    ),
    ProgramInfo: Schema.optionalKey(BaseItemDtoSchema),
    RunTimeTicks: Schema.optionalKey(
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
      ).annotate({ description: 'Gets or sets the run time ticks.' }),
    ),
    SeriesTimerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the series timer identifier.',
      }),
    ),
    ServerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the server identifier.' }),
    ),
    ServiceName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the service.',
      }),
    ),
    StartDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The start date of the recording, in UTC.' }),
    ),
    Status: Schema.optionalKey(RecordingStatusSchema),
    Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ChannelId',
          'ChannelName',
          'ChannelPrimaryImageTag',
          'EndDate',
          'ExternalChannelId',
          'ExternalId',
          'ExternalProgramId',
          'ExternalSeriesTimerId',
          'Id',
          'IsPostPaddingRequired',
          'IsPrePaddingRequired',
          'KeepUntil',
          'Name',
          'Overview',
          'ParentBackdropImageTags',
          'ParentBackdropItemId',
          'PostPaddingSeconds',
          'PrePaddingSeconds',
          'Priority',
          'ProgramId',
          'ProgramInfo',
          'RunTimeTicks',
          'SeriesTimerId',
          'ServerId',
          'ServiceName',
          'StartDate',
          'Status',
          'Type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TimerInfoDto' })

export type TimerInfoDto = Schema.Schema.Type<typeof TimerInfoDtoSchema>

export const TimerInfoDtoQueryResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Items: Schema.optionalKey(
      Schema.NullOr(Schema.Array(TimerInfoDtoSchema)).annotate({
        description: 'Gets or sets the items.',
      }),
    ),
    StartIndex: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The index of the first record in Items.',
      }),
    ),
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of records available.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Items', 'StartIndex', 'TotalRecordCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TimerInfoDtoQueryResult' })

export type TimerInfoDtoQueryResult = Schema.Schema.Type<typeof TimerInfoDtoQueryResultSchema>

export const TrailerInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    IsAutomated: Schema.optionalKey(Schema.Boolean),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    ParentIndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    PremiereDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'IndexNumber',
          'IsAutomated',
          'MetadataCountryCode',
          'MetadataLanguage',
          'Name',
          'ParentIndexNumber',
          'Path',
          'PremiereDate',
          'ProviderIds',
          'Year',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TrailerInfo' })

export type TrailerInfo = Schema.Schema.Type<typeof TrailerInfoSchema>

export const TrailerInfoRemoteSearchQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    IncludeDisabledProviders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
    ItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    SearchInfo: Schema.optionalKey(TrailerInfoSchema),
    SearchProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Will only search within the given provider when set.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['IncludeDisabledProviders', 'ItemId', 'SearchInfo', 'SearchProviderName'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TrailerInfoRemoteSearchQuery' })

export type TrailerInfoRemoteSearchQuery = Schema.Schema.Type<
  typeof TrailerInfoRemoteSearchQuerySchema
>

export const TunerHostInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    AllowHWTranscoding: Schema.optionalKey(Schema.Boolean),
    DeviceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    EnableStreamLooping: Schema.optionalKey(Schema.Boolean),
    FriendlyName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ImportFavoritesOnly: Schema.optionalKey(Schema.Boolean),
    Source: Schema.optionalKey(Schema.NullOr(Schema.String)),
    TunerCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    UserAgent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AllowHWTranscoding',
          'DeviceId',
          'EnableStreamLooping',
          'FriendlyName',
          'Id',
          'ImportFavoritesOnly',
          'Source',
          'TunerCount',
          'Type',
          'Url',
          'UserAgent',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TunerHostInfo' })

export type TunerHostInfo = Schema.Schema.Type<typeof TunerHostInfoSchema>

export const UpdateLibraryOptionsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the library item id.',
      }),
    ),
    LibraryOptions: Schema.optionalKey(LibraryOptionsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Id', 'LibraryOptions'].includes(key)),
    ),
  )
  .annotate({ description: 'Update library options dto.' })
  .annotate({ identifier: 'UpdateLibraryOptionsDto' })

export type UpdateLibraryOptionsDto = Schema.Schema.Type<typeof UpdateLibraryOptionsDtoSchema>

export const UpdateUserEasyPasswordSchema = Schema.StructWithRest(
  Schema.Struct({
    NewPassword: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the new sha1-hashed password.',
      }),
    ),
    NewPw: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the new password.' }),
    ),
    ResetPassword: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether to reset the password.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['NewPassword', 'NewPw', 'ResetPassword'].includes(key)),
    ),
  )
  .annotate({ description: 'The update user easy password request body.' })
  .annotate({ identifier: 'UpdateUserEasyPassword' })

export type UpdateUserEasyPassword = Schema.Schema.Type<typeof UpdateUserEasyPasswordSchema>

export const UpdateUserPasswordSchema = Schema.StructWithRest(
  Schema.Struct({
    CurrentPassword: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the current sha1-hashed password.',
      }),
    ),
    CurrentPw: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the current plain text password.',
      }),
    ),
    NewPw: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the new plain text password.',
      }),
    ),
    ResetPassword: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether to reset the password.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['CurrentPassword', 'CurrentPw', 'NewPw', 'ResetPassword'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The update user password request body.' })
  .annotate({ identifier: 'UpdateUserPassword' })

export type UpdateUserPassword = Schema.Schema.Type<typeof UpdateUserPasswordSchema>

export const UploadSubtitleDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.String.annotate({ description: 'Gets or sets the subtitle data.' }),
    Format: Schema.String.annotate({ description: 'Gets or sets the subtitle format.' }),
    IsForced: Schema.Boolean.annotate({
      description: 'Gets or sets a value indicating whether the subtitle is forced.',
    }),
    Language: Schema.String.annotate({ description: 'Gets or sets the subtitle language.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'Format', 'IsForced', 'Language'].includes(key)),
    ),
  )
  .annotate({ description: 'Upload subtitles dto.' })
  .annotate({ identifier: 'UploadSubtitleDto' })

export type UploadSubtitleDto = Schema.Schema.Type<typeof UploadSubtitleDtoSchema>

export const UtcTimeResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    RequestReceptionTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'Gets the UTC time when request has been received.',
        readOnly: true,
      }),
    ),
    ResponseTransmissionTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets the UTC time when response has been sent.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['RequestReceptionTime', 'ResponseTransmissionTime'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class UtcTimeResponse.' })
  .annotate({ identifier: 'UtcTimeResponse' })

export type UtcTimeResponse = Schema.Schema.Type<typeof UtcTimeResponseSchema>

export const ValidatePathDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    IsFile: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ description: 'Gets or sets is path file.' }),
    ),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    ValidateWritable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether validate if path is writable.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['IsFile', 'Path', 'ValidateWritable'].includes(key)),
    ),
  )
  .annotate({ description: 'Validate path object.' })
  .annotate({ identifier: 'ValidatePathDto' })

export type ValidatePathDto = Schema.Schema.Type<typeof ValidatePathDtoSchema>

export const VirtualFolderInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    CollectionType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the type of the collection.',
      }),
    ),
    ItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the item identifier.' }),
    ),
    LibraryOptions: Schema.optionalKey(LibraryOptionsSchema),
    Locations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the locations.',
      }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    PrimaryImageItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the primary image item identifier.',
      }),
    ),
    RefreshProgress: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    RefreshStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'CollectionType',
          'ItemId',
          'LibraryOptions',
          'Locations',
          'Name',
          'PrimaryImageItemId',
          'RefreshProgress',
          'RefreshStatus',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: "Used to hold information about a user's list of configured virtual folders.",
  })
  .annotate({ identifier: 'VirtualFolderInfo' })

export type VirtualFolderInfo = Schema.Schema.Type<typeof VirtualFolderInfoSchema>

export const WakeOnLanInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    MacAddress: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets the MAC address of the device.' }),
    ),
    Port: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the wake-on-LAN port.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['MacAddress', 'Port'].includes(key)),
    ),
  )
  .annotate({ description: 'Provides the MAC address and port for wake-on-LAN functionality.' })
  .annotate({ identifier: 'WakeOnLanInfo' })

export type WakeOnLanInfo = Schema.Schema.Type<typeof WakeOnLanInfoSchema>

export const CustomAuthenticationSecurityScheme = {
  description: 'API key header parameter',
  in: 'header',
  name: 'X-Emby-Authorization',
  type: 'apiKey',
}
