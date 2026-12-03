import { Effect, Schema, SchemaTransformation } from 'effect'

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
    Id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets the id of this instance.',
        readOnly: true,
      }),
    ),
    UserId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets the id of the associated user.',
      }),
    ),
    DayOfWeek: Schema.optionalKey(
      DynamicDayOfWeekSchema.annotate({ description: 'Gets or sets the day of week.' }),
    ),
    StartHour: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Gets or sets the start hour.' }),
    ),
    EndHour: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Gets or sets the end hour.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Id', 'UserId', 'DayOfWeek', 'StartHour', 'EndHour'].includes(key),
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
    Name: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the name.' })),
    Overview: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the overview.' }),
    ),
    ShortOverview: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the short overview.' }),
    ),
    Type: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the type.' })),
    ItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the item identifier.' }),
    ),
    Date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the date.' }),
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
    Severity: Schema.optionalKey(
      LogLevelSchema.annotate({ description: 'Gets or sets the log severity.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Id',
          'Name',
          'Overview',
          'ShortOverview',
          'Type',
          'ItemId',
          'Date',
          'UserId',
          'UserPrimaryImageTag',
          'Severity',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An activity log entry.' })
  .annotate({ identifier: 'ActivityLogEntry' })

export type ActivityLogEntry = Schema.Schema.Type<typeof ActivityLogEntrySchema>

export const SessionMessageTypeSchema = Schema.Literals([
  'ForceKeepAlive',
  'GeneralCommand',
  'UserDataChanged',
  'Sessions',
  'Play',
  'SyncPlayCommand',
  'SyncPlayGroupUpdate',
  'Playstate',
  'RestartRequired',
  'ServerShuttingDown',
  'ServerRestarting',
  'LibraryChanged',
  'UserDeleted',
  'UserUpdated',
  'SeriesTimerCreated',
  'TimerCreated',
  'SeriesTimerCancelled',
  'TimerCancelled',
  'RefreshProgress',
  'ScheduledTaskEnded',
  'PackageInstallationCancelled',
  'PackageInstallationFailed',
  'PackageInstallationCompleted',
  'PackageInstalling',
  'PackageUninstalled',
  'ActivityLogEntry',
  'ScheduledTasksInfo',
  'ActivityLogEntryStart',
  'ActivityLogEntryStop',
  'SessionsStart',
  'SessionsStop',
  'ScheduledTasksInfoStart',
  'ScheduledTasksInfoStop',
  'KeepAlive',
])
  .annotate({ description: 'The different kinds of messages that are used in the WebSocket api.' })
  .annotate({ identifier: 'SessionMessageType' })

export type SessionMessageType = Schema.Schema.Type<typeof SessionMessageTypeSchema>

export const ActivityLogEntryMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ActivityLogEntrySchema)).annotate({
        description: 'Gets or sets the data.',
      }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('ActivityLogEntry')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Activity log created message.' })
  .annotate({ identifier: 'ActivityLogEntryMessage' })

export type ActivityLogEntryMessage = Schema.Schema.Type<typeof ActivityLogEntryMessageSchema>

export const ActivityLogEntryQueryResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Items: Schema.optionalKey(
      Schema.Array(ActivityLogEntrySchema).annotate({ description: 'Gets or sets the items.' }),
    ),
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the total number of records available.',
      }),
    ),
    StartIndex: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the index of the first record in Items.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Items', 'TotalRecordCount', 'StartIndex'].includes(key)),
    ),
  )
  .annotate({ description: 'Query result container.' })
  .annotate({ identifier: 'ActivityLogEntryQueryResult' })

export type ActivityLogEntryQueryResult = Schema.Schema.Type<
  typeof ActivityLogEntryQueryResultSchema
>

export const ActivityLogEntryStartMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the data.' }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('ActivityLogEntryStart')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageType'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Activity log entry start message.\nData is the timing data encoded as "$initialDelay,$interval" in ms.',
  })
  .annotate({ identifier: 'ActivityLogEntryStartMessage' })

export type ActivityLogEntryStartMessage = Schema.Schema.Type<
  typeof ActivityLogEntryStartMessageSchema
>

export const ActivityLogEntryStopMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('ActivityLogEntryStop')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['MessageType'].includes(key))),
  )
  .annotate({ description: 'Activity log entry stop message.' })
  .annotate({ identifier: 'ActivityLogEntryStopMessage' })

export type ActivityLogEntryStopMessage = Schema.Schema.Type<
  typeof ActivityLogEntryStopMessageSchema
>

export const ActivityLogSortBySchema = Schema.Literals([
  'Name',
  'Overiew',
  'ShortOverview',
  'Type',
  'DateCreated',
  'Username',
  'LogSeverity',
])
  .annotate({ description: 'Activity log sorting options.' })
  .annotate({ identifier: 'ActivityLogSortBy' })

export type ActivityLogSortBy = Schema.Schema.Type<typeof ActivityLogSortBySchema>

export const MediaPathInfoSchema = Schema.StructWithRest(
  Schema.Struct({ Path: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Path'].includes(key))))
  .annotate({ identifier: 'MediaPathInfo' })

export type MediaPathInfo = Schema.Schema.Type<typeof MediaPathInfoSchema>

export const EmbeddedSubtitleOptionsSchema = Schema.Literals([
  'AllowAll',
  'AllowText',
  'AllowImage',
  'AllowNone',
])
  .annotate({ description: 'An enum representing the options to disable embedded subs.' })
  .annotate({ identifier: 'EmbeddedSubtitleOptions' })

export type EmbeddedSubtitleOptions = Schema.Schema.Type<typeof EmbeddedSubtitleOptionsSchema>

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
    Type: Schema.optionalKey(ImageTypeSchema.annotate({ description: 'Gets or sets the type.' })),
    Limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Gets or sets the limit.' }),
    ),
    MinWidth: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the minimum width.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Type', 'Limit', 'MinWidth'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ImageOption' })

export type ImageOption = Schema.Schema.Type<typeof ImageOptionSchema>

export const TypeOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    MetadataFetchers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    MetadataFetcherOrder: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    ImageFetchers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    ImageFetcherOrder: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    ImageOptions: Schema.optionalKey(Schema.NullOr(Schema.Array(ImageOptionSchema))),
    SimilarItemProviders: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    SimilarItemProviderOrder: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Type',
          'MetadataFetchers',
          'MetadataFetcherOrder',
          'ImageFetchers',
          'ImageFetcherOrder',
          'ImageOptions',
          'SimilarItemProviders',
          'SimilarItemProviderOrder',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TypeOptions' })

export type TypeOptions = Schema.Schema.Type<typeof TypeOptionsSchema>

export const LibraryOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    Enabled: Schema.optionalKey(Schema.Boolean),
    EnablePhotos: Schema.optionalKey(Schema.Boolean),
    EnableRealtimeMonitor: Schema.optionalKey(Schema.Boolean),
    EnableLUFSScan: Schema.optionalKey(Schema.Boolean),
    EnableChapterImageExtraction: Schema.optionalKey(Schema.Boolean),
    ExtractChapterImagesDuringLibraryScan: Schema.optionalKey(Schema.Boolean),
    EnableTrickplayImageExtraction: Schema.optionalKey(Schema.Boolean),
    ExtractTrickplayImagesDuringLibraryScan: Schema.optionalKey(Schema.Boolean),
    PathInfos: Schema.optionalKey(Schema.Array(MediaPathInfoSchema)),
    SaveLocalMetadata: Schema.optionalKey(Schema.Boolean),
    EnableInternetProviders: Schema.optionalKey(
      Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
    ),
    EnableAutomaticSeriesGrouping: Schema.optionalKey(Schema.Boolean),
    EnableEmbeddedTitles: Schema.optionalKey(Schema.Boolean),
    EnableEmbeddedExtrasTitles: Schema.optionalKey(Schema.Boolean),
    EnableEmbeddedEpisodeInfos: Schema.optionalKey(Schema.Boolean),
    AutomaticRefreshIntervalDays: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    PreferredMetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the preferred metadata language.',
      }),
    ),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    SeasonZeroDisplayName: Schema.optionalKey(Schema.String),
    MetadataSavers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    DisabledLocalMetadataReaders: Schema.optionalKey(Schema.Array(Schema.String)),
    LocalMetadataReaderOrder: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    DisabledSubtitleFetchers: Schema.optionalKey(Schema.Array(Schema.String)),
    SubtitleFetcherOrder: Schema.optionalKey(Schema.Array(Schema.String)),
    DisabledMediaSegmentProviders: Schema.optionalKey(Schema.Array(Schema.String)),
    MediaSegmentProviderOrder: Schema.optionalKey(Schema.Array(Schema.String)),
    SkipSubtitlesIfEmbeddedSubtitlesPresent: Schema.optionalKey(Schema.Boolean),
    SkipSubtitlesIfAudioTrackMatches: Schema.optionalKey(Schema.Boolean),
    SubtitleDownloadLanguages: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    RequirePerfectSubtitleMatch: Schema.optionalKey(Schema.Boolean),
    SaveSubtitlesWithMedia: Schema.optionalKey(Schema.Boolean),
    SaveLyricsWithMedia: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    SaveTrickplayWithMedia: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    DisabledLyricFetchers: Schema.optionalKey(Schema.Array(Schema.String)),
    LyricFetcherOrder: Schema.optionalKey(Schema.Array(Schema.String)),
    PreferNonstandardArtistsTag: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ),
    UseCustomTagDelimiters: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    CustomTagDelimiters: Schema.optionalKey(Schema.Array(Schema.String)),
    DelimiterWhitelist: Schema.optionalKey(Schema.Array(Schema.String)),
    AutomaticallyAddToCollection: Schema.optionalKey(Schema.Boolean),
    AllowEmbeddedSubtitles: Schema.optionalKey(
      EmbeddedSubtitleOptionsSchema.annotate({
        description: 'An enum representing the options to disable embedded subs.',
      }),
    ),
    TypeOptions: Schema.optionalKey(Schema.Array(TypeOptionsSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Enabled',
          'EnablePhotos',
          'EnableRealtimeMonitor',
          'EnableLUFSScan',
          'EnableChapterImageExtraction',
          'ExtractChapterImagesDuringLibraryScan',
          'EnableTrickplayImageExtraction',
          'ExtractTrickplayImagesDuringLibraryScan',
          'PathInfos',
          'SaveLocalMetadata',
          'EnableInternetProviders',
          'EnableAutomaticSeriesGrouping',
          'EnableEmbeddedTitles',
          'EnableEmbeddedExtrasTitles',
          'EnableEmbeddedEpisodeInfos',
          'AutomaticRefreshIntervalDays',
          'PreferredMetadataLanguage',
          'MetadataCountryCode',
          'SeasonZeroDisplayName',
          'MetadataSavers',
          'DisabledLocalMetadataReaders',
          'LocalMetadataReaderOrder',
          'DisabledSubtitleFetchers',
          'SubtitleFetcherOrder',
          'DisabledMediaSegmentProviders',
          'MediaSegmentProviderOrder',
          'SkipSubtitlesIfEmbeddedSubtitlesPresent',
          'SkipSubtitlesIfAudioTrackMatches',
          'SubtitleDownloadLanguages',
          'RequirePerfectSubtitleMatch',
          'SaveSubtitlesWithMedia',
          'SaveLyricsWithMedia',
          'SaveTrickplayWithMedia',
          'DisabledLyricFetchers',
          'LyricFetcherOrder',
          'PreferNonstandardArtistsTag',
          'UseCustomTagDelimiters',
          'CustomTagDelimiters',
          'DelimiterWhitelist',
          'AutomaticallyAddToCollection',
          'AllowEmbeddedSubtitles',
          'TypeOptions',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LibraryOptions' })

export type LibraryOptions = Schema.Schema.Type<typeof LibraryOptionsSchema>

export const AddVirtualFolderDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    LibraryOptions: Schema.optionalKey(
      Schema.NullOr(LibraryOptionsSchema).annotate({
        description: 'Gets or sets library options.',
      }),
    ),
  }),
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
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    OriginalTitle: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the original title.' }),
    ),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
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
    IsAutomated: Schema.optionalKey(Schema.Boolean),
    AlbumArtists: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    Album: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Artists: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'OriginalTitle',
          'Path',
          'MetadataLanguage',
          'MetadataCountryCode',
          'ProviderIds',
          'Year',
          'IndexNumber',
          'ParentIndexNumber',
          'PremiereDate',
          'IsAutomated',
          'AlbumArtists',
          'Album',
          'Artists',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SongInfo' })

export type SongInfo = Schema.Schema.Type<typeof SongInfoSchema>

export const AlbumInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    OriginalTitle: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the original title.' }),
    ),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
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
    IsAutomated: Schema.optionalKey(Schema.Boolean),
    AlbumArtists: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Gets or sets the album artist.' }),
    ),
    ArtistProviderIds: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Gets or sets the artist provider ids.',
      }),
    ),
    SongInfos: Schema.optionalKey(Schema.Array(SongInfoSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'OriginalTitle',
          'Path',
          'MetadataLanguage',
          'MetadataCountryCode',
          'ProviderIds',
          'Year',
          'IndexNumber',
          'ParentIndexNumber',
          'PremiereDate',
          'IsAutomated',
          'AlbumArtists',
          'ArtistProviderIds',
          'SongInfos',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AlbumInfo' })

export type AlbumInfo = Schema.Schema.Type<typeof AlbumInfoSchema>

export const AlbumInfoRemoteSearchQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    SearchInfo: Schema.optionalKey(Schema.NullOr(AlbumInfoSchema)),
    ItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    SearchProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the provider name to search within if set.',
      }),
    ),
    IncludeDisabledProviders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['SearchInfo', 'ItemId', 'SearchProviderName', 'IncludeDisabledProviders'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AlbumInfoRemoteSearchQuery' })

export type AlbumInfoRemoteSearchQuery = Schema.Schema.Type<typeof AlbumInfoRemoteSearchQuerySchema>

export const ExtraTypeSchema = Schema.Literals([
  'Unknown',
  'Clip',
  'Trailer',
  'BehindTheScenes',
  'DeletedScene',
  'Interview',
  'Scene',
  'Sample',
  'ThemeSong',
  'ThemeVideo',
  'Featurette',
  'Short',
]).annotate({ identifier: 'ExtraType' })

export type ExtraType = Schema.Schema.Type<typeof ExtraTypeSchema>

export const Video3DFormatSchema = Schema.Literals([
  'HalfSideBySide',
  'FullSideBySide',
  'FullTopAndBottom',
  'HalfTopAndBottom',
  'MVC',
]).annotate({ identifier: 'Video3DFormat' })

export type Video3DFormat = Schema.Schema.Type<typeof Video3DFormatSchema>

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

export const MediaSourceTypeSchema = Schema.Literals(['Default', 'Grouping', 'Placeholder'])
  .annotate({ description: 'The type of a media source.' })
  .annotate({ identifier: 'MediaSourceType' })

export type MediaSourceType = Schema.Schema.Type<typeof MediaSourceTypeSchema>

export const VideoTypeSchema = Schema.Literals(['VideoFile', 'Iso', 'Dvd', 'BluRay'])
  .annotate({ description: 'Enum VideoType.' })
  .annotate({ identifier: 'VideoType' })

export type VideoType = Schema.Schema.Type<typeof VideoTypeSchema>

export const IsoTypeSchema = Schema.Literals(['Dvd', 'BluRay'])
  .annotate({ description: 'Enum IsoType.' })
  .annotate({ identifier: 'IsoType' })

export type IsoType = Schema.Schema.Type<typeof IsoTypeSchema>

export const VideoRangeSchema = Schema.Literals(['Unknown', 'SDR', 'HDR'])
  .annotate({ description: 'An enum representing video ranges.' })
  .annotate({ identifier: 'VideoRange' })

export type VideoRange = Schema.Schema.Type<typeof VideoRangeSchema>

export const VideoRangeTypeSchema = Schema.Literals([
  'Unknown',
  'SDR',
  'HDR10',
  'HLG',
  'DOVI',
  'DOVIWithHDR10',
  'DOVIWithHLG',
  'DOVIWithSDR',
  'DOVIWithEL',
  'DOVIWithHDR10Plus',
  'DOVIWithELHDR10Plus',
  'DOVIInvalid',
  'HDR10Plus',
])
  .annotate({ description: 'An enum representing types of video ranges.' })
  .annotate({ identifier: 'VideoRangeType' })

export type VideoRangeType = Schema.Schema.Type<typeof VideoRangeTypeSchema>

export const AudioSpatialFormatSchema = Schema.Literals(['None', 'DolbyAtmos', 'DTSX'])
  .annotate({ description: 'An enum representing formats of spatial audio.' })
  .annotate({ identifier: 'AudioSpatialFormat' })

export type AudioSpatialFormat = Schema.Schema.Type<typeof AudioSpatialFormatSchema>

export const MediaStreamTypeSchema = Schema.Literals([
  'Audio',
  'Video',
  'Subtitle',
  'EmbeddedImage',
  'Data',
  'Lyric',
])
  .annotate({ description: 'Enum MediaStreamType.' })
  .annotate({ identifier: 'MediaStreamType' })

export type MediaStreamType = Schema.Schema.Type<typeof MediaStreamTypeSchema>

export const SubtitleDeliveryMethodSchema = Schema.Literals([
  'Encode',
  'Embed',
  'External',
  'Hls',
  'Drop',
])
  .annotate({
    description: 'Delivery method to use during playback of a specific subtitle format.',
  })
  .annotate({ identifier: 'SubtitleDeliveryMethod' })

export type SubtitleDeliveryMethod = Schema.Schema.Type<typeof SubtitleDeliveryMethodSchema>

export const MediaStreamSchema = Schema.StructWithRest(
  Schema.Struct({
    Codec: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the codec.' }),
    ),
    CodecTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the codec tag.' }),
    ),
    Language: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the language.' }),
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
    ColorPrimaries: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the color primaries.' }),
    ),
    DvVersionMajor: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the Dolby Vision version major.',
      }),
    ),
    DvVersionMinor: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the Dolby Vision version minor.',
      }),
    ),
    DvProfile: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the Dolby Vision profile.',
      }),
    ),
    DvLevel: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the Dolby Vision level.',
      }),
    ),
    RpuPresentFlag: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the Dolby Vision rpu present flag.',
      }),
    ),
    ElPresentFlag: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the Dolby Vision el present flag.',
      }),
    ),
    BlPresentFlag: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the Dolby Vision bl present flag.',
      }),
    ),
    DvBlSignalCompatibilityId: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the Dolby Vision bl signal compatibility id.',
      }),
    ),
    Rotation: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the Rotation in degrees.',
      }),
    ),
    Comment: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the comment.' }),
    ),
    TimeBase: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the time base.' }),
    ),
    CodecTimeBase: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the codec time base.' }),
    ),
    Title: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the title.' }),
    ),
    Hdr10PlusPresentFlag: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    VideoRange: VideoRangeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('Unknown')),
    ).annotate({ description: 'An enum representing video ranges.', readOnly: true }),
    VideoRangeType: VideoRangeTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('Unknown')),
    ).annotate({ description: 'An enum representing types of video ranges.', readOnly: true }),
    VideoDoViTitle: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets the video dovi title.',
        readOnly: true,
      }),
    ),
    AudioSpatialFormat: AudioSpatialFormatSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('None')),
    ).annotate({ description: 'An enum representing formats of spatial audio.', readOnly: true }),
    LocalizedUndefined: Schema.optionalKey(Schema.NullOr(Schema.String)),
    LocalizedDefault: Schema.optionalKey(Schema.NullOr(Schema.String)),
    LocalizedForced: Schema.optionalKey(Schema.NullOr(Schema.String)),
    LocalizedExternal: Schema.optionalKey(Schema.NullOr(Schema.String)),
    LocalizedHearingImpaired: Schema.optionalKey(Schema.NullOr(Schema.String)),
    LocalizedLanguage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    LocalizedOriginal: Schema.optionalKey(Schema.NullOr(Schema.String)),
    DisplayTitle: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    NalLengthSize: Schema.optionalKey(Schema.NullOr(Schema.String)),
    IsInterlaced: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is interlaced.',
      }),
    ),
    IsAVC: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    ChannelLayout: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the channel layout.' }),
    ),
    BitRate: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the bit rate.',
      }),
    ),
    BitDepth: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the bit depth.',
      }),
    ),
    RefFrames: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the reference frames.',
      }),
    ),
    PacketLength: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the length of the packet.',
      }),
    ),
    Channels: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the channels.',
      }),
    ),
    SampleRate: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the sample rate.',
      }),
    ),
    IsDefault: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is default.',
      }),
    ),
    IsForced: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is forced.',
      }),
    ),
    IsHearingImpaired: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether this instance is for the hearing impaired.',
      }),
    ),
    IsOriginal: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is original.',
      }),
    ),
    Height: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the height.',
      }),
    ),
    Width: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the width.',
      }),
    ),
    AverageFrameRate: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({ description: 'Gets or sets the average frame rate.' }),
    ),
    RealFrameRate: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({ description: 'Gets or sets the real frame rate.' }),
    ),
    ReferenceFrameRate: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({
        description:
          'Gets the framerate used as reference.\nPrefer AverageFrameRate, if that is null or an unrealistic value\nthen fallback to RealFrameRate.',
        readOnly: true,
      }),
    ),
    Profile: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the profile.' }),
    ),
    Type: Schema.optionalKey(
      MediaStreamTypeSchema.annotate({ description: 'Gets or sets the type.' }),
    ),
    AspectRatio: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the aspect ratio.' }),
    ),
    Index: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Gets or sets the index.' }),
    ),
    Score: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the score.',
      }),
    ),
    IsExternal: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is external.',
      }),
    ),
    DeliveryMethod: Schema.optionalKey(
      Schema.NullOr(SubtitleDeliveryMethodSchema).annotate({
        description: 'Gets or sets the method.',
      }),
    ),
    DeliveryUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the delivery URL.' }),
    ),
    IsExternalUrl: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is external URL.',
      }),
    ),
    IsTextSubtitleStream: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    SupportsExternalStream: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [supports external stream].',
      }),
    ),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the filename.' }),
    ),
    PixelFormat: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the pixel format.' }),
    ),
    Level: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ description: 'Gets or sets the level.' }),
    ),
    IsAnamorphic: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets whether this instance is anamorphic.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Codec',
          'CodecTag',
          'Language',
          'ColorRange',
          'ColorSpace',
          'ColorTransfer',
          'ColorPrimaries',
          'DvVersionMajor',
          'DvVersionMinor',
          'DvProfile',
          'DvLevel',
          'RpuPresentFlag',
          'ElPresentFlag',
          'BlPresentFlag',
          'DvBlSignalCompatibilityId',
          'Rotation',
          'Comment',
          'TimeBase',
          'CodecTimeBase',
          'Title',
          'Hdr10PlusPresentFlag',
          'VideoRange',
          'VideoRangeType',
          'VideoDoViTitle',
          'AudioSpatialFormat',
          'LocalizedUndefined',
          'LocalizedDefault',
          'LocalizedForced',
          'LocalizedExternal',
          'LocalizedHearingImpaired',
          'LocalizedLanguage',
          'LocalizedOriginal',
          'DisplayTitle',
          'NalLengthSize',
          'IsInterlaced',
          'IsAVC',
          'ChannelLayout',
          'BitRate',
          'BitDepth',
          'RefFrames',
          'PacketLength',
          'Channels',
          'SampleRate',
          'IsDefault',
          'IsForced',
          'IsHearingImpaired',
          'IsOriginal',
          'Height',
          'Width',
          'AverageFrameRate',
          'RealFrameRate',
          'ReferenceFrameRate',
          'Profile',
          'Type',
          'AspectRatio',
          'Index',
          'Score',
          'IsExternal',
          'DeliveryMethod',
          'DeliveryUrl',
          'IsExternalUrl',
          'IsTextSubtitleStream',
          'SupportsExternalStream',
          'Path',
          'PixelFormat',
          'Level',
          'IsAnamorphic',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class MediaStream.' })
  .annotate({ identifier: 'MediaStream' })

export type MediaStream = Schema.Schema.Type<typeof MediaStreamSchema>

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
    Index: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Gets or sets the index.' }),
    ),
    FileName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the filename.' }),
    ),
    MimeType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the MIME type.' }),
    ),
    DeliveryUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the delivery URL.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Codec', 'CodecTag', 'Comment', 'Index', 'FileName', 'MimeType', 'DeliveryUrl'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'Class MediaAttachment.' })
  .annotate({ identifier: 'MediaAttachment' })

export type MediaAttachment = Schema.Schema.Type<typeof MediaAttachmentSchema>

export const TransportStreamTimestampSchema = Schema.Literals(['None', 'Zero', 'Valid'])
  .annotate({ description: 'The type of timestamps used in a transport stream.' })
  .annotate({ identifier: 'TransportStreamTimestamp' })

export type TransportStreamTimestamp = Schema.Schema.Type<typeof TransportStreamTimestampSchema>

export const MediaStreamProtocolSchema = Schema.Literals(['http', 'hls'])
  .annotate({ description: 'Media streaming protocol.\nLowercase for backwards compatibility.' })
  .annotate({ identifier: 'MediaStreamProtocol' })

export type MediaStreamProtocol = Schema.Schema.Type<typeof MediaStreamProtocolSchema>

export const MediaSourceInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Protocol: Schema.optionalKey(MediaProtocolSchema),
    Id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    EncoderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    EncoderProtocol: Schema.optionalKey(Schema.NullOr(MediaProtocolSchema)),
    Type: Schema.optionalKey(
      MediaSourceTypeSchema.annotate({ description: 'The type of a media source.' }),
    ),
    Container: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
    Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    IsRemote: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether the media is remote.\nDifferentiate internet url vs local network.',
      }),
    ),
    ETag: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
    ReadAtNativeFramerate: Schema.optionalKey(Schema.Boolean),
    IgnoreDts: Schema.optionalKey(Schema.Boolean),
    IgnoreIndex: Schema.optionalKey(Schema.Boolean),
    GenPtsInput: Schema.optionalKey(Schema.Boolean),
    SupportsTranscoding: Schema.optionalKey(Schema.Boolean),
    SupportsDirectStream: Schema.optionalKey(Schema.Boolean),
    SupportsDirectPlay: Schema.optionalKey(Schema.Boolean),
    IsInfiniteStream: Schema.optionalKey(Schema.Boolean),
    UseMostCompatibleTranscodingProfile: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ),
    RequiresOpening: Schema.optionalKey(Schema.Boolean),
    OpenToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
    RequiresClosing: Schema.optionalKey(Schema.Boolean),
    LiveStreamId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    BufferMs: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    RequiresLooping: Schema.optionalKey(Schema.Boolean),
    SupportsProbing: Schema.optionalKey(Schema.Boolean),
    VideoType: Schema.optionalKey(Schema.NullOr(VideoTypeSchema)),
    IsoType: Schema.optionalKey(Schema.NullOr(IsoTypeSchema)),
    Video3DFormat: Schema.optionalKey(Schema.NullOr(Video3DFormatSchema)),
    MediaStreams: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaStreamSchema))),
    MediaAttachments: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaAttachmentSchema))),
    Formats: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    Bitrate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    FallbackMaxStreamingBitrate: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())),
    ),
    Timestamp: Schema.optionalKey(Schema.NullOr(TransportStreamTimestampSchema)),
    RequiredHttpHeaders: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
    ),
    TranscodingUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    TranscodingSubProtocol: Schema.optionalKey(
      MediaStreamProtocolSchema.annotate({
        description: 'Media streaming protocol.\nLowercase for backwards compatibility.',
      }),
    ),
    TranscodingContainer: Schema.optionalKey(Schema.NullOr(Schema.String)),
    AnalyzeDurationMs: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    DefaultAudioStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())),
    ),
    DefaultSubtitleStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())),
    ),
    HasSegments: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Protocol',
          'Id',
          'Path',
          'EncoderPath',
          'EncoderProtocol',
          'Type',
          'Container',
          'Size',
          'Name',
          'IsRemote',
          'ETag',
          'RunTimeTicks',
          'ReadAtNativeFramerate',
          'IgnoreDts',
          'IgnoreIndex',
          'GenPtsInput',
          'SupportsTranscoding',
          'SupportsDirectStream',
          'SupportsDirectPlay',
          'IsInfiniteStream',
          'UseMostCompatibleTranscodingProfile',
          'RequiresOpening',
          'OpenToken',
          'RequiresClosing',
          'LiveStreamId',
          'BufferMs',
          'RequiresLooping',
          'SupportsProbing',
          'VideoType',
          'IsoType',
          'Video3DFormat',
          'MediaStreams',
          'MediaAttachments',
          'Formats',
          'Bitrate',
          'FallbackMaxStreamingBitrate',
          'Timestamp',
          'RequiredHttpHeaders',
          'TranscodingUrl',
          'TranscodingSubProtocol',
          'TranscodingContainer',
          'AnalyzeDurationMs',
          'DefaultAudioStreamIndex',
          'DefaultSubtitleStreamIndex',
          'HasSegments',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MediaSourceInfo' })

export type MediaSourceInfo = Schema.Schema.Type<typeof MediaSourceInfoSchema>

export const PlayAccessSchema = Schema.Literals(['Full', 'None'])
  .annotate({ description: 'The play access of an item.' })
  .annotate({ identifier: 'PlayAccess' })

export type PlayAccess = Schema.Schema.Type<typeof PlayAccessSchema>

export const MediaUrlSchema = Schema.StructWithRest(
  Schema.Struct({
    Url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['Url', 'Name'].includes(key))),
  )
  .annotate({ identifier: 'MediaUrl' })

export type MediaUrl = Schema.Schema.Type<typeof MediaUrlSchema>

export const BaseItemKindSchema = Schema.Literals([
  'AggregateFolder',
  'Audio',
  'AudioBook',
  'BasePluginFolder',
  'Book',
  'BoxSet',
  'Channel',
  'ChannelFolderItem',
  'CollectionFolder',
  'Episode',
  'Folder',
  'Genre',
  'ManualPlaylistsFolder',
  'Movie',
  'LiveTvChannel',
  'LiveTvProgram',
  'MusicAlbum',
  'MusicArtist',
  'MusicGenre',
  'MusicVideo',
  'Person',
  'Photo',
  'PhotoAlbum',
  'Playlist',
  'PlaylistsFolder',
  'Program',
  'Recording',
  'Season',
  'Series',
  'Studio',
  'Trailer',
  'TvChannel',
  'TvProgram',
  'UserRootFolder',
  'UserView',
  'Video',
  'Year',
])
  .annotate({ description: 'The base item kind.' })
  .annotate({ identifier: 'BaseItemKind' })

export type BaseItemKind = Schema.Schema.Type<typeof BaseItemKindSchema>

export const PersonKindSchema = Schema.Literals([
  'Unknown',
  'Actor',
  'Director',
  'Composer',
  'Writer',
  'GuestStar',
  'Producer',
  'Conductor',
  'Lyricist',
  'Arranger',
  'Engineer',
  'Mixer',
  'Remixer',
  'Creator',
  'Artist',
  'AlbumArtist',
  'Author',
  'Illustrator',
  'Penciller',
  'Inker',
  'Colorist',
  'Letterer',
  'CoverArtist',
  'Editor',
  'Translator',
  'Narrator',
])
  .annotate({ description: 'The person kind.' })
  .annotate({ identifier: 'PersonKind' })

export type PersonKind = Schema.Schema.Type<typeof PersonKindSchema>

export const BaseItemPersonSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    Id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the identifier.',
      }),
    ),
    Role: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the role.' }),
    ),
    Type: PersonKindSchema.pipe(Schema.withDecodingDefault(Effect.succeed('Unknown'))).annotate({
      description: 'The person kind.',
    }),
    PrimaryImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the primary image tag.' }),
    ),
    ImageBlurHashes: Schema.optionalKey(
      Schema.NullOr(
        Schema.StructWithRest(
          Schema.Struct({
            Primary: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            Art: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            Backdrop: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.NullOr(Schema.String)),
            ),
            Banner: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            Logo: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            Thumb: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            Disc: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            Box: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            Screenshot: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.NullOr(Schema.String)),
            ),
            Menu: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            Chapter: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            BoxRear: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            Profile: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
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
              ].includes(key),
            ),
          ),
        ),
      ).annotate({ description: 'Gets or sets the primary image blurhash.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Name', 'Id', 'Role', 'Type', 'PrimaryImageTag', 'ImageBlurHashes'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'This is used by the api to get information about a Person within a BaseItem.',
  })
  .annotate({ identifier: 'BaseItemPerson' })

export type BaseItemPerson = Schema.Schema.Type<typeof BaseItemPersonSchema>

export const NameGuidPairSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['Name', 'Id'].includes(key))),
  )
  .annotate({ identifier: 'NameGuidPair' })

export type NameGuidPair = Schema.Schema.Type<typeof NameGuidPairSchema>

export const UserItemDataDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Rating: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ description: 'Gets or sets the rating.' }),
    ),
    PlayedPercentage: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ description: 'Gets or sets the played percentage.' }),
    ),
    UnplayedItemCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the unplayed item count.',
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
    PlayCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the play count.',
      }),
    ),
    IsFavorite: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is favorite.',
      }),
    ),
    Likes: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is likes.',
      }),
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
    Played: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is played.',
      }),
    ),
    Key: Schema.String.annotate({ description: 'Gets or sets the key.' }),
    ItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the item identifier.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Rating',
          'PlayedPercentage',
          'UnplayedItemCount',
          'PlaybackPositionTicks',
          'PlayCount',
          'IsFavorite',
          'Likes',
          'LastPlayedDate',
          'Played',
          'Key',
          'ItemId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class UserItemDataDto.' })
  .annotate({ identifier: 'UserItemDataDto' })

export type UserItemDataDto = Schema.Schema.Type<typeof UserItemDataDtoSchema>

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

export const CollectionTypeSchema = Schema.Literals([
  'unknown',
  'movies',
  'tvshows',
  'music',
  'musicvideos',
  'trailers',
  'homevideos',
  'boxsets',
  'books',
  'photos',
  'livetv',
  'playlists',
  'folders',
])
  .annotate({ description: 'Collection type.' })
  .annotate({ identifier: 'CollectionType' })

export type CollectionType = Schema.Schema.Type<typeof CollectionTypeSchema>

export const ChapterInfoSchema = Schema.StructWithRest(
  Schema.Struct({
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
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    ImagePath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the image path.' }),
    ),
    ImageDateModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ImageTag: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['StartPositionTicks', 'Name', 'ImagePath', 'ImageDateModified', 'ImageTag'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class ChapterInfo.' })
  .annotate({ identifier: 'ChapterInfo' })

export type ChapterInfo = Schema.Schema.Type<typeof ChapterInfoSchema>

export const TrickplayInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Width: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets the width of an individual thumbnail.',
      }),
    ),
    Height: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets the height of an individual thumbnail.',
      }),
    ),
    TileWidth: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets the amount of thumbnails per row.',
      }),
    ),
    TileHeight: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets the amount of thumbnails per column.',
      }),
    ),
    ThumbnailCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets the total amount of non-black thumbnails.',
      }),
    ),
    Interval: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets the interval in milliseconds between each trickplay thumbnail.',
      }),
    ),
    Bandwidth: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets the peak bandwidth usage in bits per second.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Width',
          'Height',
          'TileWidth',
          'TileHeight',
          'ThumbnailCount',
          'Interval',
          'Bandwidth',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The trickplay api model.' })
  .annotate({ identifier: 'TrickplayInfoDto' })

export type TrickplayInfoDto = Schema.Schema.Type<typeof TrickplayInfoDtoSchema>

export const LocationTypeSchema = Schema.Literals(['FileSystem', 'Remote', 'Virtual', 'Offline'])
  .annotate({ description: 'Enum LocationType.' })
  .annotate({ identifier: 'LocationType' })

export type LocationType = Schema.Schema.Type<typeof LocationTypeSchema>

export const MediaTypeSchema = Schema.Literals(['Unknown', 'Video', 'Audio', 'Photo', 'Book'])
  .annotate({ description: 'Media types.' })
  .annotate({ identifier: 'MediaType' })

export type MediaType = Schema.Schema.Type<typeof MediaTypeSchema>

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

export const ChannelTypeSchema = Schema.Literals(['TV', 'Radio'])
  .annotate({ description: 'Enum ChannelType.' })
  .annotate({ identifier: 'ChannelType' })

export type ChannelType = Schema.Schema.Type<typeof ChannelTypeSchema>

export const ProgramAudioSchema = Schema.Literals([
  'Mono',
  'Stereo',
  'Dolby',
  'DolbyDigital',
  'Thx',
  'Atmos',
]).annotate({ identifier: 'ProgramAudio' })

export type ProgramAudio = Schema.Schema.Type<typeof ProgramAudioSchema>

type BaseItemDtoType = {
  Name?: string | null
  OriginalTitle?: string | null
  ServerId?: string | null
  Id?: string
  Etag?: string | null
  SourceType?: string | null
  PlaylistItemId?: string | null
  DateCreated?: string | null
  DateLastMediaAdded?: string | null
  ExtraType?: Schema.Schema.Type<typeof ExtraTypeSchema>
  AirsBeforeSeasonNumber?: number | null
  AirsAfterSeasonNumber?: number | null
  AirsBeforeEpisodeNumber?: number | null
  CanDelete?: boolean | null
  CanDownload?: boolean | null
  HasLyrics?: boolean | null
  HasSubtitles?: boolean | null
  PreferredMetadataLanguage?: string | null
  PreferredMetadataCountryCode?: string | null
  Container?: string | null
  SortName?: string | null
  ForcedSortName?: string | null
  Video3DFormat?: Schema.Schema.Type<typeof Video3DFormatSchema>
  PremiereDate?: string | null
  ExternalUrls?: readonly Schema.Schema.Type<typeof ExternalUrlSchema>[] | null
  MediaSources?: readonly Schema.Schema.Type<typeof MediaSourceInfoSchema>[] | null
  CriticRating?: number | null
  ProductionLocations?: readonly string[] | null
  Path?: string | null
  EnableMediaSourceDisplay?: boolean | null
  OfficialRating?: string | null
  CustomRating?: string | null
  ChannelId?: string | null
  ChannelName?: string | null
  Overview?: string | null
  Taglines?: readonly string[] | null
  Genres?: readonly string[] | null
  CommunityRating?: number | null
  CumulativeRunTimeTicks?: number | null
  RunTimeTicks?: number | null
  PlayAccess?: Schema.Schema.Type<typeof PlayAccessSchema>
  AspectRatio?: string | null
  ProductionYear?: number | null
  IsPlaceHolder?: boolean | null
  Number?: string | null
  ChannelNumber?: string | null
  IndexNumber?: number | null
  IndexNumberEnd?: number | null
  ParentIndexNumber?: number | null
  RemoteTrailers?: readonly Schema.Schema.Type<typeof MediaUrlSchema>[] | null
  ProviderIds?: { [key: string]: string | null } | null
  IsHD?: boolean | null
  IsFolder?: boolean | null
  ParentId?: string | null
  Type?: Schema.Schema.Type<typeof BaseItemKindSchema>
  People?: readonly Schema.Schema.Type<typeof BaseItemPersonSchema>[] | null
  Studios?: readonly Schema.Schema.Type<typeof NameGuidPairSchema>[] | null
  GenreItems?: readonly Schema.Schema.Type<typeof NameGuidPairSchema>[] | null
  ParentLogoItemId?: string | null
  ParentBackdropItemId?: string | null
  ParentBackdropImageTags?: readonly string[] | null
  LocalTrailerCount?: number | null
  UserData?: Schema.Schema.Type<typeof UserItemDataDtoSchema>
  RecursiveItemCount?: number | null
  ChildCount?: number | null
  SeriesName?: string | null
  SeriesId?: string | null
  SeasonId?: string | null
  SpecialFeatureCount?: number | null
  DisplayPreferencesId?: string | null
  Status?: string | null
  AirTime?: string | null
  AirDays?: readonly Schema.Schema.Type<typeof DayOfWeekSchema>[] | null
  Tags?: readonly string[] | null
  PrimaryImageAspectRatio?: number | null
  Artists?: readonly string[] | null
  ArtistItems?: readonly Schema.Schema.Type<typeof NameGuidPairSchema>[] | null
  Album?: string | null
  CollectionType?: Schema.Schema.Type<typeof CollectionTypeSchema>
  DisplayOrder?: string | null
  AlbumId?: string | null
  AlbumPrimaryImageTag?: string | null
  SeriesPrimaryImageTag?: string | null
  AlbumArtist?: string | null
  AlbumArtists?: readonly Schema.Schema.Type<typeof NameGuidPairSchema>[] | null
  SeasonName?: string | null
  MediaStreams?: readonly Schema.Schema.Type<typeof MediaStreamSchema>[] | null
  VideoType?: Schema.Schema.Type<typeof VideoTypeSchema>
  PartCount?: number | null
  MediaSourceCount?: number | null
  ImageTags?: { [key: string]: string | null } | null
  BackdropImageTags?: readonly string[] | null
  ScreenshotImageTags?: readonly string[] | null
  ParentLogoImageTag?: string | null
  ParentArtItemId?: string | null
  ParentArtImageTag?: string | null
  SeriesThumbImageTag?: string | null
  ImageBlurHashes?: {
    Primary?: { [key: string]: string | null }
    Art?: { [key: string]: string | null }
    Backdrop?: { [key: string]: string | null }
    Banner?: { [key: string]: string | null }
    Logo?: { [key: string]: string | null }
    Thumb?: { [key: string]: string | null }
    Disc?: { [key: string]: string | null }
    Box?: { [key: string]: string | null }
    Screenshot?: { [key: string]: string | null }
    Menu?: { [key: string]: string | null }
    Chapter?: { [key: string]: string | null }
    BoxRear?: { [key: string]: string | null }
    Profile?: { [key: string]: string | null }
  } | null
  SeriesStudio?: string | null
  ParentThumbItemId?: string | null
  ParentThumbImageTag?: string | null
  ParentPrimaryImageItemId?: string | null
  ParentPrimaryImageTag?: string | null
  Chapters?: readonly Schema.Schema.Type<typeof ChapterInfoSchema>[] | null
  Trickplay?: {
    [key: string]: { [key: string]: Schema.Schema.Type<typeof TrickplayInfoDtoSchema> } | null
  } | null
  LocationType?: Schema.Schema.Type<typeof LocationTypeSchema>
  IsoType?: Schema.Schema.Type<typeof IsoTypeSchema>
  MediaType?: Schema.Schema.Type<typeof MediaTypeSchema>
  EndDate?: string | null
  LockedFields?: readonly Schema.Schema.Type<typeof MetadataFieldSchema>[] | null
  TrailerCount?: number | null
  MovieCount?: number | null
  SeriesCount?: number | null
  ProgramCount?: number | null
  EpisodeCount?: number | null
  SongCount?: number | null
  AlbumCount?: number | null
  ArtistCount?: number | null
  MusicVideoCount?: number | null
  LockData?: boolean | null
  Width?: number | null
  Height?: number | null
  CameraMake?: string | null
  CameraModel?: string | null
  Software?: string | null
  ExposureTime?: number | null
  FocalLength?: number | null
  ImageOrientation?: Schema.Schema.Type<typeof ImageOrientationSchema>
  Aperture?: number | null
  ShutterSpeed?: number | null
  Latitude?: number | null
  Longitude?: number | null
  Altitude?: number | null
  IsoSpeedRating?: number | null
  SeriesTimerId?: string | null
  ProgramId?: string | null
  ChannelPrimaryImageTag?: string | null
  StartDate?: string | null
  CompletionPercentage?: number | null
  IsRepeat?: boolean | null
  EpisodeTitle?: string | null
  ChannelType?: Schema.Schema.Type<typeof ChannelTypeSchema>
  Audio?: Schema.Schema.Type<typeof ProgramAudioSchema>
  IsMovie?: boolean | null
  IsSports?: boolean | null
  IsSeries?: boolean | null
  IsLive?: boolean | null
  IsNews?: boolean | null
  IsKids?: boolean | null
  IsPremiere?: boolean | null
  TimerId?: string | null
  NormalizationGain?: number | null
  AlbumNormalizationGain?: number | null
  CurrentProgram?: BaseItemDtoType
  OriginalLanguage?: string | null
}

export const BaseItemDtoSchema: Schema.Codec<BaseItemDtoType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    OriginalTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ServerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the server identifier.' }),
    ),
    Id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the id.' }),
    ),
    Etag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the etag.' }),
    ),
    SourceType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the type of the source.',
      }),
    ),
    PlaylistItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the playlist item identifier.',
      }),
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
    ExtraType: Schema.optionalKey(Schema.NullOr(ExtraTypeSchema)),
    AirsBeforeSeasonNumber: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())),
    ),
    AirsAfterSeasonNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    AirsBeforeEpisodeNumber: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())),
    ),
    CanDelete: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    CanDownload: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    HasLyrics: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    HasSubtitles: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    PreferredMetadataLanguage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    PreferredMetadataCountryCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Container: Schema.optionalKey(Schema.NullOr(Schema.String)),
    SortName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name of the sort.' }),
    ),
    ForcedSortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Video3DFormat: Schema.optionalKey(
      Schema.NullOr(Video3DFormatSchema).annotate({
        description: 'Gets or sets the video3 D format.',
      }),
    ),
    PremiereDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the premiere date.' }),
    ),
    ExternalUrls: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ExternalUrlSchema)).annotate({
        description: 'Gets or sets the external urls.',
      }),
    ),
    MediaSources: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MediaSourceInfoSchema)).annotate({
        description: 'Gets or sets the media versions.',
      }),
    ),
    CriticRating: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({ description: 'Gets or sets the critic rating.' }),
    ),
    ProductionLocations: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    EnableMediaSourceDisplay: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    OfficialRating: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the official rating.' }),
    ),
    CustomRating: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the custom rating.' }),
    ),
    ChannelId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the channel identifier.',
      }),
    ),
    ChannelName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Overview: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the overview.' }),
    ),
    Taglines: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the taglines.',
      }),
    ),
    Genres: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the genres.',
      }),
    ),
    CommunityRating: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({ description: 'Gets or sets the community rating.' }),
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
    PlayAccess: Schema.optionalKey(
      Schema.NullOr(PlayAccessSchema).annotate({ description: 'Gets or sets the play access.' }),
    ),
    AspectRatio: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the aspect ratio.' }),
    ),
    ProductionYear: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the production year.',
      }),
    ),
    IsPlaceHolder: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is place holder.',
      }),
    ),
    Number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the number.' }),
    ),
    ChannelNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
    ParentIndexNumber: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the parent index number.',
      }),
    ),
    RemoteTrailers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MediaUrlSchema)).annotate({
        description: 'Gets or sets the trailer urls.',
      }),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    IsHD: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is HD.',
      }),
    ),
    IsFolder: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is folder.',
      }),
    ),
    ParentId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the parent id.',
      }),
    ),
    Type: Schema.optionalKey(BaseItemKindSchema.annotate({ description: 'The base item kind.' })),
    People: Schema.optionalKey(
      Schema.NullOr(Schema.Array(BaseItemPersonSchema)).annotate({
        description: 'Gets or sets the people.',
      }),
    ),
    Studios: Schema.optionalKey(
      Schema.NullOr(Schema.Array(NameGuidPairSchema)).annotate({
        description: 'Gets or sets the studios.',
      }),
    ),
    GenreItems: Schema.optionalKey(Schema.NullOr(Schema.Array(NameGuidPairSchema))),
    ParentLogoItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description:
          'Gets or sets whether the item has a logo, this will hold the Id of the Parent that has one.',
      }),
    ),
    ParentBackdropItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description:
          'Gets or sets whether the item has any backdrops, this will hold the Id of the Parent that has one.',
      }),
    ),
    ParentBackdropImageTags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the parent backdrop image tags.',
      }),
    ),
    LocalTrailerCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the local trailer count.',
      }),
    ),
    UserData: Schema.optionalKey(
      Schema.NullOr(UserItemDataDtoSchema).annotate({
        description:
          "Gets or sets the user data for this item based on the user it's being requested for.",
      }),
    ),
    RecursiveItemCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the recursive item count.',
      }),
    ),
    ChildCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the child count.',
      }),
    ),
    SeriesName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the series.',
      }),
    ),
    SeriesId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the series id.',
      }),
    ),
    SeasonId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the season identifier.',
      }),
    ),
    SpecialFeatureCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the special feature count.',
      }),
    ),
    DisplayPreferencesId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the display preferences id.',
      }),
    ),
    Status: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the status.' }),
    ),
    AirTime: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the air time.' }),
    ),
    AirDays: Schema.optionalKey(
      Schema.NullOr(Schema.Array(DayOfWeekSchema)).annotate({
        description: 'Gets or sets the air days.',
      }),
    ),
    Tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the tags.',
      }),
    ),
    PrimaryImageAspectRatio: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Gets or sets the primary image aspect ratio, after image enhancements.',
      }),
    ),
    Artists: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the artists.',
      }),
    ),
    ArtistItems: Schema.optionalKey(
      Schema.NullOr(Schema.Array(NameGuidPairSchema)).annotate({
        description: 'Gets or sets the artist items.',
      }),
    ),
    Album: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the album.' }),
    ),
    CollectionType: Schema.optionalKey(
      Schema.NullOr(CollectionTypeSchema).annotate({
        description: 'Gets or sets the type of the collection.',
      }),
    ),
    DisplayOrder: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the display order.' }),
    ),
    AlbumId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the album id.',
      }),
    ),
    AlbumPrimaryImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the album image tag.' }),
    ),
    SeriesPrimaryImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the series primary image tag.',
      }),
    ),
    AlbumArtist: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the album artist.' }),
    ),
    AlbumArtists: Schema.optionalKey(
      Schema.NullOr(Schema.Array(NameGuidPairSchema)).annotate({
        description: 'Gets or sets the album artists.',
      }),
    ),
    SeasonName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the season.',
      }),
    ),
    MediaStreams: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MediaStreamSchema)).annotate({
        description: 'Gets or sets the media streams.',
      }),
    ),
    VideoType: Schema.optionalKey(
      Schema.NullOr(VideoTypeSchema).annotate({
        description: 'Gets or sets the type of the video.',
      }),
    ),
    PartCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the part count.',
      }),
    ),
    MediaSourceCount: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    ImageTags: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))).annotate({
        description: 'Gets or sets the image tags.',
      }),
    ),
    BackdropImageTags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the backdrop image tags.',
      }),
    ),
    ScreenshotImageTags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the screenshot image tags.',
      }),
    ),
    ParentLogoImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the parent logo image tag.',
      }),
    ),
    ParentArtItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description:
          'Gets or sets whether the item has fan art, this will hold the Id of the Parent that has one.',
      }),
    ),
    ParentArtImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the parent art image tag.',
      }),
    ),
    SeriesThumbImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the series thumb image tag.',
      }),
    ),
    ImageBlurHashes: Schema.optionalKey(
      Schema.NullOr(
        Schema.StructWithRest(
          Schema.Struct({
            Primary: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            Art: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            Backdrop: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.NullOr(Schema.String)),
            ),
            Banner: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            Logo: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            Thumb: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            Disc: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            Box: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            Screenshot: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.NullOr(Schema.String)),
            ),
            Menu: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            Chapter: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            BoxRear: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
            Profile: Schema.optionalKey(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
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
              ].includes(key),
            ),
          ),
        ),
      ).annotate({
        description:
          'Gets or sets the blurhashes for the image tags.\nMaps image type to dictionary mapping image tag to blurhash value.',
      }),
    ),
    SeriesStudio: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the series studio.' }),
    ),
    ParentThumbItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the parent thumb item id.',
      }),
    ),
    ParentThumbImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the parent thumb image tag.',
      }),
    ),
    ParentPrimaryImageItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the parent primary image item identifier.',
      }),
    ),
    ParentPrimaryImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the parent primary image tag.',
      }),
    ),
    Chapters: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ChapterInfoSchema)).annotate({
        description: 'Gets or sets the chapters.',
      }),
    ),
    Trickplay: Schema.optionalKey(
      Schema.NullOr(
        Schema.Record(
          Schema.String,
          Schema.NullOr(Schema.Record(Schema.String, TrickplayInfoDtoSchema)),
        ),
      ).annotate({ description: 'Gets or sets the trickplay manifest.' }),
    ),
    LocationType: Schema.optionalKey(
      Schema.NullOr(LocationTypeSchema).annotate({
        description: 'Gets or sets the type of the location.',
      }),
    ),
    IsoType: Schema.optionalKey(
      Schema.NullOr(IsoTypeSchema).annotate({ description: 'Gets or sets the type of the iso.' }),
    ),
    MediaType: MediaTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('Unknown'))).annotate(
      { description: 'Media types.' },
    ),
    EndDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the end date.' }),
    ),
    LockedFields: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MetadataFieldSchema)).annotate({
        description: 'Gets or sets the locked fields.',
      }),
    ),
    TrailerCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the trailer count.',
      }),
    ),
    MovieCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the movie count.',
      }),
    ),
    SeriesCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the series count.',
      }),
    ),
    ProgramCount: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    EpisodeCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the episode count.',
      }),
    ),
    SongCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the song count.',
      }),
    ),
    AlbumCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the album count.',
      }),
    ),
    ArtistCount: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    MusicVideoCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the music video count.',
      }),
    ),
    LockData: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether [enable internet providers].',
      }),
    ),
    Width: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    Height: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    CameraMake: Schema.optionalKey(Schema.NullOr(Schema.String)),
    CameraModel: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Software: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ExposureTime: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    FocalLength: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    ImageOrientation: Schema.optionalKey(Schema.NullOr(ImageOrientationSchema)),
    Aperture: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    ShutterSpeed: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    Latitude: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    Longitude: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    Altitude: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    IsoSpeedRating: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    SeriesTimerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the series timer identifier.',
      }),
    ),
    ProgramId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the program identifier.',
      }),
    ),
    ChannelPrimaryImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the channel primary image tag.',
      }),
    ),
    StartDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the start date of the recording, in UTC.' }),
    ),
    CompletionPercentage: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Gets or sets the completion percentage.',
      }),
    ),
    IsRepeat: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is repeat.',
      }),
    ),
    EpisodeTitle: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the episode title.' }),
    ),
    ChannelType: Schema.optionalKey(
      Schema.NullOr(ChannelTypeSchema).annotate({
        description: 'Gets or sets the type of the channel.',
      }),
    ),
    Audio: Schema.optionalKey(
      Schema.NullOr(ProgramAudioSchema).annotate({ description: 'Gets or sets the audio.' }),
    ),
    IsMovie: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is movie.',
      }),
    ),
    IsSports: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is sports.',
      }),
    ),
    IsSeries: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is series.',
      }),
    ),
    IsLive: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is live.',
      }),
    ),
    IsNews: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is news.',
      }),
    ),
    IsKids: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is kids.',
      }),
    ),
    IsPremiere: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is premiere.',
      }),
    ),
    TimerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the timer identifier.' }),
    ),
    NormalizationGain: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({ description: 'Gets or sets the gain required for audio normalization.' }),
    ),
    AlbumNormalizationGain: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({
        description:
          'Gets or sets the gain required for audio normalization. This field is inherited from music album normalization gain.',
      }),
    ),
    CurrentProgram: Schema.optionalKey(
      Schema.NullOr(Schema.suspend(() => BaseItemDtoSchema)).annotate({
        description: 'Gets or sets the current program.',
      }),
    ),
    OriginalLanguage: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'OriginalTitle',
          'ServerId',
          'Id',
          'Etag',
          'SourceType',
          'PlaylistItemId',
          'DateCreated',
          'DateLastMediaAdded',
          'ExtraType',
          'AirsBeforeSeasonNumber',
          'AirsAfterSeasonNumber',
          'AirsBeforeEpisodeNumber',
          'CanDelete',
          'CanDownload',
          'HasLyrics',
          'HasSubtitles',
          'PreferredMetadataLanguage',
          'PreferredMetadataCountryCode',
          'Container',
          'SortName',
          'ForcedSortName',
          'Video3DFormat',
          'PremiereDate',
          'ExternalUrls',
          'MediaSources',
          'CriticRating',
          'ProductionLocations',
          'Path',
          'EnableMediaSourceDisplay',
          'OfficialRating',
          'CustomRating',
          'ChannelId',
          'ChannelName',
          'Overview',
          'Taglines',
          'Genres',
          'CommunityRating',
          'CumulativeRunTimeTicks',
          'RunTimeTicks',
          'PlayAccess',
          'AspectRatio',
          'ProductionYear',
          'IsPlaceHolder',
          'Number',
          'ChannelNumber',
          'IndexNumber',
          'IndexNumberEnd',
          'ParentIndexNumber',
          'RemoteTrailers',
          'ProviderIds',
          'IsHD',
          'IsFolder',
          'ParentId',
          'Type',
          'People',
          'Studios',
          'GenreItems',
          'ParentLogoItemId',
          'ParentBackdropItemId',
          'ParentBackdropImageTags',
          'LocalTrailerCount',
          'UserData',
          'RecursiveItemCount',
          'ChildCount',
          'SeriesName',
          'SeriesId',
          'SeasonId',
          'SpecialFeatureCount',
          'DisplayPreferencesId',
          'Status',
          'AirTime',
          'AirDays',
          'Tags',
          'PrimaryImageAspectRatio',
          'Artists',
          'ArtistItems',
          'Album',
          'CollectionType',
          'DisplayOrder',
          'AlbumId',
          'AlbumPrimaryImageTag',
          'SeriesPrimaryImageTag',
          'AlbumArtist',
          'AlbumArtists',
          'SeasonName',
          'MediaStreams',
          'VideoType',
          'PartCount',
          'MediaSourceCount',
          'ImageTags',
          'BackdropImageTags',
          'ScreenshotImageTags',
          'ParentLogoImageTag',
          'ParentArtItemId',
          'ParentArtImageTag',
          'SeriesThumbImageTag',
          'ImageBlurHashes',
          'SeriesStudio',
          'ParentThumbItemId',
          'ParentThumbImageTag',
          'ParentPrimaryImageItemId',
          'ParentPrimaryImageTag',
          'Chapters',
          'Trickplay',
          'LocationType',
          'IsoType',
          'MediaType',
          'EndDate',
          'LockedFields',
          'TrailerCount',
          'MovieCount',
          'SeriesCount',
          'ProgramCount',
          'EpisodeCount',
          'SongCount',
          'AlbumCount',
          'ArtistCount',
          'MusicVideoCount',
          'LockData',
          'Width',
          'Height',
          'CameraMake',
          'CameraModel',
          'Software',
          'ExposureTime',
          'FocalLength',
          'ImageOrientation',
          'Aperture',
          'ShutterSpeed',
          'Latitude',
          'Longitude',
          'Altitude',
          'IsoSpeedRating',
          'SeriesTimerId',
          'ProgramId',
          'ChannelPrimaryImageTag',
          'StartDate',
          'CompletionPercentage',
          'IsRepeat',
          'EpisodeTitle',
          'ChannelType',
          'Audio',
          'IsMovie',
          'IsSports',
          'IsSeries',
          'IsLive',
          'IsNews',
          'IsKids',
          'IsPremiere',
          'TimerId',
          'NormalizationGain',
          'AlbumNormalizationGain',
          'CurrentProgram',
          'OriginalLanguage',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'This is strictly used as a data transfer object from the api layer.\nThis holds information about a BaseItem in a format that is convenient for the client.',
  })
  .annotate({ identifier: 'BaseItemDto' })

export type BaseItemDto = Schema.Schema.Type<typeof BaseItemDtoSchema>

export const ThemeMediaResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Items: Schema.optionalKey(
      Schema.Array(BaseItemDtoSchema).annotate({ description: 'Gets or sets the items.' }),
    ),
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the total number of records available.',
      }),
    ),
    StartIndex: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the index of the first record in Items.',
      }),
    ),
    OwnerId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the owner id.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Items', 'TotalRecordCount', 'StartIndex', 'OwnerId'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class ThemeMediaResult.' })
  .annotate({ identifier: 'ThemeMediaResult' })

export type ThemeMediaResult = Schema.Schema.Type<typeof ThemeMediaResultSchema>

export const AllThemeMediaResultSchema = Schema.StructWithRest(
  Schema.Struct({
    ThemeVideosResult: Schema.optionalKey(
      Schema.NullOr(ThemeMediaResultSchema).annotate({ description: 'Class ThemeMediaResult.' }),
    ),
    ThemeSongsResult: Schema.optionalKey(
      Schema.NullOr(ThemeMediaResultSchema).annotate({ description: 'Class ThemeMediaResult.' }),
    ),
    SoundtrackSongsResult: Schema.optionalKey(
      Schema.NullOr(ThemeMediaResultSchema).annotate({ description: 'Class ThemeMediaResult.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['ThemeVideosResult', 'ThemeSongsResult', 'SoundtrackSongsResult'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AllThemeMediaResult' })

export type AllThemeMediaResult = Schema.Schema.Type<typeof AllThemeMediaResultSchema>

export const ArtistInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    OriginalTitle: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the original title.' }),
    ),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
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
    IsAutomated: Schema.optionalKey(Schema.Boolean),
    SongInfos: Schema.optionalKey(Schema.Array(SongInfoSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'OriginalTitle',
          'Path',
          'MetadataLanguage',
          'MetadataCountryCode',
          'ProviderIds',
          'Year',
          'IndexNumber',
          'ParentIndexNumber',
          'PremiereDate',
          'IsAutomated',
          'SongInfos',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ArtistInfo' })

export type ArtistInfo = Schema.Schema.Type<typeof ArtistInfoSchema>

export const ArtistInfoRemoteSearchQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    SearchInfo: Schema.optionalKey(Schema.NullOr(ArtistInfoSchema)),
    ItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    SearchProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the provider name to search within if set.',
      }),
    ),
    IncludeDisabledProviders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['SearchInfo', 'ItemId', 'SearchProviderName', 'IncludeDisabledProviders'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ArtistInfoRemoteSearchQuery' })

export type ArtistInfoRemoteSearchQuery = Schema.Schema.Type<
  typeof ArtistInfoRemoteSearchQuerySchema
>

export const AuthenticateUserByNameSchema = Schema.StructWithRest(
  Schema.Struct({
    Username: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the username.' }),
    ),
    Pw: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the plain text password.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Username', 'Pw'].includes(key)),
    ),
  )
  .annotate({ description: 'The authenticate user by name request body.' })
  .annotate({ identifier: 'AuthenticateUserByName' })

export type AuthenticateUserByName = Schema.Schema.Type<typeof AuthenticateUserByNameSchema>

export const AuthenticationInfoSchema = Schema.StructWithRest(
  Schema.Struct({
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
    AccessToken: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the access token.' }),
    ),
    DeviceId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the device identifier.' }),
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
    DeviceName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the device.',
      }),
    ),
    UserId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the user identifier.',
      }),
    ),
    IsActive: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is active.',
      }),
    ),
    DateCreated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the date created.' }),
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
    DateLastActivity: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    UserName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Id',
          'AccessToken',
          'DeviceId',
          'AppName',
          'AppVersion',
          'DeviceName',
          'UserId',
          'IsActive',
          'DateCreated',
          'DateRevoked',
          'DateLastActivity',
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
      Schema.Array(AuthenticationInfoSchema).annotate({ description: 'Gets or sets the items.' }),
    ),
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the total number of records available.',
      }),
    ),
    StartIndex: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the index of the first record in Items.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Items', 'TotalRecordCount', 'StartIndex'].includes(key)),
    ),
  )
  .annotate({ description: 'Query result container.' })
  .annotate({ identifier: 'AuthenticationInfoQueryResult' })

export type AuthenticationInfoQueryResult = Schema.Schema.Type<
  typeof AuthenticationInfoQueryResultSchema
>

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
    PlayDefaultAudioTrack: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [play default audio track].',
      }),
    ),
    SubtitleLanguagePreference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the subtitle language preference.',
      }),
    ),
    DisplayMissingEpisodes: Schema.optionalKey(Schema.Boolean),
    GroupedFolders: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
    SubtitleMode: Schema.optionalKey(
      SubtitlePlaybackModeSchema.annotate({
        description: 'An enum representing a subtitle playback mode.',
      }),
    ),
    DisplayCollectionsView: Schema.optionalKey(Schema.Boolean),
    EnableLocalPassword: Schema.optionalKey(Schema.Boolean),
    OrderedViews: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
    LatestItemsExcludes: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
    MyMediaExcludes: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
    HidePlayedInLatest: Schema.optionalKey(Schema.Boolean),
    RememberAudioSelections: Schema.optionalKey(Schema.Boolean),
    RememberSubtitleSelections: Schema.optionalKey(Schema.Boolean),
    EnableNextEpisodeAutoPlay: Schema.optionalKey(Schema.Boolean),
    CastReceiverId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the id of the selected cast receiver.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AudioLanguagePreference',
          'PlayDefaultAudioTrack',
          'SubtitleLanguagePreference',
          'DisplayMissingEpisodes',
          'GroupedFolders',
          'SubtitleMode',
          'DisplayCollectionsView',
          'EnableLocalPassword',
          'OrderedViews',
          'LatestItemsExcludes',
          'MyMediaExcludes',
          'HidePlayedInLatest',
          'RememberAudioSelections',
          'RememberSubtitleSelections',
          'EnableNextEpisodeAutoPlay',
          'CastReceiverId',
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
    IsAdministrator: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is administrator.',
      }),
    ),
    IsHidden: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is hidden.',
      }),
    ),
    EnableCollectionManagement: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description: 'Gets or sets a value indicating whether this instance can manage collections.',
    }),
    EnableSubtitleManagement: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description: 'Gets or sets a value indicating whether this instance can manage subtitles.',
    }),
    EnableLyricManagement: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description: 'Gets or sets a value indicating whether this user can manage lyrics.',
    }),
    IsDisabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is disabled.',
      }),
    ),
    MaxParentalRating: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the max parental rating.',
      }),
    ),
    MaxParentalSubRating: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    BlockedTags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    AllowedTags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    EnableUserPreferenceAccess: Schema.optionalKey(Schema.Boolean),
    AccessSchedules: Schema.optionalKey(Schema.NullOr(Schema.Array(AccessScheduleSchema))),
    BlockUnratedItems: Schema.optionalKey(Schema.NullOr(Schema.Array(UnratedItemSchema))),
    EnableRemoteControlOfOtherUsers: Schema.optionalKey(Schema.Boolean),
    EnableSharedDeviceControl: Schema.optionalKey(Schema.Boolean),
    EnableRemoteAccess: Schema.optionalKey(Schema.Boolean),
    EnableLiveTvManagement: Schema.optionalKey(Schema.Boolean),
    EnableLiveTvAccess: Schema.optionalKey(Schema.Boolean),
    EnableMediaPlayback: Schema.optionalKey(Schema.Boolean),
    EnableAudioPlaybackTranscoding: Schema.optionalKey(Schema.Boolean),
    EnableVideoPlaybackTranscoding: Schema.optionalKey(Schema.Boolean),
    EnablePlaybackRemuxing: Schema.optionalKey(Schema.Boolean),
    ForceRemoteSourceTranscoding: Schema.optionalKey(Schema.Boolean),
    EnableContentDeletion: Schema.optionalKey(Schema.Boolean),
    EnableContentDeletionFromFolders: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)),
    ),
    EnableContentDownloading: Schema.optionalKey(Schema.Boolean),
    EnableSyncTranscoding: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [enable synchronize].',
      }),
    ),
    EnableMediaConversion: Schema.optionalKey(Schema.Boolean),
    EnabledDevices: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    EnableAllDevices: Schema.optionalKey(Schema.Boolean),
    EnabledChannels: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))),
    ),
    EnableAllChannels: Schema.optionalKey(Schema.Boolean),
    EnabledFolders: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))),
    ),
    EnableAllFolders: Schema.optionalKey(Schema.Boolean),
    InvalidLoginAttemptCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    LoginAttemptsBeforeLockout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    MaxActiveSessions: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    EnablePublicSharing: Schema.optionalKey(Schema.Boolean),
    BlockedMediaFolders: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))),
    ),
    BlockedChannels: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))),
    ),
    RemoteClientBitrateLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    AuthenticationProviderId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    PasswordResetProviderId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    SyncPlayAccess: Schema.optionalKey(
      SyncPlayUserAccessTypeSchema.annotate({
        description: 'Gets or sets a value indicating what SyncPlay features the user can access.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'IsAdministrator',
          'IsHidden',
          'EnableCollectionManagement',
          'EnableSubtitleManagement',
          'EnableLyricManagement',
          'IsDisabled',
          'MaxParentalRating',
          'MaxParentalSubRating',
          'BlockedTags',
          'AllowedTags',
          'EnableUserPreferenceAccess',
          'AccessSchedules',
          'BlockUnratedItems',
          'EnableRemoteControlOfOtherUsers',
          'EnableSharedDeviceControl',
          'EnableRemoteAccess',
          'EnableLiveTvManagement',
          'EnableLiveTvAccess',
          'EnableMediaPlayback',
          'EnableAudioPlaybackTranscoding',
          'EnableVideoPlaybackTranscoding',
          'EnablePlaybackRemuxing',
          'ForceRemoteSourceTranscoding',
          'EnableContentDeletion',
          'EnableContentDeletionFromFolders',
          'EnableContentDownloading',
          'EnableSyncTranscoding',
          'EnableMediaConversion',
          'EnabledDevices',
          'EnableAllDevices',
          'EnabledChannels',
          'EnableAllChannels',
          'EnabledFolders',
          'EnableAllFolders',
          'InvalidLoginAttemptCount',
          'LoginAttemptsBeforeLockout',
          'MaxActiveSessions',
          'EnablePublicSharing',
          'BlockedMediaFolders',
          'BlockedChannels',
          'RemoteClientBitrateLimit',
          'AuthenticationProviderId',
          'PasswordResetProviderId',
          'SyncPlayAccess',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UserPolicy' })

export type UserPolicy = Schema.Schema.Type<typeof UserPolicySchema>

export const UserDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    ServerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the server identifier.' }),
    ),
    ServerName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Gets or sets the name of the server.\nThis is not used by the server and is for client-side usage only.',
      }),
    ),
    Id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the id.' }),
    ),
    PrimaryImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the primary image tag.' }),
    ),
    HasPassword: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance has password.',
        jsonSchemaDeprecated: true,
      }),
    ),
    HasConfiguredPassword: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Gets or sets a value indicating whether this instance has configured password.',
        jsonSchemaDeprecated: true,
      }),
    ),
    HasConfiguredEasyPassword: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Gets or sets a value indicating whether this instance has configured easy password.',
        jsonSchemaDeprecated: true,
      }),
    ),
    EnableAutoLogin: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets whether async login is enabled or not.',
      }),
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
    LastActivityDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the last activity date.' }),
    ),
    Configuration: Schema.optionalKey(
      Schema.NullOr(UserConfigurationSchema).annotate({
        description: 'Gets or sets the configuration.',
      }),
    ),
    Policy: Schema.optionalKey(
      Schema.NullOr(UserPolicySchema).annotate({ description: 'Gets or sets the policy.' }),
    ),
    PrimaryImageAspectRatio: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Gets or sets the primary image aspect ratio.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'ServerId',
          'ServerName',
          'Id',
          'PrimaryImageTag',
          'HasPassword',
          'HasConfiguredPassword',
          'HasConfiguredEasyPassword',
          'EnableAutoLogin',
          'LastLoginDate',
          'LastActivityDate',
          'Configuration',
          'Policy',
          'PrimaryImageAspectRatio',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class UserDto.' })
  .annotate({ identifier: 'UserDto' })

export type UserDto = Schema.Schema.Type<typeof UserDtoSchema>

export const PlayMethodSchema = Schema.Literals(['Transcode', 'DirectStream', 'DirectPlay'])
  .annotate({ description: 'The play method.' })
  .annotate({ identifier: 'PlayMethod' })

export type PlayMethod = Schema.Schema.Type<typeof PlayMethodSchema>

export const RepeatModeSchema = Schema.Literals(['RepeatNone', 'RepeatAll', 'RepeatOne'])
  .annotate({ description: 'The repeat mode of a play queue.' })
  .annotate({ identifier: 'RepeatMode' })

export type RepeatMode = Schema.Schema.Type<typeof RepeatModeSchema>

export const PlaybackOrderSchema = Schema.Literals(['Default', 'Shuffle'])
  .annotate({ description: 'Enum PlaybackOrder.' })
  .annotate({ identifier: 'PlaybackOrder' })

export type PlaybackOrder = Schema.Schema.Type<typeof PlaybackOrderSchema>

export const PlayerStateInfoSchema = Schema.StructWithRest(
  Schema.Struct({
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
    CanSeek: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance can seek.',
      }),
    ),
    IsPaused: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is paused.',
      }),
    ),
    IsMuted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is muted.',
      }),
    ),
    VolumeLevel: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the volume level.',
      }),
    ),
    AudioStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the index of the now playing audio stream.',
      }),
    ),
    SubtitleStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the index of the now playing subtitle stream.',
      }),
    ),
    MediaSourceId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the now playing media version identifier.',
      }),
    ),
    PlayMethod: Schema.optionalKey(
      Schema.NullOr(PlayMethodSchema).annotate({ description: 'Gets or sets the play method.' }),
    ),
    RepeatMode: Schema.optionalKey(
      RepeatModeSchema.annotate({ description: 'Gets or sets the repeat mode.' }),
    ),
    PlaybackOrder: Schema.optionalKey(
      PlaybackOrderSchema.annotate({ description: 'Gets or sets the playback order.' }),
    ),
    LiveStreamId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the now playing live stream identifier.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'PositionTicks',
          'CanSeek',
          'IsPaused',
          'IsMuted',
          'VolumeLevel',
          'AudioStreamIndex',
          'SubtitleStreamIndex',
          'MediaSourceId',
          'PlayMethod',
          'RepeatMode',
          'PlaybackOrder',
          'LiveStreamId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PlayerStateInfo' })

export type PlayerStateInfo = Schema.Schema.Type<typeof PlayerStateInfoSchema>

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
  'SetMaxStreamingBitrate',
  'SetPlaybackOrder',
])
  .annotate({ description: 'This exists simply to identify a set of known commands.' })
  .annotate({ identifier: 'GeneralCommandType' })

export type GeneralCommandType = Schema.Schema.Type<typeof GeneralCommandTypeSchema>

export const DlnaProfileTypeSchema = Schema.Literals([
  'Audio',
  'Video',
  'Photo',
  'Subtitle',
  'Lyric',
]).annotate({ identifier: 'DlnaProfileType' })

export type DlnaProfileType = Schema.Schema.Type<typeof DlnaProfileTypeSchema>

export const DirectPlayProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    Container: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the container.' }),
    ),
    AudioCodec: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the audio codec.' }),
    ),
    VideoCodec: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the video codec.' }),
    ),
    Type: Schema.optionalKey(
      DlnaProfileTypeSchema.annotate({ description: 'Gets or sets the Dlna profile type.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Container', 'AudioCodec', 'VideoCodec', 'Type'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Defines the MediaBrowser.Model.Dlna.DirectPlayProfile.' })
  .annotate({ identifier: 'DirectPlayProfile' })

export type DirectPlayProfile = Schema.Schema.Type<typeof DirectPlayProfileSchema>

export const TranscodeSeekInfoSchema = Schema.Literals(['Auto', 'Bytes'])
  .annotate({ description: 'The transcode seek info.' })
  .annotate({ identifier: 'TranscodeSeekInfo' })

export type TranscodeSeekInfo = Schema.Schema.Type<typeof TranscodeSeekInfoSchema>

export const EncodingContextSchema = Schema.Literals(['Streaming', 'Static'])
  .annotate({ description: 'The encoding context.' })
  .annotate({ identifier: 'EncodingContext' })

export type EncodingContext = Schema.Schema.Type<typeof EncodingContextSchema>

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
  'VideoRangeType',
  'NumStreams',
  'VideoRotation',
]).annotate({ identifier: 'ProfileConditionValue' })

export type ProfileConditionValue = Schema.Schema.Type<typeof ProfileConditionValueSchema>

export const ProfileConditionSchema = Schema.StructWithRest(
  Schema.Struct({
    Condition: Schema.optionalKey(ProfileConditionTypeSchema),
    Property: Schema.optionalKey(ProfileConditionValueSchema),
    Value: Schema.optionalKey(Schema.NullOr(Schema.String)),
    IsRequired: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Condition', 'Property', 'Value', 'IsRequired'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ProfileCondition' })

export type ProfileCondition = Schema.Schema.Type<typeof ProfileConditionSchema>

export const TranscodingProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    Container: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the container.' }),
    ),
    Type: Schema.optionalKey(
      DlnaProfileTypeSchema.annotate({ description: 'Gets or sets the DLNA profile type.' }),
    ),
    VideoCodec: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the video codec.' }),
    ),
    AudioCodec: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the audio codec.' }),
    ),
    Protocol: Schema.optionalKey(
      MediaStreamProtocolSchema.annotate({
        description: 'Media streaming protocol.\nLowercase for backwards compatibility.',
      }),
    ),
    EstimateContentLength: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Gets or sets a value indicating whether the content length should be estimated.',
    }),
    EnableMpegtsM2TsMode: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Gets or sets a value indicating whether M2TS mode is enabled.' }),
    TranscodeSeekInfo: TranscodeSeekInfoSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('Auto')),
    ).annotate({ description: 'Gets or sets the transcoding seek info mode.' }),
    CopyTimestamps: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      { description: 'Gets or sets a value indicating whether timestamps should be copied.' },
    ),
    Context: EncodingContextSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('Streaming')),
    ).annotate({ description: 'Gets or sets the encoding context.' }),
    EnableSubtitlesInManifest: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description: 'Gets or sets a value indicating whether subtitles are allowed in the manifest.',
    }),
    MaxAudioChannels: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the maximum audio channels.',
      }),
    ),
    MinSegments: Schema.Number.check(Schema.isInt32())
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({ description: 'Gets or sets the minimum amount of segments.' }),
    SegmentLength: Schema.Number.check(Schema.isInt32())
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({ description: 'Gets or sets the segment length.' }),
    BreakOnNonKeyFrames: Schema.NullOr(Schema.Boolean)
      .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
      .annotate({
        description:
          'Gets or sets a value indicating whether breaking the video stream on non-keyframes is supported.',
        jsonSchemaDeprecated: true,
      }),
    Conditions: Schema.optionalKey(
      Schema.Array(ProfileConditionSchema).annotate({
        description: 'Gets or sets the profile conditions.',
      }),
    ),
    EnableAudioVbrEncoding: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description:
        'Gets or sets a value indicating whether variable bitrate encoding is supported.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Container',
          'Type',
          'VideoCodec',
          'AudioCodec',
          'Protocol',
          'EstimateContentLength',
          'EnableMpegtsM2TsMode',
          'TranscodeSeekInfo',
          'CopyTimestamps',
          'Context',
          'EnableSubtitlesInManifest',
          'MaxAudioChannels',
          'MinSegments',
          'SegmentLength',
          'BreakOnNonKeyFrames',
          'Conditions',
          'EnableAudioVbrEncoding',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A class for transcoding profile information.\nNote for client developers: Conditions defined in MediaBrowser.Model.Dlna.CodecProfile has higher priority and can override values defined here.',
  })
  .annotate({ identifier: 'TranscodingProfile' })

export type TranscodingProfile = Schema.Schema.Type<typeof TranscodingProfileSchema>

export const ContainerProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    Type: Schema.optionalKey(
      DlnaProfileTypeSchema.annotate({
        description:
          'Gets or sets the MediaBrowser.Model.Dlna.DlnaProfileType which this container must meet.',
      }),
    ),
    Conditions: Schema.optionalKey(
      Schema.Array(ProfileConditionSchema).annotate({
        description:
          'Gets or sets the list of MediaBrowser.Model.Dlna.ProfileCondition which this container will be applied to.',
      }),
    ),
    Container: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the container(s) which this container must meet.',
      }),
    ),
    SubContainer: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the sub container(s) which this container must meet.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Type', 'Conditions', 'Container', 'SubContainer'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Defines the MediaBrowser.Model.Dlna.ContainerProfile.' })
  .annotate({ identifier: 'ContainerProfile' })

export type ContainerProfile = Schema.Schema.Type<typeof ContainerProfileSchema>

export const CodecTypeSchema = Schema.Literals(['Video', 'VideoAudio', 'Audio'])
  .annotate({ description: 'The codec type of a codec profile.' })
  .annotate({ identifier: 'CodecType' })

export type CodecType = Schema.Schema.Type<typeof CodecTypeSchema>

export const CodecProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    Type: Schema.optionalKey(
      CodecTypeSchema.annotate({
        description:
          'Gets or sets the MediaBrowser.Model.Dlna.CodecType which this container must meet.',
      }),
    ),
    Conditions: Schema.optionalKey(
      Schema.Array(ProfileConditionSchema).annotate({
        description:
          'Gets or sets the list of MediaBrowser.Model.Dlna.ProfileCondition which this profile must meet.',
      }),
    ),
    ApplyConditions: Schema.optionalKey(
      Schema.Array(ProfileConditionSchema).annotate({
        description:
          'Gets or sets the list of MediaBrowser.Model.Dlna.ProfileCondition to apply if this profile is met.',
      }),
    ),
    Codec: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the codec(s) that this profile applies to.',
      }),
    ),
    Container: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the container(s) which this profile will be applied to.',
      }),
    ),
    SubContainer: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the sub-container(s) which this profile will be applied to.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Type', 'Conditions', 'ApplyConditions', 'Codec', 'Container', 'SubContainer'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'Defines the MediaBrowser.Model.Dlna.CodecProfile.' })
  .annotate({ identifier: 'CodecProfile' })

export type CodecProfile = Schema.Schema.Type<typeof CodecProfileSchema>

export const SubtitleProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    Format: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the format.' }),
    ),
    Method: Schema.optionalKey(
      SubtitleDeliveryMethodSchema.annotate({ description: 'Gets or sets the delivery method.' }),
    ),
    DidlMode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the DIDL mode.' }),
    ),
    Language: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the language.' }),
    ),
    Container: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the container.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Format', 'Method', 'DidlMode', 'Language', 'Container'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A class for subtitle profile information.' })
  .annotate({ identifier: 'SubtitleProfile' })

export type SubtitleProfile = Schema.Schema.Type<typeof SubtitleProfileSchema>

export const DeviceProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Gets or sets the name of this device profile. User profiles must have a unique name.',
      }),
    ),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the unique internal identifier.',
      }),
    ),
    MaxStreamingBitrate: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the maximum allowed bitrate for all streamed content.',
      }),
    ),
    MaxStaticBitrate: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description:
          'Gets or sets the maximum allowed bitrate for statically streamed content (= direct played files).',
      }),
    ),
    MusicStreamingTranscodingBitrate: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the maximum allowed bitrate for transcoded music streams.',
      }),
    ),
    MaxStaticMusicBitrate: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description:
          'Gets or sets the maximum allowed bitrate for statically streamed (= direct played) music files.',
      }),
    ),
    DirectPlayProfiles: Schema.optionalKey(
      Schema.Array(DirectPlayProfileSchema).annotate({
        description: 'Gets or sets the direct play profiles.',
      }),
    ),
    TranscodingProfiles: Schema.optionalKey(
      Schema.Array(TranscodingProfileSchema).annotate({
        description: 'Gets or sets the transcoding profiles.',
      }),
    ),
    ContainerProfiles: Schema.optionalKey(
      Schema.Array(ContainerProfileSchema).annotate({
        description:
          'Gets or sets the container profiles. Failing to meet these optional conditions causes transcoding to occur.',
      }),
    ),
    CodecProfiles: Schema.optionalKey(
      Schema.Array(CodecProfileSchema).annotate({
        description: 'Gets or sets the codec profiles.',
      }),
    ),
    SubtitleProfiles: Schema.optionalKey(
      Schema.Array(SubtitleProfileSchema).annotate({
        description: 'Gets or sets the subtitle profiles.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'Id',
          'MaxStreamingBitrate',
          'MaxStaticBitrate',
          'MusicStreamingTranscodingBitrate',
          'MaxStaticMusicBitrate',
          'DirectPlayProfiles',
          'TranscodingProfiles',
          'ContainerProfiles',
          'CodecProfiles',
          'SubtitleProfiles',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A MediaBrowser.Model.Dlna.DeviceProfile represents a set of metadata which determines which content a certain device is able to play.\n\n\nSpecifically, it defines the supported <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.ContainerProfiles">containers</see> and\n<see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.CodecProfiles">codecs</see> (video and/or audio, including codec profiles and levels)\nthe device is able to direct play (without transcoding or remuxing),\nas well as which <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.TranscodingProfiles">containers/codecs to transcode to</see> in case it isn\'t.',
  })
  .annotate({ identifier: 'DeviceProfile' })

export type DeviceProfile = Schema.Schema.Type<typeof DeviceProfileSchema>

export const ClientCapabilitiesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    PlayableMediaTypes: Schema.optionalKey(
      Schema.Array(MediaTypeSchema).annotate({
        description: 'Gets or sets the list of playable media types.',
      }),
    ),
    SupportedCommands: Schema.optionalKey(
      Schema.Array(GeneralCommandTypeSchema).annotate({
        description: 'Gets or sets the list of supported commands.',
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
    DeviceProfile: Schema.optionalKey(
      Schema.NullOr(DeviceProfileSchema).annotate({
        description: 'Gets or sets the device profile.',
      }),
    ),
    AppStoreUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the app store url.' }),
    ),
    IconUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the icon url.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'PlayableMediaTypes',
          'SupportedCommands',
          'SupportsMediaControl',
          'SupportsPersistentIdentifier',
          'DeviceProfile',
          'AppStoreUrl',
          'IconUrl',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Client capabilities dto.' })
  .annotate({ identifier: 'ClientCapabilitiesDto' })

export type ClientCapabilitiesDto = Schema.Schema.Type<typeof ClientCapabilitiesDtoSchema>

export const HardwareAccelerationTypeSchema = Schema.Literals([
  'none',
  'amf',
  'qsv',
  'nvenc',
  'v4l2m2m',
  'vaapi',
  'videotoolbox',
  'rkmpp',
])
  .annotate({ description: 'Enum containing hardware acceleration types.' })
  .annotate({ identifier: 'HardwareAccelerationType' })

export type HardwareAccelerationType = Schema.Schema.Type<typeof HardwareAccelerationTypeSchema>

export const TranscodeReasonSchema = Schema.Literals([
  'ContainerNotSupported',
  'VideoCodecNotSupported',
  'AudioCodecNotSupported',
  'SubtitleCodecNotSupported',
  'AudioIsExternal',
  'SecondaryAudioNotSupported',
  'VideoProfileNotSupported',
  'VideoLevelNotSupported',
  'VideoResolutionNotSupported',
  'VideoBitDepthNotSupported',
  'VideoFramerateNotSupported',
  'RefFramesNotSupported',
  'AnamorphicVideoNotSupported',
  'InterlacedVideoNotSupported',
  'AudioChannelsNotSupported',
  'AudioProfileNotSupported',
  'AudioSampleRateNotSupported',
  'AudioBitDepthNotSupported',
  'ContainerBitrateExceedsLimit',
  'VideoBitrateNotSupported',
  'AudioBitrateNotSupported',
  'UnknownVideoStreamInfo',
  'UnknownAudioStreamInfo',
  'DirectPlayError',
  'VideoRangeTypeNotSupported',
  'VideoCodecTagNotSupported',
  'StreamCountExceedsLimit',
  'VideoRotationNotSupported',
]).annotate({ identifier: 'TranscodeReason' })

export type TranscodeReason = Schema.Schema.Type<typeof TranscodeReasonSchema>

export const TranscodingInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    AudioCodec: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the thread count used for encoding.',
      }),
    ),
    VideoCodec: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the thread count used for encoding.',
      }),
    ),
    Container: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the thread count used for encoding.',
      }),
    ),
    IsVideoDirect: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether the video is passed through.',
      }),
    ),
    IsAudioDirect: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether the audio is passed through.',
      }),
    ),
    Bitrate: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the bitrate.',
      }),
    ),
    Framerate: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({ description: 'Gets or sets the framerate.' }),
    ),
    CompletionPercentage: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Gets or sets the completion percentage.',
      }),
    ),
    Width: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the video width.',
      }),
    ),
    Height: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the video height.',
      }),
    ),
    AudioChannels: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the audio channels.',
      }),
    ),
    HardwareAccelerationType: Schema.optionalKey(
      Schema.NullOr(HardwareAccelerationTypeSchema).annotate({
        description: 'Gets or sets the hardware acceleration type.',
      }),
    ),
    TranscodeReasons: Schema.optionalKey(
      Schema.Array(TranscodeReasonSchema).annotate({
        description: 'Gets or sets the transcode reasons.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AudioCodec',
          'VideoCodec',
          'Container',
          'IsVideoDirect',
          'IsAudioDirect',
          'Bitrate',
          'Framerate',
          'CompletionPercentage',
          'Width',
          'Height',
          'AudioChannels',
          'HardwareAccelerationType',
          'TranscodeReasons',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class holding information on a running transcode.' })
  .annotate({ identifier: 'TranscodingInfo' })

export type TranscodingInfo = Schema.Schema.Type<typeof TranscodingInfoSchema>

export const QueueItemSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the item id.' }),
    ),
    PlaylistItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the playlist item id.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Id', 'PlaylistItemId'].includes(key)),
    ),
  )
  .annotate({ description: 'An item in a play queue.' })
  .annotate({ identifier: 'QueueItem' })

export type QueueItem = Schema.Schema.Type<typeof QueueItemSchema>

export const SessionInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    PlayState: Schema.optionalKey(
      Schema.NullOr(PlayerStateInfoSchema).annotate({
        description: 'Gets or sets the play state.',
      }),
    ),
    AdditionalUsers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(SessionUserInfoSchema)).annotate({
        description: 'Gets or sets the additional users.',
      }),
    ),
    Capabilities: Schema.optionalKey(
      Schema.NullOr(ClientCapabilitiesDtoSchema).annotate({
        description: 'Gets or sets the client capabilities.',
      }),
    ),
    RemoteEndPoint: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the remote end point.' }),
    ),
    PlayableMediaTypes: Schema.optionalKey(
      Schema.Array(MediaTypeSchema).annotate({
        description: 'Gets or sets the playable media types.',
      }),
    ),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the id.' }),
    ),
    UserId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the user id.' }),
    ),
    UserName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the username.' }),
    ),
    Client: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the type of the client.',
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
    LastPausedDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the last paused date.' }),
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
    NowPlayingItem: Schema.optionalKey(
      Schema.NullOr(BaseItemDtoSchema).annotate({
        description: 'Gets or sets the now playing item.',
      }),
    ),
    NowViewingItem: Schema.optionalKey(
      Schema.NullOr(BaseItemDtoSchema).annotate({
        description: 'Gets or sets the now viewing item.',
      }),
    ),
    DeviceId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the device id.' }),
    ),
    ApplicationVersion: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the application version.',
      }),
    ),
    TranscodingInfo: Schema.optionalKey(
      Schema.NullOr(TranscodingInfoSchema).annotate({
        description: 'Gets or sets the transcoding info.',
      }),
    ),
    IsActive: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this session is active.',
      }),
    ),
    SupportsMediaControl: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether the session supports media control.',
      }),
    ),
    SupportsRemoteControl: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether the session supports remote control.',
      }),
    ),
    NowPlayingQueue: Schema.optionalKey(
      Schema.NullOr(Schema.Array(QueueItemSchema)).annotate({
        description: 'Gets or sets the now playing queue.',
      }),
    ),
    HasCustomDeviceName: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether this session has a custom device name.',
      }),
    ),
    PlaylistItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the playlist item id.' }),
    ),
    ServerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the server id.' }),
    ),
    UserPrimaryImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the user primary image tag.',
      }),
    ),
    SupportedCommands: Schema.optionalKey(
      Schema.Array(GeneralCommandTypeSchema).annotate({
        description: 'Gets or sets the supported commands.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'PlayState',
          'AdditionalUsers',
          'Capabilities',
          'RemoteEndPoint',
          'PlayableMediaTypes',
          'Id',
          'UserId',
          'UserName',
          'Client',
          'LastActivityDate',
          'LastPlaybackCheckIn',
          'LastPausedDate',
          'DeviceName',
          'DeviceType',
          'NowPlayingItem',
          'NowViewingItem',
          'DeviceId',
          'ApplicationVersion',
          'TranscodingInfo',
          'IsActive',
          'SupportsMediaControl',
          'SupportsRemoteControl',
          'NowPlayingQueue',
          'HasCustomDeviceName',
          'PlaylistItemId',
          'ServerId',
          'UserPrimaryImageTag',
          'SupportedCommands',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Session info DTO.' })
  .annotate({ identifier: 'SessionInfoDto' })

export type SessionInfoDto = Schema.Schema.Type<typeof SessionInfoDtoSchema>

export const AuthenticationResultSchema = Schema.StructWithRest(
  Schema.Struct({
    User: Schema.optionalKey(
      Schema.NullOr(UserDtoSchema).annotate({ description: 'Class UserDto.' }),
    ),
    SessionInfo: Schema.optionalKey(
      Schema.NullOr(SessionInfoDtoSchema).annotate({ description: 'Session info DTO.' }),
    ),
    AccessToken: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the access token.' }),
    ),
    ServerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the server id.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['User', 'SessionInfo', 'AccessToken', 'ServerId'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A class representing an authentication result.' })
  .annotate({ identifier: 'AuthenticationResult' })

export type AuthenticationResult = Schema.Schema.Type<typeof AuthenticationResultSchema>

export const BackupOptionsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Metadata: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether the archive contains the Metadata contents.',
      }),
    ),
    Trickplay: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether the archive contains the Trickplay contents.',
      }),
    ),
    Subtitles: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether the archive contains the Subtitle contents.',
      }),
    ),
    Database: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether the archive contains the Database contents.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Metadata', 'Trickplay', 'Subtitles', 'Database'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Defines the optional contents of the backup archive.' })
  .annotate({ identifier: 'BackupOptionsDto' })

export type BackupOptionsDto = Schema.Schema.Type<typeof BackupOptionsDtoSchema>

export const BackupManifestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    ServerVersion: Schema.String.annotate({
      description: 'Gets or sets the jellyfin version this backup was created with.',
    }),
    BackupEngineVersion: Schema.String.annotate({
      description: 'Gets or sets the backup engine version this backup was created with.',
    }),
    DateCreated: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Gets or sets the date this backup was created with.' }),
    Path: Schema.String.annotate({
      description: 'Gets or sets the path to the backup on the system.',
    }),
    Options: BackupOptionsDtoSchema.annotate({
      description: 'Gets or sets the contents of the backup archive.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['ServerVersion', 'BackupEngineVersion', 'DateCreated', 'Path', 'Options'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Manifest type for backups internal structure.' })
  .annotate({ identifier: 'BackupManifestDto' })

export type BackupManifestDto = Schema.Schema.Type<typeof BackupManifestDtoSchema>

export const BackupRestoreRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    ArchiveFileName: Schema.String.annotate({
      description:
        'Gets or Sets the name of the backup archive to restore from. Must be present in MediaBrowser.Common.Configuration.IApplicationPaths.BackupPath.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['ArchiveFileName'].includes(key)),
    ),
  )
  .annotate({ description: 'Defines properties used to start a restore process.' })
  .annotate({ identifier: 'BackupRestoreRequestDto' })

export type BackupRestoreRequestDto = Schema.Schema.Type<typeof BackupRestoreRequestDtoSchema>

export const BaseItemDtoQueryResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Items: Schema.optionalKey(
      Schema.Array(BaseItemDtoSchema).annotate({ description: 'Gets or sets the items.' }),
    ),
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the total number of records available.',
      }),
    ),
    StartIndex: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the index of the first record in Items.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Items', 'TotalRecordCount', 'StartIndex'].includes(key)),
    ),
  )
  .annotate({ description: 'Query result container.' })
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
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    OriginalTitle: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the original title.' }),
    ),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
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
    IsAutomated: Schema.optionalKey(Schema.Boolean),
    SeriesName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the series the book belongs to.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'OriginalTitle',
          'Path',
          'MetadataLanguage',
          'MetadataCountryCode',
          'ProviderIds',
          'Year',
          'IndexNumber',
          'ParentIndexNumber',
          'PremiereDate',
          'IsAutomated',
          'SeriesName',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The lookup info for books.' })
  .annotate({ identifier: 'BookInfo' })

export type BookInfo = Schema.Schema.Type<typeof BookInfoSchema>

export const BookInfoRemoteSearchQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    SearchInfo: Schema.optionalKey(
      Schema.NullOr(BookInfoSchema).annotate({ description: 'The lookup info for books.' }),
    ),
    ItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    SearchProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the provider name to search within if set.',
      }),
    ),
    IncludeDisabledProviders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['SearchInfo', 'ItemId', 'SearchProviderName', 'IncludeDisabledProviders'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BookInfoRemoteSearchQuery' })

export type BookInfoRemoteSearchQuery = Schema.Schema.Type<typeof BookInfoRemoteSearchQuerySchema>

export const BoxSetInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    OriginalTitle: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the original title.' }),
    ),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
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
    IsAutomated: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'OriginalTitle',
          'Path',
          'MetadataLanguage',
          'MetadataCountryCode',
          'ProviderIds',
          'Year',
          'IndexNumber',
          'ParentIndexNumber',
          'PremiereDate',
          'IsAutomated',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The lookup info for box sets.' })
  .annotate({ identifier: 'BoxSetInfo' })

export type BoxSetInfo = Schema.Schema.Type<typeof BoxSetInfoSchema>

export const BoxSetInfoRemoteSearchQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    SearchInfo: Schema.optionalKey(
      Schema.NullOr(BoxSetInfoSchema).annotate({ description: 'The lookup info for box sets.' }),
    ),
    ItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    SearchProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the provider name to search within if set.',
      }),
    ),
    IncludeDisabledProviders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['SearchInfo', 'ItemId', 'SearchProviderName', 'IncludeDisabledProviders'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BoxSetInfoRemoteSearchQuery' })

export type BoxSetInfoRemoteSearchQuery = Schema.Schema.Type<
  typeof BoxSetInfoRemoteSearchQuerySchema
>

export const BrandingOptionsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    LoginDisclaimer: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the login disclaimer.' }),
    ),
    CustomCss: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the custom CSS.' }),
    ),
    SplashscreenEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether to enable the splashscreen.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['LoginDisclaimer', 'CustomCss', 'SplashscreenEnabled'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The branding options DTO for API use.\nThis DTO excludes SplashscreenLocation to prevent it from being updated via API.',
  })
  .annotate({ identifier: 'BrandingOptionsDto' })

export type BrandingOptionsDto = Schema.Schema.Type<typeof BrandingOptionsDtoSchema>

export const BufferRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    When: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets when the request has been made by the client.' }),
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
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['When', 'PositionTicks', 'IsPlaying', 'PlaylistItemId'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class BufferRequestDto.' })
  .annotate({ identifier: 'BufferRequestDto' })

export type BufferRequestDto = Schema.Schema.Type<typeof BufferRequestDtoSchema>

export const CastReceiverApplicationSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.String.annotate({ description: 'Gets or sets the cast receiver application id.' }),
    Name: Schema.String.annotate({
      description: 'Gets or sets the cast receiver application name.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['Id', 'Name'].includes(key))),
  )
  .annotate({ description: 'The cast receiver application model.' })
  .annotate({ identifier: 'CastReceiverApplication' })

export type CastReceiverApplication = Schema.Schema.Type<typeof CastReceiverApplicationSchema>

export const ChannelMediaTypeSchema = Schema.Literals(['Audio', 'Video', 'Photo']).annotate({
  identifier: 'ChannelMediaType',
})

export type ChannelMediaType = Schema.Schema.Type<typeof ChannelMediaTypeSchema>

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

export const ChannelFeaturesSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the name.' })),
    Id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the identifier.',
      }),
    ),
    CanSearch: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance can search.',
      }),
    ),
    MediaTypes: Schema.optionalKey(
      Schema.Array(ChannelMediaTypeSchema).annotate({
        description: 'Gets or sets the media types.',
      }),
    ),
    ContentTypes: Schema.optionalKey(
      Schema.Array(ChannelMediaContentTypeSchema).annotate({
        description: 'Gets or sets the content types.',
      }),
    ),
    MaxPageSize: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description:
          'Gets or sets the maximum number of records the channel allows retrieving at a time.',
      }),
    ),
    AutoRefreshLevels: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the automatic refresh levels.',
      }),
    ),
    DefaultSortFields: Schema.optionalKey(
      Schema.Array(ChannelItemSortFieldSchema).annotate({
        description: 'Gets or sets the default sort orders.',
      }),
    ),
    SupportsSortOrderToggle: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether a sort ascending/descending toggle is supported.',
      }),
    ),
    SupportsLatestMedia: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [supports latest media].',
      }),
    ),
    CanFilter: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance can filter.',
      }),
    ),
    SupportsContentDownloading: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [supports content downloading].',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'Id',
          'CanSearch',
          'MediaTypes',
          'ContentTypes',
          'MaxPageSize',
          'AutoRefreshLevels',
          'DefaultSortFields',
          'SupportsSortOrderToggle',
          'SupportsLatestMedia',
          'CanFilter',
          'SupportsContentDownloading',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ChannelFeatures' })

export type ChannelFeatures = Schema.Schema.Type<typeof ChannelFeaturesSchema>

export const TunerChannelMappingSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ProviderChannelName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ProviderChannelId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Name', 'ProviderChannelName', 'ProviderChannelId', 'Id'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TunerChannelMapping' })

export type TunerChannelMapping = Schema.Schema.Type<typeof TunerChannelMappingSchema>

export const NameIdPairSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the identifier.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['Name', 'Id'].includes(key))),
  )
  .annotate({ identifier: 'NameIdPair' })

export type NameIdPair = Schema.Schema.Type<typeof NameIdPairSchema>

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

export const ChannelMappingOptionsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    TunerChannels: Schema.Array(TunerChannelMappingSchema).annotate({
      description: 'Gets or sets list of tuner channels.',
    }),
    ProviderChannels: Schema.Array(NameIdPairSchema).annotate({
      description: 'Gets or sets list of provider channels.',
    }),
    Mappings: Schema.optionalKey(
      Schema.Array(NameValuePairSchema).annotate({ description: 'Gets or sets list of mappings.' }),
    ),
    ProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets provider name.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['TunerChannels', 'ProviderChannels', 'Mappings', 'ProviderName'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Channel mapping options dto.' })
  .annotate({ identifier: 'ChannelMappingOptionsDto' })

export type ChannelMappingOptionsDto = Schema.Schema.Type<typeof ChannelMappingOptionsDtoSchema>

export const ClientLogDocumentResponseDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    FileName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets the resulting filename.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['FileName'].includes(key))),
  )
  .annotate({ description: 'Client log document response dto.' })
  .annotate({ identifier: 'ClientLogDocumentResponseDto' })

export type ClientLogDocumentResponseDto = Schema.Schema.Type<
  typeof ClientLogDocumentResponseDtoSchema
>

export const CollectionCreationResultSchema = Schema.StructWithRest(
  Schema.Struct({ Id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Id'].includes(key))))
  .annotate({ identifier: 'CollectionCreationResult' })

export type CollectionCreationResult = Schema.Schema.Type<typeof CollectionCreationResultSchema>

export const CollectionTypeOptionsSchema = Schema.Literals([
  'movies',
  'tvshows',
  'music',
  'musicvideos',
  'homevideos',
  'boxsets',
  'books',
  'mixed',
])
  .annotate({ description: 'The collection type options.' })
  .annotate({ identifier: 'CollectionTypeOptions' })

export type CollectionTypeOptions = Schema.Schema.Type<typeof CollectionTypeOptionsSchema>

export const ConfigurationPageInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the name.' })),
    EnableInMainMenu: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether the configurations page is enabled in the main menu.',
      }),
    ),
    MenuSection: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the menu section.' }),
    ),
    MenuIcon: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the menu icon.' }),
    ),
    DisplayName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the display name.' }),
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
        ['Name', 'EnableInMainMenu', 'MenuSection', 'MenuIcon', 'DisplayName', 'PluginId'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'The configuration page info.' })
  .annotate({ identifier: 'ConfigurationPageInfo' })

export type ConfigurationPageInfo = Schema.Schema.Type<typeof ConfigurationPageInfoSchema>

export const CountryInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    DisplayName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the display name.' }),
    ),
    TwoLetterISORegionName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the two letter ISO region.',
      }),
    ),
    ThreeLetterISORegionName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the three letter ISO region.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Name', 'DisplayName', 'TwoLetterISORegionName', 'ThreeLetterISORegionName'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class CountryInfo.' })
  .annotate({ identifier: 'CountryInfo' })

export type CountryInfo = Schema.Schema.Type<typeof CountryInfoSchema>

export const PlaylistUserPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({
    UserId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the user id.' }),
    ),
    CanEdit: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether the user has edit permissions.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['UserId', 'CanEdit'].includes(key)),
    ),
  )
  .annotate({ description: 'Class to hold data on user permissions for playlists.' })
  .annotate({ identifier: 'PlaylistUserPermissions' })

export type PlaylistUserPermissions = Schema.Schema.Type<typeof PlaylistUserPermissionsSchema>

export const CreatePlaylistDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.String.annotate({ description: 'Gets or sets the name of the new playlist.' }),
    Ids: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets item ids to add to the playlist.',
      }),
    ),
    UserId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the user id.',
      }),
    ),
    MediaType: Schema.optionalKey(
      Schema.NullOr(MediaTypeSchema).annotate({ description: 'Gets or sets the media type.' }),
    ),
    Users: Schema.optionalKey(
      Schema.Array(PlaylistUserPermissionsSchema).annotate({
        description: 'Gets or sets the playlist users.',
      }),
    ),
    IsPublic: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether the playlist is public.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Name', 'Ids', 'UserId', 'MediaType', 'Users', 'IsPublic'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Create new playlist dto.' })
  .annotate({ identifier: 'CreatePlaylistDto' })

export type CreatePlaylistDto = Schema.Schema.Type<typeof CreatePlaylistDtoSchema>

export const CreateUserByNameSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Gets or sets the username.' }),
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
    Name: Schema.optionalKey(Schema.String.annotate({ description: 'Gets the name.' })),
    DisplayName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets the display name.' }),
    ),
    TwoLetterISOLanguageName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets the name of the two letter ISO language.' }),
    ),
    ThreeLetterISOLanguageName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets the name of the three letter ISO language.',
        readOnly: true,
      }),
    ),
    ThreeLetterISOLanguageNames: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'DisplayName',
          'TwoLetterISOLanguageName',
          'ThreeLetterISOLanguageName',
          'ThreeLetterISOLanguageNames',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class CultureDto.' })
  .annotate({ identifier: 'CultureDto' })

export type CultureDto = Schema.Schema.Type<typeof CultureDtoSchema>

export const CustomDatabaseOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    Key: Schema.String.annotate({ description: 'Gets or sets the key of the value.' }),
    Value: Schema.String.annotate({ description: 'Gets or sets the value.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['Key', 'Value'].includes(key))),
  )
  .annotate({ description: 'The custom value option for custom database providers.' })
  .annotate({ identifier: 'CustomDatabaseOption' })

export type CustomDatabaseOption = Schema.Schema.Type<typeof CustomDatabaseOptionSchema>

export const CustomDatabaseOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    PluginName: Schema.String.annotate({
      description: 'Gets or sets the Plugin name to search for database providers.',
    }),
    PluginAssembly: Schema.String.annotate({
      description: 'Gets or sets the plugin assembly to search for providers.',
    }),
    ConnectionString: Schema.String.annotate({
      description: 'Gets or sets the connection string for the custom database provider.',
    }),
    Options: Schema.optionalKey(
      Schema.Array(CustomDatabaseOptionSchema).annotate({
        description: 'Gets or sets the list of extra options for the custom provider.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['PluginName', 'PluginAssembly', 'ConnectionString', 'Options'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Defines the options for a custom database connector.' })
  .annotate({ identifier: 'CustomDatabaseOptions' })

export type CustomDatabaseOptions = Schema.Schema.Type<typeof CustomDatabaseOptionsSchema>

export const DatabaseLockingBehaviorTypesSchema = Schema.Literals([
  'NoLock',
  'Pessimistic',
  'Optimistic',
])
  .annotate({
    description: 'Defines all possible methods for locking database access for concurrent queries.',
  })
  .annotate({ identifier: 'DatabaseLockingBehaviorTypes' })

export type DatabaseLockingBehaviorTypes = Schema.Schema.Type<
  typeof DatabaseLockingBehaviorTypesSchema
>

export const DatabaseConfigurationOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    DatabaseType: Schema.String.annotate({
      description: 'Gets or Sets the type of database jellyfin should use.',
    }),
    CustomProviderOptions: Schema.optionalKey(
      Schema.NullOr(CustomDatabaseOptionsSchema).annotate({
        description: 'Gets or sets the options required to use a custom database provider.',
      }),
    ),
    LockingBehavior: Schema.optionalKey(
      DatabaseLockingBehaviorTypesSchema.annotate({
        description:
          'Gets or Sets the kind of locking behavior jellyfin should perform. Possible options are "NoLock", "Pessimistic", "Optimistic".\nDefaults to "NoLock".',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['DatabaseType', 'CustomProviderOptions', 'LockingBehavior'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Options to configure jellyfins managed database.' })
  .annotate({ identifier: 'DatabaseConfigurationOptions' })

export type DatabaseConfigurationOptions = Schema.Schema.Type<
  typeof DatabaseConfigurationOptionsSchema
>

export const DayPatternSchema = Schema.Literals(['Daily', 'Weekdays', 'Weekends'])
  .annotate({ description: 'The day pattern of a recurring timer.' })
  .annotate({ identifier: 'DayPattern' })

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

export const DeinterlaceMethodSchema = Schema.Literals(['yadif', 'bwdif'])
  .annotate({ description: 'Enum containing deinterlace methods.' })
  .annotate({ identifier: 'DeinterlaceMethod' })

export type DeinterlaceMethod = Schema.Schema.Type<typeof DeinterlaceMethodSchema>

export const DeviceInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    CustomName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the custom name.' }),
    ),
    AccessToken: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the access token.' }),
    ),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the identifier.' }),
    ),
    LastUserName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the last name of the user.',
      }),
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
    LastUserId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the last user identifier.',
      }),
    ),
    DateLastActivity: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the date last modified.' }),
    ),
    Capabilities: Schema.optionalKey(
      ClientCapabilitiesDtoSchema.annotate({ description: 'Gets or sets the capabilities.' }),
    ),
    IconUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the icon URL.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'CustomName',
          'AccessToken',
          'Id',
          'LastUserName',
          'AppName',
          'AppVersion',
          'LastUserId',
          'DateLastActivity',
          'Capabilities',
          'IconUrl',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A DTO representing device information.' })
  .annotate({ identifier: 'DeviceInfoDto' })

export type DeviceInfoDto = Schema.Schema.Type<typeof DeviceInfoDtoSchema>

export const DeviceInfoDtoQueryResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Items: Schema.optionalKey(
      Schema.Array(DeviceInfoDtoSchema).annotate({ description: 'Gets or sets the items.' }),
    ),
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the total number of records available.',
      }),
    ),
    StartIndex: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the index of the first record in Items.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Items', 'TotalRecordCount', 'StartIndex'].includes(key)),
    ),
  )
  .annotate({ description: 'Query result container.' })
  .annotate({ identifier: 'DeviceInfoDtoQueryResult' })

export type DeviceInfoDtoQueryResult = Schema.Schema.Type<typeof DeviceInfoDtoQueryResultSchema>

export const DeviceOptionsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Gets or sets the id.' }),
    ),
    DeviceId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the device id.' }),
    ),
    CustomName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the custom name.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Id', 'DeviceId', 'CustomName'].includes(key)),
    ),
  )
  .annotate({ description: 'A dto representing custom options for a device.' })
  .annotate({ identifier: 'DeviceOptionsDto' })

export type DeviceOptionsDto = Schema.Schema.Type<typeof DeviceOptionsDtoSchema>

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
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the user id.' }),
    ),
    ViewType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the type of the view.' }),
    ),
    SortBy: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the sort by.' }),
    ),
    IndexBy: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the index by.' }),
    ),
    RememberIndexing: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [remember indexing].',
      }),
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
    CustomPrefs: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.NullOr(Schema.String)).annotate({
        description: 'Gets or sets the custom prefs.',
      }),
    ),
    ScrollDirection: Schema.optionalKey(
      ScrollDirectionSchema.annotate({ description: 'Gets or sets the scroll direction.' }),
    ),
    ShowBackdrop: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether to show backdrops on this item.',
      }),
    ),
    RememberSorting: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [remember sorting].',
      }),
    ),
    SortOrder: Schema.optionalKey(
      SortOrderSchema.annotate({ description: 'Gets or sets the sort order.' }),
    ),
    ShowSidebar: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [show sidebar].',
      }),
    ),
    Client: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the client.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Id',
          'ViewType',
          'SortBy',
          'IndexBy',
          'RememberIndexing',
          'PrimaryImageHeight',
          'PrimaryImageWidth',
          'CustomPrefs',
          'ScrollDirection',
          'ShowBackdrop',
          'RememberSorting',
          'SortOrder',
          'ShowSidebar',
          'Client',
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

export const DownMixStereoAlgorithmsSchema = Schema.Literals([
  'None',
  'Dave750',
  'NightmodeDialogue',
  'Rfc7845',
  'Ac4',
])
  .annotate({
    description: 'An enum representing an algorithm to downmix surround sound to stereo.',
  })
  .annotate({ identifier: 'DownMixStereoAlgorithms' })

export type DownMixStereoAlgorithms = Schema.Schema.Type<typeof DownMixStereoAlgorithmsSchema>

export const EncoderPresetSchema = Schema.Literals([
  'auto',
  'placebo',
  'veryslow',
  'slower',
  'slow',
  'medium',
  'fast',
  'faster',
  'veryfast',
  'superfast',
  'ultrafast',
])
  .annotate({ description: 'Enum containing encoder presets.' })
  .annotate({ identifier: 'EncoderPreset' })

export type EncoderPreset = Schema.Schema.Type<typeof EncoderPresetSchema>

export const TonemappingAlgorithmSchema = Schema.Literals([
  'none',
  'clip',
  'linear',
  'gamma',
  'reinhard',
  'hable',
  'mobius',
  'bt2390',
])
  .annotate({ description: 'Enum containing tonemapping algorithms.' })
  .annotate({ identifier: 'TonemappingAlgorithm' })

export type TonemappingAlgorithm = Schema.Schema.Type<typeof TonemappingAlgorithmSchema>

export const TonemappingModeSchema = Schema.Literals(['auto', 'max', 'rgb', 'lum', 'itp'])
  .annotate({ description: 'Enum containing tonemapping modes.' })
  .annotate({ identifier: 'TonemappingMode' })

export type TonemappingMode = Schema.Schema.Type<typeof TonemappingModeSchema>

export const TonemappingRangeSchema = Schema.Literals(['auto', 'tv', 'pc'])
  .annotate({ description: 'Enum containing tonemapping ranges.' })
  .annotate({ identifier: 'TonemappingRange' })

export type TonemappingRange = Schema.Schema.Type<typeof TonemappingRangeSchema>

export const HlsAudioSeekStrategySchema = Schema.Literals(['TrimCopiedAudio', 'TranscodeAudio'])
  .annotate({
    description:
      'An enum representing the options to seek the input audio stream when\ntranscoding HLS segments.',
  })
  .annotate({ identifier: 'HlsAudioSeekStrategy' })

export type HlsAudioSeekStrategy = Schema.Schema.Type<typeof HlsAudioSeekStrategySchema>

export const EncodingOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    EncodingThreadCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the thread count used for encoding.',
      }),
    ),
    TranscodingTempPath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the temporary transcoding path.',
      }),
    ),
    FallbackFontPath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the path to the fallback font.',
      }),
    ),
    EnableFallbackFont: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether to use the fallback font.',
      }),
    ),
    EnableAudioVbr: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether audio VBR is enabled.',
      }),
    ),
    DownMixAudioBoost: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Gets or sets the audio boost applied when downmixing audio.',
      }),
    ),
    DownMixStereoAlgorithm: Schema.optionalKey(
      DownMixStereoAlgorithmsSchema.annotate({
        description: 'Gets or sets the algorithm used for downmixing audio to stereo.',
      }),
    ),
    MaxMuxingQueueSize: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the maximum size of the muxing queue.',
      }),
    ),
    EnableThrottling: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether throttling is enabled.',
      }),
    ),
    ThrottleDelaySeconds: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the delay after which throttling happens.',
      }),
    ),
    EnableSegmentDeletion: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether segment deletion is enabled.',
      }),
    ),
    SegmentKeepSeconds: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets seconds for which segments should be kept before being deleted.',
      }),
    ),
    HardwareAccelerationType: Schema.optionalKey(
      HardwareAccelerationTypeSchema.annotate({
        description: 'Gets or sets the hardware acceleration type.',
      }),
    ),
    EncoderAppPath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the FFmpeg path as set by the user via the UI.',
      }),
    ),
    EncoderAppPathDisplay: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Gets or sets the current FFmpeg path being used by the system and displayed on the transcode page.',
      }),
    ),
    VaapiDevice: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the VA-API device.' }),
    ),
    QsvDevice: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the QSV device.' }),
    ),
    EnableTonemapping: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether tonemapping is enabled.',
      }),
    ),
    EnableVppTonemapping: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether VPP tonemapping is enabled.',
      }),
    ),
    EnableVideoToolboxTonemapping: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether videotoolbox tonemapping is enabled.',
      }),
    ),
    TonemappingAlgorithm: Schema.optionalKey(
      TonemappingAlgorithmSchema.annotate({
        description: 'Gets or sets the tone-mapping algorithm.',
      }),
    ),
    TonemappingMode: Schema.optionalKey(
      TonemappingModeSchema.annotate({ description: 'Gets or sets the tone-mapping mode.' }),
    ),
    TonemappingRange: Schema.optionalKey(
      TonemappingRangeSchema.annotate({ description: 'Gets or sets the tone-mapping range.' }),
    ),
    TonemappingDesat: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Gets or sets the tone-mapping desaturation.' }),
    ),
    TonemappingPeak: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Gets or sets the tone-mapping peak.' }),
    ),
    TonemappingParam: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Gets or sets the tone-mapping parameters.' }),
    ),
    VppTonemappingBrightness: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Gets or sets the VPP tone-mapping brightness.' }),
    ),
    VppTonemappingContrast: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Gets or sets the VPP tone-mapping contrast.' }),
    ),
    H264Crf: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Gets or sets the H264 CRF.' }),
    ),
    H265Crf: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Gets or sets the H265 CRF.' }),
    ),
    EncoderPreset: Schema.optionalKey(
      EncoderPresetSchema.annotate({ description: 'Gets or sets the encoder preset.' }),
    ),
    DeinterlaceDoubleRate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether the framerate is doubled when deinterlacing.',
      }),
    ),
    DeinterlaceMethod: Schema.optionalKey(
      DeinterlaceMethodSchema.annotate({ description: 'Gets or sets the deinterlace method.' }),
    ),
    EnableDecodingColorDepth10Hevc: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether 10bit HEVC decoding is enabled.',
      }),
    ),
    EnableDecodingColorDepth10Vp9: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether 10bit VP9 decoding is enabled.',
      }),
    ),
    EnableDecodingColorDepth10HevcRext: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether 8/10bit HEVC RExt decoding is enabled.',
      }),
    ),
    EnableDecodingColorDepth12HevcRext: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether 12bit HEVC RExt decoding is enabled.',
      }),
    ),
    EnableEnhancedNvdecDecoder: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether the enhanced NVDEC is enabled.',
      }),
    ),
    PreferSystemNativeHwDecoder: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether the system native hardware decoder should be used.',
      }),
    ),
    EnableIntelLowPowerH264HwEncoder: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether the Intel H264 low-power hardware encoder should be used.',
      }),
    ),
    EnableIntelLowPowerHevcHwEncoder: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether the Intel HEVC low-power hardware encoder should be used.',
      }),
    ),
    EnableHardwareEncoding: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether hardware encoding is enabled.',
      }),
    ),
    AllowHevcEncoding: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether HEVC encoding is enabled.',
      }),
    ),
    AllowAv1Encoding: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether AV1 encoding is enabled.',
      }),
    ),
    EnableSubtitleExtraction: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether subtitle extraction is enabled.',
      }),
    ),
    SubtitleExtractionTimeoutMinutes: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the timeout for subtitle extraction in minutes.',
      }),
    ),
    HardwareDecodingCodecs: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the codecs hardware encoding is used for.',
      }),
    ),
    AllowOnDemandMetadataBasedKeyframeExtractionForExtensions: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description:
          'Gets or sets the file extensions on-demand metadata based keyframe extraction is enabled for.',
      }),
    ),
    HlsAudioSeekStrategy: HlsAudioSeekStrategySchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('TrimCopiedAudio')),
    ).annotate({ description: 'Gets or sets the method used for audio seeking in HLS.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'EncodingThreadCount',
          'TranscodingTempPath',
          'FallbackFontPath',
          'EnableFallbackFont',
          'EnableAudioVbr',
          'DownMixAudioBoost',
          'DownMixStereoAlgorithm',
          'MaxMuxingQueueSize',
          'EnableThrottling',
          'ThrottleDelaySeconds',
          'EnableSegmentDeletion',
          'SegmentKeepSeconds',
          'HardwareAccelerationType',
          'EncoderAppPath',
          'EncoderAppPathDisplay',
          'VaapiDevice',
          'QsvDevice',
          'EnableTonemapping',
          'EnableVppTonemapping',
          'EnableVideoToolboxTonemapping',
          'TonemappingAlgorithm',
          'TonemappingMode',
          'TonemappingRange',
          'TonemappingDesat',
          'TonemappingPeak',
          'TonemappingParam',
          'VppTonemappingBrightness',
          'VppTonemappingContrast',
          'H264Crf',
          'H265Crf',
          'EncoderPreset',
          'DeinterlaceDoubleRate',
          'DeinterlaceMethod',
          'EnableDecodingColorDepth10Hevc',
          'EnableDecodingColorDepth10Vp9',
          'EnableDecodingColorDepth10HevcRext',
          'EnableDecodingColorDepth12HevcRext',
          'EnableEnhancedNvdecDecoder',
          'PreferSystemNativeHwDecoder',
          'EnableIntelLowPowerH264HwEncoder',
          'EnableIntelLowPowerHevcHwEncoder',
          'EnableHardwareEncoding',
          'AllowHevcEncoding',
          'AllowAv1Encoding',
          'EnableSubtitleExtraction',
          'SubtitleExtractionTimeoutMinutes',
          'HardwareDecodingCodecs',
          'AllowOnDemandMetadataBasedKeyframeExtractionForExtensions',
          'HlsAudioSeekStrategy',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class EncodingOptions.' })
  .annotate({ identifier: 'EncodingOptions' })

export type EncodingOptions = Schema.Schema.Type<typeof EncodingOptionsSchema>

export const EndPointInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    IsLocal: Schema.optionalKey(Schema.Boolean),
    IsInNetwork: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['IsLocal', 'IsInNetwork'].includes(key)),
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
  'Book',
  'Recording',
])
  .annotate({
    description: 'The specific media type of an MediaBrowser.Model.Providers.ExternalIdInfo.',
  })
  .annotate({ identifier: 'ExternalIdMediaType' })

export type ExternalIdMediaType = Schema.Schema.Type<typeof ExternalIdMediaTypeSchema>

export const ExternalIdInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Gets or sets the display name of the external id provider (IE: IMDB, MusicBrainz, etc).',
      }),
    ),
    Key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Gets or sets the unique key for this id. This key should be unique across all providers.',
      }),
    ),
    Type: Schema.optionalKey(
      Schema.NullOr(ExternalIdMediaTypeSchema).annotate({
        description:
          'Gets or sets the specific media type for this id. This is used to distinguish between the different\nexternal id types for providers with multiple ids.\nA null value indicates there is no specific media type associated with the external id, or this is the\ndefault id for the external provider so there is no need to specify a type.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Name', 'Key', 'Type'].includes(key)),
    ),
  )
  .annotate({
    description: 'Represents the external id information for serialization to the client.',
  })
  .annotate({ identifier: 'ExternalIdInfo' })

export type ExternalIdInfo = Schema.Schema.Type<typeof ExternalIdInfoSchema>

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
    Name: Schema.optionalKey(Schema.String.annotate({ description: 'Gets the name.' })),
    Path: Schema.optionalKey(Schema.String.annotate({ description: 'Gets the path.' })),
    Type: Schema.optionalKey(FileSystemEntryTypeSchema.annotate({ description: 'Gets the type.' })),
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

export const FolderStorageDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Path: Schema.String.annotate({ description: 'Gets the path of the folder in question.' }),
    FreeSpace: Schema.optionalKey(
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
          description:
            'Gets the free space of the underlying storage device of the Jellyfin.Api.Models.SystemInfoDtos.FolderStorageDto.Path.',
        }),
    ),
    UsedSpace: Schema.optionalKey(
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
          description:
            'Gets the used space of the underlying storage device of the Jellyfin.Api.Models.SystemInfoDtos.FolderStorageDto.Path.',
        }),
    ),
    StorageType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Gets the kind of storage device of the Jellyfin.Api.Models.SystemInfoDtos.FolderStorageDto.Path.',
      }),
    ),
    DeviceId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets the Device Identifier.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Path', 'FreeSpace', 'UsedSpace', 'StorageType', 'DeviceId'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Contains information about a specific folder.' })
  .annotate({ identifier: 'FolderStorageDto' })

export type FolderStorageDto = Schema.Schema.Type<typeof FolderStorageDtoSchema>

export const FontFileSchema = Schema.StructWithRest(
  Schema.Struct({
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
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Name', 'Size', 'DateCreated', 'DateModified'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class FontFile.' })
  .annotate({ identifier: 'FontFile' })

export type FontFile = Schema.Schema.Type<typeof FontFileSchema>

export const ForceKeepAliveMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Gets or sets the data.' }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('ForceKeepAlive')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Force keep alive websocket messages. The data is the timeout in seconds after which the\nserver considers the connection lost; clients are expected to answer with a KeepAlive\nmessage and to keep sending one at least every half of that timeout.',
  })
  .annotate({ identifier: 'ForceKeepAliveMessage' })

export type ForceKeepAliveMessage = Schema.Schema.Type<typeof ForceKeepAliveMessageSchema>

export const ForgotPasswordActionSchema = Schema.Literals([
  'ContactAdmin',
  'PinCode',
  'InNetworkRequired',
]).annotate({ identifier: 'ForgotPasswordAction' })

export type ForgotPasswordAction = Schema.Schema.Type<typeof ForgotPasswordActionSchema>

export const ForgotPasswordDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    EnteredUsername: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Gets or sets the entered username to have its password reset.' }),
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

export const ForgotPasswordPinDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Pin: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Gets or sets the entered pin to have the password reset.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Pin'].includes(key))))
  .annotate({ description: 'Forgot Password Pin enter request body DTO.' })
  .annotate({ identifier: 'ForgotPasswordPinDto' })

export type ForgotPasswordPinDto = Schema.Schema.Type<typeof ForgotPasswordPinDtoSchema>

export const ForgotPasswordResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Action: Schema.optionalKey(
      ForgotPasswordActionSchema.annotate({ description: 'Gets or sets the action.' }),
    ),
    PinFile: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the pin file.' }),
    ),
    PinExpirationDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the pin expiration date.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Action', 'PinFile', 'PinExpirationDate'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ForgotPasswordResult' })

export type ForgotPasswordResult = Schema.Schema.Type<typeof ForgotPasswordResultSchema>

export const GeneralCommandSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      GeneralCommandTypeSchema.annotate({
        description: 'This exists simply to identify a set of known commands.',
      }),
    ),
    ControllingUserId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    Arguments: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Name', 'ControllingUserId', 'Arguments'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GeneralCommand' })

export type GeneralCommand = Schema.Schema.Type<typeof GeneralCommandSchema>

export const GeneralCommandMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(GeneralCommandSchema).annotate({ description: 'Gets or sets the data.' }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('GeneralCommand')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'General command websocket message.' })
  .annotate({ identifier: 'GeneralCommandMessage' })

export type GeneralCommandMessage = Schema.Schema.Type<typeof GeneralCommandMessageSchema>

export const ItemSortBySchema = Schema.Literals([
  'Default',
  'AiredEpisodeOrder',
  'Album',
  'AlbumArtist',
  'Artist',
  'DateCreated',
  'OfficialRating',
  'DatePlayed',
  'PremiereDate',
  'StartDate',
  'SortName',
  'Name',
  'Random',
  'Runtime',
  'CommunityRating',
  'ProductionYear',
  'PlayCount',
  'CriticRating',
  'IsFolder',
  'IsUnplayed',
  'IsPlayed',
  'SeriesSortName',
  'VideoBitRate',
  'AirTime',
  'Studio',
  'IsFavoriteOrLiked',
  'DateLastContentAdded',
  'SeriesDatePlayed',
  'ParentIndexNumber',
  'IndexNumber',
])
  .annotate({ description: 'These represent sort orders.' })
  .annotate({ identifier: 'ItemSortBy' })

export type ItemSortBy = Schema.Schema.Type<typeof ItemSortBySchema>

export const ItemFieldsSchema = Schema.Literals([
  'AirTime',
  'CanDelete',
  'CanDownload',
  'ChannelInfo',
  'Chapters',
  'Trickplay',
  'ChildCount',
  'CumulativeRunTimeTicks',
  'CustomRating',
  'DateCreated',
  'DateLastMediaAdded',
  'DisplayPreferencesId',
  'Etag',
  'ExternalUrls',
  'Genres',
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
  'SeriesStudio',
  'SortName',
  'SpecialEpisodeNumbers',
  'Studios',
  'Taglines',
  'Tags',
  'RemoteTrailers',
  'MediaStreams',
  'SeasonUserData',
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
    UserId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets optional. Filter by user id.',
      }),
    ),
    MinStartDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the minimum premiere start date.' }),
    ),
    HasAired: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets filter by programs that have completed airing, or not.',
      }),
    ),
    IsAiring: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets filter by programs that are currently airing, or not.',
      }),
    ),
    MaxStartDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the maximum premiere start date.' }),
    ),
    MinEndDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the minimum premiere end date.' }),
    ),
    MaxEndDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the maximum premiere end date.' }),
    ),
    IsMovie: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ description: 'Gets or sets filter for movies.' }),
    ),
    IsSeries: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ description: 'Gets or sets filter for series.' }),
    ),
    IsNews: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ description: 'Gets or sets filter for news.' }),
    ),
    IsKids: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ description: 'Gets or sets filter for kids.' }),
    ),
    IsSports: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ description: 'Gets or sets filter for sports.' }),
    ),
    StartIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description:
          'Gets or sets the record index to start at. All items with a lower index will be dropped from the results.',
      }),
    ),
    Limit: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the maximum number of records to return.',
      }),
    ),
    SortBy: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ItemSortBySchema)).annotate({
        description:
          'Gets or sets specify one or more sort orders, comma delimited. Options: Name, StartDate.',
      }),
    ),
    SortOrder: Schema.optionalKey(
      Schema.NullOr(Schema.Array(SortOrderSchema)).annotate({
        description: 'Gets or sets sort order.',
      }),
    ),
    Genres: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the genres to return guide information for.',
      }),
    ),
    GenreIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
        description: 'Gets or sets the genre ids to return guide information for.',
      }),
    ),
    EnableImages: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets include image information in output.',
      }),
    ),
    EnableTotalRecordCount: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description: 'Gets or sets a value indicating whether retrieve total record count.',
    }),
    ImageTypeLimit: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the max number of images to return, per image type.',
      }),
    ),
    EnableImageTypes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ImageTypeSchema)).annotate({
        description: 'Gets or sets the image types to include in the output.',
      }),
    ),
    EnableUserData: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ description: 'Gets or sets include user data.' }),
    ),
    SeriesTimerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets filter by series timer id.',
      }),
    ),
    LibrarySeriesId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets filter by library series id.',
      }),
    ),
    Fields: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ItemFieldsSchema)).annotate({
        description:
          'Gets or sets specify additional fields of information to return in the output.',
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
          'UserId',
          'MinStartDate',
          'HasAired',
          'IsAiring',
          'MaxStartDate',
          'MinEndDate',
          'MaxEndDate',
          'IsMovie',
          'IsSeries',
          'IsNews',
          'IsKids',
          'IsSports',
          'StartIndex',
          'Limit',
          'SortBy',
          'SortOrder',
          'Genres',
          'GenreIds',
          'EnableImages',
          'EnableTotalRecordCount',
          'ImageTypeLimit',
          'EnableImageTypes',
          'EnableUserData',
          'SeriesTimerId',
          'LibrarySeriesId',
          'Fields',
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
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets the group identifier.' }),
    ),
    GroupName: Schema.optionalKey(Schema.String.annotate({ description: 'Gets the group name.' })),
    State: Schema.optionalKey(
      GroupStateTypeSchema.annotate({ description: 'Gets the group state.' }),
    ),
    Participants: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Gets the participants.' }),
    ),
    LastUpdatedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets the date when this DTO has been created.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['GroupId', 'GroupName', 'State', 'Participants', 'LastUpdatedAt'].includes(key),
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

export const PlaybackRequestTypeSchema = Schema.Literals([
  'Play',
  'SetPlaylistItem',
  'RemoveFromPlaylist',
  'MovePlaylistItem',
  'Queue',
  'Unpause',
  'Pause',
  'Stop',
  'Seek',
  'Buffer',
  'Ready',
  'NextItem',
  'PreviousItem',
  'SetRepeatMode',
  'SetShuffleMode',
  'Ping',
  'IgnoreWait',
])
  .annotate({ description: 'Enum PlaybackRequestType.' })
  .annotate({ identifier: 'PlaybackRequestType' })

export type PlaybackRequestType = Schema.Schema.Type<typeof PlaybackRequestTypeSchema>

export const GroupStateUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    State: Schema.optionalKey(
      GroupStateTypeSchema.annotate({ description: 'Gets the state of the group.' }),
    ),
    Reason: Schema.optionalKey(
      PlaybackRequestTypeSchema.annotate({ description: 'Gets the reason of the state change.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['State', 'Reason'].includes(key)),
    ),
  )
  .annotate({ description: 'Class GroupStateUpdate.' })
  .annotate({ identifier: 'GroupStateUpdate' })

export type GroupStateUpdate = Schema.Schema.Type<typeof GroupStateUpdateSchema>

export const GroupUpdateTypeSchema = Schema.Literals([
  'UserJoined',
  'UserLeft',
  'GroupJoined',
  'GroupLeft',
  'StateUpdate',
  'PlayQueue',
  'NotInGroup',
  'GroupDoesNotExist',
  'LibraryAccessDenied',
])
  .annotate({ description: 'Enum GroupUpdateType.' })
  .annotate({ identifier: 'GroupUpdateType' })

export type GroupUpdateType = Schema.Schema.Type<typeof GroupUpdateTypeSchema>

export const SyncPlayGroupDoesNotExistUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    GroupId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets the group identifier.',
        readOnly: true,
      }),
    ),
    Data: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets the update data.', readOnly: true }),
    ),
    Type: GroupUpdateTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('GroupDoesNotExist')),
    ).annotate({ description: 'Enum GroupUpdateType.', readOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['GroupId', 'Data', 'Type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SyncPlayGroupDoesNotExistUpdate' })

export type SyncPlayGroupDoesNotExistUpdate = Schema.Schema.Type<
  typeof SyncPlayGroupDoesNotExistUpdateSchema
>

export const SyncPlayGroupJoinedUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    GroupId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets the group identifier.',
        readOnly: true,
      }),
    ),
    Data: Schema.optionalKey(
      GroupInfoDtoSchema.annotate({ description: 'Gets the update data.', readOnly: true }),
    ),
    Type: GroupUpdateTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('GroupJoined')),
    ).annotate({ description: 'Enum GroupUpdateType.', readOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['GroupId', 'Data', 'Type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SyncPlayGroupJoinedUpdate' })

export type SyncPlayGroupJoinedUpdate = Schema.Schema.Type<typeof SyncPlayGroupJoinedUpdateSchema>

export const SyncPlayGroupLeftUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    GroupId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets the group identifier.',
        readOnly: true,
      }),
    ),
    Data: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets the update data.', readOnly: true }),
    ),
    Type: GroupUpdateTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('GroupLeft')),
    ).annotate({ description: 'Enum GroupUpdateType.', readOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['GroupId', 'Data', 'Type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SyncPlayGroupLeftUpdate' })

export type SyncPlayGroupLeftUpdate = Schema.Schema.Type<typeof SyncPlayGroupLeftUpdateSchema>

export const SyncPlayLibraryAccessDeniedUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    GroupId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets the group identifier.',
        readOnly: true,
      }),
    ),
    Data: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets the update data.', readOnly: true }),
    ),
    Type: GroupUpdateTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('LibraryAccessDenied')),
    ).annotate({ description: 'Enum GroupUpdateType.', readOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['GroupId', 'Data', 'Type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SyncPlayLibraryAccessDeniedUpdate' })

export type SyncPlayLibraryAccessDeniedUpdate = Schema.Schema.Type<
  typeof SyncPlayLibraryAccessDeniedUpdateSchema
>

export const SyncPlayNotInGroupUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    GroupId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets the group identifier.',
        readOnly: true,
      }),
    ),
    Data: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets the update data.', readOnly: true }),
    ),
    Type: GroupUpdateTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('NotInGroup')),
    ).annotate({ description: 'Enum GroupUpdateType.', readOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['GroupId', 'Data', 'Type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SyncPlayNotInGroupUpdate' })

export type SyncPlayNotInGroupUpdate = Schema.Schema.Type<typeof SyncPlayNotInGroupUpdateSchema>

export const PlayQueueUpdateReasonSchema = Schema.Literals([
  'NewPlaylist',
  'SetCurrentItem',
  'RemoveItems',
  'MoveItem',
  'Queue',
  'QueueNext',
  'NextItem',
  'PreviousItem',
  'RepeatMode',
  'ShuffleMode',
])
  .annotate({ description: 'Enum PlayQueueUpdateReason.' })
  .annotate({ identifier: 'PlayQueueUpdateReason' })

export type PlayQueueUpdateReason = Schema.Schema.Type<typeof PlayQueueUpdateReasonSchema>

export const SyncPlayQueueItemSchema = Schema.StructWithRest(
  Schema.Struct({
    ItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets the item identifier.' }),
    ),
    PlaylistItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets the playlist identifier of the item.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['ItemId', 'PlaylistItemId'].includes(key)),
    ),
  )
  .annotate({ description: 'Class QueueItem.' })
  .annotate({ identifier: 'SyncPlayQueueItem' })

export type SyncPlayQueueItem = Schema.Schema.Type<typeof SyncPlayQueueItemSchema>

export const PlayQueueUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    Reason: Schema.optionalKey(
      PlayQueueUpdateReasonSchema.annotate({
        description: 'Gets the request type that originated this update.',
      }),
    ),
    LastUpdate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets the UTC time of the last change to the playing queue.' }),
    ),
    Playlist: Schema.optionalKey(
      Schema.Array(SyncPlayQueueItemSchema).annotate({ description: 'Gets the playlist.' }),
    ),
    PlayingItemIndex: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets the playing item index in the playlist.',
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
        .annotate({ description: 'Gets the start position ticks.' }),
    ),
    IsPlaying: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets a value indicating whether the current item is playing.',
      }),
    ),
    ShuffleMode: Schema.optionalKey(
      GroupShuffleModeSchema.annotate({ description: 'Gets the shuffle mode.' }),
    ),
    RepeatMode: Schema.optionalKey(
      GroupRepeatModeSchema.annotate({ description: 'Gets the repeat mode.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Reason',
          'LastUpdate',
          'Playlist',
          'PlayingItemIndex',
          'StartPositionTicks',
          'IsPlaying',
          'ShuffleMode',
          'RepeatMode',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class PlayQueueUpdate.' })
  .annotate({ identifier: 'PlayQueueUpdate' })

export type PlayQueueUpdate = Schema.Schema.Type<typeof PlayQueueUpdateSchema>

export const SyncPlayPlayQueueUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    GroupId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets the group identifier.',
        readOnly: true,
      }),
    ),
    Data: Schema.optionalKey(
      PlayQueueUpdateSchema.annotate({ description: 'Gets the update data.', readOnly: true }),
    ),
    Type: GroupUpdateTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('PlayQueue')),
    ).annotate({ description: 'Enum GroupUpdateType.', readOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['GroupId', 'Data', 'Type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SyncPlayPlayQueueUpdate' })

export type SyncPlayPlayQueueUpdate = Schema.Schema.Type<typeof SyncPlayPlayQueueUpdateSchema>

export const SyncPlayStateUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    GroupId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets the group identifier.',
        readOnly: true,
      }),
    ),
    Data: Schema.optionalKey(
      GroupStateUpdateSchema.annotate({ description: 'Gets the update data.', readOnly: true }),
    ),
    Type: GroupUpdateTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('StateUpdate')),
    ).annotate({ description: 'Enum GroupUpdateType.', readOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['GroupId', 'Data', 'Type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SyncPlayStateUpdate' })

export type SyncPlayStateUpdate = Schema.Schema.Type<typeof SyncPlayStateUpdateSchema>

export const SyncPlayUserJoinedUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    GroupId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets the group identifier.',
        readOnly: true,
      }),
    ),
    Data: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets the update data.', readOnly: true }),
    ),
    Type: GroupUpdateTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('UserJoined')),
    ).annotate({ description: 'Enum GroupUpdateType.', readOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['GroupId', 'Data', 'Type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SyncPlayUserJoinedUpdate' })

export type SyncPlayUserJoinedUpdate = Schema.Schema.Type<typeof SyncPlayUserJoinedUpdateSchema>

export const SyncPlayUserLeftUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    GroupId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets the group identifier.',
        readOnly: true,
      }),
    ),
    Data: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets the update data.', readOnly: true }),
    ),
    Type: GroupUpdateTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('UserLeft')),
    ).annotate({ description: 'Enum GroupUpdateType.', readOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['GroupId', 'Data', 'Type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SyncPlayUserLeftUpdate' })

export type SyncPlayUserLeftUpdate = Schema.Schema.Type<typeof SyncPlayUserLeftUpdateSchema>

export const GroupUpdateSchema = Schema.Union([
  (() => {
    const M0 = SyncPlayGroupDoesNotExistUpdateSchema
    const M1 = Schema.Struct({ Type: Schema.Literal('GroupDoesNotExist') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SyncPlayGroupJoinedUpdateSchema
    const M1 = Schema.Struct({ Type: Schema.Literal('GroupJoined') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SyncPlayGroupLeftUpdateSchema
    const M1 = Schema.Struct({ Type: Schema.Literal('GroupLeft') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SyncPlayLibraryAccessDeniedUpdateSchema
    const M1 = Schema.Struct({ Type: Schema.Literal('LibraryAccessDenied') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SyncPlayNotInGroupUpdateSchema
    const M1 = Schema.Struct({ Type: Schema.Literal('NotInGroup') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SyncPlayPlayQueueUpdateSchema
    const M1 = Schema.Struct({ Type: Schema.Literal('PlayQueue') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SyncPlayStateUpdateSchema
    const M1 = Schema.Struct({ Type: Schema.Literal('StateUpdate') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SyncPlayUserJoinedUpdateSchema
    const M1 = Schema.Struct({ Type: Schema.Literal('UserJoined') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SyncPlayUserLeftUpdateSchema
    const M1 = Schema.Struct({ Type: Schema.Literal('UserLeft') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])
  .annotate({ description: 'Represents the list of possible group update types' })
  .annotate({ identifier: 'GroupUpdate' })

export type GroupUpdate = Schema.Schema.Type<typeof GroupUpdateSchema>

export const GuideInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    StartDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the start date.' }),
    ),
    EndDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the end date.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['StartDate', 'EndDate'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GuideInfo' })

export type GuideInfo = Schema.Schema.Type<typeof GuideInfoSchema>

export const IPluginSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets the name of the plugin.',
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
    Version: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets the plugin version.',
        readOnly: true,
      }),
    ),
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
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'Description',
          'Id',
          'Version',
          'AssemblyFilePath',
          'CanUninstall',
          'DataFolderPath',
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

export const ImageFormatSchema = Schema.Literals(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp', 'Svg'])
  .annotate({ description: 'Enum ImageOutputFormat.' })
  .annotate({ identifier: 'ImageFormat' })

export type ImageFormat = Schema.Schema.Type<typeof ImageFormatSchema>

export const ImageInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    ImageType: Schema.optionalKey(
      ImageTypeSchema.annotate({ description: 'Gets or sets the type of the image.' }),
    ),
    ImageIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the index of the image.',
      }),
    ),
    ImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the image tag.' }),
    ),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    BlurHash: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the blurhash.' }),
    ),
    Height: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the height.',
      }),
    ),
    Width: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the width.',
      }),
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
        [
          'ImageType',
          'ImageIndex',
          'ImageTag',
          'Path',
          'BlurHash',
          'Height',
          'Width',
          'Size',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class ImageInfo.' })
  .annotate({ identifier: 'ImageInfo' })

export type ImageInfo = Schema.Schema.Type<typeof ImageInfoSchema>

export const ImageProviderInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String.annotate({ description: 'Gets the name.' })),
    SupportedImages: Schema.optionalKey(
      Schema.Array(ImageTypeSchema).annotate({ description: 'Gets the supported image types.' }),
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

export const ImageResolutionSchema = Schema.Literals([
  'MatchSource',
  'P144',
  'P240',
  'P360',
  'P480',
  'P720',
  'P1080',
  'P1440',
  'P2160',
])
  .annotate({ description: 'Enum ImageResolution.' })
  .annotate({ identifier: 'ImageResolution' })

export type ImageResolution = Schema.Schema.Type<typeof ImageResolutionSchema>

export const ImageSavingConventionSchema = Schema.Literals(['Legacy', 'Compatible'])
  .annotate({ description: 'The convention used for naming saved images.' })
  .annotate({ identifier: 'ImageSavingConvention' })

export type ImageSavingConvention = Schema.Schema.Type<typeof ImageSavingConventionSchema>

export const InboundKeepAliveMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('KeepAlive')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['MessageType'].includes(key))),
  )
  .annotate({ description: 'Keep alive websocket messages.' })
  .annotate({ identifier: 'InboundKeepAliveMessage' })

export type InboundKeepAliveMessage = Schema.Schema.Type<typeof InboundKeepAliveMessageSchema>

export const ScheduledTasksInfoStartMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the data.' }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('ScheduledTasksInfoStart')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageType'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Scheduled tasks info start message.\nData is the timing data encoded as "$initialDelay,$interval" in ms.',
  })
  .annotate({ identifier: 'ScheduledTasksInfoStartMessage' })

export type ScheduledTasksInfoStartMessage = Schema.Schema.Type<
  typeof ScheduledTasksInfoStartMessageSchema
>

export const ScheduledTasksInfoStopMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('ScheduledTasksInfoStop')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['MessageType'].includes(key))),
  )
  .annotate({ description: 'Scheduled tasks info stop message.' })
  .annotate({ identifier: 'ScheduledTasksInfoStopMessage' })

export type ScheduledTasksInfoStopMessage = Schema.Schema.Type<
  typeof ScheduledTasksInfoStopMessageSchema
>

export const SessionsStartMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the data.' }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('SessionsStart')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageType'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Sessions start message.\nData is the timing data encoded as "$initialDelay,$interval" in ms.',
  })
  .annotate({ identifier: 'SessionsStartMessage' })

export type SessionsStartMessage = Schema.Schema.Type<typeof SessionsStartMessageSchema>

export const SessionsStopMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('SessionsStop')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['MessageType'].includes(key))),
  )
  .annotate({ description: 'Sessions stop message.' })
  .annotate({ identifier: 'SessionsStopMessage' })

export type SessionsStopMessage = Schema.Schema.Type<typeof SessionsStopMessageSchema>

export const InboundWebSocketMessageSchema = Schema.Union([
  (() => {
    const M0 = ActivityLogEntryStartMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('ActivityLogEntryStart') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ActivityLogEntryStopMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('ActivityLogEntryStop') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = InboundKeepAliveMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('KeepAlive') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ScheduledTasksInfoStartMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('ScheduledTasksInfoStart') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ScheduledTasksInfoStopMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('ScheduledTasksInfoStop') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SessionsStartMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('SessionsStart') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SessionsStopMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('SessionsStop') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])
  .annotate({ description: 'Represents the list of possible inbound websocket types' })
  .annotate({ identifier: 'InboundWebSocketMessage' })

export type InboundWebSocketMessage = Schema.Schema.Type<typeof InboundWebSocketMessageSchema>

export const VersionInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the version.' }),
    ),
    VersionNumber: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Gets the version as a System.Version.',
        readOnly: true,
      }),
    ),
    changelog: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the changelog for this version.',
      }),
    ),
    targetAbi: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the ABI that this version was built against.',
      }),
    ),
    sourceUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the source URL.' }),
    ),
    checksum: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets a checksum for the binary.',
      }),
    ),
    timestamp: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets a timestamp of when the binary was built.',
      }),
    ),
    repositoryName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the repository name.' }),
    ),
    repositoryUrl: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the repository url.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'version',
          'VersionNumber',
          'changelog',
          'targetAbi',
          'sourceUrl',
          'checksum',
          'timestamp',
          'repositoryName',
          'repositoryUrl',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Defines the MediaBrowser.Model.Updates.VersionInfo class.' })
  .annotate({ identifier: 'VersionInfo' })

export type VersionInfo = Schema.Schema.Type<typeof VersionInfoSchema>

export const PackageInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the name.' })),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Gets or sets a long description of the plugin containing features or helpful explanations.',
      }),
    ),
    overview: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Gets or sets a short overview of what the plugin does.',
      }),
    ),
    owner: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the owner.' })),
    category: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the category.' }),
    ),
    guid: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'Gets or sets the guid of the assembly associated with this plugin.\nThis is used to identify the proper item for automatic updates.',
      }),
    ),
    versions: Schema.optionalKey(
      Schema.Array(VersionInfoSchema).annotate({ description: 'Gets or sets the versions.' }),
    ),
    imageUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the image url for the package.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'description',
          'overview',
          'owner',
          'category',
          'guid',
          'versions',
          'imageUrl',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class PackageInfo.' })
  .annotate({ identifier: 'PackageInfo' })

export type PackageInfo = Schema.Schema.Type<typeof PackageInfoSchema>

export const InstallationInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Guid: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the Id.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    Version: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the version.' }),
    ),
    Changelog: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the changelog for this version.',
      }),
    ),
    SourceUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the source URL.' }),
    ),
    Checksum: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets a checksum for the binary.',
      }),
    ),
    PackageInfo: Schema.optionalKey(
      Schema.NullOr(PackageInfoSchema).annotate({
        description: 'Gets or sets package information for the installation.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Guid', 'Name', 'Version', 'Changelog', 'SourceUrl', 'Checksum', 'PackageInfo'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'Class InstallationInfo.' })
  .annotate({ identifier: 'InstallationInfo' })

export type InstallationInfo = Schema.Schema.Type<typeof InstallationInfoSchema>

export const ItemCountsSchema = Schema.StructWithRest(
  Schema.Struct({
    MovieCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the movie count.',
      }),
    ),
    SeriesCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the series count.',
      }),
    ),
    EpisodeCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the episode count.',
      }),
    ),
    ArtistCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the artist count.',
      }),
    ),
    ProgramCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the program count.',
      }),
    ),
    TrailerCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the trailer count.',
      }),
    ),
    SongCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the song count.',
      }),
    ),
    AlbumCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the album count.',
      }),
    ),
    MusicVideoCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the music video count.',
      }),
    ),
    BoxSetCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the box set count.',
      }),
    ),
    BookCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the book count.',
      }),
    ),
    ItemCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the item count.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'MovieCount',
          'SeriesCount',
          'EpisodeCount',
          'ArtistCount',
          'ProgramCount',
          'TrailerCount',
          'SongCount',
          'AlbumCount',
          'MusicVideoCount',
          'BoxSetCount',
          'BookCount',
          'ItemCount',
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

export const LibraryUpdateInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    FoldersAddedTo: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Gets or sets the folders added to.' }),
    ),
    FoldersRemovedFrom: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Gets or sets the folders removed from.',
      }),
    ),
    ItemsAdded: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Gets or sets the items added.' }),
    ),
    ItemsRemoved: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Gets or sets the items removed.' }),
    ),
    ItemsUpdated: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Gets or sets the items updated.' }),
    ),
    CollectionFolders: Schema.optionalKey(Schema.Array(Schema.String)),
    IsEmpty: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'FoldersAddedTo',
          'FoldersRemovedFrom',
          'ItemsAdded',
          'ItemsRemoved',
          'ItemsUpdated',
          'CollectionFolders',
          'IsEmpty',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class LibraryUpdateInfo.' })
  .annotate({ identifier: 'LibraryUpdateInfo' })

export type LibraryUpdateInfo = Schema.Schema.Type<typeof LibraryUpdateInfoSchema>

export const LibraryChangedMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(LibraryUpdateInfoSchema).annotate({ description: 'Class LibraryUpdateInfo.' }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('LibraryChanged')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Library changed message.' })
  .annotate({ identifier: 'LibraryChangedMessage' })

export type LibraryChangedMessage = Schema.Schema.Type<typeof LibraryChangedMessageSchema>

export const LibraryOptionInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets name.' }),
    ),
    DefaultEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether default enabled.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Name', 'DefaultEnabled'].includes(key)),
    ),
  )
  .annotate({ description: 'Library option info dto.' })
  .annotate({ identifier: 'LibraryOptionInfoDto' })

export type LibraryOptionInfoDto = Schema.Schema.Type<typeof LibraryOptionInfoDtoSchema>

export const LibraryTypeOptionsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the type.' }),
    ),
    MetadataFetchers: Schema.optionalKey(
      Schema.Array(LibraryOptionInfoDtoSchema).annotate({
        description: 'Gets or sets the metadata fetchers.',
      }),
    ),
    ImageFetchers: Schema.optionalKey(
      Schema.Array(LibraryOptionInfoDtoSchema).annotate({
        description: 'Gets or sets the image fetchers.',
      }),
    ),
    SimilarItemProviders: Schema.optionalKey(
      Schema.Array(LibraryOptionInfoDtoSchema).annotate({
        description: 'Gets or sets the similar item providers.',
      }),
    ),
    SupportedImageTypes: Schema.optionalKey(
      Schema.Array(ImageTypeSchema).annotate({
        description: 'Gets or sets the supported image types.',
      }),
    ),
    DefaultImageOptions: Schema.optionalKey(
      Schema.Array(ImageOptionSchema).annotate({
        description: 'Gets or sets the default image options.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Type',
          'MetadataFetchers',
          'ImageFetchers',
          'SimilarItemProviders',
          'SupportedImageTypes',
          'DefaultImageOptions',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Library type options dto.' })
  .annotate({ identifier: 'LibraryTypeOptionsDto' })

export type LibraryTypeOptionsDto = Schema.Schema.Type<typeof LibraryTypeOptionsDtoSchema>

export const LibraryOptionsResultDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    MetadataSavers: Schema.optionalKey(
      Schema.Array(LibraryOptionInfoDtoSchema).annotate({
        description: 'Gets or sets the metadata savers.',
      }),
    ),
    MetadataReaders: Schema.optionalKey(
      Schema.Array(LibraryOptionInfoDtoSchema).annotate({
        description: 'Gets or sets the metadata readers.',
      }),
    ),
    SubtitleFetchers: Schema.optionalKey(
      Schema.Array(LibraryOptionInfoDtoSchema).annotate({
        description: 'Gets or sets the subtitle fetchers.',
      }),
    ),
    LyricFetchers: Schema.optionalKey(
      Schema.Array(LibraryOptionInfoDtoSchema).annotate({
        description: 'Gets or sets the list of lyric fetchers.',
      }),
    ),
    MediaSegmentProviders: Schema.optionalKey(
      Schema.Array(LibraryOptionInfoDtoSchema).annotate({
        description: 'Gets or sets the list of MediaSegment Providers.',
      }),
    ),
    TypeOptions: Schema.optionalKey(
      Schema.Array(LibraryTypeOptionsDtoSchema).annotate({
        description: 'Gets or sets the type options.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'MetadataSavers',
          'MetadataReaders',
          'SubtitleFetchers',
          'LyricFetchers',
          'MediaSegmentProviders',
          'TypeOptions',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Library options result dto.' })
  .annotate({ identifier: 'LibraryOptionsResultDto' })

export type LibraryOptionsResultDto = Schema.Schema.Type<typeof LibraryOptionsResultDtoSchema>

export const LibraryStorageDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Gets or sets the Library Id.',
    }),
    Name: Schema.String.annotate({ description: 'Gets or sets the name of the library.' }),
    Folders: Schema.Array(FolderStorageDtoSchema).annotate({
      description: 'Gets or sets the storage informations about the folders used in a library.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Id', 'Name', 'Folders'].includes(key)),
    ),
  )
  .annotate({ description: 'Contains informations about a libraries storage informations.' })
  .annotate({ identifier: 'LibraryStorageDto' })

export type LibraryStorageDto = Schema.Schema.Type<typeof LibraryStorageDtoSchema>

export const ListingsProviderInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Password: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ListingsId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ZipCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Country: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    EnabledTuners: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    EnableAllTuners: Schema.optionalKey(Schema.Boolean),
    NewsCategories: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    SportsCategories: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    KidsCategories: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    MovieCategories: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    ChannelMappings: Schema.optionalKey(Schema.NullOr(Schema.Array(NameValuePairSchema))),
    MoviePrefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
    PreferredLanguage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    UserAgent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Id',
          'Type',
          'Username',
          'Password',
          'ListingsId',
          'ZipCode',
          'Country',
          'Path',
          'EnabledTuners',
          'EnableAllTuners',
          'NewsCategories',
          'SportsCategories',
          'KidsCategories',
          'MovieCategories',
          'ChannelMappings',
          'MoviePrefix',
          'PreferredLanguage',
          'UserAgent',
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

export const LiveTvServiceStatusSchema = Schema.Literals(['Ok', 'Unavailable'])
  .annotate({ description: 'The status of a live TV service.' })
  .annotate({ identifier: 'LiveTvServiceStatus' })

export type LiveTvServiceStatus = Schema.Schema.Type<typeof LiveTvServiceStatusSchema>

export const LiveTvServiceInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    HomePageUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the home page URL.' }),
    ),
    Status: Schema.optionalKey(
      LiveTvServiceStatusSchema.annotate({ description: 'Gets or sets the status.' }),
    ),
    StatusMessage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the status message.' }),
    ),
    Version: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the version.' }),
    ),
    HasUpdateAvailable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance has update available.',
      }),
    ),
    IsVisible: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is visible.',
      }),
    ),
    Tuners: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'HomePageUrl',
          'Status',
          'StatusMessage',
          'Version',
          'HasUpdateAvailable',
          'IsVisible',
          'Tuners',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class ServiceInfo.' })
  .annotate({ identifier: 'LiveTvServiceInfo' })

export type LiveTvServiceInfo = Schema.Schema.Type<typeof LiveTvServiceInfoSchema>

export const LiveTvInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Services: Schema.optionalKey(
      Schema.Array(LiveTvServiceInfoSchema).annotate({ description: 'Gets or sets the services.' }),
    ),
    IsEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is enabled.',
      }),
    ),
    EnabledUsers: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Gets or sets the enabled users.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Services', 'IsEnabled', 'EnabledUsers'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LiveTvInfo' })

export type LiveTvInfo = Schema.Schema.Type<typeof LiveTvInfoSchema>

export const TunerHostInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    DeviceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    FriendlyName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ImportFavoritesOnly: Schema.optionalKey(Schema.Boolean),
    AllowHWTranscoding: Schema.optionalKey(Schema.Boolean),
    AllowFmp4TranscodingContainer: Schema.optionalKey(Schema.Boolean),
    AllowStreamSharing: Schema.optionalKey(Schema.Boolean),
    FallbackMaxStreamingBitrate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    EnableStreamLooping: Schema.optionalKey(Schema.Boolean),
    Source: Schema.optionalKey(Schema.NullOr(Schema.String)),
    TunerCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    UserAgent: Schema.optionalKey(Schema.NullOr(Schema.String)),
    IgnoreDts: Schema.optionalKey(Schema.Boolean),
    ReadAtNativeFramerate: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Id',
          'Url',
          'Type',
          'DeviceId',
          'FriendlyName',
          'ImportFavoritesOnly',
          'AllowHWTranscoding',
          'AllowFmp4TranscodingContainer',
          'AllowStreamSharing',
          'FallbackMaxStreamingBitrate',
          'EnableStreamLooping',
          'Source',
          'TunerCount',
          'UserAgent',
          'IgnoreDts',
          'ReadAtNativeFramerate',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TunerHostInfo' })

export type TunerHostInfo = Schema.Schema.Type<typeof TunerHostInfoSchema>

export const LiveTvOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    GuideDays: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    RecordingPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    MovieRecordingPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    SeriesRecordingPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    EnableRecordingSubfolders: Schema.optionalKey(Schema.Boolean),
    EnableOriginalAudioWithEncodedRecordings: Schema.optionalKey(Schema.Boolean),
    TunerHosts: Schema.optionalKey(Schema.NullOr(Schema.Array(TunerHostInfoSchema))),
    ListingProviders: Schema.optionalKey(Schema.NullOr(Schema.Array(ListingsProviderInfoSchema))),
    PrePaddingSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    PostPaddingSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    MediaLocationsCreated: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    RecordingPostProcessor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    RecordingPostProcessorArguments: Schema.optionalKey(Schema.NullOr(Schema.String)),
    SaveRecordingNFO: Schema.optionalKey(Schema.Boolean),
    SaveRecordingImages: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'GuideDays',
          'RecordingPath',
          'MovieRecordingPath',
          'SeriesRecordingPath',
          'EnableRecordingSubfolders',
          'EnableOriginalAudioWithEncodedRecordings',
          'TunerHosts',
          'ListingProviders',
          'PrePaddingSeconds',
          'PostPaddingSeconds',
          'MediaLocationsCreated',
          'RecordingPostProcessor',
          'RecordingPostProcessorArguments',
          'SaveRecordingNFO',
          'SaveRecordingImages',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LiveTvOptions' })

export type LiveTvOptions = Schema.Schema.Type<typeof LiveTvOptionsSchema>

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
    Name: Schema.String.annotate({ description: 'Gets or sets the name.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['DateCreated', 'DateModified', 'Size', 'Name'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LogFile' })

export type LogFile = Schema.Schema.Type<typeof LogFileSchema>

export const LyricMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    Artist: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the song artist.' }),
    ),
    Album: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the album this song is on.',
      }),
    ),
    Title: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the title of the song.' }),
    ),
    Author: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the author of the lyric data.',
      }),
    ),
    Length: Schema.optionalKey(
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
      ).annotate({ description: 'Gets or sets the length of the song in ticks.' }),
    ),
    By: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets who the LRC file was created by.',
      }),
    ),
    Offset: Schema.optionalKey(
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
      ).annotate({ description: 'Gets or sets the lyric offset compared to audio in ticks.' }),
    ),
    Creator: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the software used to create the LRC file.',
      }),
    ),
    Version: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the version of the creator used.',
      }),
    ),
    IsSynced: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this lyric is synced.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Artist',
          'Album',
          'Title',
          'Author',
          'Length',
          'By',
          'Offset',
          'Creator',
          'Version',
          'IsSynced',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'LyricMetadata model.' })
  .annotate({ identifier: 'LyricMetadata' })

export type LyricMetadata = Schema.Schema.Type<typeof LyricMetadataSchema>

export const LyricLineCueSchema = Schema.StructWithRest(
  Schema.Struct({
    Position: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets the start character index of the cue.',
      }),
    ),
    EndPosition: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets the end character index of the cue.',
      }),
    ),
    Start: Schema.optionalKey(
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
        .annotate({ description: 'Gets the timestamp the lyric is synced to in ticks.' }),
    ),
    End: Schema.optionalKey(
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
      ).annotate({ description: 'Gets the end timestamp the lyric is synced to in ticks.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Position', 'EndPosition', 'Start', 'End'].includes(key)),
    ),
  )
  .annotate({
    description:
      'LyricLineCue model, holds information about the timing of words within a LyricLine.',
  })
  .annotate({ identifier: 'LyricLineCue' })

export type LyricLineCue = Schema.Schema.Type<typeof LyricLineCueSchema>

export const LyricLineSchema = Schema.StructWithRest(
  Schema.Struct({
    Text: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets the text of this lyric line.' }),
    ),
    Start: Schema.optionalKey(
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
      ).annotate({ description: 'Gets the start time in ticks.' }),
    ),
    Cues: Schema.optionalKey(
      Schema.NullOr(Schema.Array(LyricLineCueSchema)).annotate({
        description: "Gets the time-aligned cues for the song's lyrics.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Text', 'Start', 'Cues'].includes(key)),
    ),
  )
  .annotate({ description: 'Lyric model.' })
  .annotate({ identifier: 'LyricLine' })

export type LyricLine = Schema.Schema.Type<typeof LyricLineSchema>

export const LyricDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Metadata: Schema.optionalKey(
      LyricMetadataSchema.annotate({ description: 'Gets or sets Metadata for the lyrics.' }),
    ),
    Lyrics: Schema.optionalKey(
      Schema.Array(LyricLineSchema).annotate({
        description: 'Gets or sets a collection of individual lyric lines.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Metadata', 'Lyrics'].includes(key)),
    ),
  )
  .annotate({ description: 'LyricResponse model.' })
  .annotate({ identifier: 'LyricDto' })

export type LyricDto = Schema.Schema.Type<typeof LyricDtoSchema>

export const MediaPathDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Gets or sets the name of the library.' }),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path to add.' }),
    ),
    PathInfo: Schema.optionalKey(
      Schema.NullOr(MediaPathInfoSchema).annotate({ description: 'Gets or sets the path info.' }),
    ),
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

export const MediaSegmentTypeSchema = Schema.Literals([
  'Unknown',
  'Commercial',
  'Preview',
  'Recap',
  'Outro',
  'Intro',
])
  .annotate({
    description:
      'Defines the types of content an individual Jellyfin.Database.Implementations.Entities.MediaSegment represents.',
  })
  .annotate({ identifier: 'MediaSegmentType' })

export type MediaSegmentType = Schema.Schema.Type<typeof MediaSegmentTypeSchema>

export const MediaSegmentDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the id of the media segment.',
      }),
    ),
    ItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the id of the associated item.',
      }),
    ),
    Type: MediaSegmentTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('Unknown')),
    ).annotate({ description: 'Gets or sets the type of content this segment defines.' }),
    StartTicks: Schema.optionalKey(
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
        .annotate({ description: 'Gets or sets the start of the segment.' }),
    ),
    EndTicks: Schema.optionalKey(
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
        .annotate({ description: 'Gets or sets the end of the segment.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Id', 'ItemId', 'Type', 'StartTicks', 'EndTicks'].includes(key),
      ),
    ),
  )
  .annotate({ description: "Api model for MediaSegment's." })
  .annotate({ identifier: 'MediaSegmentDto' })

export type MediaSegmentDto = Schema.Schema.Type<typeof MediaSegmentDtoSchema>

export const MediaSegmentDtoQueryResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Items: Schema.optionalKey(
      Schema.Array(MediaSegmentDtoSchema).annotate({ description: 'Gets or sets the items.' }),
    ),
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the total number of records available.',
      }),
    ),
    StartIndex: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the index of the first record in Items.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Items', 'TotalRecordCount', 'StartIndex'].includes(key)),
    ),
  )
  .annotate({ description: 'Query result container.' })
  .annotate({ identifier: 'MediaSegmentDtoQueryResult' })

export type MediaSegmentDtoQueryResult = Schema.Schema.Type<typeof MediaSegmentDtoQueryResultSchema>

export const MediaUpdateInfoPathDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets media path.' }),
    ),
    UpdateType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets media update type.\nCreated, Modified, Deleted.',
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
  .annotate({ description: 'The media update info path.' })
  .annotate({ identifier: 'MediaUpdateInfoPathDto' })

export type MediaUpdateInfoPathDto = Schema.Schema.Type<typeof MediaUpdateInfoPathDtoSchema>

export const MediaUpdateInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Updates: Schema.optionalKey(
      Schema.Array(MediaUpdateInfoPathDtoSchema).annotate({
        description: 'Gets or sets the list of updates.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Updates'].includes(key))))
  .annotate({ description: 'Media Update Info Dto.' })
  .annotate({ identifier: 'MediaUpdateInfoDto' })

export type MediaUpdateInfoDto = Schema.Schema.Type<typeof MediaUpdateInfoDtoSchema>

export const MessageCommandSchema = Schema.StructWithRest(
  Schema.Struct({
    Header: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the message header.' }),
    ),
    Text: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Gets or sets the message text.' }),
    TimeoutMs: Schema.optionalKey(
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
          'Gets or sets the timeout in milliseconds after which the message should be dismissed.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Header', 'Text', 'TimeoutMs'].includes(key)),
    ),
  )
  .annotate({ description: 'A command to display a message on a client.' })
  .annotate({ identifier: 'MessageCommand' })

export type MessageCommand = Schema.Schema.Type<typeof MessageCommandSchema>

export const MetadataConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({ UseFileCreationTimeForDateAdded: Schema.optionalKey(Schema.Boolean) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['UseFileCreationTimeForDateAdded'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MetadataConfiguration' })

export type MetadataConfiguration = Schema.Schema.Type<typeof MetadataConfigurationSchema>

export const ParentalRatingScoreSchema = Schema.StructWithRest(
  Schema.Struct({
    score: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Gets or sets the score.' }),
    ),
    subScore: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the sub score.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['score', 'subScore'].includes(key)),
    ),
  )
  .annotate({ description: 'A class representing an parental rating score.' })
  .annotate({ identifier: 'ParentalRatingScore' })

export type ParentalRatingScore = Schema.Schema.Type<typeof ParentalRatingScoreSchema>

export const ParentalRatingSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the name.' })),
    Value: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the value.',
      }),
    ),
    RatingScore: Schema.optionalKey(
      Schema.NullOr(ParentalRatingScoreSchema).annotate({
        description: 'Gets or sets the rating score.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Name', 'Value', 'RatingScore'].includes(key)),
    ),
  )
  .annotate({ description: 'Class ParentalRating.' })
  .annotate({ identifier: 'ParentalRating' })

export type ParentalRating = Schema.Schema.Type<typeof ParentalRatingSchema>

export const MetadataEditorInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    ParentalRatingOptions: Schema.optionalKey(
      Schema.Array(ParentalRatingSchema).annotate({
        description: 'Gets or sets the parental rating options.',
      }),
    ),
    Countries: Schema.optionalKey(
      Schema.Array(CountryInfoSchema).annotate({ description: 'Gets or sets the countries.' }),
    ),
    Cultures: Schema.optionalKey(
      Schema.Array(CultureDtoSchema).annotate({ description: 'Gets or sets the cultures.' }),
    ),
    ExternalIdInfos: Schema.optionalKey(
      Schema.Array(ExternalIdInfoSchema).annotate({
        description: 'Gets or sets the external id infos.',
      }),
    ),
    ContentType: Schema.optionalKey(
      Schema.NullOr(CollectionTypeSchema).annotate({
        description: 'Gets or sets the content type.',
      }),
    ),
    ContentTypeOptions: Schema.optionalKey(
      Schema.Array(NameValuePairSchema).annotate({
        description: 'Gets or sets the content type options.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ParentalRatingOptions',
          'Countries',
          'Cultures',
          'ExternalIdInfos',
          'ContentType',
          'ContentTypeOptions',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A class representing metadata editor information.' })
  .annotate({ identifier: 'MetadataEditorInfo' })

export type MetadataEditorInfo = Schema.Schema.Type<typeof MetadataEditorInfoSchema>

export const MetadataOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    ItemType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    DisabledMetadataSavers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    LocalMetadataReaderOrder: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    DisabledMetadataFetchers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    MetadataFetcherOrder: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    DisabledImageFetchers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    ImageFetcherOrder: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ItemType',
          'DisabledMetadataSavers',
          'LocalMetadataReaderOrder',
          'DisabledMetadataFetchers',
          'MetadataFetcherOrder',
          'DisabledImageFetchers',
          'ImageFetcherOrder',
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
    PlaylistItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the playlist identifier of the item.',
      }),
    ),
    NewIndex: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the new position.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['PlaylistItemId', 'NewIndex'].includes(key)),
    ),
  )
  .annotate({ description: 'Class MovePlaylistItemRequestDto.' })
  .annotate({ identifier: 'MovePlaylistItemRequestDto' })

export type MovePlaylistItemRequestDto = Schema.Schema.Type<typeof MovePlaylistItemRequestDtoSchema>

export const MovieInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    OriginalTitle: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the original title.' }),
    ),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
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
    IsAutomated: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'OriginalTitle',
          'Path',
          'MetadataLanguage',
          'MetadataCountryCode',
          'ProviderIds',
          'Year',
          'IndexNumber',
          'ParentIndexNumber',
          'PremiereDate',
          'IsAutomated',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The lookup info for movies.' })
  .annotate({ identifier: 'MovieInfo' })

export type MovieInfo = Schema.Schema.Type<typeof MovieInfoSchema>

export const MovieInfoRemoteSearchQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    SearchInfo: Schema.optionalKey(
      Schema.NullOr(MovieInfoSchema).annotate({ description: 'The lookup info for movies.' }),
    ),
    ItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    SearchProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the provider name to search within if set.',
      }),
    ),
    IncludeDisabledProviders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['SearchInfo', 'ItemId', 'SearchProviderName', 'IncludeDisabledProviders'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MovieInfoRemoteSearchQuery' })

export type MovieInfoRemoteSearchQuery = Schema.Schema.Type<typeof MovieInfoRemoteSearchQuerySchema>

export const MusicVideoInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    OriginalTitle: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the original title.' }),
    ),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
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
    IsAutomated: Schema.optionalKey(Schema.Boolean),
    Artists: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'OriginalTitle',
          'Path',
          'MetadataLanguage',
          'MetadataCountryCode',
          'ProviderIds',
          'Year',
          'IndexNumber',
          'ParentIndexNumber',
          'PremiereDate',
          'IsAutomated',
          'Artists',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MusicVideoInfo' })

export type MusicVideoInfo = Schema.Schema.Type<typeof MusicVideoInfoSchema>

export const MusicVideoInfoRemoteSearchQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    SearchInfo: Schema.optionalKey(Schema.NullOr(MusicVideoInfoSchema)),
    ItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    SearchProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the provider name to search within if set.',
      }),
    ),
    IncludeDisabledProviders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['SearchInfo', 'ItemId', 'SearchProviderName', 'IncludeDisabledProviders'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MusicVideoInfoRemoteSearchQuery' })

export type MusicVideoInfoRemoteSearchQuery = Schema.Schema.Type<
  typeof MusicVideoInfoRemoteSearchQuerySchema
>

export const NetworkConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    BaseUrl: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Gets or sets a value used to specify the URL prefix that your Jellyfin instance can be accessed at.',
      }),
    ),
    EnableHttps: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether to use HTTPS.',
      }),
    ),
    RequireHttps: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether the server should force connections over HTTPS.',
      }),
    ),
    CertificatePath: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Gets or sets the filesystem path of an X.509 certificate to use for SSL.',
      }),
    ),
    CertificatePassword: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Gets or sets the password required to access the X.509 certificate data in the file specified by MediaBrowser.Common.Net.NetworkConfiguration.CertificatePath.',
      }),
    ),
    InternalHttpPort: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the internal HTTP server port.',
      }),
    ),
    InternalHttpsPort: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the internal HTTPS server port.',
      }),
    ),
    PublicHttpPort: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the public HTTP port.',
      }),
    ),
    PublicHttpsPort: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the public HTTPS port.',
      }),
    ),
    AutoDiscovery: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether Autodiscovery is enabled.',
      }),
    ),
    EnableUPnP: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether to enable automatic port forwarding.',
        jsonSchemaDeprecated: true,
      }),
    ),
    EnableIPv4: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether IPv6 is enabled.',
      }),
    ),
    EnableIPv6: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether IPv6 is enabled.',
      }),
    ),
    EnableRemoteAccess: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether access from outside of the LAN is permitted.',
      }),
    ),
    LocalNetworkSubnets: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Gets or sets the subnets that are deemed to make up the LAN.',
      }),
    ),
    LocalNetworkAddresses: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Gets or sets the interface addresses which Jellyfin will bind to. If empty, all interfaces will be used.',
      }),
    ),
    KnownProxies: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Gets or sets the known proxies.' }),
    ),
    IgnoreVirtualInterfaces: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether address names that match MediaBrowser.Common.Net.NetworkConfiguration.VirtualInterfaceNames should be ignored for the purposes of binding.',
      }),
    ),
    VirtualInterfaceNames: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Gets or sets a value indicating the interface name prefixes that should be ignored. The list can be comma separated and values are case-insensitive. <seealso cref="P:MediaBrowser.Common.Net.NetworkConfiguration.IgnoreVirtualInterfaces" />.',
      }),
    ),
    EnablePublishedServerUriByRequest: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether the published server uri is based on information in HTTP requests.',
      }),
    ),
    PublishedServerUriBySubnet: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Gets or sets the PublishedServerUriBySubnet\nGets or sets PublishedServerUri to advertise for specific subnets.',
      }),
    ),
    RemoteIPFilter: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Gets or sets the filter for remote IP connectivity. Used in conjunction with <seealso cref="P:MediaBrowser.Common.Net.NetworkConfiguration.IsRemoteIPFilterBlacklist" />.',
      }),
    ),
    IsRemoteIPFilterBlacklist: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether <seealso cref="P:MediaBrowser.Common.Net.NetworkConfiguration.RemoteIPFilter" /> contains a blacklist or a whitelist. Default is a whitelist.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'BaseUrl',
          'EnableHttps',
          'RequireHttps',
          'CertificatePath',
          'CertificatePassword',
          'InternalHttpPort',
          'InternalHttpsPort',
          'PublicHttpPort',
          'PublicHttpsPort',
          'AutoDiscovery',
          'EnableUPnP',
          'EnableIPv4',
          'EnableIPv6',
          'EnableRemoteAccess',
          'LocalNetworkSubnets',
          'LocalNetworkAddresses',
          'KnownProxies',
          'IgnoreVirtualInterfaces',
          'VirtualInterfaceNames',
          'EnablePublishedServerUriByRequest',
          'PublishedServerUriBySubnet',
          'RemoteIPFilter',
          'IsRemoteIPFilterBlacklist',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Defines the MediaBrowser.Common.Net.NetworkConfiguration.' })
  .annotate({ identifier: 'NetworkConfiguration' })

export type NetworkConfiguration = Schema.Schema.Type<typeof NetworkConfigurationSchema>

export const NewGroupRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    GroupName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'Gets or sets the group name.' }),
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

export const OpenLiveStreamDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    OpenToken: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the open token.' }),
    ),
    UserId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the user id.',
      }),
    ),
    PlaySessionId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the play session id.' }),
    ),
    MaxStreamingBitrate: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the max streaming bitrate.',
      }),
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
    AudioStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the audio stream index.',
      }),
    ),
    SubtitleStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the subtitle stream index.',
      }),
    ),
    MaxAudioChannels: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the max audio channels.',
      }),
    ),
    ItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the item id.',
      }),
    ),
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
    AlwaysBurnInSubtitleWhenTranscoding: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Gets or sets a value indicating whether always burn in subtitles when transcoding.',
      }),
    ),
    DeviceProfile: Schema.optionalKey(
      Schema.NullOr(DeviceProfileSchema).annotate({
        description:
          'A MediaBrowser.Model.Dlna.DeviceProfile represents a set of metadata which determines which content a certain device is able to play.\n\n\nSpecifically, it defines the supported <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.ContainerProfiles">containers</see> and\n<see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.CodecProfiles">codecs</see> (video and/or audio, including codec profiles and levels)\nthe device is able to direct play (without transcoding or remuxing),\nas well as which <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.TranscodingProfiles">containers/codecs to transcode to</see> in case it isn\'t.',
      }),
    ),
    DirectPlayProtocols: Schema.optionalKey(
      Schema.Array(MediaProtocolSchema).annotate({
        description: 'Gets or sets the device play protocols.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'OpenToken',
          'UserId',
          'PlaySessionId',
          'MaxStreamingBitrate',
          'StartTimeTicks',
          'AudioStreamIndex',
          'SubtitleStreamIndex',
          'MaxAudioChannels',
          'ItemId',
          'EnableDirectPlay',
          'EnableDirectStream',
          'AlwaysBurnInSubtitleWhenTranscoding',
          'DeviceProfile',
          'DirectPlayProtocols',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Open live stream dto.' })
  .annotate({ identifier: 'OpenLiveStreamDto' })

export type OpenLiveStreamDto = Schema.Schema.Type<typeof OpenLiveStreamDtoSchema>

export const OutboundKeepAliveMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('KeepAlive')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Keep alive websocket messages.' })
  .annotate({ identifier: 'OutboundKeepAliveMessage' })

export type OutboundKeepAliveMessage = Schema.Schema.Type<typeof OutboundKeepAliveMessageSchema>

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
    ItemIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
        description: 'Gets or sets the item ids.',
      }),
    ),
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
    PlayCommand: Schema.optionalKey(
      PlayCommandSchema.annotate({ description: 'Gets or sets the play command.' }),
    ),
    ControllingUserId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the controlling user identifier.',
      }),
    ),
    SubtitleStreamIndex: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    AudioStreamIndex: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    MediaSourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    StartIndex: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ItemIds',
          'StartPositionTicks',
          'PlayCommand',
          'ControllingUserId',
          'SubtitleStreamIndex',
          'AudioStreamIndex',
          'MediaSourceId',
          'StartIndex',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class PlayRequest.' })
  .annotate({ identifier: 'PlayRequest' })

export type PlayRequest = Schema.Schema.Type<typeof PlayRequestSchema>

export const PlayMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(PlayRequestSchema).annotate({ description: 'Class PlayRequest.' }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('Play')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Play command websocket message.' })
  .annotate({ identifier: 'PlayMessage' })

export type PlayMessage = Schema.Schema.Type<typeof PlayMessageSchema>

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
    Command: Schema.optionalKey(
      PlaystateCommandSchema.annotate({ description: 'Gets or sets the playstate command.' }),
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
      ).annotate({ description: 'Gets or sets the seek position in ticks.' }),
    ),
    ControllingUserId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the controlling user identifier.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Command', 'SeekPositionTicks', 'ControllingUserId'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A request to change the playstate of a session.' })
  .annotate({ identifier: 'PlaystateRequest' })

export type PlaystateRequest = Schema.Schema.Type<typeof PlaystateRequestSchema>

export const PlaystateMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(PlaystateRequestSchema).annotate({
        description: 'A request to change the playstate of a session.',
      }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('Playstate')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Playstate message.' })
  .annotate({ identifier: 'PlaystateMessage' })

export type PlaystateMessage = Schema.Schema.Type<typeof PlaystateMessageSchema>

export const PluginInstallationCancelledMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(InstallationInfoSchema).annotate({ description: 'Class InstallationInfo.' }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('PackageInstallationCancelled')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Plugin installation cancelled message.' })
  .annotate({ identifier: 'PluginInstallationCancelledMessage' })

export type PluginInstallationCancelledMessage = Schema.Schema.Type<
  typeof PluginInstallationCancelledMessageSchema
>

export const PluginInstallationCompletedMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(InstallationInfoSchema).annotate({ description: 'Class InstallationInfo.' }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('PackageInstallationCompleted')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Plugin installation completed message.' })
  .annotate({ identifier: 'PluginInstallationCompletedMessage' })

export type PluginInstallationCompletedMessage = Schema.Schema.Type<
  typeof PluginInstallationCompletedMessageSchema
>

export const PluginInstallationFailedMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(InstallationInfoSchema).annotate({ description: 'Class InstallationInfo.' }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('PackageInstallationFailed')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Plugin installation failed message.' })
  .annotate({ identifier: 'PluginInstallationFailedMessage' })

export type PluginInstallationFailedMessage = Schema.Schema.Type<
  typeof PluginInstallationFailedMessageSchema
>

export const PluginInstallingMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(InstallationInfoSchema).annotate({ description: 'Class InstallationInfo.' }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('PackageInstalling')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Package installing message.' })
  .annotate({ identifier: 'PluginInstallingMessage' })

export type PluginInstallingMessage = Schema.Schema.Type<typeof PluginInstallingMessageSchema>

export const PluginStatusSchema = Schema.Literals([
  'Active',
  'Restart',
  'Deleted',
  'Superseded',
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
    Name: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the name.' })),
    Version: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the version.' }),
    ),
    ConfigurationFileName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the configuration file.',
      }),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the description.' }),
    ),
    Id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the unique id.' }),
    ),
    CanUninstall: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether the plugin can be uninstalled.',
      }),
    ),
    HasImage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this plugin has a valid image.',
      }),
    ),
    Status: Schema.optionalKey(
      PluginStatusSchema.annotate({
        description: 'Gets or sets a value indicating the status of the plugin.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'Version',
          'ConfigurationFileName',
          'Description',
          'Id',
          'CanUninstall',
          'HasImage',
          'Status',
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

export const PluginUninstalledMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(PluginInfoSchema).annotate({
        description:
          'This is a serializable stub class that is used by the api to provide information about installed plugins.',
      }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('PackageUninstalled')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Plugin uninstalled message.' })
  .annotate({ identifier: 'PluginUninstalledMessage' })

export type PluginUninstalledMessage = Schema.Schema.Type<typeof PluginUninstalledMessageSchema>

export const RefreshProgressMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))).annotate({
        description: 'Gets or sets the data.',
      }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('RefreshProgress')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Refresh progress message.' })
  .annotate({ identifier: 'RefreshProgressMessage' })

export type RefreshProgressMessage = Schema.Schema.Type<typeof RefreshProgressMessageSchema>

export const RestartRequiredMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('RestartRequired')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Restart required.' })
  .annotate({ identifier: 'RestartRequiredMessage' })

export type RestartRequiredMessage = Schema.Schema.Type<typeof RestartRequiredMessageSchema>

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
    StartTimeUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the start time UTC.' }),
    ),
    EndTimeUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the end time UTC.' }),
    ),
    Status: Schema.optionalKey(
      TaskCompletionStatusSchema.annotate({ description: 'Gets or sets the status.' }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    Key: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the key.' }),
    ),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the id.' }),
    ),
    ErrorMessage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the error message.' }),
    ),
    LongErrorMessage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the long error message.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'StartTimeUtc',
          'EndTimeUtc',
          'Status',
          'Name',
          'Key',
          'Id',
          'ErrorMessage',
          'LongErrorMessage',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class TaskExecutionInfo.' })
  .annotate({ identifier: 'TaskResult' })

export type TaskResult = Schema.Schema.Type<typeof TaskResultSchema>

export const ScheduledTaskEndedMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(TaskResultSchema).annotate({ description: 'Class TaskExecutionInfo.' }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('ScheduledTaskEnded')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Scheduled task ended message.' })
  .annotate({ identifier: 'ScheduledTaskEndedMessage' })

export type ScheduledTaskEndedMessage = Schema.Schema.Type<typeof ScheduledTaskEndedMessageSchema>

export const TaskStateSchema = Schema.Literals(['Idle', 'Cancelling', 'Running'])
  .annotate({ description: 'Enum TaskState.' })
  .annotate({ identifier: 'TaskState' })

export type TaskState = Schema.Schema.Type<typeof TaskStateSchema>

export const TaskTriggerInfoTypeSchema = Schema.Literals([
  'DailyTrigger',
  'WeeklyTrigger',
  'IntervalTrigger',
  'StartupTrigger',
])
  .annotate({ description: 'Enum TaskTriggerInfoType.' })
  .annotate({ identifier: 'TaskTriggerInfoType' })

export type TaskTriggerInfoType = Schema.Schema.Type<typeof TaskTriggerInfoTypeSchema>

export const TaskTriggerInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Type: Schema.optionalKey(
      TaskTriggerInfoTypeSchema.annotate({ description: 'Gets or sets the type.' }),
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
    DayOfWeek: Schema.optionalKey(
      Schema.NullOr(DayOfWeekSchema).annotate({ description: 'Gets or sets the day of week.' }),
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
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Type', 'TimeOfDayTicks', 'IntervalTicks', 'DayOfWeek', 'MaxRuntimeTicks'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class TaskTriggerInfo.' })
  .annotate({ identifier: 'TaskTriggerInfo' })

export type TaskTriggerInfo = Schema.Schema.Type<typeof TaskTriggerInfoSchema>

export const TaskInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    State: Schema.optionalKey(
      TaskStateSchema.annotate({ description: 'Gets or sets the state of the task.' }),
    ),
    CurrentProgressPercentage: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ description: 'Gets or sets the progress.' }),
    ),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the id.' }),
    ),
    LastExecutionResult: Schema.optionalKey(
      Schema.NullOr(TaskResultSchema).annotate({
        description: 'Gets or sets the last execution result.',
      }),
    ),
    Triggers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(TaskTriggerInfoSchema)).annotate({
        description: 'Gets or sets the triggers.',
      }),
    ),
    Description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the description.' }),
    ),
    Category: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the category.' }),
    ),
    IsHidden: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is hidden.',
      }),
    ),
    Key: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the key.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'State',
          'CurrentProgressPercentage',
          'Id',
          'LastExecutionResult',
          'Triggers',
          'Description',
          'Category',
          'IsHidden',
          'Key',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class TaskInfo.' })
  .annotate({ identifier: 'TaskInfo' })

export type TaskInfo = Schema.Schema.Type<typeof TaskInfoSchema>

export const ScheduledTasksInfoMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(Schema.Array(TaskInfoSchema)).annotate({
        description: 'Gets or sets the data.',
      }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('ScheduledTasksInfo')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Scheduled tasks info message.' })
  .annotate({ identifier: 'ScheduledTasksInfoMessage' })

export type ScheduledTasksInfoMessage = Schema.Schema.Type<typeof ScheduledTasksInfoMessageSchema>

export const TimerEventInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(Schema.String),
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

export const SeriesTimerCancelledMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(TimerEventInfoSchema).annotate({ description: 'Gets or sets the data.' }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('SeriesTimerCancelled')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Series timer cancelled message.' })
  .annotate({ identifier: 'SeriesTimerCancelledMessage' })

export type SeriesTimerCancelledMessage = Schema.Schema.Type<
  typeof SeriesTimerCancelledMessageSchema
>

export const SeriesTimerCreatedMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(TimerEventInfoSchema).annotate({ description: 'Gets or sets the data.' }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('SeriesTimerCreated')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Series timer created message.' })
  .annotate({ identifier: 'SeriesTimerCreatedMessage' })

export type SeriesTimerCreatedMessage = Schema.Schema.Type<typeof SeriesTimerCreatedMessageSchema>

export const ServerRestartingMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('ServerRestarting')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Server restarting down message.' })
  .annotate({ identifier: 'ServerRestartingMessage' })

export type ServerRestartingMessage = Schema.Schema.Type<typeof ServerRestartingMessageSchema>

export const ServerShuttingDownMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('ServerShuttingDown')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Server shutting down message.' })
  .annotate({ identifier: 'ServerShuttingDownMessage' })

export type ServerShuttingDownMessage = Schema.Schema.Type<typeof ServerShuttingDownMessageSchema>

export const SessionsMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(Schema.Array(SessionInfoDtoSchema)).annotate({
        description: 'Gets or sets the data.',
      }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('Sessions')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Sessions message.' })
  .annotate({ identifier: 'SessionsMessage' })

export type SessionsMessage = Schema.Schema.Type<typeof SessionsMessageSchema>

export const SendCommandTypeSchema = Schema.Literals(['Unpause', 'Pause', 'Stop', 'Seek'])
  .annotate({ description: 'Enum SendCommandType.' })
  .annotate({ identifier: 'SendCommandType' })

export type SendCommandType = Schema.Schema.Type<typeof SendCommandTypeSchema>

export const SendCommandSchema = Schema.StructWithRest(
  Schema.Struct({
    GroupId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets the group identifier.' }),
    ),
    PlaylistItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets the playlist identifier of the playing item.',
      }),
    ),
    When: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the UTC time when to execute the command.' }),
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
      ).annotate({ description: 'Gets the position ticks.' }),
    ),
    Command: Schema.optionalKey(
      SendCommandTypeSchema.annotate({ description: 'Gets the command.' }),
    ),
    EmittedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets the UTC time when this command has been emitted.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['GroupId', 'PlaylistItemId', 'When', 'PositionTicks', 'Command', 'EmittedAt'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'Class SendCommand.' })
  .annotate({ identifier: 'SendCommand' })

export type SendCommand = Schema.Schema.Type<typeof SendCommandSchema>

export const SyncPlayCommandMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(SendCommandSchema).annotate({ description: 'Class SendCommand.' }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('SyncPlayCommand')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Sync play command.' })
  .annotate({ identifier: 'SyncPlayCommandMessage' })

export type SyncPlayCommandMessage = Schema.Schema.Type<typeof SyncPlayCommandMessageSchema>

export const TimerCancelledMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(TimerEventInfoSchema).annotate({ description: 'Gets or sets the data.' }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('TimerCancelled')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Timer cancelled message.' })
  .annotate({ identifier: 'TimerCancelledMessage' })

export type TimerCancelledMessage = Schema.Schema.Type<typeof TimerCancelledMessageSchema>

export const TimerCreatedMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(TimerEventInfoSchema).annotate({ description: 'Gets or sets the data.' }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('TimerCreated')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Timer created message.' })
  .annotate({ identifier: 'TimerCreatedMessage' })

export type TimerCreatedMessage = Schema.Schema.Type<typeof TimerCreatedMessageSchema>

export const UserDataChangeInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    UserId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the user id.' }),
    ),
    UserDataList: Schema.Array(UserItemDataDtoSchema).annotate({
      description: 'Gets or sets the user data list.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['UserId', 'UserDataList'].includes(key)),
    ),
  )
  .annotate({ description: 'Class UserDataChangeInfo.' })
  .annotate({ identifier: 'UserDataChangeInfo' })

export type UserDataChangeInfo = Schema.Schema.Type<typeof UserDataChangeInfoSchema>

export const UserDataChangedMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(UserDataChangeInfoSchema).annotate({
        description: 'Class UserDataChangeInfo.',
      }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('UserDataChanged')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'User data changed message.' })
  .annotate({ identifier: 'UserDataChangedMessage' })

export type UserDataChangedMessage = Schema.Schema.Type<typeof UserDataChangedMessageSchema>

export const UserDeletedMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the data.' }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('UserDeleted')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'User deleted message.' })
  .annotate({ identifier: 'UserDeletedMessage' })

export type UserDeletedMessage = Schema.Schema.Type<typeof UserDeletedMessageSchema>

export const UserUpdatedMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(
      Schema.NullOr(UserDtoSchema).annotate({ description: 'Class UserDto.' }),
    ),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('UserUpdated')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'User updated message.' })
  .annotate({ identifier: 'UserUpdatedMessage' })

export type UserUpdatedMessage = Schema.Schema.Type<typeof UserUpdatedMessageSchema>

export const SyncPlayGroupUpdateMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.optionalKey(GroupUpdateSchema.annotate({ description: 'Group update data' })),
    MessageId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the message id.',
      }),
    ),
    MessageType: SessionMessageTypeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('SyncPlayGroupUpdate')),
    ).annotate({
      description: 'The different kinds of messages that are used in the WebSocket api.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'MessageId', 'MessageType'].includes(key)),
    ),
  )
  .annotate({ description: 'Untyped sync play command.' })
  .annotate({ identifier: 'SyncPlayGroupUpdateMessage' })

export type SyncPlayGroupUpdateMessage = Schema.Schema.Type<typeof SyncPlayGroupUpdateMessageSchema>

export const OutboundWebSocketMessageSchema = Schema.Union([
  (() => {
    const M0 = ActivityLogEntryMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('ActivityLogEntry') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ForceKeepAliveMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('ForceKeepAlive') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = GeneralCommandMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('GeneralCommand') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = LibraryChangedMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('LibraryChanged') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = OutboundKeepAliveMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('KeepAlive') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PlayMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('Play') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PlaystateMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('Playstate') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PluginInstallationCancelledMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('PackageInstallationCancelled') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PluginInstallationCompletedMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('PackageInstallationCompleted') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PluginInstallationFailedMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('PackageInstallationFailed') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PluginInstallingMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('PackageInstalling') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PluginUninstalledMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('PackageUninstalled') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = RefreshProgressMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('RefreshProgress') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = RestartRequiredMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('RestartRequired') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ScheduledTaskEndedMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('ScheduledTaskEnded') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ScheduledTasksInfoMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('ScheduledTasksInfo') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SeriesTimerCancelledMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('SeriesTimerCancelled') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SeriesTimerCreatedMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('SeriesTimerCreated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ServerRestartingMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('ServerRestarting') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ServerShuttingDownMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('ServerShuttingDown') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SessionsMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('Sessions') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SyncPlayCommandMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('SyncPlayCommand') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = TimerCancelledMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('TimerCancelled') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = TimerCreatedMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('TimerCreated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UserDataChangedMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('UserDataChanged') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UserDeletedMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('UserDeleted') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UserUpdatedMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('UserUpdated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SyncPlayGroupUpdateMessageSchema
    const M1 = Schema.Struct({ MessageType: Schema.Literal('SyncPlayGroupUpdate') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])
  .annotate({ description: 'Represents the list of possible outbound websocket types' })
  .annotate({ identifier: 'OutboundWebSocketMessage' })

export type OutboundWebSocketMessage = Schema.Schema.Type<typeof OutboundWebSocketMessageSchema>

export const PathSubstitutionSchema = Schema.StructWithRest(
  Schema.Struct({
    From: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the value to substitute.' }),
    ),
    To: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the value to substitution with.' }),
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
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    OriginalTitle: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the original title.' }),
    ),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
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
    IsAutomated: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'OriginalTitle',
          'Path',
          'MetadataLanguage',
          'MetadataCountryCode',
          'ProviderIds',
          'Year',
          'IndexNumber',
          'ParentIndexNumber',
          'PremiereDate',
          'IsAutomated',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The lookup info for persons.' })
  .annotate({ identifier: 'PersonLookupInfo' })

export type PersonLookupInfo = Schema.Schema.Type<typeof PersonLookupInfoSchema>

export const PersonLookupInfoRemoteSearchQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    SearchInfo: Schema.optionalKey(
      Schema.NullOr(PersonLookupInfoSchema).annotate({
        description: 'The lookup info for persons.',
      }),
    ),
    ItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    SearchProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the provider name to search within if set.',
      }),
    ),
    IncludeDisabledProviders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['SearchInfo', 'ItemId', 'SearchProviderName', 'IncludeDisabledProviders'].includes(key),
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
      Schema.Array(Schema.String).annotate({ description: 'Gets or sets the users reset.' }),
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

export const PlayRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    PlayingQueue: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the playing queue.',
      }),
    ),
    PlayingItemPosition: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the position of the playing item in the queue.',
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
        ['PlayingQueue', 'PlayingItemPosition', 'StartPositionTicks'].includes(key),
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
])
  .annotate({ description: 'The playback error code.' })
  .annotate({ identifier: 'PlaybackErrorCode' })

export type PlaybackErrorCode = Schema.Schema.Type<typeof PlaybackErrorCodeSchema>

export const PlaybackInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    UserId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the playback userId.',
      }),
    ),
    MaxStreamingBitrate: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the max streaming bitrate.',
      }),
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
    AudioStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the audio stream index.',
      }),
    ),
    SubtitleStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the subtitle stream index.',
      }),
    ),
    MaxAudioChannels: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the max audio channels.',
      }),
    ),
    MediaSourceId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the media source id.' }),
    ),
    LiveStreamId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the live stream id.' }),
    ),
    DeviceProfile: Schema.optionalKey(
      Schema.NullOr(DeviceProfileSchema).annotate({
        description:
          'A MediaBrowser.Model.Dlna.DeviceProfile represents a set of metadata which determines which content a certain device is able to play.\n\n\nSpecifically, it defines the supported <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.ContainerProfiles">containers</see> and\n<see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.CodecProfiles">codecs</see> (video and/or audio, including codec profiles and levels)\nthe device is able to direct play (without transcoding or remuxing),\nas well as which <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.TranscodingProfiles">containers/codecs to transcode to</see> in case it isn\'t.',
      }),
    ),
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
    AllowVideoStreamCopy: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether to enable video stream copy.',
      }),
    ),
    AllowAudioStreamCopy: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether to allow audio stream copy.',
      }),
    ),
    AutoOpenLiveStream: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether to auto open the live stream.',
      }),
    ),
    AlwaysBurnInSubtitleWhenTranscoding: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Gets or sets a value indicating whether always burn in subtitles when transcoding.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'UserId',
          'MaxStreamingBitrate',
          'StartTimeTicks',
          'AudioStreamIndex',
          'SubtitleStreamIndex',
          'MaxAudioChannels',
          'MediaSourceId',
          'LiveStreamId',
          'DeviceProfile',
          'EnableDirectPlay',
          'EnableDirectStream',
          'EnableTranscoding',
          'AllowVideoStreamCopy',
          'AllowAudioStreamCopy',
          'AutoOpenLiveStream',
          'AlwaysBurnInSubtitleWhenTranscoding',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Playback info dto.' })
  .annotate({ identifier: 'PlaybackInfoDto' })

export type PlaybackInfoDto = Schema.Schema.Type<typeof PlaybackInfoDtoSchema>

export const PlaybackInfoResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    MediaSources: Schema.optionalKey(
      Schema.Array(MediaSourceInfoSchema).annotate({
        description: 'Gets or sets the media sources.',
      }),
    ),
    PlaySessionId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the play session identifier.',
      }),
    ),
    ErrorCode: Schema.optionalKey(
      Schema.NullOr(PlaybackErrorCodeSchema).annotate({
        description: 'Gets or sets the error code.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['MediaSources', 'PlaySessionId', 'ErrorCode'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class PlaybackInfoResponse.' })
  .annotate({ identifier: 'PlaybackInfoResponse' })

export type PlaybackInfoResponse = Schema.Schema.Type<typeof PlaybackInfoResponseSchema>

export const PlaybackProgressInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    CanSeek: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance can seek.',
      }),
    ),
    Item: Schema.optionalKey(
      Schema.NullOr(BaseItemDtoSchema).annotate({ description: 'Gets or sets the item.' }),
    ),
    ItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the item identifier.',
      }),
    ),
    SessionId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the session id.' }),
    ),
    MediaSourceId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the media version identifier.',
      }),
    ),
    AudioStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the index of the audio stream.',
      }),
    ),
    SubtitleStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the index of the subtitle stream.',
      }),
    ),
    IsPaused: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is paused.',
      }),
    ),
    IsMuted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is muted.',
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
      ).annotate({ description: 'Gets or sets the position ticks.' }),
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
    VolumeLevel: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the volume level.',
      }),
    ),
    Brightness: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    AspectRatio: Schema.optionalKey(Schema.NullOr(Schema.String)),
    PlayMethod: Schema.optionalKey(
      PlayMethodSchema.annotate({ description: 'Gets or sets the play method.' }),
    ),
    LiveStreamId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the live stream identifier.',
      }),
    ),
    PlaySessionId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the play session identifier.',
      }),
    ),
    RepeatMode: Schema.optionalKey(
      RepeatModeSchema.annotate({ description: 'Gets or sets the repeat mode.' }),
    ),
    PlaybackOrder: Schema.optionalKey(
      PlaybackOrderSchema.annotate({ description: 'Gets or sets the playback order.' }),
    ),
    NowPlayingQueue: Schema.optionalKey(Schema.NullOr(Schema.Array(QueueItemSchema))),
    PlaylistItemId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'CanSeek',
          'Item',
          'ItemId',
          'SessionId',
          'MediaSourceId',
          'AudioStreamIndex',
          'SubtitleStreamIndex',
          'IsPaused',
          'IsMuted',
          'PositionTicks',
          'PlaybackStartTimeTicks',
          'VolumeLevel',
          'Brightness',
          'AspectRatio',
          'PlayMethod',
          'LiveStreamId',
          'PlaySessionId',
          'RepeatMode',
          'PlaybackOrder',
          'NowPlayingQueue',
          'PlaylistItemId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class PlaybackProgressInfo.' })
  .annotate({ identifier: 'PlaybackProgressInfo' })

export type PlaybackProgressInfo = Schema.Schema.Type<typeof PlaybackProgressInfoSchema>

export const PlaybackStartInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    CanSeek: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance can seek.',
      }),
    ),
    Item: Schema.optionalKey(
      Schema.NullOr(BaseItemDtoSchema).annotate({ description: 'Gets or sets the item.' }),
    ),
    ItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the item identifier.',
      }),
    ),
    SessionId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the session id.' }),
    ),
    MediaSourceId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the media version identifier.',
      }),
    ),
    AudioStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the index of the audio stream.',
      }),
    ),
    SubtitleStreamIndex: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the index of the subtitle stream.',
      }),
    ),
    IsPaused: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is paused.',
      }),
    ),
    IsMuted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is muted.',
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
      ).annotate({ description: 'Gets or sets the position ticks.' }),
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
    VolumeLevel: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the volume level.',
      }),
    ),
    Brightness: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    AspectRatio: Schema.optionalKey(Schema.NullOr(Schema.String)),
    PlayMethod: Schema.optionalKey(
      PlayMethodSchema.annotate({ description: 'Gets or sets the play method.' }),
    ),
    LiveStreamId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the live stream identifier.',
      }),
    ),
    PlaySessionId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the play session identifier.',
      }),
    ),
    RepeatMode: Schema.optionalKey(
      RepeatModeSchema.annotate({ description: 'Gets or sets the repeat mode.' }),
    ),
    PlaybackOrder: Schema.optionalKey(
      PlaybackOrderSchema.annotate({ description: 'Gets or sets the playback order.' }),
    ),
    NowPlayingQueue: Schema.optionalKey(Schema.NullOr(Schema.Array(QueueItemSchema))),
    PlaylistItemId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'CanSeek',
          'Item',
          'ItemId',
          'SessionId',
          'MediaSourceId',
          'AudioStreamIndex',
          'SubtitleStreamIndex',
          'IsPaused',
          'IsMuted',
          'PositionTicks',
          'PlaybackStartTimeTicks',
          'VolumeLevel',
          'Brightness',
          'AspectRatio',
          'PlayMethod',
          'LiveStreamId',
          'PlaySessionId',
          'RepeatMode',
          'PlaybackOrder',
          'NowPlayingQueue',
          'PlaylistItemId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class PlaybackStartInfo.' })
  .annotate({ identifier: 'PlaybackStartInfo' })

export type PlaybackStartInfo = Schema.Schema.Type<typeof PlaybackStartInfoSchema>

export const PlaybackStopInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Item: Schema.optionalKey(
      Schema.NullOr(BaseItemDtoSchema).annotate({ description: 'Gets or sets the item.' }),
    ),
    ItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the item identifier.',
      }),
    ),
    SessionId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the session id.' }),
    ),
    MediaSourceId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the media version identifier.',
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
      ).annotate({ description: 'Gets or sets the position ticks.' }),
    ),
    LiveStreamId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the live stream identifier.',
      }),
    ),
    PlaySessionId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the play session identifier.',
      }),
    ),
    Failed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Session.PlaybackStopInfo is failed.',
      }),
    ),
    NextMediaType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    PlaylistItemId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    NowPlayingQueue: Schema.optionalKey(Schema.NullOr(Schema.Array(QueueItemSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Item',
          'ItemId',
          'SessionId',
          'MediaSourceId',
          'PositionTicks',
          'LiveStreamId',
          'PlaySessionId',
          'Failed',
          'NextMediaType',
          'PlaylistItemId',
          'NowPlayingQueue',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class PlaybackStopInfo.' })
  .annotate({ identifier: 'PlaybackStopInfo' })

export type PlaybackStopInfo = Schema.Schema.Type<typeof PlaybackStopInfoSchema>

export const PlaylistCreationResultSchema = Schema.StructWithRest(
  Schema.Struct({ Id: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Id'].includes(key))))
  .annotate({ identifier: 'PlaylistCreationResult' })

export type PlaylistCreationResult = Schema.Schema.Type<typeof PlaylistCreationResultSchema>

export const PlaylistDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    OpenAccess: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether the playlist is publicly readable.',
      }),
    ),
    Shares: Schema.Array(PlaylistUserPermissionsSchema).annotate({
      description: 'Gets or sets the share permissions.',
    }),
    ItemIds: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Gets or sets the item ids.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['OpenAccess', 'Shares', 'ItemIds'].includes(key)),
    ),
  )
  .annotate({ description: 'DTO for playlists.' })
  .annotate({ identifier: 'PlaylistDto' })

export type PlaylistDto = Schema.Schema.Type<typeof PlaylistDtoSchema>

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

export const ProcessPriorityClassSchema = Schema.Literals([
  'Normal',
  'Idle',
  'High',
  'RealTime',
  'BelowNormal',
  'AboveNormal',
]).annotate({ identifier: 'ProcessPriorityClass' })

export type ProcessPriorityClass = Schema.Schema.Type<typeof ProcessPriorityClassSchema>

export const PublicSystemInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    LocalAddress: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the local address.' }),
    ),
    ServerName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the server.',
      }),
    ),
    Version: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the server version.' }),
    ),
    ProductName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the product name. This is the AssemblyProduct name.',
      }),
    ),
    OperatingSystem: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the operating system.',
        jsonSchemaDeprecated: true,
      }),
    ),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the id.' }),
    ),
    StartupWizardCompleted: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether the startup wizard is completed.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'LocalAddress',
          'ServerName',
          'Version',
          'ProductName',
          'OperatingSystem',
          'Id',
          'StartupWizardCompleted',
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
    AudioLanguages: Schema.optionalKey(Schema.NullOr(Schema.Array(NameValuePairSchema))),
    SubtitleLanguages: Schema.optionalKey(Schema.NullOr(Schema.Array(NameValuePairSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Genres', 'Tags', 'AudioLanguages', 'SubtitleLanguages'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'QueryFilters' })

export type QueryFilters = Schema.Schema.Type<typeof QueryFiltersSchema>

export const QueryFiltersLegacySchema = Schema.StructWithRest(
  Schema.Struct({
    Genres: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    Tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    OfficialRatings: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    Years: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Genres', 'Tags', 'OfficialRatings', 'Years'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'QueryFiltersLegacy' })

export type QueryFiltersLegacy = Schema.Schema.Type<typeof QueryFiltersLegacySchema>

export const QueueRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    ItemIds: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the items to enqueue.',
      }),
    ),
    Mode: Schema.optionalKey(
      GroupQueueModeSchema.annotate({ description: 'Enum GroupQueueMode.' }),
    ),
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
    Secret: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Gets or sets the quick connect secret.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Secret'].includes(key))))
  .annotate({ description: 'The quick connect request body.' })
  .annotate({ identifier: 'QuickConnectDto' })

export type QuickConnectDto = Schema.Schema.Type<typeof QuickConnectDtoSchema>

export const QuickConnectResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Authenticated: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this request is authorized.',
      }),
    ),
    Secret: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Gets the secret value used to uniquely identify this request. Can be used to retrieve authentication information.',
      }),
    ),
    Code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Gets the user facing code used so the user can quickly differentiate this request from others.',
      }),
    ),
    DeviceId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets the requesting device id.' }),
    ),
    DeviceName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets the requesting device name.' }),
    ),
    AppName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets the requesting app name.' }),
    ),
    AppVersion: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets the requesting app version.' }),
    ),
    DateAdded: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the DateTime that this request was created.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Authenticated',
          'Secret',
          'Code',
          'DeviceId',
          'DeviceName',
          'AppName',
          'AppVersion',
          'DateAdded',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Stores the state of an quick connect request.' })
  .annotate({ identifier: 'QuickConnectResult' })

export type QuickConnectResult = Schema.Schema.Type<typeof QuickConnectResultSchema>

export const RatingTypeSchema = Schema.Literals(['Score', 'Likes'])
  .annotate({ description: 'The type of a community rating.' })
  .annotate({ identifier: 'RatingType' })

export type RatingType = Schema.Schema.Type<typeof RatingTypeSchema>

export const ReadyRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    When: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets when the request has been made by the client.' }),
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
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['When', 'PositionTicks', 'IsPlaying', 'PlaylistItemId'].includes(key),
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
    Items: Schema.optionalKey(Schema.NullOr(Schema.Array(BaseItemDtoSchema))),
    RecommendationType: Schema.optionalKey(RecommendationTypeSchema),
    BaselineItemName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    CategoryId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Items', 'RecommendationType', 'BaselineItemName', 'CategoryId'].includes(key),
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
    ProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the provider.',
      }),
    ),
    Url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the URL.' }),
    ),
    ThumbnailUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets a url used for previewing a smaller version.',
      }),
    ),
    Height: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the height.',
      }),
    ),
    Width: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the width.',
      }),
    ),
    CommunityRating: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ description: 'Gets or sets the community rating.' }),
    ),
    VoteCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the vote count.',
      }),
    ),
    Language: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the language.' }),
    ),
    Type: Schema.optionalKey(ImageTypeSchema.annotate({ description: 'Gets or sets the type.' })),
    RatingType: Schema.optionalKey(
      RatingTypeSchema.annotate({ description: 'Gets or sets the type of the rating.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ProviderName',
          'Url',
          'ThumbnailUrl',
          'Height',
          'Width',
          'CommunityRating',
          'VoteCount',
          'Language',
          'Type',
          'RatingType',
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
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the total record count.',
      }),
    ),
    Providers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the providers.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Images', 'TotalRecordCount', 'Providers'].includes(key)),
    ),
  )
  .annotate({ description: 'Class RemoteImageResult.' })
  .annotate({ identifier: 'RemoteImageResult' })

export type RemoteImageResult = Schema.Schema.Type<typeof RemoteImageResultSchema>

export const RemoteLyricInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.String.annotate({ description: 'Gets or sets the id for the lyric.' }),
    ProviderName: Schema.String.annotate({ description: 'Gets the provider name.' }),
    Lyrics: LyricDtoSchema.annotate({ description: 'Gets the lyrics.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Id', 'ProviderName', 'Lyrics'].includes(key)),
    ),
  )
  .annotate({ description: 'The remote lyric info dto.' })
  .annotate({ identifier: 'RemoteLyricInfoDto' })

export type RemoteLyricInfoDto = Schema.Schema.Type<typeof RemoteLyricInfoDtoSchema>

type RemoteSearchResultType = {
  Name?: string | null
  ProviderIds?: { [key: string]: string }
  ProductionYear?: number | null
  IndexNumber?: number | null
  IndexNumberEnd?: number | null
  ParentIndexNumber?: number | null
  PremiereDate?: string | null
  ImageUrl?: string | null
  SearchProviderName?: string | null
  Overview?: string | null
  AlbumArtist?: RemoteSearchResultType
  Artists?: readonly RemoteSearchResultType[]
}

export const RemoteSearchResultSchema: Schema.Codec<RemoteSearchResultType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      Name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
      ),
      ProviderIds: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description: 'Gets or sets the provider ids.',
        }),
      ),
      ProductionYear: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
          description: 'Gets or sets the year.',
        }),
      ),
      IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
      IndexNumberEnd: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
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
      ImageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
      SearchProviderName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      Overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
      AlbumArtist: Schema.optionalKey(
        Schema.NullOr(Schema.suspend(() => RemoteSearchResultSchema)),
      ),
      Artists: Schema.optionalKey(Schema.Array(Schema.suspend(() => RemoteSearchResultSchema))),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'Name',
            'ProviderIds',
            'ProductionYear',
            'IndexNumber',
            'IndexNumberEnd',
            'ParentIndexNumber',
            'PremiereDate',
            'ImageUrl',
            'SearchProviderName',
            'Overview',
            'AlbumArtist',
            'Artists',
          ].includes(key),
        ),
      ),
    )
    .annotate({ identifier: 'RemoteSearchResult' })

export type RemoteSearchResult = Schema.Schema.Type<typeof RemoteSearchResultSchema>

export const RemoteSubtitleInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    ThreeLetterISOLanguageName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ProviderName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Format: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Author: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
    DateCreated: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    CommunityRating: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    ),
    FrameRate: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    ),
    DownloadCount: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    IsHashMatch: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    AiTranslated: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    MachineTranslated: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    Forced: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    HearingImpaired: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ThreeLetterISOLanguageName',
          'Id',
          'ProviderName',
          'Name',
          'Format',
          'Author',
          'Comment',
          'DateCreated',
          'CommunityRating',
          'FrameRate',
          'DownloadCount',
          'IsHashMatch',
          'AiTranslated',
          'MachineTranslated',
          'Forced',
          'HearingImpaired',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RemoteSubtitleInfo' })

export type RemoteSubtitleInfo = Schema.Schema.Type<typeof RemoteSubtitleInfoSchema>

export const RemoveFromPlaylistRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    PlaylistItemIds: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
        description:
          'Gets or sets the playlist identifiers of the items. Ignored when clearing the playlist.',
      }),
    ),
    ClearPlaylist: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether the entire playlist should be cleared.',
      }),
    ),
    ClearPlayingItem: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether the playing item should be removed as well. Used only when clearing the playlist.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['PlaylistItemIds', 'ClearPlaylist', 'ClearPlayingItem'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class RemoveFromPlaylistRequestDto.' })
  .annotate({ identifier: 'RemoveFromPlaylistRequestDto' })

export type RemoveFromPlaylistRequestDto = Schema.Schema.Type<
  typeof RemoveFromPlaylistRequestDtoSchema
>

export const RepositoryInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    Url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the URL.' }),
    ),
    Enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether the repository is enabled.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Name', 'Url', 'Enabled'].includes(key)),
    ),
  )
  .annotate({ description: 'Class RepositoryInfo.' })
  .annotate({ identifier: 'RepositoryInfo' })

export type RepositoryInfo = Schema.Schema.Type<typeof RepositoryInfoSchema>

export const SearchHintSchema = Schema.StructWithRest(
  Schema.Struct({
    ItemId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the item id.',
        jsonSchemaDeprecated: true,
      }),
    ),
    Id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the item id.' }),
    ),
    Name: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the name.' })),
    MatchedTerm: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the matched term.' }),
    ),
    IndexNumber: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the index number.',
      }),
    ),
    ProductionYear: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the production year.',
      }),
    ),
    ParentIndexNumber: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the parent index number.',
      }),
    ),
    PrimaryImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the image tag.' }),
    ),
    ThumbImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the thumb image tag.' }),
    ),
    ThumbImageItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the thumb image item identifier.',
      }),
    ),
    BackdropImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the backdrop image tag.',
      }),
    ),
    BackdropImageItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the backdrop image item identifier.',
      }),
    ),
    Type: Schema.optionalKey(BaseItemKindSchema.annotate({ description: 'The base item kind.' })),
    IsFolder: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is folder.',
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
    MediaType: MediaTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('Unknown'))).annotate(
      { description: 'Media types.' },
    ),
    StartDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the start date.' }),
    ),
    EndDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Gets or sets the end date.' }),
    ),
    Series: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the series.' }),
    ),
    Status: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the status.' }),
    ),
    Album: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the album.' }),
    ),
    AlbumId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the album id.',
      }),
    ),
    AlbumArtist: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the album artist.' }),
    ),
    Artists: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Gets or sets the artists.' }),
    ),
    SongCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the song count.',
      }),
    ),
    EpisodeCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the episode count.',
      }),
    ),
    ChannelId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the channel identifier.',
      }),
    ),
    ChannelName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the channel.',
      }),
    ),
    PrimaryImageAspectRatio: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Gets or sets the primary image aspect ratio.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ItemId',
          'Id',
          'Name',
          'MatchedTerm',
          'IndexNumber',
          'ProductionYear',
          'ParentIndexNumber',
          'PrimaryImageTag',
          'ThumbImageTag',
          'ThumbImageItemId',
          'BackdropImageTag',
          'BackdropImageItemId',
          'Type',
          'IsFolder',
          'RunTimeTicks',
          'MediaType',
          'StartDate',
          'EndDate',
          'Series',
          'Status',
          'Album',
          'AlbumId',
          'AlbumArtist',
          'Artists',
          'SongCount',
          'EpisodeCount',
          'ChannelId',
          'ChannelName',
          'PrimaryImageAspectRatio',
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
      Schema.Array(SearchHintSchema).annotate({ description: 'Gets the search hints.' }),
    ),
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets the total record count.',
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

export const SeriesInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    OriginalTitle: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the original title.' }),
    ),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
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
    IsAutomated: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'OriginalTitle',
          'Path',
          'MetadataLanguage',
          'MetadataCountryCode',
          'ProviderIds',
          'Year',
          'IndexNumber',
          'ParentIndexNumber',
          'PremiereDate',
          'IsAutomated',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The lookup info for series.' })
  .annotate({ identifier: 'SeriesInfo' })

export type SeriesInfo = Schema.Schema.Type<typeof SeriesInfoSchema>

export const SeriesInfoRemoteSearchQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    SearchInfo: Schema.optionalKey(
      Schema.NullOr(SeriesInfoSchema).annotate({ description: 'The lookup info for series.' }),
    ),
    ItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    SearchProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the provider name to search within if set.',
      }),
    ),
    IncludeDisabledProviders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['SearchInfo', 'ItemId', 'SearchProviderName', 'IncludeDisabledProviders'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SeriesInfoRemoteSearchQuery' })

export type SeriesInfoRemoteSearchQuery = Schema.Schema.Type<
  typeof SeriesInfoRemoteSearchQuerySchema
>

export const SeriesStatusSchema = Schema.Literals(['Continuing', 'Ended', 'Unreleased'])
  .annotate({ description: 'The status of a series.' })
  .annotate({ identifier: 'SeriesStatus' })

export type SeriesStatus = Schema.Schema.Type<typeof SeriesStatusSchema>

export const SeriesTimerInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the Id of the recording.',
      }),
    ),
    Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ServerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the server identifier.' }),
    ),
    ExternalId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the external identifier.',
      }),
    ),
    ChannelId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the channel id of the recording.',
      }),
    ),
    ExternalChannelId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the external channel identifier.',
      }),
    ),
    ChannelName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the channel name of the recording.',
      }),
    ),
    ChannelPrimaryImageTag: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ProgramId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the program identifier.',
      }),
    ),
    ExternalProgramId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the external program identifier.',
      }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the recording.',
      }),
    ),
    Overview: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the description of the recording.',
      }),
    ),
    StartDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the start date of the recording, in UTC.' }),
    ),
    EndDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the end date of the recording, in UTC.' }),
    ),
    ServiceName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the service.',
      }),
    ),
    Priority: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Gets or sets the priority.' }),
    ),
    PrePaddingSeconds: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the pre padding seconds.',
      }),
    ),
    PostPaddingSeconds: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the post padding seconds.',
      }),
    ),
    IsPrePaddingRequired: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether this instance is pre padding required.',
      }),
    ),
    ParentBackdropItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Gets or sets the Id of the Parent that has a backdrop if the item does not have one.',
      }),
    ),
    ParentBackdropImageTags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the parent backdrop image tags.',
      }),
    ),
    IsPostPaddingRequired: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether this instance is post padding required.',
      }),
    ),
    KeepUntil: Schema.optionalKey(KeepUntilSchema),
    RecordAnyTime: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [record any time].',
      }),
    ),
    SkipEpisodesInLibrary: Schema.optionalKey(Schema.Boolean),
    RecordAnyChannel: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [record any channel].',
      }),
    ),
    KeepUpTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    RecordNewOnly: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [record new only].',
      }),
    ),
    Days: Schema.optionalKey(
      Schema.NullOr(Schema.Array(DayOfWeekSchema)).annotate({
        description: 'Gets or sets the days.',
      }),
    ),
    DayPattern: Schema.optionalKey(
      Schema.NullOr(DayPatternSchema).annotate({ description: 'Gets or sets the day pattern.' }),
    ),
    ImageTags: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))).annotate({
        description: 'Gets or sets the image tags.',
      }),
    ),
    ParentThumbItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the parent thumb item id.',
      }),
    ),
    ParentThumbImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the parent thumb image tag.',
      }),
    ),
    ParentPrimaryImageItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Gets or sets the parent primary image item identifier.',
      }),
    ),
    ParentPrimaryImageTag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the parent primary image tag.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Id',
          'Type',
          'ServerId',
          'ExternalId',
          'ChannelId',
          'ExternalChannelId',
          'ChannelName',
          'ChannelPrimaryImageTag',
          'ProgramId',
          'ExternalProgramId',
          'Name',
          'Overview',
          'StartDate',
          'EndDate',
          'ServiceName',
          'Priority',
          'PrePaddingSeconds',
          'PostPaddingSeconds',
          'IsPrePaddingRequired',
          'ParentBackdropItemId',
          'ParentBackdropImageTags',
          'IsPostPaddingRequired',
          'KeepUntil',
          'RecordAnyTime',
          'SkipEpisodesInLibrary',
          'RecordAnyChannel',
          'KeepUpTo',
          'RecordNewOnly',
          'Days',
          'DayPattern',
          'ImageTags',
          'ParentThumbItemId',
          'ParentThumbImageTag',
          'ParentPrimaryImageItemId',
          'ParentPrimaryImageTag',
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
      Schema.Array(SeriesTimerInfoDtoSchema).annotate({ description: 'Gets or sets the items.' }),
    ),
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the total number of records available.',
      }),
    ),
    StartIndex: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the index of the first record in Items.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Items', 'TotalRecordCount', 'StartIndex'].includes(key)),
    ),
  )
  .annotate({ description: 'Query result container.' })
  .annotate({ identifier: 'SeriesTimerInfoDtoQueryResult' })

export type SeriesTimerInfoDtoQueryResult = Schema.Schema.Type<
  typeof SeriesTimerInfoDtoQueryResultSchema
>

export const TrickplayScanBehaviorSchema = Schema.Literals(['Blocking', 'NonBlocking'])
  .annotate({ description: 'Enum TrickplayScanBehavior.' })
  .annotate({ identifier: 'TrickplayScanBehavior' })

export type TrickplayScanBehavior = Schema.Schema.Type<typeof TrickplayScanBehaviorSchema>

export const TrickplayOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    EnableHwAcceleration: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether or not to use HW acceleration.',
      }),
    ),
    EnableHwEncoding: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether or not to use HW accelerated MJPEG encoding.',
      }),
    ),
    EnableKeyFrameOnlyExtraction: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether to only extract key frames.\nSignificantly faster, but is not compatible with all decoders and/or video files.',
      }),
    ),
    ScanBehavior: Schema.optionalKey(
      TrickplayScanBehaviorSchema.annotate({
        description: 'Gets or sets the behavior used by trickplay provider on library scan/update.',
      }),
    ),
    ProcessPriority: Schema.optionalKey(
      ProcessPriorityClassSchema.annotate({
        description: 'Gets or sets the process priority for the ffmpeg process.',
      }),
    ),
    Interval: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the interval, in ms, between each new trickplay image.',
      }),
    ),
    WidthResolutions: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
        description:
          'Gets or sets the target width resolutions, in px, to generates preview images for.',
      }),
    ),
    TileWidth: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets number of tile images to allow in X dimension.',
      }),
    ),
    TileHeight: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets number of tile images to allow in Y dimension.',
      }),
    ),
    Qscale: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the ffmpeg output quality level.',
      }),
    ),
    JpegQuality: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the jpeg quality to use for image tiles.',
      }),
    ),
    ProcessThreads: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the number of threads to be used by ffmpeg.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'EnableHwAcceleration',
          'EnableHwEncoding',
          'EnableKeyFrameOnlyExtraction',
          'ScanBehavior',
          'ProcessPriority',
          'Interval',
          'WidthResolutions',
          'TileWidth',
          'TileHeight',
          'Qscale',
          'JpegQuality',
          'ProcessThreads',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class TrickplayOptions.' })
  .annotate({ identifier: 'TrickplayOptions' })

export type TrickplayOptions = Schema.Schema.Type<typeof TrickplayOptionsSchema>

export const ServerConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    LogFileRetentionDays: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the number of days we should retain log files.',
      }),
    ),
    IsStartupWizardCompleted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is first run.',
      }),
    ),
    CachePath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the cache path.' }),
    ),
    PreviousVersion: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the last known version that was ran using the configuration.',
      }),
    ),
    PreviousVersionStr: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "Gets or sets the stringified PreviousVersion to be stored/loaded,\nbecause System.Version itself isn't xml-serializable.",
      }),
    ),
    EnableMetrics: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether to enable prometheus metrics exporting.',
      }),
    ),
    EnableNormalizedItemByNameIds: Schema.optionalKey(Schema.Boolean),
    IsPortAuthorized: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance is port authorized.',
      }),
    ),
    QuickConnectAvailable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether quick connect is available for use on this server.',
      }),
    ),
    EnableCaseSensitiveItemIds: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [enable case-sensitive item ids].',
      }),
    ),
    DisableLiveTvChannelUserDataName: Schema.optionalKey(Schema.Boolean),
    MetadataPath: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the metadata path.' }),
    ),
    PreferredMetadataLanguage: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the preferred metadata language.' }),
    ),
    MetadataCountryCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the metadata country code.' }),
    ),
    SortReplaceCharacters: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "Gets or sets characters to be replaced with a ' ' in strings to create a sort name.",
      }),
    ),
    SortRemoveCharacters: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Gets or sets characters to be removed from strings to create a sort name.',
      }),
    ),
    SortRemoveWords: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Gets or sets words to be removed from strings to create a sort name.',
      }),
    ),
    MinResumePct: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Gets or sets the minimum percentage of an item that must be played in order for playstate to be updated.',
      }),
    ),
    MaxResumePct: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Gets or sets the maximum percentage of an item that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
      }),
    ),
    MinResumeDurationSeconds: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Gets or sets the minimum duration that an item must have in order to be eligible for playstate updates..',
      }),
    ),
    MinAudiobookResume: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Gets or sets the minimum minutes of a book that must be played in order for playstate to be updated.',
      }),
    ),
    MaxAudiobookResume: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Gets or sets the remaining minutes of a book that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
      }),
    ),
    InactiveSessionThreshold: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Gets or sets the threshold in minutes after a inactive session gets closed automatically.\nIf set to 0 the check for inactive sessions gets disabled.',
      }),
    ),
    LibraryMonitorDelay: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Gets or sets the delay in seconds that we will wait after a file system change to try and discover what has been added/removed\nSome delay is necessary with some items because their creation is not atomic.  It involves the creation of several\ndifferent directories and files.',
      }),
    ),
    LibraryUpdateDuration: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Gets or sets the duration in seconds that we will wait after a library updated event before executing the library changed notification.',
      }),
    ),
    CacheSize: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the maximum amount of items to cache.',
      }),
    ),
    ImageSavingConvention: Schema.optionalKey(
      ImageSavingConventionSchema.annotate({
        description: 'Gets or sets the image saving convention.',
      }),
    ),
    MetadataOptions: Schema.optionalKey(Schema.Array(MetadataOptionsSchema)),
    SkipDeserializationForBasicTypes: Schema.optionalKey(Schema.Boolean),
    ServerName: Schema.optionalKey(Schema.String),
    UICulture: Schema.optionalKey(Schema.String),
    SaveMetadataHidden: Schema.optionalKey(Schema.Boolean),
    ContentTypes: Schema.optionalKey(Schema.Array(NameValuePairSchema)),
    RemoteClientBitrateLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    EnableFolderView: Schema.optionalKey(Schema.Boolean),
    EnableGroupingMoviesIntoCollections: Schema.optionalKey(Schema.Boolean),
    EnableGroupingShowsIntoCollections: Schema.optionalKey(Schema.Boolean),
    DisplaySpecialsWithinSeasons: Schema.optionalKey(Schema.Boolean),
    CodecsUsed: Schema.optionalKey(Schema.Array(Schema.String)),
    PluginRepositories: Schema.optionalKey(Schema.Array(RepositoryInfoSchema)),
    EnableExternalContentInSuggestions: Schema.optionalKey(Schema.Boolean),
    ImageExtractionTimeoutMs: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    PathSubstitutions: Schema.optionalKey(Schema.Array(PathSubstitutionSchema)),
    EnableSlowResponseWarning: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether slow server responses should be logged as a warning.',
      }),
    ),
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
    CorsHosts: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Gets or sets the cors hosts.' }),
    ),
    ActivityLogRetentionDays: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the number of days we should retain activity logs.',
      }),
    ),
    LibraryScanFanoutConcurrency: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the how the library scan fans out.',
      }),
    ),
    LibraryMetadataRefreshConcurrency: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the how many metadata refreshes can run concurrently.',
      }),
    ),
    AllowClientLogUpload: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether clients should be allowed to upload logs.',
      }),
    ),
    DummyChapterDuration: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Gets or sets the dummy chapter duration in seconds, use 0 (zero) or less to disable generation altogether.',
      }),
    ),
    ChapterImageResolution: Schema.optionalKey(
      ImageResolutionSchema.annotate({ description: 'Gets or sets the chapter image resolution.' }),
    ),
    ParallelImageEncodingLimit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the limit for parallel image encoding.',
      }),
    ),
    CastReceiverApplications: Schema.optionalKey(
      Schema.Array(CastReceiverApplicationSchema).annotate({
        description: 'Gets or sets the list of cast receiver applications.',
      }),
    ),
    TrickplayOptions: Schema.optionalKey(
      TrickplayOptionsSchema.annotate({ description: 'Gets or sets the trickplay options.' }),
    ),
    EnableLegacyAuthorization: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether old authorization methods are allowed.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'LogFileRetentionDays',
          'IsStartupWizardCompleted',
          'CachePath',
          'PreviousVersion',
          'PreviousVersionStr',
          'EnableMetrics',
          'EnableNormalizedItemByNameIds',
          'IsPortAuthorized',
          'QuickConnectAvailable',
          'EnableCaseSensitiveItemIds',
          'DisableLiveTvChannelUserDataName',
          'MetadataPath',
          'PreferredMetadataLanguage',
          'MetadataCountryCode',
          'SortReplaceCharacters',
          'SortRemoveCharacters',
          'SortRemoveWords',
          'MinResumePct',
          'MaxResumePct',
          'MinResumeDurationSeconds',
          'MinAudiobookResume',
          'MaxAudiobookResume',
          'InactiveSessionThreshold',
          'LibraryMonitorDelay',
          'LibraryUpdateDuration',
          'CacheSize',
          'ImageSavingConvention',
          'MetadataOptions',
          'SkipDeserializationForBasicTypes',
          'ServerName',
          'UICulture',
          'SaveMetadataHidden',
          'ContentTypes',
          'RemoteClientBitrateLimit',
          'EnableFolderView',
          'EnableGroupingMoviesIntoCollections',
          'EnableGroupingShowsIntoCollections',
          'DisplaySpecialsWithinSeasons',
          'CodecsUsed',
          'PluginRepositories',
          'EnableExternalContentInSuggestions',
          'ImageExtractionTimeoutMs',
          'PathSubstitutions',
          'EnableSlowResponseWarning',
          'SlowResponseThresholdMs',
          'CorsHosts',
          'ActivityLogRetentionDays',
          'LibraryScanFanoutConcurrency',
          'LibraryMetadataRefreshConcurrency',
          'AllowClientLogUpload',
          'DummyChapterDuration',
          'ChapterImageResolution',
          'ParallelImageEncodingLimit',
          'CastReceiverApplications',
          'TrickplayOptions',
          'EnableLegacyAuthorization',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents the server configuration.' })
  .annotate({ identifier: 'ServerConfiguration' })

export type ServerConfiguration = Schema.Schema.Type<typeof ServerConfigurationSchema>

export const ServerDiscoveryInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Address: Schema.optionalKey(Schema.String.annotate({ description: 'Gets the address.' })),
    Id: Schema.optionalKey(Schema.String.annotate({ description: 'Gets the server identifier.' })),
    Name: Schema.optionalKey(Schema.String.annotate({ description: 'Gets the name.' })),
    EndpointAddress: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets the endpoint address.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Address', 'Id', 'Name', 'EndpointAddress'].includes(key)),
    ),
  )
  .annotate({ description: 'The server discovery info model.' })
  .annotate({ identifier: 'ServerDiscoveryInfo' })

export type ServerDiscoveryInfo = Schema.Schema.Type<typeof ServerDiscoveryInfoSchema>

export const SetChannelMappingDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    ProviderId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Gets or sets the provider id.' }),
    TunerChannelId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Gets or sets the tuner channel id.' }),
    ProviderChannelId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Gets or sets the provider channel id.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['ProviderId', 'TunerChannelId', 'ProviderChannelId'].includes(key),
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
  Schema.Struct({
    Mode: Schema.optionalKey(
      GroupRepeatModeSchema.annotate({ description: 'Enum GroupRepeatMode.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Mode'].includes(key))))
  .annotate({ description: 'Class SetRepeatModeRequestDto.' })
  .annotate({ identifier: 'SetRepeatModeRequestDto' })

export type SetRepeatModeRequestDto = Schema.Schema.Type<typeof SetRepeatModeRequestDtoSchema>

export const SetShuffleModeRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Mode: Schema.optionalKey(
      GroupShuffleModeSchema.annotate({ description: 'Enum GroupShuffleMode.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Mode'].includes(key))))
  .annotate({ description: 'Class SetShuffleModeRequestDto.' })
  .annotate({ identifier: 'SetShuffleModeRequestDto' })

export type SetShuffleModeRequestDto = Schema.Schema.Type<typeof SetShuffleModeRequestDtoSchema>

export const SpecialViewOptionDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets view option name.' }),
    ),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets view option id.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['Name', 'Id'].includes(key))),
  )
  .annotate({ description: 'Special view option dto.' })
  .annotate({ identifier: 'SpecialViewOptionDto' })

export type SpecialViewOptionDto = Schema.Schema.Type<typeof SpecialViewOptionDtoSchema>

export const StartupConfigurationDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    ServerName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the server name.' }),
    ),
    UICulture: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets UI language culture.' }),
    ),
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
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['ServerName', 'UICulture', 'MetadataCountryCode', 'PreferredMetadataLanguage'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'The startup configuration DTO.' })
  .annotate({ identifier: 'StartupConfigurationDto' })

export type StartupConfigurationDto = Schema.Schema.Type<typeof StartupConfigurationDtoSchema>

export const StartupRemoteAccessDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    EnableRemoteAccess: Schema.Boolean.annotate({
      description: 'Gets or sets a value indicating whether enable remote access.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['EnableRemoteAccess'].includes(key)),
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
    LocalAddress: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the local address.' }),
    ),
    ServerName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the server.',
      }),
    ),
    Version: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the server version.' }),
    ),
    ProductName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the product name. This is the AssemblyProduct name.',
      }),
    ),
    OperatingSystem: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the operating system.',
        jsonSchemaDeprecated: true,
      }),
    ),
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the id.' }),
    ),
    StartupWizardCompleted: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether the startup wizard is completed.',
      }),
    ),
    OperatingSystemDisplayName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the display name of the operating system.',
        jsonSchemaDeprecated: true,
      }),
    ),
    PackageName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the package name.' }),
    ),
    HasPendingRestart: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether this instance has pending restart.',
      }),
    ),
    IsShuttingDown: Schema.optionalKey(Schema.Boolean),
    SupportsLibraryMonitor: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether [supports library monitor].',
      }),
    ),
    WebSocketPortNumber: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the web socket port number.',
      }),
    ),
    CompletedInstallations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(InstallationInfoSchema)).annotate({
        description: 'Gets or sets the completed installations.',
      }),
    ),
    CanSelfRestart: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
      description: 'Gets or sets a value indicating whether this instance can self restart.',
      jsonSchemaDeprecated: true,
    }),
    CanLaunchWebBrowser: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ jsonSchemaDeprecated: true }),
    ProgramDataPath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the program data path.',
        jsonSchemaDeprecated: true,
      }),
    ),
    WebPath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the web UI resources path.',
        jsonSchemaDeprecated: true,
      }),
    ),
    ItemsByNamePath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the items by name path.',
        jsonSchemaDeprecated: true,
      }),
    ),
    CachePath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the cache path.',
        jsonSchemaDeprecated: true,
      }),
    ),
    LogPath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the log path.',
        jsonSchemaDeprecated: true,
      }),
    ),
    InternalMetadataPath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the internal metadata path.',
        jsonSchemaDeprecated: true,
      }),
    ),
    TranscodingTempPath: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the transcode path.',
        jsonSchemaDeprecated: true,
      }),
    ),
    CastReceiverApplications: Schema.optionalKey(
      Schema.NullOr(Schema.Array(CastReceiverApplicationSchema)).annotate({
        description: 'Gets or sets the list of cast receiver applications.',
      }),
    ),
    HasUpdateAvailable: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description: 'Gets or sets a value indicating whether this instance has update available.',
      jsonSchemaDeprecated: true,
    }),
    EncoderLocation: Schema.NullOr(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed('System')))
      .annotate({ jsonSchemaDeprecated: true }),
    SystemArchitecture: Schema.NullOr(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed('X64')))
      .annotate({ jsonSchemaDeprecated: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'LocalAddress',
          'ServerName',
          'Version',
          'ProductName',
          'OperatingSystem',
          'Id',
          'StartupWizardCompleted',
          'OperatingSystemDisplayName',
          'PackageName',
          'HasPendingRestart',
          'IsShuttingDown',
          'SupportsLibraryMonitor',
          'WebSocketPortNumber',
          'CompletedInstallations',
          'CanSelfRestart',
          'CanLaunchWebBrowser',
          'ProgramDataPath',
          'WebPath',
          'ItemsByNamePath',
          'CachePath',
          'LogPath',
          'InternalMetadataPath',
          'TranscodingTempPath',
          'CastReceiverApplications',
          'HasUpdateAvailable',
          'EncoderLocation',
          'SystemArchitecture',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Class SystemInfo.' })
  .annotate({ identifier: 'SystemInfo' })

export type SystemInfo = Schema.Schema.Type<typeof SystemInfoSchema>

export const SystemStorageDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    ProgramDataFolder: FolderStorageDtoSchema.annotate({
      description: 'Gets or sets the Storage information of the program data folder.',
    }),
    WebFolder: FolderStorageDtoSchema.annotate({
      description: 'Gets or sets the Storage information of the web UI resources folder.',
    }),
    ImageCacheFolder: FolderStorageDtoSchema.annotate({
      description: 'Gets or sets the Storage information of the folder where images are cached.',
    }),
    CacheFolder: FolderStorageDtoSchema.annotate({
      description: 'Gets or sets the Storage information of the cache folder.',
    }),
    LogFolder: FolderStorageDtoSchema.annotate({
      description:
        'Gets or sets the Storage information of the folder where logfiles are saved to.',
    }),
    InternalMetadataFolder: FolderStorageDtoSchema.annotate({
      description: 'Gets or sets the Storage information of the folder where metadata is stored.',
    }),
    TranscodingTempFolder: FolderStorageDtoSchema.annotate({
      description: 'Gets or sets the Storage information of the transcoding cache.',
    }),
    Libraries: Schema.Array(LibraryStorageDtoSchema).annotate({
      description: 'Gets or sets the storage informations of all libraries.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ProgramDataFolder',
          'WebFolder',
          'ImageCacheFolder',
          'CacheFolder',
          'LogFolder',
          'InternalMetadataFolder',
          'TranscodingTempFolder',
          'Libraries',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Contains informations about the systems storage.' })
  .annotate({ identifier: 'SystemStorageDto' })

export type SystemStorageDto = Schema.Schema.Type<typeof SystemStorageDtoSchema>

export const TimerInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the Id of the recording.',
      }),
    ),
    Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ServerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the server identifier.' }),
    ),
    ExternalId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the external identifier.',
      }),
    ),
    ChannelId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the channel id of the recording.',
      }),
    ),
    ExternalChannelId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the external channel identifier.',
      }),
    ),
    ChannelName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the channel name of the recording.',
      }),
    ),
    ChannelPrimaryImageTag: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ProgramId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the program identifier.',
      }),
    ),
    ExternalProgramId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the external program identifier.',
      }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the recording.',
      }),
    ),
    Overview: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the description of the recording.',
      }),
    ),
    StartDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the start date of the recording, in UTC.' }),
    ),
    EndDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets or sets the end date of the recording, in UTC.' }),
    ),
    ServiceName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the service.',
      }),
    ),
    Priority: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Gets or sets the priority.' }),
    ),
    PrePaddingSeconds: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the pre padding seconds.',
      }),
    ),
    PostPaddingSeconds: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the post padding seconds.',
      }),
    ),
    IsPrePaddingRequired: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether this instance is pre padding required.',
      }),
    ),
    ParentBackdropItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Gets or sets the Id of the Parent that has a backdrop if the item does not have one.',
      }),
    ),
    ParentBackdropImageTags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the parent backdrop image tags.',
      }),
    ),
    IsPostPaddingRequired: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether this instance is post padding required.',
      }),
    ),
    KeepUntil: Schema.optionalKey(KeepUntilSchema),
    Status: Schema.optionalKey(
      RecordingStatusSchema.annotate({ description: 'Gets or sets the status.' }),
    ),
    SeriesTimerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the series timer identifier.',
      }),
    ),
    ExternalSeriesTimerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the external series timer identifier.',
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
    ProgramInfo: Schema.optionalKey(
      Schema.NullOr(BaseItemDtoSchema).annotate({
        description: 'Gets or sets the program information.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Id',
          'Type',
          'ServerId',
          'ExternalId',
          'ChannelId',
          'ExternalChannelId',
          'ChannelName',
          'ChannelPrimaryImageTag',
          'ProgramId',
          'ExternalProgramId',
          'Name',
          'Overview',
          'StartDate',
          'EndDate',
          'ServiceName',
          'Priority',
          'PrePaddingSeconds',
          'PostPaddingSeconds',
          'IsPrePaddingRequired',
          'ParentBackdropItemId',
          'ParentBackdropImageTags',
          'IsPostPaddingRequired',
          'KeepUntil',
          'Status',
          'SeriesTimerId',
          'ExternalSeriesTimerId',
          'RunTimeTicks',
          'ProgramInfo',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TimerInfoDto' })

export type TimerInfoDto = Schema.Schema.Type<typeof TimerInfoDtoSchema>

export const TimerInfoDtoQueryResultSchema = Schema.StructWithRest(
  Schema.Struct({
    Items: Schema.optionalKey(
      Schema.Array(TimerInfoDtoSchema).annotate({ description: 'Gets or sets the items.' }),
    ),
    TotalRecordCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the total number of records available.',
      }),
    ),
    StartIndex: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the index of the first record in Items.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Items', 'TotalRecordCount', 'StartIndex'].includes(key)),
    ),
  )
  .annotate({ description: 'Query result container.' })
  .annotate({ identifier: 'TimerInfoDtoQueryResult' })

export type TimerInfoDtoQueryResult = Schema.Schema.Type<typeof TimerInfoDtoQueryResultSchema>

export const TrailerInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    OriginalTitle: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the original title.' }),
    ),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    MetadataLanguage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the metadata language.' }),
    ),
    MetadataCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the metadata country code.',
      }),
    ),
    ProviderIds: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))).annotate({
        description: 'Gets or sets the provider ids.',
      }),
    ),
    Year: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the year.',
      }),
    ),
    IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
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
    IsAutomated: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Name',
          'OriginalTitle',
          'Path',
          'MetadataLanguage',
          'MetadataCountryCode',
          'ProviderIds',
          'Year',
          'IndexNumber',
          'ParentIndexNumber',
          'PremiereDate',
          'IsAutomated',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The lookup info for trailers.' })
  .annotate({ identifier: 'TrailerInfo' })

export type TrailerInfo = Schema.Schema.Type<typeof TrailerInfoSchema>

export const TrailerInfoRemoteSearchQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    SearchInfo: Schema.optionalKey(
      Schema.NullOr(TrailerInfoSchema).annotate({ description: 'The lookup info for trailers.' }),
    ),
    ItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    SearchProviderName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the provider name to search within if set.',
      }),
    ),
    IncludeDisabledProviders: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['SearchInfo', 'ItemId', 'SearchProviderName', 'IncludeDisabledProviders'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TrailerInfoRemoteSearchQuery' })

export type TrailerInfoRemoteSearchQuery = Schema.Schema.Type<
  typeof TrailerInfoRemoteSearchQuerySchema
>

export const UpdateLibraryOptionsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gets or sets the library item id.',
      }),
    ),
    LibraryOptions: Schema.optionalKey(
      Schema.NullOr(LibraryOptionsSchema).annotate({
        description: 'Gets or sets library options.',
      }),
    ),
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

export const UpdateMediaPathRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Gets or sets the library name.' }),
    PathInfo: MediaPathInfoSchema.annotate({
      description: 'Gets or sets library folder path information.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Name', 'PathInfo'].includes(key)),
    ),
  )
  .annotate({ description: 'Update library options dto.' })
  .annotate({ identifier: 'UpdateMediaPathRequestDto' })

export type UpdateMediaPathRequestDto = Schema.Schema.Type<typeof UpdateMediaPathRequestDtoSchema>

export const UpdatePlaylistDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gets or sets the name of the new playlist.',
      }),
    ),
    Ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
        description: 'Gets or sets item ids of the playlist.',
      }),
    ),
    Users: Schema.optionalKey(
      Schema.NullOr(Schema.Array(PlaylistUserPermissionsSchema)).annotate({
        description: 'Gets or sets the playlist users.',
      }),
    ),
    IsPublic: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether the playlist is public.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Name', 'Ids', 'Users', 'IsPublic'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Update existing playlist dto. Fields set to `null` will not be updated and keep their current values.',
  })
  .annotate({ identifier: 'UpdatePlaylistDto' })

export type UpdatePlaylistDto = Schema.Schema.Type<typeof UpdatePlaylistDtoSchema>

export const UpdatePlaylistUserDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    CanEdit: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether the user can edit the playlist.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['CanEdit'].includes(key))))
  .annotate({
    description:
      'Update existing playlist user dto. Fields set to `null` will not be updated and keep their current values.',
  })
  .annotate({ identifier: 'UpdatePlaylistUserDto' })

export type UpdatePlaylistUserDto = Schema.Schema.Type<typeof UpdatePlaylistUserDtoSchema>

export const UpdateUserItemDataDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    Rating: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ description: 'Gets or sets the rating.' }),
    ),
    PlayedPercentage: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ description: 'Gets or sets the played percentage.' }),
    ),
    UnplayedItemCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the unplayed item count.',
      }),
    ),
    PlaybackPositionTicks: Schema.optionalKey(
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
      ).annotate({ description: 'Gets or sets the playback position ticks.' }),
    ),
    PlayCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Gets or sets the play count.',
      }),
    ),
    IsFavorite: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Gets or sets a value indicating whether this instance is favorite.',
      }),
    ),
    Likes: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UpdateUserItemDataDto is likes.',
      }),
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
    Played: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is played.',
      }),
    ),
    Key: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the key.' }),
    ),
    ItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the item identifier.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Rating',
          'PlayedPercentage',
          'UnplayedItemCount',
          'PlaybackPositionTicks',
          'PlayCount',
          'IsFavorite',
          'Likes',
          'LastPlayedDate',
          'Played',
          'Key',
          'ItemId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'This is used by the api to get information about a item user data.' })
  .annotate({ identifier: 'UpdateUserItemDataDto' })

export type UpdateUserItemDataDto = Schema.Schema.Type<typeof UpdateUserItemDataDtoSchema>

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
    Language: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Gets or sets the subtitle language.' }),
    Format: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Gets or sets the subtitle format.' }),
    IsForced: Schema.Boolean.annotate({
      description: 'Gets or sets a value indicating whether the subtitle is forced.',
    }),
    IsHearingImpaired: Schema.Boolean.annotate({
      description: 'Gets or sets a value indicating whether the subtitle is for hearing impaired.',
    }),
    Data: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Gets or sets the subtitle data.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Language', 'Format', 'IsForced', 'IsHearingImpaired', 'Data'].includes(key),
      ),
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
      ).annotate({ description: 'Gets the UTC time when request has been received.' }),
    ),
    ResponseTransmissionTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Gets the UTC time when response has been sent.' }),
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
    ValidateWritable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Gets or sets a value indicating whether validate if path is writable.',
      }),
    ),
    Path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
    ),
    IsFile: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ description: 'Gets or sets is path file.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['ValidateWritable', 'Path', 'IsFile'].includes(key)),
    ),
  )
  .annotate({ description: 'Validate path object.' })
  .annotate({ identifier: 'ValidatePathDto' })

export type ValidatePathDto = Schema.Schema.Type<typeof ValidatePathDtoSchema>

export const VirtualFolderInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
    ),
    Locations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Gets or sets the locations.',
      }),
    ),
    CollectionType: Schema.optionalKey(
      Schema.NullOr(CollectionTypeOptionsSchema).annotate({
        description: 'Gets or sets the type of the collection.',
      }),
    ),
    LibraryOptions: Schema.optionalKey(Schema.NullOr(LibraryOptionsSchema)),
    ItemId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the item identifier.' }),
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
          'Name',
          'Locations',
          'CollectionType',
          'LibraryOptions',
          'ItemId',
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

export const WebSocketMessageSchema = Schema.Union([
  InboundWebSocketMessageSchema,
  OutboundWebSocketMessageSchema,
])
  .annotate({ description: 'Represents the possible websocket types' })
  .annotate({ identifier: 'WebSocketMessage' })

export type WebSocketMessage = Schema.Schema.Type<typeof WebSocketMessageSchema>

export const XbmcMetadataOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    UserId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ReleaseDateFormat: Schema.optionalKey(Schema.String),
    SaveImagePathsInNfo: Schema.optionalKey(Schema.Boolean),
    EnablePathSubstitution: Schema.optionalKey(Schema.Boolean),
    EnableExtraThumbsDuplication: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'UserId',
          'ReleaseDateFormat',
          'SaveImagePathsInNfo',
          'EnablePathSubstitution',
          'EnableExtraThumbsDuplication',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'XbmcMetadataOptions' })

export type XbmcMetadataOptions = Schema.Schema.Type<typeof XbmcMetadataOptionsSchema>

export const CustomAuthenticationSecurityScheme = {
  type: 'apiKey',
  description: 'API key header parameter',
  name: 'Authorization',
  in: 'header',
}
