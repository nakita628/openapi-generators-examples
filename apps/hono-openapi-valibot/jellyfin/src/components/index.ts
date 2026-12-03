import * as v from 'valibot'

export const DynamicDayOfWeekSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('An enum that represents a day of the week, weekdays, weekends, or all days.'),
  ),
  v.metadata({ ref: 'DynamicDayOfWeek' }),
)

export type DynamicDayOfWeek = v.InferOutput<typeof DynamicDayOfWeekSchema>

export const AccessScheduleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets the id of this instance.'),
          v.metadata({ readOnly: true }),
        ),
        UserId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets the id of the associated user.'),
        ),
        DayOfWeek: v.pipe(DynamicDayOfWeekSchema, v.description('Gets or sets the day of week.')),
        StartHour: v.pipe(v.number(), v.description('Gets or sets the start hour.')),
        EndHour: v.pipe(v.number(), v.description('Gets or sets the end hour.')),
      }),
    ),
    v.description("An entity representing a user's access schedule."),
  ),
  v.metadata({ ref: 'AccessSchedule' }),
)

export type AccessSchedule = v.InferOutput<typeof AccessScheduleSchema>

export const LogLevelSchema = v.pipe(
  v.picklist(['Trace', 'Debug', 'Information', 'Warning', 'Error', 'Critical', 'None']),
  v.metadata({ ref: 'LogLevel' }),
)

export type LogLevel = v.InferOutput<typeof LogLevelSchema>

export const ActivityLogEntrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Id: v.pipe(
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
          v.description('Gets or sets the identifier.'),
        ),
        Name: v.pipe(v.string(), v.description('Gets or sets the name.')),
        Overview: v.pipe(v.nullable(v.string()), v.description('Gets or sets the overview.')),
        ShortOverview: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the short overview.'),
        ),
        Type: v.pipe(v.string(), v.description('Gets or sets the type.')),
        ItemId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the item identifier.')),
        Date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the date.'),
        ),
        UserId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the user identifier.'),
        ),
        UserPrimaryImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the user primary image tag.'),
          v.metadata({ deprecated: true }),
        ),
        Severity: v.pipe(LogLevelSchema, v.description('Gets or sets the log severity.')),
      }),
    ),
    v.description('An activity log entry.'),
  ),
  v.metadata({ ref: 'ActivityLogEntry' }),
)

export type ActivityLogEntry = v.InferOutput<typeof ActivityLogEntrySchema>

export const SessionMessageTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The different kinds of messages that are used in the WebSocket api.'),
  ),
  v.metadata({ ref: 'SessionMessageType' }),
)

export type SessionMessageType = v.InferOutput<typeof SessionMessageTypeSchema>

export const ActivityLogEntryMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(
          v.nullable(v.array(ActivityLogEntrySchema)),
          v.description('Gets or sets the data.'),
        ),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'ActivityLogEntry'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Activity log created message.'),
  ),
  v.metadata({ ref: 'ActivityLogEntryMessage' }),
)

export type ActivityLogEntryMessage = v.InferOutput<typeof ActivityLogEntryMessageSchema>

export const ActivityLogEntryQueryResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Items: v.pipe(v.array(ActivityLogEntrySchema), v.description('Gets or sets the items.')),
        TotalRecordCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the total number of records available.'),
        ),
        StartIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the index of the first record in Items.'),
        ),
      }),
    ),
    v.description('Query result container.'),
  ),
  v.metadata({ ref: 'ActivityLogEntryQueryResult' }),
)

export type ActivityLogEntryQueryResult = v.InferOutput<typeof ActivityLogEntryQueryResultSchema>

export const ActivityLogEntryStartMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the data.'))),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'ActivityLogEntryStart'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description(
      'Activity log entry start message.\nData is the timing data encoded as "$initialDelay,$interval" in ms.',
    ),
  ),
  v.metadata({ ref: 'ActivityLogEntryStartMessage' }),
)

export type ActivityLogEntryStartMessage = v.InferOutput<typeof ActivityLogEntryStartMessageSchema>

export const ActivityLogEntryStopMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'ActivityLogEntryStop'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Activity log entry stop message.'),
  ),
  v.metadata({ ref: 'ActivityLogEntryStopMessage' }),
)

export type ActivityLogEntryStopMessage = v.InferOutput<typeof ActivityLogEntryStopMessageSchema>

export const ActivityLogSortBySchema = v.pipe(
  v.pipe(
    v.picklist([
      'Name',
      'Overiew',
      'ShortOverview',
      'Type',
      'DateCreated',
      'Username',
      'LogSeverity',
    ]),
    v.description('Activity log sorting options.'),
  ),
  v.metadata({ ref: 'ActivityLogSortBy' }),
)

export type ActivityLogSortBy = v.InferOutput<typeof ActivityLogSortBySchema>

export const MediaPathInfoSchema = v.pipe(
  v.partial(v.strictObject({ Path: v.string() })),
  v.metadata({ ref: 'MediaPathInfo' }),
)

export type MediaPathInfo = v.InferOutput<typeof MediaPathInfoSchema>

export const EmbeddedSubtitleOptionsSchema = v.pipe(
  v.pipe(
    v.picklist(['AllowAll', 'AllowText', 'AllowImage', 'AllowNone']),
    v.description('An enum representing the options to disable embedded subs.'),
  ),
  v.metadata({ ref: 'EmbeddedSubtitleOptions' }),
)

export type EmbeddedSubtitleOptions = v.InferOutput<typeof EmbeddedSubtitleOptionsSchema>

export const ImageTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Enum ImageType.'),
  ),
  v.metadata({ ref: 'ImageType' }),
)

export type ImageType = v.InferOutput<typeof ImageTypeSchema>

export const ImageOptionSchema = v.pipe(
  v.partial(
    v.strictObject({
      Type: v.pipe(ImageTypeSchema, v.description('Gets or sets the type.')),
      Limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Gets or sets the limit.'),
      ),
      MinWidth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Gets or sets the minimum width.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ImageOption' }),
)

export type ImageOption = v.InferOutput<typeof ImageOptionSchema>

export const TypeOptionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      Type: v.nullable(v.string()),
      MetadataFetchers: v.nullable(v.array(v.string())),
      MetadataFetcherOrder: v.nullable(v.array(v.string())),
      ImageFetchers: v.nullable(v.array(v.string())),
      ImageFetcherOrder: v.nullable(v.array(v.string())),
      ImageOptions: v.nullable(v.array(ImageOptionSchema)),
      SimilarItemProviders: v.nullable(v.array(v.string())),
      SimilarItemProviderOrder: v.nullable(v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'TypeOptions' }),
)

export type TypeOptions = v.InferOutput<typeof TypeOptionsSchema>

export const LibraryOptionsSchema = v.pipe(
  v.strictObject({
    Enabled: v.optional(v.boolean()),
    EnablePhotos: v.optional(v.boolean()),
    EnableRealtimeMonitor: v.optional(v.boolean()),
    EnableLUFSScan: v.optional(v.boolean()),
    EnableChapterImageExtraction: v.optional(v.boolean()),
    ExtractChapterImagesDuringLibraryScan: v.optional(v.boolean()),
    EnableTrickplayImageExtraction: v.optional(v.boolean()),
    ExtractTrickplayImagesDuringLibraryScan: v.optional(v.boolean()),
    PathInfos: v.optional(v.array(MediaPathInfoSchema)),
    SaveLocalMetadata: v.optional(v.boolean()),
    EnableInternetProviders: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
    EnableAutomaticSeriesGrouping: v.optional(v.boolean()),
    EnableEmbeddedTitles: v.optional(v.boolean()),
    EnableEmbeddedExtrasTitles: v.optional(v.boolean()),
    EnableEmbeddedEpisodeInfos: v.optional(v.boolean()),
    AutomaticRefreshIntervalDays: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    PreferredMetadataLanguage: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the preferred metadata language.'),
      ),
    ),
    MetadataCountryCode: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Gets or sets the metadata country code.')),
    ),
    SeasonZeroDisplayName: v.optional(v.string()),
    MetadataSavers: v.optional(v.nullable(v.array(v.string()))),
    DisabledLocalMetadataReaders: v.optional(v.array(v.string())),
    LocalMetadataReaderOrder: v.optional(v.nullable(v.array(v.string()))),
    DisabledSubtitleFetchers: v.optional(v.array(v.string())),
    SubtitleFetcherOrder: v.optional(v.array(v.string())),
    DisabledMediaSegmentProviders: v.optional(v.array(v.string())),
    MediaSegmentProviderOrder: v.optional(v.array(v.string())),
    SkipSubtitlesIfEmbeddedSubtitlesPresent: v.optional(v.boolean()),
    SkipSubtitlesIfAudioTrackMatches: v.optional(v.boolean()),
    SubtitleDownloadLanguages: v.optional(v.nullable(v.array(v.string()))),
    RequirePerfectSubtitleMatch: v.optional(v.boolean()),
    SaveSubtitlesWithMedia: v.optional(v.boolean()),
    SaveLyricsWithMedia: v.optional(v.boolean(), false),
    SaveTrickplayWithMedia: v.optional(v.boolean(), false),
    DisabledLyricFetchers: v.optional(v.array(v.string())),
    LyricFetcherOrder: v.optional(v.array(v.string())),
    PreferNonstandardArtistsTag: v.optional(v.boolean(), false),
    UseCustomTagDelimiters: v.optional(v.boolean(), false),
    CustomTagDelimiters: v.optional(v.array(v.string())),
    DelimiterWhitelist: v.optional(v.array(v.string())),
    AutomaticallyAddToCollection: v.optional(v.boolean()),
    AllowEmbeddedSubtitles: v.optional(
      v.pipe(
        EmbeddedSubtitleOptionsSchema,
        v.description('An enum representing the options to disable embedded subs.'),
      ),
    ),
    TypeOptions: v.optional(v.array(TypeOptionsSchema)),
  }),
  v.metadata({ ref: 'LibraryOptions' }),
)

export type LibraryOptions = v.InferOutput<typeof LibraryOptionsSchema>

export const AddVirtualFolderDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        LibraryOptions: v.pipe(
          v.nullable(LibraryOptionsSchema),
          v.description('Gets or sets library options.'),
        ),
      }),
    ),
    v.description('Add virtual folder dto.'),
  ),
  v.metadata({ ref: 'AddVirtualFolderDto' }),
)

export type AddVirtualFolderDto = v.InferOutput<typeof AddVirtualFolderDtoSchema>

export const SongInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      OriginalTitle: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the original title.'),
      ),
      Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
      MetadataLanguage: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata language.'),
      ),
      MetadataCountryCode: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata country code.'),
      ),
      ProviderIds: v.pipe(
        v.nullable(v.record(v.string(), v.nullable(v.string()))),
        v.description('Gets or sets the provider ids.'),
      ),
      Year: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the year.'),
      ),
      IndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      ParentIndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      PremiereDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      IsAutomated: v.boolean(),
      AlbumArtists: v.nullable(v.array(v.string())),
      Album: v.nullable(v.string()),
      Artists: v.nullable(v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'SongInfo' }),
)

export type SongInfo = v.InferOutput<typeof SongInfoSchema>

export const AlbumInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      OriginalTitle: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the original title.'),
      ),
      Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
      MetadataLanguage: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata language.'),
      ),
      MetadataCountryCode: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata country code.'),
      ),
      ProviderIds: v.pipe(
        v.nullable(v.record(v.string(), v.nullable(v.string()))),
        v.description('Gets or sets the provider ids.'),
      ),
      Year: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the year.'),
      ),
      IndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      ParentIndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      PremiereDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      IsAutomated: v.boolean(),
      AlbumArtists: v.pipe(v.array(v.string()), v.description('Gets or sets the album artist.')),
      ArtistProviderIds: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Gets or sets the artist provider ids.'),
      ),
      SongInfos: v.array(SongInfoSchema),
    }),
  ),
  v.metadata({ ref: 'AlbumInfo' }),
)

export type AlbumInfo = v.InferOutput<typeof AlbumInfoSchema>

export const AlbumInfoRemoteSearchQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      SearchInfo: v.nullable(AlbumInfoSchema),
      ItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      SearchProviderName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the provider name to search within if set.'),
      ),
      IncludeDisabledProviders: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether disabled providers should be included.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AlbumInfoRemoteSearchQuery' }),
)

export type AlbumInfoRemoteSearchQuery = v.InferOutput<typeof AlbumInfoRemoteSearchQuerySchema>

export const ExtraTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ExtraType' }),
)

export type ExtraType = v.InferOutput<typeof ExtraTypeSchema>

export const Video3DFormatSchema = v.pipe(
  v.picklist(['HalfSideBySide', 'FullSideBySide', 'FullTopAndBottom', 'HalfTopAndBottom', 'MVC']),
  v.metadata({ ref: 'Video3DFormat' }),
)

export type Video3DFormat = v.InferOutput<typeof Video3DFormatSchema>

export const ExternalUrlSchema = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      Url: v.pipe(v.nullable(v.string()), v.description('Gets or sets the type of the item.')),
    }),
  ),
  v.metadata({ ref: 'ExternalUrl' }),
)

export type ExternalUrl = v.InferOutput<typeof ExternalUrlSchema>

export const MediaProtocolSchema = v.pipe(
  v.picklist(['File', 'Http', 'Rtmp', 'Rtsp', 'Udp', 'Rtp', 'Ftp']),
  v.metadata({ ref: 'MediaProtocol' }),
)

export type MediaProtocol = v.InferOutput<typeof MediaProtocolSchema>

export const MediaSourceTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['Default', 'Grouping', 'Placeholder']),
    v.description('The type of a media source.'),
  ),
  v.metadata({ ref: 'MediaSourceType' }),
)

export type MediaSourceType = v.InferOutput<typeof MediaSourceTypeSchema>

export const VideoTypeSchema = v.pipe(
  v.pipe(v.picklist(['VideoFile', 'Iso', 'Dvd', 'BluRay']), v.description('Enum VideoType.')),
  v.metadata({ ref: 'VideoType' }),
)

export type VideoType = v.InferOutput<typeof VideoTypeSchema>

export const IsoTypeSchema = v.pipe(
  v.pipe(v.picklist(['Dvd', 'BluRay']), v.description('Enum IsoType.')),
  v.metadata({ ref: 'IsoType' }),
)

export type IsoType = v.InferOutput<typeof IsoTypeSchema>

export const VideoRangeSchema = v.pipe(
  v.pipe(
    v.picklist(['Unknown', 'SDR', 'HDR']),
    v.description('An enum representing video ranges.'),
  ),
  v.metadata({ ref: 'VideoRange' }),
)

export type VideoRange = v.InferOutput<typeof VideoRangeSchema>

export const VideoRangeTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('An enum representing types of video ranges.'),
  ),
  v.metadata({ ref: 'VideoRangeType' }),
)

export type VideoRangeType = v.InferOutput<typeof VideoRangeTypeSchema>

export const AudioSpatialFormatSchema = v.pipe(
  v.pipe(
    v.picklist(['None', 'DolbyAtmos', 'DTSX']),
    v.description('An enum representing formats of spatial audio.'),
  ),
  v.metadata({ ref: 'AudioSpatialFormat' }),
)

export type AudioSpatialFormat = v.InferOutput<typeof AudioSpatialFormatSchema>

export const MediaStreamTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['Audio', 'Video', 'Subtitle', 'EmbeddedImage', 'Data', 'Lyric']),
    v.description('Enum MediaStreamType.'),
  ),
  v.metadata({ ref: 'MediaStreamType' }),
)

export type MediaStreamType = v.InferOutput<typeof MediaStreamTypeSchema>

export const SubtitleDeliveryMethodSchema = v.pipe(
  v.pipe(
    v.picklist(['Encode', 'Embed', 'External', 'Hls', 'Drop']),
    v.description('Delivery method to use during playback of a specific subtitle format.'),
  ),
  v.metadata({ ref: 'SubtitleDeliveryMethod' }),
)

export type SubtitleDeliveryMethod = v.InferOutput<typeof SubtitleDeliveryMethodSchema>

export const MediaStreamSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Codec: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the codec.'))),
      CodecTag: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the codec tag.')),
      ),
      Language: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the language.')),
      ),
      ColorRange: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the color range.')),
      ),
      ColorSpace: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the color space.')),
      ),
      ColorTransfer: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the color transfer.')),
      ),
      ColorPrimaries: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the color primaries.')),
      ),
      DvVersionMajor: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the Dolby Vision version major.'),
        ),
      ),
      DvVersionMinor: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the Dolby Vision version minor.'),
        ),
      ),
      DvProfile: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the Dolby Vision profile.'),
        ),
      ),
      DvLevel: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the Dolby Vision level.'),
        ),
      ),
      RpuPresentFlag: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the Dolby Vision rpu present flag.'),
        ),
      ),
      ElPresentFlag: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the Dolby Vision el present flag.'),
        ),
      ),
      BlPresentFlag: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the Dolby Vision bl present flag.'),
        ),
      ),
      DvBlSignalCompatibilityId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the Dolby Vision bl signal compatibility id.'),
        ),
      ),
      Rotation: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the Rotation in degrees.'),
        ),
      ),
      Comment: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the comment.')),
      ),
      TimeBase: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the time base.')),
      ),
      CodecTimeBase: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the codec time base.')),
      ),
      Title: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the title.'))),
      Hdr10PlusPresentFlag: v.optional(v.nullable(v.boolean())),
      VideoRange: v.pipe(
        v.optional(VideoRangeSchema, 'Unknown'),
        v.description('An enum representing video ranges.'),
        v.metadata({ readOnly: true }),
      ),
      VideoRangeType: v.pipe(
        v.optional(VideoRangeTypeSchema, 'Unknown'),
        v.description('An enum representing types of video ranges.'),
        v.metadata({ readOnly: true }),
      ),
      VideoDoViTitle: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets the video dovi title.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      AudioSpatialFormat: v.pipe(
        v.optional(AudioSpatialFormatSchema, 'None'),
        v.description('An enum representing formats of spatial audio.'),
        v.metadata({ readOnly: true }),
      ),
      LocalizedUndefined: v.optional(v.nullable(v.string())),
      LocalizedDefault: v.optional(v.nullable(v.string())),
      LocalizedForced: v.optional(v.nullable(v.string())),
      LocalizedExternal: v.optional(v.nullable(v.string())),
      LocalizedHearingImpaired: v.optional(v.nullable(v.string())),
      LocalizedLanguage: v.optional(v.nullable(v.string())),
      LocalizedOriginal: v.optional(v.nullable(v.string())),
      DisplayTitle: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true }))),
      NalLengthSize: v.optional(v.nullable(v.string())),
      IsInterlaced: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is interlaced.'),
        ),
      ),
      IsAVC: v.optional(v.nullable(v.boolean())),
      ChannelLayout: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the channel layout.')),
      ),
      BitRate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the bit rate.'),
        ),
      ),
      BitDepth: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the bit depth.'),
        ),
      ),
      RefFrames: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the reference frames.'),
        ),
      ),
      PacketLength: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the length of the packet.'),
        ),
      ),
      Channels: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the channels.'),
        ),
      ),
      SampleRate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the sample rate.'),
        ),
      ),
      IsDefault: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is default.'),
        ),
      ),
      IsForced: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is forced.'),
        ),
      ),
      IsHearingImpaired: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this instance is for the hearing impaired.',
          ),
        ),
      ),
      IsOriginal: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is original.'),
        ),
      ),
      Height: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the height.'),
        ),
      ),
      Width: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the width.'),
        ),
      ),
      AverageFrameRate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Gets or sets the average frame rate.'),
        ),
      ),
      RealFrameRate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Gets or sets the real frame rate.'),
        ),
      ),
      ReferenceFrameRate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description(
            'Gets the framerate used as reference.\nPrefer AverageFrameRate, if that is null or an unrealistic value\nthen fallback to RealFrameRate.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      Profile: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the profile.')),
      ),
      Type: v.optional(v.pipe(MediaStreamTypeSchema, v.description('Gets or sets the type.'))),
      AspectRatio: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the aspect ratio.')),
      ),
      Index: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the index.'),
        ),
      ),
      Score: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the score.'),
        ),
      ),
      IsExternal: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is external.'),
        ),
      ),
      DeliveryMethod: v.optional(
        v.pipe(v.nullable(SubtitleDeliveryMethodSchema), v.description('Gets or sets the method.')),
      ),
      DeliveryUrl: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the delivery URL.')),
      ),
      IsExternalUrl: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is external URL.'),
        ),
      ),
      IsTextSubtitleStream: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
      SupportsExternalStream: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [supports external stream].'),
        ),
      ),
      Path: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the filename.'))),
      PixelFormat: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the pixel format.')),
      ),
      Level: v.optional(v.pipe(v.nullable(v.number()), v.description('Gets or sets the level.'))),
      IsAnamorphic: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets whether this instance is anamorphic.'),
        ),
      ),
    }),
    v.description('Class MediaStream.'),
  ),
  v.metadata({ ref: 'MediaStream' }),
)

export type MediaStream = v.InferOutput<typeof MediaStreamSchema>

export const MediaAttachmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Codec: v.pipe(v.nullable(v.string()), v.description('Gets or sets the codec.')),
        CodecTag: v.pipe(v.nullable(v.string()), v.description('Gets or sets the codec tag.')),
        Comment: v.pipe(v.nullable(v.string()), v.description('Gets or sets the comment.')),
        Index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the index.'),
        ),
        FileName: v.pipe(v.nullable(v.string()), v.description('Gets or sets the filename.')),
        MimeType: v.pipe(v.nullable(v.string()), v.description('Gets or sets the MIME type.')),
        DeliveryUrl: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the delivery URL.'),
        ),
      }),
    ),
    v.description('Class MediaAttachment.'),
  ),
  v.metadata({ ref: 'MediaAttachment' }),
)

export type MediaAttachment = v.InferOutput<typeof MediaAttachmentSchema>

export const TransportStreamTimestampSchema = v.pipe(
  v.pipe(
    v.picklist(['None', 'Zero', 'Valid']),
    v.description('The type of timestamps used in a transport stream.'),
  ),
  v.metadata({ ref: 'TransportStreamTimestamp' }),
)

export type TransportStreamTimestamp = v.InferOutput<typeof TransportStreamTimestampSchema>

export const MediaStreamProtocolSchema = v.pipe(
  v.pipe(
    v.picklist(['http', 'hls']),
    v.description('Media streaming protocol.\nLowercase for backwards compatibility.'),
  ),
  v.metadata({ ref: 'MediaStreamProtocol' }),
)

export type MediaStreamProtocol = v.InferOutput<typeof MediaStreamProtocolSchema>

export const MediaSourceInfoSchema = v.pipe(
  v.strictObject({
    Protocol: v.optional(MediaProtocolSchema),
    Id: v.optional(v.nullable(v.string())),
    Path: v.optional(v.nullable(v.string())),
    EncoderPath: v.optional(v.nullable(v.string())),
    EncoderProtocol: v.optional(v.nullable(MediaProtocolSchema)),
    Type: v.optional(v.pipe(MediaSourceTypeSchema, v.description('The type of a media source.'))),
    Container: v.optional(v.nullable(v.string())),
    Size: v.optional(
      v.nullable(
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
    ),
    Name: v.optional(v.nullable(v.string())),
    IsRemote: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether the media is remote.\nDifferentiate internet url vs local network.',
        ),
      ),
    ),
    ETag: v.optional(v.nullable(v.string())),
    RunTimeTicks: v.optional(
      v.nullable(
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
    ),
    ReadAtNativeFramerate: v.optional(v.boolean()),
    IgnoreDts: v.optional(v.boolean()),
    IgnoreIndex: v.optional(v.boolean()),
    GenPtsInput: v.optional(v.boolean()),
    SupportsTranscoding: v.optional(v.boolean()),
    SupportsDirectStream: v.optional(v.boolean()),
    SupportsDirectPlay: v.optional(v.boolean()),
    IsInfiniteStream: v.optional(v.boolean()),
    UseMostCompatibleTranscodingProfile: v.optional(v.boolean(), false),
    RequiresOpening: v.optional(v.boolean()),
    OpenToken: v.optional(v.nullable(v.string())),
    RequiresClosing: v.optional(v.boolean()),
    LiveStreamId: v.optional(v.nullable(v.string())),
    BufferMs: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    RequiresLooping: v.optional(v.boolean()),
    SupportsProbing: v.optional(v.boolean()),
    VideoType: v.optional(v.nullable(VideoTypeSchema)),
    IsoType: v.optional(v.nullable(IsoTypeSchema)),
    Video3DFormat: v.optional(v.nullable(Video3DFormatSchema)),
    MediaStreams: v.optional(v.nullable(v.array(MediaStreamSchema))),
    MediaAttachments: v.optional(v.nullable(v.array(MediaAttachmentSchema))),
    Formats: v.optional(v.nullable(v.array(v.string()))),
    Bitrate: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    FallbackMaxStreamingBitrate: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    Timestamp: v.optional(v.nullable(TransportStreamTimestampSchema)),
    RequiredHttpHeaders: v.optional(v.nullable(v.record(v.string(), v.nullable(v.string())))),
    TranscodingUrl: v.optional(v.nullable(v.string())),
    TranscodingSubProtocol: v.optional(
      v.pipe(
        MediaStreamProtocolSchema,
        v.description('Media streaming protocol.\nLowercase for backwards compatibility.'),
      ),
    ),
    TranscodingContainer: v.optional(v.nullable(v.string())),
    AnalyzeDurationMs: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    DefaultAudioStreamIndex: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    DefaultSubtitleStreamIndex: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    HasSegments: v.optional(v.boolean()),
  }),
  v.metadata({ ref: 'MediaSourceInfo' }),
)

export type MediaSourceInfo = v.InferOutput<typeof MediaSourceInfoSchema>

export const PlayAccessSchema = v.pipe(
  v.pipe(v.picklist(['Full', 'None']), v.description('The play access of an item.')),
  v.metadata({ ref: 'PlayAccess' }),
)

export type PlayAccess = v.InferOutput<typeof PlayAccessSchema>

export const MediaUrlSchema = v.pipe(
  v.partial(v.strictObject({ Url: v.nullable(v.string()), Name: v.nullable(v.string()) })),
  v.metadata({ ref: 'MediaUrl' }),
)

export type MediaUrl = v.InferOutput<typeof MediaUrlSchema>

export const BaseItemKindSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The base item kind.'),
  ),
  v.metadata({ ref: 'BaseItemKind' }),
)

export type BaseItemKind = v.InferOutput<typeof BaseItemKindSchema>

export const PersonKindSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The person kind.'),
  ),
  v.metadata({ ref: 'PersonKind' }),
)

export type PersonKind = v.InferOutput<typeof PersonKindSchema>

export const BaseItemPersonSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Name: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.'))),
      Id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the identifier.'),
        ),
      ),
      Role: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the role.'))),
      Type: v.pipe(v.optional(PersonKindSchema, 'Unknown'), v.description('The person kind.')),
      PrimaryImageTag: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the primary image tag.')),
      ),
      ImageBlurHashes: v.optional(
        v.pipe(
          v.nullable(
            v.partial(
              v.strictObject({
                Primary: v.record(v.string(), v.nullable(v.string())),
                Art: v.record(v.string(), v.nullable(v.string())),
                Backdrop: v.record(v.string(), v.nullable(v.string())),
                Banner: v.record(v.string(), v.nullable(v.string())),
                Logo: v.record(v.string(), v.nullable(v.string())),
                Thumb: v.record(v.string(), v.nullable(v.string())),
                Disc: v.record(v.string(), v.nullable(v.string())),
                Box: v.record(v.string(), v.nullable(v.string())),
                Screenshot: v.record(v.string(), v.nullable(v.string())),
                Menu: v.record(v.string(), v.nullable(v.string())),
                Chapter: v.record(v.string(), v.nullable(v.string())),
                BoxRear: v.record(v.string(), v.nullable(v.string())),
                Profile: v.record(v.string(), v.nullable(v.string())),
              }),
            ),
          ),
          v.description('Gets or sets the primary image blurhash.'),
        ),
      ),
    }),
    v.description('This is used by the api to get information about a Person within a BaseItem.'),
  ),
  v.metadata({ ref: 'BaseItemPerson' }),
)

export type BaseItemPerson = v.InferOutput<typeof BaseItemPersonSchema>

export const NameGuidPairSchema = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.nullable(v.string()),
      Id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'NameGuidPair' }),
)

export type NameGuidPair = v.InferOutput<typeof NameGuidPairSchema>

export const UserItemDataDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Rating: v.optional(v.pipe(v.nullable(v.number()), v.description('Gets or sets the rating.'))),
      PlayedPercentage: v.optional(
        v.pipe(v.nullable(v.number()), v.description('Gets or sets the played percentage.')),
      ),
      UnplayedItemCount: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the unplayed item count.'),
        ),
      ),
      PlaybackPositionTicks: v.optional(
        v.pipe(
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
          v.description('Gets or sets the playback position ticks.'),
        ),
      ),
      PlayCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the play count.'),
        ),
      ),
      IsFavorite: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is favorite.'),
        ),
      ),
      Likes: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is likes.',
          ),
        ),
      ),
      LastPlayedDate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the last played date.'),
        ),
      ),
      Played: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is played.',
          ),
        ),
      ),
      Key: v.pipe(v.string(), v.description('Gets or sets the key.')),
      ItemId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the item identifier.'),
        ),
      ),
    }),
    v.description('Class UserItemDataDto.'),
  ),
  v.metadata({ ref: 'UserItemDataDto' }),
)

export type UserItemDataDto = v.InferOutput<typeof UserItemDataDtoSchema>

export const DayOfWeekSchema = v.pipe(
  v.picklist(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']),
  v.metadata({ ref: 'DayOfWeek' }),
)

export type DayOfWeek = v.InferOutput<typeof DayOfWeekSchema>

export const CollectionTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Collection type.'),
  ),
  v.metadata({ ref: 'CollectionType' }),
)

export type CollectionType = v.InferOutput<typeof CollectionTypeSchema>

export const ChapterInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        StartPositionTicks: v.pipe(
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
          v.description('Gets or sets the start position ticks.'),
        ),
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        ImagePath: v.pipe(v.nullable(v.string()), v.description('Gets or sets the image path.')),
        ImageDateModified: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        ImageTag: v.nullable(v.string()),
      }),
    ),
    v.description('Class ChapterInfo.'),
  ),
  v.metadata({ ref: 'ChapterInfo' }),
)

export type ChapterInfo = v.InferOutput<typeof ChapterInfoSchema>

export const TrickplayInfoDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets the width of an individual thumbnail.'),
        ),
        Height: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets the height of an individual thumbnail.'),
        ),
        TileWidth: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets the amount of thumbnails per row.'),
        ),
        TileHeight: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets the amount of thumbnails per column.'),
        ),
        ThumbnailCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets the total amount of non-black thumbnails.'),
        ),
        Interval: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets the interval in milliseconds between each trickplay thumbnail.'),
        ),
        Bandwidth: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets the peak bandwidth usage in bits per second.'),
        ),
      }),
    ),
    v.description('The trickplay api model.'),
  ),
  v.metadata({ ref: 'TrickplayInfoDto' }),
)

export type TrickplayInfoDto = v.InferOutput<typeof TrickplayInfoDtoSchema>

export const LocationTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['FileSystem', 'Remote', 'Virtual', 'Offline']),
    v.description('Enum LocationType.'),
  ),
  v.metadata({ ref: 'LocationType' }),
)

export type LocationType = v.InferOutput<typeof LocationTypeSchema>

export const MediaTypeSchema = v.pipe(
  v.pipe(v.picklist(['Unknown', 'Video', 'Audio', 'Photo', 'Book']), v.description('Media types.')),
  v.metadata({ ref: 'MediaType' }),
)

export type MediaType = v.InferOutput<typeof MediaTypeSchema>

export const MetadataFieldSchema = v.pipe(
  v.pipe(
    v.picklist([
      'Cast',
      'Genres',
      'ProductionLocations',
      'Studios',
      'Tags',
      'Name',
      'Overview',
      'Runtime',
      'OfficialRating',
    ]),
    v.description('Enum MetadataFields.'),
  ),
  v.metadata({ ref: 'MetadataField' }),
)

export type MetadataField = v.InferOutput<typeof MetadataFieldSchema>

export const ImageOrientationSchema = v.pipe(
  v.picklist([
    'TopLeft',
    'TopRight',
    'BottomRight',
    'BottomLeft',
    'LeftTop',
    'RightTop',
    'RightBottom',
    'LeftBottom',
  ]),
  v.metadata({ ref: 'ImageOrientation' }),
)

export type ImageOrientation = v.InferOutput<typeof ImageOrientationSchema>

export const ChannelTypeSchema = v.pipe(
  v.pipe(v.picklist(['TV', 'Radio']), v.description('Enum ChannelType.')),
  v.metadata({ ref: 'ChannelType' }),
)

export type ChannelType = v.InferOutput<typeof ChannelTypeSchema>

export const ProgramAudioSchema = v.pipe(
  v.picklist(['Mono', 'Stereo', 'Dolby', 'DolbyDigital', 'Thx', 'Atmos']),
  v.metadata({ ref: 'ProgramAudio' }),
)

export type ProgramAudio = v.InferOutput<typeof ProgramAudioSchema>

type BaseItemDtoType = {
  Name?: (string | null) | undefined
  OriginalTitle?: (string | null) | undefined
  ServerId?: (string | null) | undefined
  Id?: string | undefined
  Etag?: (string | null) | undefined
  SourceType?: (string | null) | undefined
  PlaylistItemId?: (string | null) | undefined
  DateCreated?: (string | null) | undefined
  DateLastMediaAdded?: (string | null) | undefined
  ExtraType?: v.InferOutput<typeof ExtraTypeSchema> | undefined
  AirsBeforeSeasonNumber?: (number | null) | undefined
  AirsAfterSeasonNumber?: (number | null) | undefined
  AirsBeforeEpisodeNumber?: (number | null) | undefined
  CanDelete?: (boolean | null) | undefined
  CanDownload?: (boolean | null) | undefined
  HasLyrics?: (boolean | null) | undefined
  HasSubtitles?: (boolean | null) | undefined
  PreferredMetadataLanguage?: (string | null) | undefined
  PreferredMetadataCountryCode?: (string | null) | undefined
  Container?: (string | null) | undefined
  SortName?: (string | null) | undefined
  ForcedSortName?: (string | null) | undefined
  Video3DFormat?: v.InferOutput<typeof Video3DFormatSchema> | undefined
  PremiereDate?: (string | null) | undefined
  ExternalUrls?: (v.InferOutput<typeof ExternalUrlSchema>[] | null) | undefined
  MediaSources?: (v.InferOutput<typeof MediaSourceInfoSchema>[] | null) | undefined
  CriticRating?: (number | null) | undefined
  ProductionLocations?: (string[] | null) | undefined
  Path?: (string | null) | undefined
  EnableMediaSourceDisplay?: (boolean | null) | undefined
  OfficialRating?: (string | null) | undefined
  CustomRating?: (string | null) | undefined
  ChannelId?: (string | null) | undefined
  ChannelName?: (string | null) | undefined
  Overview?: (string | null) | undefined
  Taglines?: (string[] | null) | undefined
  Genres?: (string[] | null) | undefined
  CommunityRating?: (number | null) | undefined
  CumulativeRunTimeTicks?: (number | null) | undefined
  RunTimeTicks?: (number | null) | undefined
  PlayAccess?: v.InferOutput<typeof PlayAccessSchema> | undefined
  AspectRatio?: (string | null) | undefined
  ProductionYear?: (number | null) | undefined
  IsPlaceHolder?: (boolean | null) | undefined
  Number?: (string | null) | undefined
  ChannelNumber?: (string | null) | undefined
  IndexNumber?: (number | null) | undefined
  IndexNumberEnd?: (number | null) | undefined
  ParentIndexNumber?: (number | null) | undefined
  RemoteTrailers?: (v.InferOutput<typeof MediaUrlSchema>[] | null) | undefined
  ProviderIds?: ({ [key: string]: string | null } | null) | undefined
  IsHD?: (boolean | null) | undefined
  IsFolder?: (boolean | null) | undefined
  ParentId?: (string | null) | undefined
  Type?: v.InferOutput<typeof BaseItemKindSchema> | undefined
  People?: (v.InferOutput<typeof BaseItemPersonSchema>[] | null) | undefined
  Studios?: (v.InferOutput<typeof NameGuidPairSchema>[] | null) | undefined
  GenreItems?: (v.InferOutput<typeof NameGuidPairSchema>[] | null) | undefined
  ParentLogoItemId?: (string | null) | undefined
  ParentBackdropItemId?: (string | null) | undefined
  ParentBackdropImageTags?: (string[] | null) | undefined
  LocalTrailerCount?: (number | null) | undefined
  UserData?: v.InferOutput<typeof UserItemDataDtoSchema> | undefined
  RecursiveItemCount?: (number | null) | undefined
  ChildCount?: (number | null) | undefined
  SeriesName?: (string | null) | undefined
  SeriesId?: (string | null) | undefined
  SeasonId?: (string | null) | undefined
  SpecialFeatureCount?: (number | null) | undefined
  DisplayPreferencesId?: (string | null) | undefined
  Status?: (string | null) | undefined
  AirTime?: (string | null) | undefined
  AirDays?: (v.InferOutput<typeof DayOfWeekSchema>[] | null) | undefined
  Tags?: (string[] | null) | undefined
  PrimaryImageAspectRatio?: (number | null) | undefined
  Artists?: (string[] | null) | undefined
  ArtistItems?: (v.InferOutput<typeof NameGuidPairSchema>[] | null) | undefined
  Album?: (string | null) | undefined
  CollectionType?: v.InferOutput<typeof CollectionTypeSchema> | undefined
  DisplayOrder?: (string | null) | undefined
  AlbumId?: (string | null) | undefined
  AlbumPrimaryImageTag?: (string | null) | undefined
  SeriesPrimaryImageTag?: (string | null) | undefined
  AlbumArtist?: (string | null) | undefined
  AlbumArtists?: (v.InferOutput<typeof NameGuidPairSchema>[] | null) | undefined
  SeasonName?: (string | null) | undefined
  MediaStreams?: (v.InferOutput<typeof MediaStreamSchema>[] | null) | undefined
  VideoType?: v.InferOutput<typeof VideoTypeSchema> | undefined
  PartCount?: (number | null) | undefined
  MediaSourceCount?: (number | null) | undefined
  ImageTags?: ({ [key: string]: string | null } | null) | undefined
  BackdropImageTags?: (string[] | null) | undefined
  ScreenshotImageTags?: (string[] | null) | undefined
  ParentLogoImageTag?: (string | null) | undefined
  ParentArtItemId?: (string | null) | undefined
  ParentArtImageTag?: (string | null) | undefined
  SeriesThumbImageTag?: (string | null) | undefined
  ImageBlurHashes?:
    | ({
        Primary?: { [key: string]: string | null } | undefined
        Art?: { [key: string]: string | null } | undefined
        Backdrop?: { [key: string]: string | null } | undefined
        Banner?: { [key: string]: string | null } | undefined
        Logo?: { [key: string]: string | null } | undefined
        Thumb?: { [key: string]: string | null } | undefined
        Disc?: { [key: string]: string | null } | undefined
        Box?: { [key: string]: string | null } | undefined
        Screenshot?: { [key: string]: string | null } | undefined
        Menu?: { [key: string]: string | null } | undefined
        Chapter?: { [key: string]: string | null } | undefined
        BoxRear?: { [key: string]: string | null } | undefined
        Profile?: { [key: string]: string | null } | undefined
      } | null)
    | undefined
  SeriesStudio?: (string | null) | undefined
  ParentThumbItemId?: (string | null) | undefined
  ParentThumbImageTag?: (string | null) | undefined
  ParentPrimaryImageItemId?: (string | null) | undefined
  ParentPrimaryImageTag?: (string | null) | undefined
  Chapters?: (v.InferOutput<typeof ChapterInfoSchema>[] | null) | undefined
  Trickplay?:
    | ({
        [key: string]: { [key: string]: v.InferOutput<typeof TrickplayInfoDtoSchema> } | null
      } | null)
    | undefined
  LocationType?: v.InferOutput<typeof LocationTypeSchema> | undefined
  IsoType?: v.InferOutput<typeof IsoTypeSchema> | undefined
  MediaType?: v.InferOutput<typeof MediaTypeSchema> | undefined
  EndDate?: (string | null) | undefined
  LockedFields?: (v.InferOutput<typeof MetadataFieldSchema>[] | null) | undefined
  TrailerCount?: (number | null) | undefined
  MovieCount?: (number | null) | undefined
  SeriesCount?: (number | null) | undefined
  ProgramCount?: (number | null) | undefined
  EpisodeCount?: (number | null) | undefined
  SongCount?: (number | null) | undefined
  AlbumCount?: (number | null) | undefined
  ArtistCount?: (number | null) | undefined
  MusicVideoCount?: (number | null) | undefined
  LockData?: (boolean | null) | undefined
  Width?: (number | null) | undefined
  Height?: (number | null) | undefined
  CameraMake?: (string | null) | undefined
  CameraModel?: (string | null) | undefined
  Software?: (string | null) | undefined
  ExposureTime?: (number | null) | undefined
  FocalLength?: (number | null) | undefined
  ImageOrientation?: v.InferOutput<typeof ImageOrientationSchema> | undefined
  Aperture?: (number | null) | undefined
  ShutterSpeed?: (number | null) | undefined
  Latitude?: (number | null) | undefined
  Longitude?: (number | null) | undefined
  Altitude?: (number | null) | undefined
  IsoSpeedRating?: (number | null) | undefined
  SeriesTimerId?: (string | null) | undefined
  ProgramId?: (string | null) | undefined
  ChannelPrimaryImageTag?: (string | null) | undefined
  StartDate?: (string | null) | undefined
  CompletionPercentage?: (number | null) | undefined
  IsRepeat?: (boolean | null) | undefined
  EpisodeTitle?: (string | null) | undefined
  ChannelType?: v.InferOutput<typeof ChannelTypeSchema> | undefined
  Audio?: v.InferOutput<typeof ProgramAudioSchema> | undefined
  IsMovie?: (boolean | null) | undefined
  IsSports?: (boolean | null) | undefined
  IsSeries?: (boolean | null) | undefined
  IsLive?: (boolean | null) | undefined
  IsNews?: (boolean | null) | undefined
  IsKids?: (boolean | null) | undefined
  IsPremiere?: (boolean | null) | undefined
  TimerId?: (string | null) | undefined
  NormalizationGain?: (number | null) | undefined
  AlbumNormalizationGain?: (number | null) | undefined
  CurrentProgram?: BaseItemDtoType | undefined
  OriginalLanguage?: (string | null) | undefined
}

export const BaseItemDtoSchema: v.GenericSchema<BaseItemDtoType> = v.pipe(
  v.pipe(
    v.strictObject({
      Name: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.'))),
      OriginalTitle: v.optional(v.nullable(v.string())),
      ServerId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the server identifier.')),
      ),
      Id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the id.'),
        ),
      ),
      Etag: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the etag.'))),
      SourceType: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the type of the source.')),
      ),
      PlaylistItemId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the playlist item identifier.')),
      ),
      DateCreated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the date created.'),
        ),
      ),
      DateLastMediaAdded: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      ExtraType: v.optional(v.nullable(ExtraTypeSchema)),
      AirsBeforeSeasonNumber: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      AirsAfterSeasonNumber: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      AirsBeforeEpisodeNumber: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      CanDelete: v.optional(v.nullable(v.boolean())),
      CanDownload: v.optional(v.nullable(v.boolean())),
      HasLyrics: v.optional(v.nullable(v.boolean())),
      HasSubtitles: v.optional(v.nullable(v.boolean())),
      PreferredMetadataLanguage: v.optional(v.nullable(v.string())),
      PreferredMetadataCountryCode: v.optional(v.nullable(v.string())),
      Container: v.optional(v.nullable(v.string())),
      SortName: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the name of the sort.')),
      ),
      ForcedSortName: v.optional(v.nullable(v.string())),
      Video3DFormat: v.optional(
        v.pipe(v.nullable(Video3DFormatSchema), v.description('Gets or sets the video3 D format.')),
      ),
      PremiereDate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the premiere date.'),
        ),
      ),
      ExternalUrls: v.optional(
        v.pipe(
          v.nullable(v.array(ExternalUrlSchema)),
          v.description('Gets or sets the external urls.'),
        ),
      ),
      MediaSources: v.optional(
        v.pipe(
          v.nullable(v.array(MediaSourceInfoSchema)),
          v.description('Gets or sets the media versions.'),
        ),
      ),
      CriticRating: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Gets or sets the critic rating.'),
        ),
      ),
      ProductionLocations: v.optional(v.nullable(v.array(v.string()))),
      Path: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.'))),
      EnableMediaSourceDisplay: v.optional(v.nullable(v.boolean())),
      OfficialRating: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the official rating.')),
      ),
      CustomRating: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the custom rating.')),
      ),
      ChannelId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the channel identifier.'),
        ),
      ),
      ChannelName: v.optional(v.nullable(v.string())),
      Overview: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the overview.')),
      ),
      Taglines: v.optional(
        v.pipe(v.nullable(v.array(v.string())), v.description('Gets or sets the taglines.')),
      ),
      Genres: v.optional(
        v.pipe(v.nullable(v.array(v.string())), v.description('Gets or sets the genres.')),
      ),
      CommunityRating: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Gets or sets the community rating.'),
        ),
      ),
      CumulativeRunTimeTicks: v.optional(
        v.pipe(
          v.nullable(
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
          v.description('Gets or sets the cumulative run time ticks.'),
        ),
      ),
      RunTimeTicks: v.optional(
        v.pipe(
          v.nullable(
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
          v.description('Gets or sets the run time ticks.'),
        ),
      ),
      PlayAccess: v.optional(
        v.pipe(v.nullable(PlayAccessSchema), v.description('Gets or sets the play access.')),
      ),
      AspectRatio: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the aspect ratio.')),
      ),
      ProductionYear: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the production year.'),
        ),
      ),
      IsPlaceHolder: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is place holder.'),
        ),
      ),
      Number: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the number.'))),
      ChannelNumber: v.optional(v.nullable(v.string())),
      IndexNumber: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the index number.'),
        ),
      ),
      IndexNumberEnd: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the index number end.'),
        ),
      ),
      ParentIndexNumber: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the parent index number.'),
        ),
      ),
      RemoteTrailers: v.optional(
        v.pipe(
          v.nullable(v.array(MediaUrlSchema)),
          v.description('Gets or sets the trailer urls.'),
        ),
      ),
      ProviderIds: v.optional(
        v.pipe(
          v.nullable(v.record(v.string(), v.nullable(v.string()))),
          v.description('Gets or sets the provider ids.'),
        ),
      ),
      IsHD: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is HD.'),
        ),
      ),
      IsFolder: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is folder.'),
        ),
      ),
      ParentId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the parent id.'),
        ),
      ),
      Type: v.optional(v.pipe(BaseItemKindSchema, v.description('The base item kind.'))),
      People: v.optional(
        v.pipe(
          v.nullable(v.array(BaseItemPersonSchema)),
          v.description('Gets or sets the people.'),
        ),
      ),
      Studios: v.optional(
        v.pipe(v.nullable(v.array(NameGuidPairSchema)), v.description('Gets or sets the studios.')),
      ),
      GenreItems: v.optional(v.nullable(v.array(NameGuidPairSchema))),
      ParentLogoItemId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Gets or sets whether the item has a logo, this will hold the Id of the Parent that has one.',
          ),
        ),
      ),
      ParentBackdropItemId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Gets or sets whether the item has any backdrops, this will hold the Id of the Parent that has one.',
          ),
        ),
      ),
      ParentBackdropImageTags: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the parent backdrop image tags.'),
        ),
      ),
      LocalTrailerCount: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the local trailer count.'),
        ),
      ),
      UserData: v.optional(
        v.pipe(
          v.nullable(UserItemDataDtoSchema),
          v.description(
            "Gets or sets the user data for this item based on the user it's being requested for.",
          ),
        ),
      ),
      RecursiveItemCount: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the recursive item count.'),
        ),
      ),
      ChildCount: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the child count.'),
        ),
      ),
      SeriesName: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the name of the series.')),
      ),
      SeriesId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the series id.'),
        ),
      ),
      SeasonId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the season identifier.'),
        ),
      ),
      SpecialFeatureCount: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the special feature count.'),
        ),
      ),
      DisplayPreferencesId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the display preferences id.')),
      ),
      Status: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the status.'))),
      AirTime: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the air time.')),
      ),
      AirDays: v.optional(
        v.pipe(v.nullable(v.array(DayOfWeekSchema)), v.description('Gets or sets the air days.')),
      ),
      Tags: v.optional(
        v.pipe(v.nullable(v.array(v.string())), v.description('Gets or sets the tags.')),
      ),
      PrimaryImageAspectRatio: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description('Gets or sets the primary image aspect ratio, after image enhancements.'),
        ),
      ),
      Artists: v.optional(
        v.pipe(v.nullable(v.array(v.string())), v.description('Gets or sets the artists.')),
      ),
      ArtistItems: v.optional(
        v.pipe(
          v.nullable(v.array(NameGuidPairSchema)),
          v.description('Gets or sets the artist items.'),
        ),
      ),
      Album: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the album.'))),
      CollectionType: v.optional(
        v.pipe(
          v.nullable(CollectionTypeSchema),
          v.description('Gets or sets the type of the collection.'),
        ),
      ),
      DisplayOrder: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the display order.')),
      ),
      AlbumId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the album id.'),
        ),
      ),
      AlbumPrimaryImageTag: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the album image tag.')),
      ),
      SeriesPrimaryImageTag: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the series primary image tag.')),
      ),
      AlbumArtist: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the album artist.')),
      ),
      AlbumArtists: v.optional(
        v.pipe(
          v.nullable(v.array(NameGuidPairSchema)),
          v.description('Gets or sets the album artists.'),
        ),
      ),
      SeasonName: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the name of the season.')),
      ),
      MediaStreams: v.optional(
        v.pipe(
          v.nullable(v.array(MediaStreamSchema)),
          v.description('Gets or sets the media streams.'),
        ),
      ),
      VideoType: v.optional(
        v.pipe(v.nullable(VideoTypeSchema), v.description('Gets or sets the type of the video.')),
      ),
      PartCount: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the part count.'),
        ),
      ),
      MediaSourceCount: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      ImageTags: v.optional(
        v.pipe(
          v.nullable(v.record(v.string(), v.nullable(v.string()))),
          v.description('Gets or sets the image tags.'),
        ),
      ),
      BackdropImageTags: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the backdrop image tags.'),
        ),
      ),
      ScreenshotImageTags: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the screenshot image tags.'),
        ),
      ),
      ParentLogoImageTag: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the parent logo image tag.')),
      ),
      ParentArtItemId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Gets or sets whether the item has fan art, this will hold the Id of the Parent that has one.',
          ),
        ),
      ),
      ParentArtImageTag: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the parent art image tag.')),
      ),
      SeriesThumbImageTag: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the series thumb image tag.')),
      ),
      ImageBlurHashes: v.optional(
        v.pipe(
          v.nullable(
            v.partial(
              v.strictObject({
                Primary: v.record(v.string(), v.nullable(v.string())),
                Art: v.record(v.string(), v.nullable(v.string())),
                Backdrop: v.record(v.string(), v.nullable(v.string())),
                Banner: v.record(v.string(), v.nullable(v.string())),
                Logo: v.record(v.string(), v.nullable(v.string())),
                Thumb: v.record(v.string(), v.nullable(v.string())),
                Disc: v.record(v.string(), v.nullable(v.string())),
                Box: v.record(v.string(), v.nullable(v.string())),
                Screenshot: v.record(v.string(), v.nullable(v.string())),
                Menu: v.record(v.string(), v.nullable(v.string())),
                Chapter: v.record(v.string(), v.nullable(v.string())),
                BoxRear: v.record(v.string(), v.nullable(v.string())),
                Profile: v.record(v.string(), v.nullable(v.string())),
              }),
            ),
          ),
          v.description(
            'Gets or sets the blurhashes for the image tags.\nMaps image type to dictionary mapping image tag to blurhash value.',
          ),
        ),
      ),
      SeriesStudio: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the series studio.')),
      ),
      ParentThumbItemId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the parent thumb item id.'),
        ),
      ),
      ParentThumbImageTag: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the parent thumb image tag.')),
      ),
      ParentPrimaryImageItemId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the parent primary image item identifier.'),
        ),
      ),
      ParentPrimaryImageTag: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the parent primary image tag.')),
      ),
      Chapters: v.optional(
        v.pipe(v.nullable(v.array(ChapterInfoSchema)), v.description('Gets or sets the chapters.')),
      ),
      Trickplay: v.optional(
        v.pipe(
          v.nullable(
            v.record(v.string(), v.nullable(v.record(v.string(), TrickplayInfoDtoSchema))),
          ),
          v.description('Gets or sets the trickplay manifest.'),
        ),
      ),
      LocationType: v.optional(
        v.pipe(
          v.nullable(LocationTypeSchema),
          v.description('Gets or sets the type of the location.'),
        ),
      ),
      IsoType: v.optional(
        v.pipe(v.nullable(IsoTypeSchema), v.description('Gets or sets the type of the iso.')),
      ),
      MediaType: v.pipe(v.optional(MediaTypeSchema, 'Unknown'), v.description('Media types.')),
      EndDate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the end date.'),
        ),
      ),
      LockedFields: v.optional(
        v.pipe(
          v.nullable(v.array(MetadataFieldSchema)),
          v.description('Gets or sets the locked fields.'),
        ),
      ),
      TrailerCount: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the trailer count.'),
        ),
      ),
      MovieCount: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the movie count.'),
        ),
      ),
      SeriesCount: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the series count.'),
        ),
      ),
      ProgramCount: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      EpisodeCount: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the episode count.'),
        ),
      ),
      SongCount: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the song count.'),
        ),
      ),
      AlbumCount: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the album count.'),
        ),
      ),
      ArtistCount: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      MusicVideoCount: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the music video count.'),
        ),
      ),
      LockData: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether [enable internet providers].'),
        ),
      ),
      Width: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      Height: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      CameraMake: v.optional(v.nullable(v.string())),
      CameraModel: v.optional(v.nullable(v.string())),
      Software: v.optional(v.nullable(v.string())),
      ExposureTime: v.optional(v.nullable(v.number())),
      FocalLength: v.optional(v.nullable(v.number())),
      ImageOrientation: v.optional(v.nullable(ImageOrientationSchema)),
      Aperture: v.optional(v.nullable(v.number())),
      ShutterSpeed: v.optional(v.nullable(v.number())),
      Latitude: v.optional(v.nullable(v.number())),
      Longitude: v.optional(v.nullable(v.number())),
      Altitude: v.optional(v.nullable(v.number())),
      IsoSpeedRating: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      SeriesTimerId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the series timer identifier.')),
      ),
      ProgramId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the program identifier.')),
      ),
      ChannelPrimaryImageTag: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the channel primary image tag.'),
        ),
      ),
      StartDate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the start date of the recording, in UTC.'),
        ),
      ),
      CompletionPercentage: v.optional(
        v.pipe(v.nullable(v.number()), v.description('Gets or sets the completion percentage.')),
      ),
      IsRepeat: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is repeat.'),
        ),
      ),
      EpisodeTitle: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the episode title.')),
      ),
      ChannelType: v.optional(
        v.pipe(
          v.nullable(ChannelTypeSchema),
          v.description('Gets or sets the type of the channel.'),
        ),
      ),
      Audio: v.optional(
        v.pipe(v.nullable(ProgramAudioSchema), v.description('Gets or sets the audio.')),
      ),
      IsMovie: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is movie.'),
        ),
      ),
      IsSports: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is sports.'),
        ),
      ),
      IsSeries: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is series.'),
        ),
      ),
      IsLive: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is live.'),
        ),
      ),
      IsNews: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is news.'),
        ),
      ),
      IsKids: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is kids.'),
        ),
      ),
      IsPremiere: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is premiere.'),
        ),
      ),
      TimerId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the timer identifier.')),
      ),
      NormalizationGain: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Gets or sets the gain required for audio normalization.'),
        ),
      ),
      AlbumNormalizationGain: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description(
            'Gets or sets the gain required for audio normalization. This field is inherited from music album normalization gain.',
          ),
        ),
      ),
      CurrentProgram: v.optional(
        v.pipe(
          v.nullable(v.lazy(() => BaseItemDtoSchema)),
          v.description('Gets or sets the current program.'),
        ),
      ),
      OriginalLanguage: v.optional(v.nullable(v.string())),
    }),
    v.description(
      'This is strictly used as a data transfer object from the api layer.\nThis holds information about a BaseItem in a format that is convenient for the client.',
    ),
  ),
  v.metadata({ ref: 'BaseItemDto' }),
)

export type BaseItemDto = v.InferOutput<typeof BaseItemDtoSchema>

export const ThemeMediaResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Items: v.pipe(v.array(BaseItemDtoSchema), v.description('Gets or sets the items.')),
        TotalRecordCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the total number of records available.'),
        ),
        StartIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the index of the first record in Items.'),
        ),
        OwnerId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the owner id.'),
        ),
      }),
    ),
    v.description('Class ThemeMediaResult.'),
  ),
  v.metadata({ ref: 'ThemeMediaResult' }),
)

export type ThemeMediaResult = v.InferOutput<typeof ThemeMediaResultSchema>

export const AllThemeMediaResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      ThemeVideosResult: v.pipe(
        v.nullable(ThemeMediaResultSchema),
        v.description('Class ThemeMediaResult.'),
      ),
      ThemeSongsResult: v.pipe(
        v.nullable(ThemeMediaResultSchema),
        v.description('Class ThemeMediaResult.'),
      ),
      SoundtrackSongsResult: v.pipe(
        v.nullable(ThemeMediaResultSchema),
        v.description('Class ThemeMediaResult.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AllThemeMediaResult' }),
)

export type AllThemeMediaResult = v.InferOutput<typeof AllThemeMediaResultSchema>

export const ArtistInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      OriginalTitle: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the original title.'),
      ),
      Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
      MetadataLanguage: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata language.'),
      ),
      MetadataCountryCode: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata country code.'),
      ),
      ProviderIds: v.pipe(
        v.nullable(v.record(v.string(), v.nullable(v.string()))),
        v.description('Gets or sets the provider ids.'),
      ),
      Year: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the year.'),
      ),
      IndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      ParentIndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      PremiereDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      IsAutomated: v.boolean(),
      SongInfos: v.array(SongInfoSchema),
    }),
  ),
  v.metadata({ ref: 'ArtistInfo' }),
)

export type ArtistInfo = v.InferOutput<typeof ArtistInfoSchema>

export const ArtistInfoRemoteSearchQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      SearchInfo: v.nullable(ArtistInfoSchema),
      ItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      SearchProviderName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the provider name to search within if set.'),
      ),
      IncludeDisabledProviders: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether disabled providers should be included.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ArtistInfoRemoteSearchQuery' }),
)

export type ArtistInfoRemoteSearchQuery = v.InferOutput<typeof ArtistInfoRemoteSearchQuerySchema>

export const AuthenticateUserByNameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Username: v.pipe(v.nullable(v.string()), v.description('Gets or sets the username.')),
        Pw: v.pipe(v.nullable(v.string()), v.description('Gets or sets the plain text password.')),
      }),
    ),
    v.description('The authenticate user by name request body.'),
  ),
  v.metadata({ ref: 'AuthenticateUserByName' }),
)

export type AuthenticateUserByName = v.InferOutput<typeof AuthenticateUserByNameSchema>

export const AuthenticationInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Id: v.pipe(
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
        v.description('Gets or sets the identifier.'),
      ),
      AccessToken: v.pipe(v.nullable(v.string()), v.description('Gets or sets the access token.')),
      DeviceId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the device identifier.'),
      ),
      AppName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the name of the application.'),
      ),
      AppVersion: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the application version.'),
      ),
      DeviceName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the name of the device.'),
      ),
      UserId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets or sets the user identifier.'),
      ),
      IsActive: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance is active.'),
      ),
      DateCreated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets or sets the date created.'),
      ),
      DateRevoked: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Gets or sets the date revoked.'),
      ),
      DateLastActivity: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      UserName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AuthenticationInfo' }),
)

export type AuthenticationInfo = v.InferOutput<typeof AuthenticationInfoSchema>

export const AuthenticationInfoQueryResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Items: v.pipe(v.array(AuthenticationInfoSchema), v.description('Gets or sets the items.')),
        TotalRecordCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the total number of records available.'),
        ),
        StartIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the index of the first record in Items.'),
        ),
      }),
    ),
    v.description('Query result container.'),
  ),
  v.metadata({ ref: 'AuthenticationInfoQueryResult' }),
)

export type AuthenticationInfoQueryResult = v.InferOutput<
  typeof AuthenticationInfoQueryResultSchema
>

export const SubtitlePlaybackModeSchema = v.pipe(
  v.pipe(
    v.picklist(['Default', 'Always', 'OnlyForced', 'None', 'Smart']),
    v.description('An enum representing a subtitle playback mode.'),
  ),
  v.metadata({ ref: 'SubtitlePlaybackMode' }),
)

export type SubtitlePlaybackMode = v.InferOutput<typeof SubtitlePlaybackModeSchema>

export const UserConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        AudioLanguagePreference: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the audio language preference.'),
        ),
        PlayDefaultAudioTrack: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [play default audio track].'),
        ),
        SubtitleLanguagePreference: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the subtitle language preference.'),
        ),
        DisplayMissingEpisodes: v.boolean(),
        GroupedFolders: v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        SubtitleMode: v.pipe(
          SubtitlePlaybackModeSchema,
          v.description('An enum representing a subtitle playback mode.'),
        ),
        DisplayCollectionsView: v.boolean(),
        EnableLocalPassword: v.boolean(),
        OrderedViews: v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        LatestItemsExcludes: v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        MyMediaExcludes: v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        HidePlayedInLatest: v.boolean(),
        RememberAudioSelections: v.boolean(),
        RememberSubtitleSelections: v.boolean(),
        EnableNextEpisodeAutoPlay: v.boolean(),
        CastReceiverId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the id of the selected cast receiver.'),
        ),
      }),
    ),
    v.description('Class UserConfiguration.'),
  ),
  v.metadata({ ref: 'UserConfiguration' }),
)

export type UserConfiguration = v.InferOutput<typeof UserConfigurationSchema>

export const UnratedItemSchema = v.pipe(
  v.pipe(
    v.picklist([
      'Movie',
      'Trailer',
      'Series',
      'Music',
      'Book',
      'LiveTvChannel',
      'LiveTvProgram',
      'ChannelContent',
      'Other',
    ]),
    v.description('An enum representing an unrated item.'),
  ),
  v.metadata({ ref: 'UnratedItem' }),
)

export type UnratedItem = v.InferOutput<typeof UnratedItemSchema>

export const SyncPlayUserAccessTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['CreateAndJoinGroups', 'JoinGroups', 'None']),
    v.description('Enum SyncPlayUserAccessType.'),
  ),
  v.metadata({ ref: 'SyncPlayUserAccessType' }),
)

export type SyncPlayUserAccessType = v.InferOutput<typeof SyncPlayUserAccessTypeSchema>

export const UserPolicySchema = v.pipe(
  v.strictObject({
    IsAdministrator: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance is administrator.'),
      ),
    ),
    IsHidden: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance is hidden.'),
      ),
    ),
    EnableCollectionManagement: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Gets or sets a value indicating whether this instance can manage collections.',
      ),
    ),
    EnableSubtitleManagement: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Gets or sets a value indicating whether this instance can manage subtitles.'),
    ),
    EnableLyricManagement: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Gets or sets a value indicating whether this user can manage lyrics.'),
    ),
    IsDisabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance is disabled.'),
      ),
    ),
    MaxParentalRating: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the max parental rating.'),
      ),
    ),
    MaxParentalSubRating: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    BlockedTags: v.optional(v.nullable(v.array(v.string()))),
    AllowedTags: v.optional(v.nullable(v.array(v.string()))),
    EnableUserPreferenceAccess: v.optional(v.boolean()),
    AccessSchedules: v.optional(v.nullable(v.array(AccessScheduleSchema))),
    BlockUnratedItems: v.optional(v.nullable(v.array(UnratedItemSchema))),
    EnableRemoteControlOfOtherUsers: v.optional(v.boolean()),
    EnableSharedDeviceControl: v.optional(v.boolean()),
    EnableRemoteAccess: v.optional(v.boolean()),
    EnableLiveTvManagement: v.optional(v.boolean()),
    EnableLiveTvAccess: v.optional(v.boolean()),
    EnableMediaPlayback: v.optional(v.boolean()),
    EnableAudioPlaybackTranscoding: v.optional(v.boolean()),
    EnableVideoPlaybackTranscoding: v.optional(v.boolean()),
    EnablePlaybackRemuxing: v.optional(v.boolean()),
    ForceRemoteSourceTranscoding: v.optional(v.boolean()),
    EnableContentDeletion: v.optional(v.boolean()),
    EnableContentDeletionFromFolders: v.optional(v.nullable(v.array(v.string()))),
    EnableContentDownloading: v.optional(v.boolean()),
    EnableSyncTranscoding: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether [enable synchronize].'),
      ),
    ),
    EnableMediaConversion: v.optional(v.boolean()),
    EnabledDevices: v.optional(v.nullable(v.array(v.string()))),
    EnableAllDevices: v.optional(v.boolean()),
    EnabledChannels: v.optional(
      v.nullable(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    ),
    EnableAllChannels: v.optional(v.boolean()),
    EnabledFolders: v.optional(
      v.nullable(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    ),
    EnableAllFolders: v.optional(v.boolean()),
    InvalidLoginAttemptCount: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    LoginAttemptsBeforeLockout: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    MaxActiveSessions: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    EnablePublicSharing: v.optional(v.boolean()),
    BlockedMediaFolders: v.optional(
      v.nullable(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    ),
    BlockedChannels: v.optional(
      v.nullable(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    ),
    RemoteClientBitrateLimit: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    AuthenticationProviderId: v.pipe(v.string(), v.minCodePoints(1)),
    PasswordResetProviderId: v.pipe(v.string(), v.minCodePoints(1)),
    SyncPlayAccess: v.optional(
      v.pipe(
        SyncPlayUserAccessTypeSchema,
        v.description(
          'Gets or sets a value indicating what SyncPlay features the user can access.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'UserPolicy' }),
)

export type UserPolicy = v.InferOutput<typeof UserPolicySchema>

export const UserDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        ServerId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the server identifier.'),
        ),
        ServerName: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets or sets the name of the server.\nThis is not used by the server and is for client-side usage only.',
          ),
        ),
        Id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the id.'),
        ),
        PrimaryImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the primary image tag.'),
        ),
        HasPassword: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance has password.'),
          v.metadata({ deprecated: true }),
        ),
        HasConfiguredPassword: v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Gets or sets a value indicating whether this instance has configured password.',
          ),
          v.metadata({ deprecated: true }),
        ),
        HasConfiguredEasyPassword: v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Gets or sets a value indicating whether this instance has configured easy password.',
          ),
          v.metadata({ deprecated: true }),
        ),
        EnableAutoLogin: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets whether async login is enabled or not.'),
        ),
        LastLoginDate: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the last login date.'),
        ),
        LastActivityDate: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the last activity date.'),
        ),
        Configuration: v.pipe(
          v.nullable(UserConfigurationSchema),
          v.description('Gets or sets the configuration.'),
        ),
        Policy: v.pipe(v.nullable(UserPolicySchema), v.description('Gets or sets the policy.')),
        PrimaryImageAspectRatio: v.pipe(
          v.nullable(v.number()),
          v.description('Gets or sets the primary image aspect ratio.'),
        ),
      }),
    ),
    v.description('Class UserDto.'),
  ),
  v.metadata({ ref: 'UserDto' }),
)

export type UserDto = v.InferOutput<typeof UserDtoSchema>

export const PlayMethodSchema = v.pipe(
  v.pipe(
    v.picklist(['Transcode', 'DirectStream', 'DirectPlay']),
    v.description('The play method.'),
  ),
  v.metadata({ ref: 'PlayMethod' }),
)

export type PlayMethod = v.InferOutput<typeof PlayMethodSchema>

export const RepeatModeSchema = v.pipe(
  v.pipe(
    v.picklist(['RepeatNone', 'RepeatAll', 'RepeatOne']),
    v.description('The repeat mode of a play queue.'),
  ),
  v.metadata({ ref: 'RepeatMode' }),
)

export type RepeatMode = v.InferOutput<typeof RepeatModeSchema>

export const PlaybackOrderSchema = v.pipe(
  v.pipe(v.picklist(['Default', 'Shuffle']), v.description('Enum PlaybackOrder.')),
  v.metadata({ ref: 'PlaybackOrder' }),
)

export type PlaybackOrder = v.InferOutput<typeof PlaybackOrderSchema>

export const PlayerStateInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      PositionTicks: v.pipe(
        v.nullable(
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
        v.description('Gets or sets the now playing position ticks.'),
      ),
      CanSeek: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance can seek.'),
      ),
      IsPaused: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance is paused.'),
      ),
      IsMuted: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance is muted.'),
      ),
      VolumeLevel: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the volume level.'),
      ),
      AudioStreamIndex: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the index of the now playing audio stream.'),
      ),
      SubtitleStreamIndex: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the index of the now playing subtitle stream.'),
      ),
      MediaSourceId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the now playing media version identifier.'),
      ),
      PlayMethod: v.pipe(
        v.nullable(PlayMethodSchema),
        v.description('Gets or sets the play method.'),
      ),
      RepeatMode: v.pipe(RepeatModeSchema, v.description('Gets or sets the repeat mode.')),
      PlaybackOrder: v.pipe(PlaybackOrderSchema, v.description('Gets or sets the playback order.')),
      LiveStreamId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the now playing live stream identifier.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PlayerStateInfo' }),
)

export type PlayerStateInfo = v.InferOutput<typeof PlayerStateInfoSchema>

export const SessionUserInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        UserId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the user identifier.'),
        ),
        UserName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the user.'),
        ),
      }),
    ),
    v.description('Class SessionUserInfo.'),
  ),
  v.metadata({ ref: 'SessionUserInfo' }),
)

export type SessionUserInfo = v.InferOutput<typeof SessionUserInfoSchema>

export const GeneralCommandTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('This exists simply to identify a set of known commands.'),
  ),
  v.metadata({ ref: 'GeneralCommandType' }),
)

export type GeneralCommandType = v.InferOutput<typeof GeneralCommandTypeSchema>

export const DlnaProfileTypeSchema = v.pipe(
  v.picklist(['Audio', 'Video', 'Photo', 'Subtitle', 'Lyric']),
  v.metadata({ ref: 'DlnaProfileType' }),
)

export type DlnaProfileType = v.InferOutput<typeof DlnaProfileTypeSchema>

export const DirectPlayProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Container: v.pipe(v.string(), v.description('Gets or sets the container.')),
        AudioCodec: v.pipe(v.nullable(v.string()), v.description('Gets or sets the audio codec.')),
        VideoCodec: v.pipe(v.nullable(v.string()), v.description('Gets or sets the video codec.')),
        Type: v.pipe(DlnaProfileTypeSchema, v.description('Gets or sets the Dlna profile type.')),
      }),
    ),
    v.description('Defines the MediaBrowser.Model.Dlna.DirectPlayProfile.'),
  ),
  v.metadata({ ref: 'DirectPlayProfile' }),
)

export type DirectPlayProfile = v.InferOutput<typeof DirectPlayProfileSchema>

export const TranscodeSeekInfoSchema = v.pipe(
  v.pipe(v.picklist(['Auto', 'Bytes']), v.description('The transcode seek info.')),
  v.metadata({ ref: 'TranscodeSeekInfo' }),
)

export type TranscodeSeekInfo = v.InferOutput<typeof TranscodeSeekInfoSchema>

export const EncodingContextSchema = v.pipe(
  v.pipe(v.picklist(['Streaming', 'Static']), v.description('The encoding context.')),
  v.metadata({ ref: 'EncodingContext' }),
)

export type EncodingContext = v.InferOutput<typeof EncodingContextSchema>

export const ProfileConditionTypeSchema = v.pipe(
  v.picklist(['Equals', 'NotEquals', 'LessThanEqual', 'GreaterThanEqual', 'EqualsAny']),
  v.metadata({ ref: 'ProfileConditionType' }),
)

export type ProfileConditionType = v.InferOutput<typeof ProfileConditionTypeSchema>

export const ProfileConditionValueSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ProfileConditionValue' }),
)

export type ProfileConditionValue = v.InferOutput<typeof ProfileConditionValueSchema>

export const ProfileConditionSchema = v.pipe(
  v.partial(
    v.strictObject({
      Condition: ProfileConditionTypeSchema,
      Property: ProfileConditionValueSchema,
      Value: v.nullable(v.string()),
      IsRequired: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'ProfileCondition' }),
)

export type ProfileCondition = v.InferOutput<typeof ProfileConditionSchema>

export const TranscodingProfileSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Container: v.optional(v.pipe(v.string(), v.description('Gets or sets the container.'))),
      Type: v.optional(
        v.pipe(DlnaProfileTypeSchema, v.description('Gets or sets the DLNA profile type.')),
      ),
      VideoCodec: v.optional(v.pipe(v.string(), v.description('Gets or sets the video codec.'))),
      AudioCodec: v.optional(v.pipe(v.string(), v.description('Gets or sets the audio codec.'))),
      Protocol: v.optional(
        v.pipe(
          MediaStreamProtocolSchema,
          v.description('Media streaming protocol.\nLowercase for backwards compatibility.'),
        ),
      ),
      EstimateContentLength: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Gets or sets a value indicating whether the content length should be estimated.',
        ),
      ),
      EnableMpegtsM2TsMode: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Gets or sets a value indicating whether M2TS mode is enabled.'),
      ),
      TranscodeSeekInfo: v.pipe(
        v.optional(TranscodeSeekInfoSchema, 'Auto'),
        v.description('Gets or sets the transcoding seek info mode.'),
      ),
      CopyTimestamps: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Gets or sets a value indicating whether timestamps should be copied.'),
      ),
      Context: v.pipe(
        v.optional(EncodingContextSchema, 'Streaming'),
        v.description('Gets or sets the encoding context.'),
      ),
      EnableSubtitlesInManifest: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Gets or sets a value indicating whether subtitles are allowed in the manifest.',
        ),
      ),
      MaxAudioChannels: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the maximum audio channels.')),
      ),
      MinSegments: v.pipe(
        v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        v.description('Gets or sets the minimum amount of segments.'),
      ),
      SegmentLength: v.pipe(
        v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        v.description('Gets or sets the segment length.'),
      ),
      BreakOnNonKeyFrames: v.pipe(
        v.optional(v.nullable(v.boolean()), false),
        v.description(
          'Gets or sets a value indicating whether breaking the video stream on non-keyframes is supported.',
        ),
        v.metadata({ deprecated: true }),
      ),
      Conditions: v.optional(
        v.pipe(
          v.array(ProfileConditionSchema),
          v.description('Gets or sets the profile conditions.'),
        ),
      ),
      EnableAudioVbrEncoding: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Gets or sets a value indicating whether variable bitrate encoding is supported.',
        ),
      ),
    }),
    v.description(
      'A class for transcoding profile information.\nNote for client developers: Conditions defined in MediaBrowser.Model.Dlna.CodecProfile has higher priority and can override values defined here.',
    ),
  ),
  v.metadata({ ref: 'TranscodingProfile' }),
)

export type TranscodingProfile = v.InferOutput<typeof TranscodingProfileSchema>

export const ContainerProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Type: v.pipe(
          DlnaProfileTypeSchema,
          v.description(
            'Gets or sets the MediaBrowser.Model.Dlna.DlnaProfileType which this container must meet.',
          ),
        ),
        Conditions: v.pipe(
          v.array(ProfileConditionSchema),
          v.description(
            'Gets or sets the list of MediaBrowser.Model.Dlna.ProfileCondition which this container will be applied to.',
          ),
        ),
        Container: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the container(s) which this container must meet.'),
        ),
        SubContainer: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the sub container(s) which this container must meet.'),
        ),
      }),
    ),
    v.description('Defines the MediaBrowser.Model.Dlna.ContainerProfile.'),
  ),
  v.metadata({ ref: 'ContainerProfile' }),
)

export type ContainerProfile = v.InferOutput<typeof ContainerProfileSchema>

export const CodecTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['Video', 'VideoAudio', 'Audio']),
    v.description('The codec type of a codec profile.'),
  ),
  v.metadata({ ref: 'CodecType' }),
)

export type CodecType = v.InferOutput<typeof CodecTypeSchema>

export const CodecProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Type: v.pipe(
          CodecTypeSchema,
          v.description(
            'Gets or sets the MediaBrowser.Model.Dlna.CodecType which this container must meet.',
          ),
        ),
        Conditions: v.pipe(
          v.array(ProfileConditionSchema),
          v.description(
            'Gets or sets the list of MediaBrowser.Model.Dlna.ProfileCondition which this profile must meet.',
          ),
        ),
        ApplyConditions: v.pipe(
          v.array(ProfileConditionSchema),
          v.description(
            'Gets or sets the list of MediaBrowser.Model.Dlna.ProfileCondition to apply if this profile is met.',
          ),
        ),
        Codec: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the codec(s) that this profile applies to.'),
        ),
        Container: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the container(s) which this profile will be applied to.'),
        ),
        SubContainer: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the sub-container(s) which this profile will be applied to.'),
        ),
      }),
    ),
    v.description('Defines the MediaBrowser.Model.Dlna.CodecProfile.'),
  ),
  v.metadata({ ref: 'CodecProfile' }),
)

export type CodecProfile = v.InferOutput<typeof CodecProfileSchema>

export const SubtitleProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Format: v.pipe(v.nullable(v.string()), v.description('Gets or sets the format.')),
        Method: v.pipe(
          SubtitleDeliveryMethodSchema,
          v.description('Gets or sets the delivery method.'),
        ),
        DidlMode: v.pipe(v.nullable(v.string()), v.description('Gets or sets the DIDL mode.')),
        Language: v.pipe(v.nullable(v.string()), v.description('Gets or sets the language.')),
        Container: v.pipe(v.nullable(v.string()), v.description('Gets or sets the container.')),
      }),
    ),
    v.description('A class for subtitle profile information.'),
  ),
  v.metadata({ ref: 'SubtitleProfile' }),
)

export type SubtitleProfile = v.InferOutput<typeof SubtitleProfileSchema>

export const DeviceProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets or sets the name of this device profile. User profiles must have a unique name.',
          ),
        ),
        Id: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the unique internal identifier.'),
        ),
        MaxStreamingBitrate: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the maximum allowed bitrate for all streamed content.'),
        ),
        MaxStaticBitrate: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description(
            'Gets or sets the maximum allowed bitrate for statically streamed content (= direct played files).',
          ),
        ),
        MusicStreamingTranscodingBitrate: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the maximum allowed bitrate for transcoded music streams.'),
        ),
        MaxStaticMusicBitrate: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description(
            'Gets or sets the maximum allowed bitrate for statically streamed (= direct played) music files.',
          ),
        ),
        DirectPlayProfiles: v.pipe(
          v.array(DirectPlayProfileSchema),
          v.description('Gets or sets the direct play profiles.'),
        ),
        TranscodingProfiles: v.pipe(
          v.array(TranscodingProfileSchema),
          v.description('Gets or sets the transcoding profiles.'),
        ),
        ContainerProfiles: v.pipe(
          v.array(ContainerProfileSchema),
          v.description(
            'Gets or sets the container profiles. Failing to meet these optional conditions causes transcoding to occur.',
          ),
        ),
        CodecProfiles: v.pipe(
          v.array(CodecProfileSchema),
          v.description('Gets or sets the codec profiles.'),
        ),
        SubtitleProfiles: v.pipe(
          v.array(SubtitleProfileSchema),
          v.description('Gets or sets the subtitle profiles.'),
        ),
      }),
    ),
    v.description(
      'A MediaBrowser.Model.Dlna.DeviceProfile represents a set of metadata which determines which content a certain device is able to play.\n\n\nSpecifically, it defines the supported <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.ContainerProfiles">containers</see> and\n<see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.CodecProfiles">codecs</see> (video and/or audio, including codec profiles and levels)\nthe device is able to direct play (without transcoding or remuxing),\nas well as which <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.TranscodingProfiles">containers/codecs to transcode to</see> in case it isn\'t.',
    ),
  ),
  v.metadata({ ref: 'DeviceProfile' }),
)

export type DeviceProfile = v.InferOutput<typeof DeviceProfileSchema>

export const ClientCapabilitiesDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        PlayableMediaTypes: v.pipe(
          v.array(MediaTypeSchema),
          v.description('Gets or sets the list of playable media types.'),
        ),
        SupportedCommands: v.pipe(
          v.array(GeneralCommandTypeSchema),
          v.description('Gets or sets the list of supported commands.'),
        ),
        SupportsMediaControl: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether session supports media control.'),
        ),
        SupportsPersistentIdentifier: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether session supports a persistent identifier.',
          ),
        ),
        DeviceProfile: v.pipe(
          v.nullable(DeviceProfileSchema),
          v.description('Gets or sets the device profile.'),
        ),
        AppStoreUrl: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the app store url.'),
        ),
        IconUrl: v.pipe(v.nullable(v.string()), v.description('Gets or sets the icon url.')),
      }),
    ),
    v.description('Client capabilities dto.'),
  ),
  v.metadata({ ref: 'ClientCapabilitiesDto' }),
)

export type ClientCapabilitiesDto = v.InferOutput<typeof ClientCapabilitiesDtoSchema>

export const HardwareAccelerationTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['none', 'amf', 'qsv', 'nvenc', 'v4l2m2m', 'vaapi', 'videotoolbox', 'rkmpp']),
    v.description('Enum containing hardware acceleration types.'),
  ),
  v.metadata({ ref: 'HardwareAccelerationType' }),
)

export type HardwareAccelerationType = v.InferOutput<typeof HardwareAccelerationTypeSchema>

export const TranscodeReasonSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'TranscodeReason' }),
)

export type TranscodeReason = v.InferOutput<typeof TranscodeReasonSchema>

export const TranscodingInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        AudioCodec: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the thread count used for encoding.'),
        ),
        VideoCodec: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the thread count used for encoding.'),
        ),
        Container: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the thread count used for encoding.'),
        ),
        IsVideoDirect: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether the video is passed through.'),
        ),
        IsAudioDirect: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether the audio is passed through.'),
        ),
        Bitrate: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the bitrate.'),
        ),
        Framerate: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Gets or sets the framerate.'),
        ),
        CompletionPercentage: v.pipe(
          v.nullable(v.number()),
          v.description('Gets or sets the completion percentage.'),
        ),
        Width: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the video width.'),
        ),
        Height: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the video height.'),
        ),
        AudioChannels: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the audio channels.'),
        ),
        HardwareAccelerationType: v.pipe(
          v.nullable(HardwareAccelerationTypeSchema),
          v.description('Gets or sets the hardware acceleration type.'),
        ),
        TranscodeReasons: v.pipe(
          v.array(TranscodeReasonSchema),
          v.description('Gets or sets the transcode reasons.'),
        ),
      }),
    ),
    v.description('Class holding information on a running transcode.'),
  ),
  v.metadata({ ref: 'TranscodingInfo' }),
)

export type TranscodingInfo = v.InferOutput<typeof TranscodingInfoSchema>

export const QueueItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the item id.'),
        ),
        PlaylistItemId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the playlist item id.'),
        ),
      }),
    ),
    v.description('An item in a play queue.'),
  ),
  v.metadata({ ref: 'QueueItem' }),
)

export type QueueItem = v.InferOutput<typeof QueueItemSchema>

export const SessionInfoDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        PlayState: v.pipe(
          v.nullable(PlayerStateInfoSchema),
          v.description('Gets or sets the play state.'),
        ),
        AdditionalUsers: v.pipe(
          v.nullable(v.array(SessionUserInfoSchema)),
          v.description('Gets or sets the additional users.'),
        ),
        Capabilities: v.pipe(
          v.nullable(ClientCapabilitiesDtoSchema),
          v.description('Gets or sets the client capabilities.'),
        ),
        RemoteEndPoint: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the remote end point.'),
        ),
        PlayableMediaTypes: v.pipe(
          v.array(MediaTypeSchema),
          v.description('Gets or sets the playable media types.'),
        ),
        Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the id.')),
        UserId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the user id.'),
        ),
        UserName: v.pipe(v.nullable(v.string()), v.description('Gets or sets the username.')),
        Client: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the type of the client.'),
        ),
        LastActivityDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the last activity date.'),
        ),
        LastPlaybackCheckIn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the last playback check in.'),
        ),
        LastPausedDate: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the last paused date.'),
        ),
        DeviceName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the device.'),
        ),
        DeviceType: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the type of the device.'),
        ),
        NowPlayingItem: v.pipe(
          v.nullable(BaseItemDtoSchema),
          v.description('Gets or sets the now playing item.'),
        ),
        NowViewingItem: v.pipe(
          v.nullable(BaseItemDtoSchema),
          v.description('Gets or sets the now viewing item.'),
        ),
        DeviceId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the device id.')),
        ApplicationVersion: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the application version.'),
        ),
        TranscodingInfo: v.pipe(
          v.nullable(TranscodingInfoSchema),
          v.description('Gets or sets the transcoding info.'),
        ),
        IsActive: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this session is active.'),
        ),
        SupportsMediaControl: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the session supports media control.',
          ),
        ),
        SupportsRemoteControl: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the session supports remote control.',
          ),
        ),
        NowPlayingQueue: v.pipe(
          v.nullable(v.array(QueueItemSchema)),
          v.description('Gets or sets the now playing queue.'),
        ),
        HasCustomDeviceName: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this session has a custom device name.',
          ),
        ),
        PlaylistItemId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the playlist item id.'),
        ),
        ServerId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the server id.')),
        UserPrimaryImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the user primary image tag.'),
        ),
        SupportedCommands: v.pipe(
          v.array(GeneralCommandTypeSchema),
          v.description('Gets or sets the supported commands.'),
        ),
      }),
    ),
    v.description('Session info DTO.'),
  ),
  v.metadata({ ref: 'SessionInfoDto' }),
)

export type SessionInfoDto = v.InferOutput<typeof SessionInfoDtoSchema>

export const AuthenticationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        User: v.pipe(v.nullable(UserDtoSchema), v.description('Class UserDto.')),
        SessionInfo: v.pipe(v.nullable(SessionInfoDtoSchema), v.description('Session info DTO.')),
        AccessToken: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the access token.'),
        ),
        ServerId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the server id.')),
      }),
    ),
    v.description('A class representing an authentication result.'),
  ),
  v.metadata({ ref: 'AuthenticationResult' }),
)

export type AuthenticationResult = v.InferOutput<typeof AuthenticationResultSchema>

export const BackupOptionsDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Metadata: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the archive contains the Metadata contents.',
          ),
        ),
        Trickplay: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the archive contains the Trickplay contents.',
          ),
        ),
        Subtitles: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the archive contains the Subtitle contents.',
          ),
        ),
        Database: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the archive contains the Database contents.',
          ),
        ),
      }),
    ),
    v.description('Defines the optional contents of the backup archive.'),
  ),
  v.metadata({ ref: 'BackupOptionsDto' }),
)

export type BackupOptionsDto = v.InferOutput<typeof BackupOptionsDtoSchema>

export const BackupManifestDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      ServerVersion: v.pipe(
        v.string(),
        v.description('Gets or sets the jellyfin version this backup was created with.'),
      ),
      BackupEngineVersion: v.pipe(
        v.string(),
        v.description('Gets or sets the backup engine version this backup was created with.'),
      ),
      DateCreated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets or sets the date this backup was created with.'),
      ),
      Path: v.pipe(v.string(), v.description('Gets or sets the path to the backup on the system.')),
      Options: v.pipe(
        BackupOptionsDtoSchema,
        v.description('Gets or sets the contents of the backup archive.'),
      ),
    }),
    v.description('Manifest type for backups internal structure.'),
  ),
  v.metadata({ ref: 'BackupManifestDto' }),
)

export type BackupManifestDto = v.InferOutput<typeof BackupManifestDtoSchema>

export const BackupRestoreRequestDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      ArchiveFileName: v.pipe(
        v.string(),
        v.description(
          'Gets or Sets the name of the backup archive to restore from. Must be present in MediaBrowser.Common.Configuration.IApplicationPaths.BackupPath.',
        ),
      ),
    }),
    v.description('Defines properties used to start a restore process.'),
  ),
  v.metadata({ ref: 'BackupRestoreRequestDto' }),
)

export type BackupRestoreRequestDto = v.InferOutput<typeof BackupRestoreRequestDtoSchema>

export const BaseItemDtoQueryResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Items: v.pipe(v.array(BaseItemDtoSchema), v.description('Gets or sets the items.')),
        TotalRecordCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the total number of records available.'),
        ),
        StartIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the index of the first record in Items.'),
        ),
      }),
    ),
    v.description('Query result container.'),
  ),
  v.metadata({ ref: 'BaseItemDtoQueryResult' }),
)

export type BaseItemDtoQueryResult = v.InferOutput<typeof BaseItemDtoQueryResultSchema>

export const BasePluginConfigurationSchema = v.pipe(
  v.pipe(v.partial(v.strictObject({})), v.description('Class BasePluginConfiguration.')),
  v.metadata({ ref: 'BasePluginConfiguration' }),
)

export type BasePluginConfiguration = v.InferOutput<typeof BasePluginConfigurationSchema>

export const BookInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        OriginalTitle: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the original title.'),
        ),
        Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
        MetadataLanguage: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the metadata language.'),
        ),
        MetadataCountryCode: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the metadata country code.'),
        ),
        ProviderIds: v.pipe(
          v.nullable(v.record(v.string(), v.nullable(v.string()))),
          v.description('Gets or sets the provider ids.'),
        ),
        Year: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the year.'),
        ),
        IndexNumber: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        ParentIndexNumber: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        PremiereDate: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        IsAutomated: v.boolean(),
        SeriesName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the series the book belongs to.'),
        ),
      }),
    ),
    v.description('The lookup info for books.'),
  ),
  v.metadata({ ref: 'BookInfo' }),
)

export type BookInfo = v.InferOutput<typeof BookInfoSchema>

export const BookInfoRemoteSearchQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      SearchInfo: v.pipe(v.nullable(BookInfoSchema), v.description('The lookup info for books.')),
      ItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      SearchProviderName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the provider name to search within if set.'),
      ),
      IncludeDisabledProviders: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether disabled providers should be included.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'BookInfoRemoteSearchQuery' }),
)

export type BookInfoRemoteSearchQuery = v.InferOutput<typeof BookInfoRemoteSearchQuerySchema>

export const BoxSetInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        OriginalTitle: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the original title.'),
        ),
        Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
        MetadataLanguage: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the metadata language.'),
        ),
        MetadataCountryCode: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the metadata country code.'),
        ),
        ProviderIds: v.pipe(
          v.nullable(v.record(v.string(), v.nullable(v.string()))),
          v.description('Gets or sets the provider ids.'),
        ),
        Year: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the year.'),
        ),
        IndexNumber: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        ParentIndexNumber: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        PremiereDate: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        IsAutomated: v.boolean(),
      }),
    ),
    v.description('The lookup info for box sets.'),
  ),
  v.metadata({ ref: 'BoxSetInfo' }),
)

export type BoxSetInfo = v.InferOutput<typeof BoxSetInfoSchema>

export const BoxSetInfoRemoteSearchQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      SearchInfo: v.pipe(
        v.nullable(BoxSetInfoSchema),
        v.description('The lookup info for box sets.'),
      ),
      ItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      SearchProviderName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the provider name to search within if set.'),
      ),
      IncludeDisabledProviders: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether disabled providers should be included.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'BoxSetInfoRemoteSearchQuery' }),
)

export type BoxSetInfoRemoteSearchQuery = v.InferOutput<typeof BoxSetInfoRemoteSearchQuerySchema>

export const BrandingOptionsDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        LoginDisclaimer: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the login disclaimer.'),
        ),
        CustomCss: v.pipe(v.nullable(v.string()), v.description('Gets or sets the custom CSS.')),
        SplashscreenEnabled: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether to enable the splashscreen.'),
        ),
      }),
    ),
    v.description(
      'The branding options DTO for API use.\nThis DTO excludes SplashscreenLocation to prevent it from being updated via API.',
    ),
  ),
  v.metadata({ ref: 'BrandingOptionsDto' }),
)

export type BrandingOptionsDto = v.InferOutput<typeof BrandingOptionsDtoSchema>

export const BufferRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        When: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets when the request has been made by the client.'),
        ),
        PositionTicks: v.pipe(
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
          v.description('Gets or sets the position ticks.'),
        ),
        IsPlaying: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether the client playback is unpaused.'),
        ),
        PlaylistItemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the playlist item identifier of the playing item.'),
        ),
      }),
    ),
    v.description('Class BufferRequestDto.'),
  ),
  v.metadata({ ref: 'BufferRequestDto' }),
)

export type BufferRequestDto = v.InferOutput<typeof BufferRequestDtoSchema>

export const CastReceiverApplicationSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Id: v.pipe(v.string(), v.description('Gets or sets the cast receiver application id.')),
      Name: v.pipe(v.string(), v.description('Gets or sets the cast receiver application name.')),
    }),
    v.description('The cast receiver application model.'),
  ),
  v.metadata({ ref: 'CastReceiverApplication' }),
)

export type CastReceiverApplication = v.InferOutput<typeof CastReceiverApplicationSchema>

export const ChannelMediaTypeSchema = v.pipe(
  v.picklist(['Audio', 'Video', 'Photo']),
  v.metadata({ ref: 'ChannelMediaType' }),
)

export type ChannelMediaType = v.InferOutput<typeof ChannelMediaTypeSchema>

export const ChannelMediaContentTypeSchema = v.pipe(
  v.picklist(['Clip', 'Podcast', 'Trailer', 'Movie', 'Episode', 'Song', 'MovieExtra', 'TvExtra']),
  v.metadata({ ref: 'ChannelMediaContentType' }),
)

export type ChannelMediaContentType = v.InferOutput<typeof ChannelMediaContentTypeSchema>

export const ChannelItemSortFieldSchema = v.pipe(
  v.picklist([
    'Name',
    'CommunityRating',
    'PremiereDate',
    'DateCreated',
    'Runtime',
    'PlayCount',
    'CommunityPlayCount',
  ]),
  v.metadata({ ref: 'ChannelItemSortField' }),
)

export type ChannelItemSortField = v.InferOutput<typeof ChannelItemSortFieldSchema>

export const ChannelFeaturesSchema = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.pipe(v.string(), v.description('Gets or sets the name.')),
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets or sets the identifier.'),
      ),
      CanSearch: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance can search.'),
      ),
      MediaTypes: v.pipe(
        v.array(ChannelMediaTypeSchema),
        v.description('Gets or sets the media types.'),
      ),
      ContentTypes: v.pipe(
        v.array(ChannelMediaContentTypeSchema),
        v.description('Gets or sets the content types.'),
      ),
      MaxPageSize: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description(
          'Gets or sets the maximum number of records the channel allows retrieving at a time.',
        ),
      ),
      AutoRefreshLevels: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the automatic refresh levels.'),
      ),
      DefaultSortFields: v.pipe(
        v.array(ChannelItemSortFieldSchema),
        v.description('Gets or sets the default sort orders.'),
      ),
      SupportsSortOrderToggle: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether a sort ascending/descending toggle is supported.',
        ),
      ),
      SupportsLatestMedia: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether [supports latest media].'),
      ),
      CanFilter: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance can filter.'),
      ),
      SupportsContentDownloading: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether [supports content downloading].'),
      ),
    }),
  ),
  v.metadata({ ref: 'ChannelFeatures' }),
)

export type ChannelFeatures = v.InferOutput<typeof ChannelFeaturesSchema>

export const TunerChannelMappingSchema = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.nullable(v.string()),
      ProviderChannelName: v.nullable(v.string()),
      ProviderChannelId: v.nullable(v.string()),
      Id: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'TunerChannelMapping' }),
)

export type TunerChannelMapping = v.InferOutput<typeof TunerChannelMappingSchema>

export const NameIdPairSchema = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the identifier.')),
    }),
  ),
  v.metadata({ ref: 'NameIdPair' }),
)

export type NameIdPair = v.InferOutput<typeof NameIdPairSchema>

export const NameValuePairSchema = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      Value: v.pipe(v.nullable(v.string()), v.description('Gets or sets the value.')),
    }),
  ),
  v.metadata({ ref: 'NameValuePair' }),
)

export type NameValuePair = v.InferOutput<typeof NameValuePairSchema>

export const ChannelMappingOptionsDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      TunerChannels: v.pipe(
        v.array(TunerChannelMappingSchema),
        v.description('Gets or sets list of tuner channels.'),
      ),
      ProviderChannels: v.pipe(
        v.array(NameIdPairSchema),
        v.description('Gets or sets list of provider channels.'),
      ),
      Mappings: v.optional(
        v.pipe(v.array(NameValuePairSchema), v.description('Gets or sets list of mappings.')),
      ),
      ProviderName: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets provider name.')),
      ),
    }),
    v.description('Channel mapping options dto.'),
  ),
  v.metadata({ ref: 'ChannelMappingOptionsDto' }),
)

export type ChannelMappingOptionsDto = v.InferOutput<typeof ChannelMappingOptionsDtoSchema>

export const ClientLogDocumentResponseDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        FileName: v.pipe(v.string(), v.description('Gets the resulting filename.')),
      }),
    ),
    v.description('Client log document response dto.'),
  ),
  v.metadata({ ref: 'ClientLogDocumentResponseDto' }),
)

export type ClientLogDocumentResponseDto = v.InferOutput<typeof ClientLogDocumentResponseDtoSchema>

export const CollectionCreationResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      Id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CollectionCreationResult' }),
)

export type CollectionCreationResult = v.InferOutput<typeof CollectionCreationResultSchema>

export const CollectionTypeOptionsSchema = v.pipe(
  v.pipe(
    v.picklist([
      'movies',
      'tvshows',
      'music',
      'musicvideos',
      'homevideos',
      'boxsets',
      'books',
      'mixed',
    ]),
    v.description('The collection type options.'),
  ),
  v.metadata({ ref: 'CollectionTypeOptions' }),
)

export type CollectionTypeOptions = v.InferOutput<typeof CollectionTypeOptionsSchema>

export const ConfigurationPageInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.string(), v.description('Gets or sets the name.')),
        EnableInMainMenu: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the configurations page is enabled in the main menu.',
          ),
        ),
        MenuSection: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the menu section.'),
        ),
        MenuIcon: v.pipe(v.nullable(v.string()), v.description('Gets or sets the menu icon.')),
        DisplayName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the display name.'),
        ),
        PluginId: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the plugin id.'),
        ),
      }),
    ),
    v.description('The configuration page info.'),
  ),
  v.metadata({ ref: 'ConfigurationPageInfo' }),
)

export type ConfigurationPageInfo = v.InferOutput<typeof ConfigurationPageInfoSchema>

export const CountryInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        DisplayName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the display name.'),
        ),
        TwoLetterISORegionName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the two letter ISO region.'),
        ),
        ThreeLetterISORegionName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the three letter ISO region.'),
        ),
      }),
    ),
    v.description('Class CountryInfo.'),
  ),
  v.metadata({ ref: 'CountryInfo' }),
)

export type CountryInfo = v.InferOutput<typeof CountryInfoSchema>

export const PlaylistUserPermissionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        UserId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the user id.'),
        ),
        CanEdit: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether the user has edit permissions.'),
        ),
      }),
    ),
    v.description('Class to hold data on user permissions for playlists.'),
  ),
  v.metadata({ ref: 'PlaylistUserPermissions' }),
)

export type PlaylistUserPermissions = v.InferOutput<typeof PlaylistUserPermissionsSchema>

export const CreatePlaylistDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Name: v.pipe(v.string(), v.description('Gets or sets the name of the new playlist.')),
      Ids: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets item ids to add to the playlist.'),
        ),
      ),
      UserId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the user id.'),
        ),
      ),
      MediaType: v.optional(
        v.pipe(v.nullable(MediaTypeSchema), v.description('Gets or sets the media type.')),
      ),
      Users: v.optional(
        v.pipe(
          v.array(PlaylistUserPermissionsSchema),
          v.description('Gets or sets the playlist users.'),
        ),
      ),
      IsPublic: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether the playlist is public.'),
        ),
      ),
    }),
    v.description('Create new playlist dto.'),
  ),
  v.metadata({ ref: 'CreatePlaylistDto' }),
)

export type CreatePlaylistDto = v.InferOutput<typeof CreatePlaylistDtoSchema>

export const CreateUserByNameSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Gets or sets the username.'),
      ),
      Password: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the password.')),
      ),
    }),
    v.description('The create user by name request body.'),
  ),
  v.metadata({ ref: 'CreateUserByName' }),
)

export type CreateUserByName = v.InferOutput<typeof CreateUserByNameSchema>

export const CultureDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.string(), v.description('Gets the name.')),
        DisplayName: v.pipe(v.string(), v.description('Gets the display name.')),
        TwoLetterISOLanguageName: v.pipe(
          v.string(),
          v.description('Gets the name of the two letter ISO language.'),
        ),
        ThreeLetterISOLanguageName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets the name of the three letter ISO language.'),
          v.metadata({ readOnly: true }),
        ),
        ThreeLetterISOLanguageNames: v.array(v.string()),
      }),
    ),
    v.description('Class CultureDto.'),
  ),
  v.metadata({ ref: 'CultureDto' }),
)

export type CultureDto = v.InferOutput<typeof CultureDtoSchema>

export const CustomDatabaseOptionSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Key: v.pipe(v.string(), v.description('Gets or sets the key of the value.')),
      Value: v.pipe(v.string(), v.description('Gets or sets the value.')),
    }),
    v.description('The custom value option for custom database providers.'),
  ),
  v.metadata({ ref: 'CustomDatabaseOption' }),
)

export type CustomDatabaseOption = v.InferOutput<typeof CustomDatabaseOptionSchema>

export const CustomDatabaseOptionsSchema = v.pipe(
  v.pipe(
    v.strictObject({
      PluginName: v.pipe(
        v.string(),
        v.description('Gets or sets the Plugin name to search for database providers.'),
      ),
      PluginAssembly: v.pipe(
        v.string(),
        v.description('Gets or sets the plugin assembly to search for providers.'),
      ),
      ConnectionString: v.pipe(
        v.string(),
        v.description('Gets or sets the connection string for the custom database provider.'),
      ),
      Options: v.optional(
        v.pipe(
          v.array(CustomDatabaseOptionSchema),
          v.description('Gets or sets the list of extra options for the custom provider.'),
        ),
      ),
    }),
    v.description('Defines the options for a custom database connector.'),
  ),
  v.metadata({ ref: 'CustomDatabaseOptions' }),
)

export type CustomDatabaseOptions = v.InferOutput<typeof CustomDatabaseOptionsSchema>

export const DatabaseLockingBehaviorTypesSchema = v.pipe(
  v.pipe(
    v.picklist(['NoLock', 'Pessimistic', 'Optimistic']),
    v.description(
      'Defines all possible methods for locking database access for concurrent queries.',
    ),
  ),
  v.metadata({ ref: 'DatabaseLockingBehaviorTypes' }),
)

export type DatabaseLockingBehaviorTypes = v.InferOutput<typeof DatabaseLockingBehaviorTypesSchema>

export const DatabaseConfigurationOptionsSchema = v.pipe(
  v.pipe(
    v.strictObject({
      DatabaseType: v.pipe(
        v.string(),
        v.description('Gets or Sets the type of database jellyfin should use.'),
      ),
      CustomProviderOptions: v.optional(
        v.pipe(
          v.nullable(CustomDatabaseOptionsSchema),
          v.description('Gets or sets the options required to use a custom database provider.'),
        ),
      ),
      LockingBehavior: v.optional(
        v.pipe(
          DatabaseLockingBehaviorTypesSchema,
          v.description(
            'Gets or Sets the kind of locking behavior jellyfin should perform. Possible options are "NoLock", "Pessimistic", "Optimistic".\nDefaults to "NoLock".',
          ),
        ),
      ),
    }),
    v.description('Options to configure jellyfins managed database.'),
  ),
  v.metadata({ ref: 'DatabaseConfigurationOptions' }),
)

export type DatabaseConfigurationOptions = v.InferOutput<typeof DatabaseConfigurationOptionsSchema>

export const DayPatternSchema = v.pipe(
  v.pipe(
    v.picklist(['Daily', 'Weekdays', 'Weekends']),
    v.description('The day pattern of a recurring timer.'),
  ),
  v.metadata({ ref: 'DayPattern' }),
)

export type DayPattern = v.InferOutput<typeof DayPatternSchema>

export const DefaultDirectoryBrowserInfoDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
      }),
    ),
    v.description('Default directory browser info.'),
  ),
  v.metadata({ ref: 'DefaultDirectoryBrowserInfoDto' }),
)

export type DefaultDirectoryBrowserInfoDto = v.InferOutput<
  typeof DefaultDirectoryBrowserInfoDtoSchema
>

export const DeinterlaceMethodSchema = v.pipe(
  v.pipe(v.picklist(['yadif', 'bwdif']), v.description('Enum containing deinterlace methods.')),
  v.metadata({ ref: 'DeinterlaceMethod' }),
)

export type DeinterlaceMethod = v.InferOutput<typeof DeinterlaceMethodSchema>

export const DeviceInfoDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        CustomName: v.pipe(v.nullable(v.string()), v.description('Gets or sets the custom name.')),
        AccessToken: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the access token.'),
        ),
        Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the identifier.')),
        LastUserName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the last name of the user.'),
        ),
        AppName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the application.'),
        ),
        AppVersion: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the application version.'),
        ),
        LastUserId: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the last user identifier.'),
        ),
        DateLastActivity: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the date last modified.'),
        ),
        Capabilities: v.pipe(
          ClientCapabilitiesDtoSchema,
          v.description('Gets or sets the capabilities.'),
        ),
        IconUrl: v.pipe(v.nullable(v.string()), v.description('Gets or sets the icon URL.')),
      }),
    ),
    v.description('A DTO representing device information.'),
  ),
  v.metadata({ ref: 'DeviceInfoDto' }),
)

export type DeviceInfoDto = v.InferOutput<typeof DeviceInfoDtoSchema>

export const DeviceInfoDtoQueryResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Items: v.pipe(v.array(DeviceInfoDtoSchema), v.description('Gets or sets the items.')),
        TotalRecordCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the total number of records available.'),
        ),
        StartIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the index of the first record in Items.'),
        ),
      }),
    ),
    v.description('Query result container.'),
  ),
  v.metadata({ ref: 'DeviceInfoDtoQueryResult' }),
)

export type DeviceInfoDtoQueryResult = v.InferOutput<typeof DeviceInfoDtoQueryResultSchema>

export const DeviceOptionsDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the id.'),
        ),
        DeviceId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the device id.')),
        CustomName: v.pipe(v.nullable(v.string()), v.description('Gets or sets the custom name.')),
      }),
    ),
    v.description('A dto representing custom options for a device.'),
  ),
  v.metadata({ ref: 'DeviceOptionsDto' }),
)

export type DeviceOptionsDto = v.InferOutput<typeof DeviceOptionsDtoSchema>

export const ScrollDirectionSchema = v.pipe(
  v.pipe(
    v.picklist(['Horizontal', 'Vertical']),
    v.description('An enum representing the axis that should be scrolled.'),
  ),
  v.metadata({ ref: 'ScrollDirection' }),
)

export type ScrollDirection = v.InferOutput<typeof ScrollDirectionSchema>

export const SortOrderSchema = v.pipe(
  v.pipe(
    v.picklist(['Ascending', 'Descending']),
    v.description('An enum representing the sorting order.'),
  ),
  v.metadata({ ref: 'SortOrder' }),
)

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const DisplayPreferencesDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the user id.')),
        ViewType: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the type of the view.'),
        ),
        SortBy: v.pipe(v.nullable(v.string()), v.description('Gets or sets the sort by.')),
        IndexBy: v.pipe(v.nullable(v.string()), v.description('Gets or sets the index by.')),
        RememberIndexing: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [remember indexing].'),
        ),
        PrimaryImageHeight: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the height of the primary image.'),
        ),
        PrimaryImageWidth: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the width of the primary image.'),
        ),
        CustomPrefs: v.pipe(
          v.record(v.string(), v.nullable(v.string())),
          v.description('Gets or sets the custom prefs.'),
        ),
        ScrollDirection: v.pipe(
          ScrollDirectionSchema,
          v.description('Gets or sets the scroll direction.'),
        ),
        ShowBackdrop: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether to show backdrops on this item.'),
        ),
        RememberSorting: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [remember sorting].'),
        ),
        SortOrder: v.pipe(SortOrderSchema, v.description('Gets or sets the sort order.')),
        ShowSidebar: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [show sidebar].'),
        ),
        Client: v.pipe(v.nullable(v.string()), v.description('Gets or sets the client.')),
      }),
    ),
    v.description(
      'Defines the display preferences for any item that supports them (usually Folders).',
    ),
  ),
  v.metadata({ ref: 'DisplayPreferencesDto' }),
)

export type DisplayPreferencesDto = v.InferOutput<typeof DisplayPreferencesDtoSchema>

export const DownMixStereoAlgorithmsSchema = v.pipe(
  v.pipe(
    v.picklist(['None', 'Dave750', 'NightmodeDialogue', 'Rfc7845', 'Ac4']),
    v.description('An enum representing an algorithm to downmix surround sound to stereo.'),
  ),
  v.metadata({ ref: 'DownMixStereoAlgorithms' }),
)

export type DownMixStereoAlgorithms = v.InferOutput<typeof DownMixStereoAlgorithmsSchema>

export const EncoderPresetSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Enum containing encoder presets.'),
  ),
  v.metadata({ ref: 'EncoderPreset' }),
)

export type EncoderPreset = v.InferOutput<typeof EncoderPresetSchema>

export const TonemappingAlgorithmSchema = v.pipe(
  v.pipe(
    v.picklist(['none', 'clip', 'linear', 'gamma', 'reinhard', 'hable', 'mobius', 'bt2390']),
    v.description('Enum containing tonemapping algorithms.'),
  ),
  v.metadata({ ref: 'TonemappingAlgorithm' }),
)

export type TonemappingAlgorithm = v.InferOutput<typeof TonemappingAlgorithmSchema>

export const TonemappingModeSchema = v.pipe(
  v.pipe(
    v.picklist(['auto', 'max', 'rgb', 'lum', 'itp']),
    v.description('Enum containing tonemapping modes.'),
  ),
  v.metadata({ ref: 'TonemappingMode' }),
)

export type TonemappingMode = v.InferOutput<typeof TonemappingModeSchema>

export const TonemappingRangeSchema = v.pipe(
  v.pipe(v.picklist(['auto', 'tv', 'pc']), v.description('Enum containing tonemapping ranges.')),
  v.metadata({ ref: 'TonemappingRange' }),
)

export type TonemappingRange = v.InferOutput<typeof TonemappingRangeSchema>

export const HlsAudioSeekStrategySchema = v.pipe(
  v.pipe(
    v.picklist(['TrimCopiedAudio', 'TranscodeAudio']),
    v.description(
      'An enum representing the options to seek the input audio stream when\ntranscoding HLS segments.',
    ),
  ),
  v.metadata({ ref: 'HlsAudioSeekStrategy' }),
)

export type HlsAudioSeekStrategy = v.InferOutput<typeof HlsAudioSeekStrategySchema>

export const EncodingOptionsSchema = v.pipe(
  v.pipe(
    v.strictObject({
      EncodingThreadCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the thread count used for encoding.'),
        ),
      ),
      TranscodingTempPath: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the temporary transcoding path.'),
        ),
      ),
      FallbackFontPath: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the path to the fallback font.'),
        ),
      ),
      EnableFallbackFont: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether to use the fallback font.'),
        ),
      ),
      EnableAudioVbr: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether audio VBR is enabled.'),
        ),
      ),
      DownMixAudioBoost: v.optional(
        v.pipe(
          v.number(),
          v.description('Gets or sets the audio boost applied when downmixing audio.'),
        ),
      ),
      DownMixStereoAlgorithm: v.optional(
        v.pipe(
          DownMixStereoAlgorithmsSchema,
          v.description('Gets or sets the algorithm used for downmixing audio to stereo.'),
        ),
      ),
      MaxMuxingQueueSize: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the maximum size of the muxing queue.'),
        ),
      ),
      EnableThrottling: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether throttling is enabled.'),
        ),
      ),
      ThrottleDelaySeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the delay after which throttling happens.'),
        ),
      ),
      EnableSegmentDeletion: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether segment deletion is enabled.'),
        ),
      ),
      SegmentKeepSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Gets or sets seconds for which segments should be kept before being deleted.',
          ),
        ),
      ),
      HardwareAccelerationType: v.optional(
        v.pipe(
          HardwareAccelerationTypeSchema,
          v.description('Gets or sets the hardware acceleration type.'),
        ),
      ),
      EncoderAppPath: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the FFmpeg path as set by the user via the UI.'),
        ),
      ),
      EncoderAppPathDisplay: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets or sets the current FFmpeg path being used by the system and displayed on the transcode page.',
          ),
        ),
      ),
      VaapiDevice: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the VA-API device.')),
      ),
      QsvDevice: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the QSV device.')),
      ),
      EnableTonemapping: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether tonemapping is enabled.'),
        ),
      ),
      EnableVppTonemapping: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether VPP tonemapping is enabled.'),
        ),
      ),
      EnableVideoToolboxTonemapping: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether videotoolbox tonemapping is enabled.',
          ),
        ),
      ),
      TonemappingAlgorithm: v.optional(
        v.pipe(
          TonemappingAlgorithmSchema,
          v.description('Gets or sets the tone-mapping algorithm.'),
        ),
      ),
      TonemappingMode: v.optional(
        v.pipe(TonemappingModeSchema, v.description('Gets or sets the tone-mapping mode.')),
      ),
      TonemappingRange: v.optional(
        v.pipe(TonemappingRangeSchema, v.description('Gets or sets the tone-mapping range.')),
      ),
      TonemappingDesat: v.optional(
        v.pipe(v.number(), v.description('Gets or sets the tone-mapping desaturation.')),
      ),
      TonemappingPeak: v.optional(
        v.pipe(v.number(), v.description('Gets or sets the tone-mapping peak.')),
      ),
      TonemappingParam: v.optional(
        v.pipe(v.number(), v.description('Gets or sets the tone-mapping parameters.')),
      ),
      VppTonemappingBrightness: v.optional(
        v.pipe(v.number(), v.description('Gets or sets the VPP tone-mapping brightness.')),
      ),
      VppTonemappingContrast: v.optional(
        v.pipe(v.number(), v.description('Gets or sets the VPP tone-mapping contrast.')),
      ),
      H264Crf: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the H264 CRF.'),
        ),
      ),
      H265Crf: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the H265 CRF.'),
        ),
      ),
      EncoderPreset: v.optional(
        v.pipe(EncoderPresetSchema, v.description('Gets or sets the encoder preset.')),
      ),
      DeinterlaceDoubleRate: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the framerate is doubled when deinterlacing.',
          ),
        ),
      ),
      DeinterlaceMethod: v.optional(
        v.pipe(DeinterlaceMethodSchema, v.description('Gets or sets the deinterlace method.')),
      ),
      EnableDecodingColorDepth10Hevc: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether 10bit HEVC decoding is enabled.'),
        ),
      ),
      EnableDecodingColorDepth10Vp9: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether 10bit VP9 decoding is enabled.'),
        ),
      ),
      EnableDecodingColorDepth10HevcRext: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether 8/10bit HEVC RExt decoding is enabled.',
          ),
        ),
      ),
      EnableDecodingColorDepth12HevcRext: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether 12bit HEVC RExt decoding is enabled.',
          ),
        ),
      ),
      EnableEnhancedNvdecDecoder: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether the enhanced NVDEC is enabled.'),
        ),
      ),
      PreferSystemNativeHwDecoder: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the system native hardware decoder should be used.',
          ),
        ),
      ),
      EnableIntelLowPowerH264HwEncoder: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the Intel H264 low-power hardware encoder should be used.',
          ),
        ),
      ),
      EnableIntelLowPowerHevcHwEncoder: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the Intel HEVC low-power hardware encoder should be used.',
          ),
        ),
      ),
      EnableHardwareEncoding: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether hardware encoding is enabled.'),
        ),
      ),
      AllowHevcEncoding: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether HEVC encoding is enabled.'),
        ),
      ),
      AllowAv1Encoding: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether AV1 encoding is enabled.'),
        ),
      ),
      EnableSubtitleExtraction: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether subtitle extraction is enabled.'),
        ),
      ),
      SubtitleExtractionTimeoutMinutes: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the timeout for subtitle extraction in minutes.'),
        ),
      ),
      HardwareDecodingCodecs: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the codecs hardware encoding is used for.'),
        ),
      ),
      AllowOnDemandMetadataBasedKeyframeExtractionForExtensions: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            'Gets or sets the file extensions on-demand metadata based keyframe extraction is enabled for.',
          ),
        ),
      ),
      HlsAudioSeekStrategy: v.pipe(
        v.optional(HlsAudioSeekStrategySchema, 'TrimCopiedAudio'),
        v.description('Gets or sets the method used for audio seeking in HLS.'),
      ),
    }),
    v.description('Class EncodingOptions.'),
  ),
  v.metadata({ ref: 'EncodingOptions' }),
)

export type EncodingOptions = v.InferOutput<typeof EncodingOptionsSchema>

export const EndPointInfoSchema = v.pipe(
  v.partial(v.strictObject({ IsLocal: v.boolean(), IsInNetwork: v.boolean() })),
  v.metadata({ ref: 'EndPointInfo' }),
)

export type EndPointInfo = v.InferOutput<typeof EndPointInfoSchema>

export const ExternalIdMediaTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The specific media type of an MediaBrowser.Model.Providers.ExternalIdInfo.'),
  ),
  v.metadata({ ref: 'ExternalIdMediaType' }),
)

export type ExternalIdMediaType = v.InferOutput<typeof ExternalIdMediaTypeSchema>

export const ExternalIdInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(
          v.string(),
          v.description(
            'Gets or sets the display name of the external id provider (IE: IMDB, MusicBrainz, etc).',
          ),
        ),
        Key: v.pipe(
          v.string(),
          v.description(
            'Gets or sets the unique key for this id. This key should be unique across all providers.',
          ),
        ),
        Type: v.pipe(
          v.nullable(ExternalIdMediaTypeSchema),
          v.description(
            'Gets or sets the specific media type for this id. This is used to distinguish between the different\nexternal id types for providers with multiple ids.\nA null value indicates there is no specific media type associated with the external id, or this is the\ndefault id for the external provider so there is no need to specify a type.',
          ),
        ),
      }),
    ),
    v.description('Represents the external id information for serialization to the client.'),
  ),
  v.metadata({ ref: 'ExternalIdInfo' }),
)

export type ExternalIdInfo = v.InferOutput<typeof ExternalIdInfoSchema>

export const FileSystemEntryTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['File', 'Directory', 'NetworkComputer', 'NetworkShare']),
    v.description('Enum FileSystemEntryType.'),
  ),
  v.metadata({ ref: 'FileSystemEntryType' }),
)

export type FileSystemEntryType = v.InferOutput<typeof FileSystemEntryTypeSchema>

export const FileSystemEntryInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.string(), v.description('Gets the name.')),
        Path: v.pipe(v.string(), v.description('Gets the path.')),
        Type: v.pipe(FileSystemEntryTypeSchema, v.description('Gets the type.')),
      }),
    ),
    v.description('Class FileSystemEntryInfo.'),
  ),
  v.metadata({ ref: 'FileSystemEntryInfo' }),
)

export type FileSystemEntryInfo = v.InferOutput<typeof FileSystemEntryInfoSchema>

export const FolderStorageDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Path: v.pipe(v.string(), v.description('Gets the path of the folder in question.')),
      FreeSpace: v.optional(
        v.pipe(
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
          v.description(
            'Gets the free space of the underlying storage device of the Jellyfin.Api.Models.SystemInfoDtos.FolderStorageDto.Path.',
          ),
        ),
      ),
      UsedSpace: v.optional(
        v.pipe(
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
          v.description(
            'Gets the used space of the underlying storage device of the Jellyfin.Api.Models.SystemInfoDtos.FolderStorageDto.Path.',
          ),
        ),
      ),
      StorageType: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets the kind of storage device of the Jellyfin.Api.Models.SystemInfoDtos.FolderStorageDto.Path.',
          ),
        ),
      ),
      DeviceId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets the Device Identifier.')),
      ),
    }),
    v.description('Contains information about a specific folder.'),
  ),
  v.metadata({ ref: 'FolderStorageDto' }),
)

export type FolderStorageDto = v.InferOutput<typeof FolderStorageDtoSchema>

export const FontFileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        Size: v.pipe(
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
          v.description('Gets or sets the size.'),
        ),
        DateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the date created.'),
        ),
        DateModified: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the date modified.'),
        ),
      }),
    ),
    v.description('Class FontFile.'),
  ),
  v.metadata({ ref: 'FontFile' }),
)

export type FontFile = v.InferOutput<typeof FontFileSchema>

export const ForceKeepAliveMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the data.'),
        ),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'ForceKeepAlive'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description(
      'Force keep alive websocket messages. The data is the timeout in seconds after which the\nserver considers the connection lost; clients are expected to answer with a KeepAlive\nmessage and to keep sending one at least every half of that timeout.',
    ),
  ),
  v.metadata({ ref: 'ForceKeepAliveMessage' }),
)

export type ForceKeepAliveMessage = v.InferOutput<typeof ForceKeepAliveMessageSchema>

export const ForgotPasswordActionSchema = v.pipe(
  v.picklist(['ContactAdmin', 'PinCode', 'InNetworkRequired']),
  v.metadata({ ref: 'ForgotPasswordAction' }),
)

export type ForgotPasswordAction = v.InferOutput<typeof ForgotPasswordActionSchema>

export const ForgotPasswordDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      EnteredUsername: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Gets or sets the entered username to have its password reset.'),
      ),
    }),
    v.description('Forgot Password request body DTO.'),
  ),
  v.metadata({ ref: 'ForgotPasswordDto' }),
)

export type ForgotPasswordDto = v.InferOutput<typeof ForgotPasswordDtoSchema>

export const ForgotPasswordPinDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Pin: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Gets or sets the entered pin to have the password reset.'),
      ),
    }),
    v.description('Forgot Password Pin enter request body DTO.'),
  ),
  v.metadata({ ref: 'ForgotPasswordPinDto' }),
)

export type ForgotPasswordPinDto = v.InferOutput<typeof ForgotPasswordPinDtoSchema>

export const ForgotPasswordResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      Action: v.pipe(ForgotPasswordActionSchema, v.description('Gets or sets the action.')),
      PinFile: v.pipe(v.nullable(v.string()), v.description('Gets or sets the pin file.')),
      PinExpirationDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Gets or sets the pin expiration date.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ForgotPasswordResult' }),
)

export type ForgotPasswordResult = v.InferOutput<typeof ForgotPasswordResultSchema>

export const GeneralCommandSchema = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.pipe(
        GeneralCommandTypeSchema,
        v.description('This exists simply to identify a set of known commands.'),
      ),
      ControllingUserId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      Arguments: v.record(v.string(), v.string()),
    }),
  ),
  v.metadata({ ref: 'GeneralCommand' }),
)

export type GeneralCommand = v.InferOutput<typeof GeneralCommandSchema>

export const GeneralCommandMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(v.nullable(GeneralCommandSchema), v.description('Gets or sets the data.')),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'GeneralCommand'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('General command websocket message.'),
  ),
  v.metadata({ ref: 'GeneralCommandMessage' }),
)

export type GeneralCommandMessage = v.InferOutput<typeof GeneralCommandMessageSchema>

export const ItemSortBySchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('These represent sort orders.'),
  ),
  v.metadata({ ref: 'ItemSortBy' }),
)

export type ItemSortBy = v.InferOutput<typeof ItemSortBySchema>

export const ItemFieldsSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Used to control the data that gets attached to DtoBaseItems.'),
  ),
  v.metadata({ ref: 'ItemFields' }),
)

export type ItemFields = v.InferOutput<typeof ItemFieldsSchema>

export const GetProgramsDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      ChannelIds: v.optional(
        v.pipe(
          v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
          v.description('Gets or sets the channels to return guide information for.'),
        ),
      ),
      UserId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets optional. Filter by user id.'),
        ),
      ),
      MinStartDate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the minimum premiere start date.'),
        ),
      ),
      HasAired: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets filter by programs that have completed airing, or not.'),
        ),
      ),
      IsAiring: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets filter by programs that are currently airing, or not.'),
        ),
      ),
      MaxStartDate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the maximum premiere start date.'),
        ),
      ),
      MinEndDate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the minimum premiere end date.'),
        ),
      ),
      MaxEndDate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the maximum premiere end date.'),
        ),
      ),
      IsMovie: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('Gets or sets filter for movies.')),
      ),
      IsSeries: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('Gets or sets filter for series.')),
      ),
      IsNews: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('Gets or sets filter for news.')),
      ),
      IsKids: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('Gets or sets filter for kids.')),
      ),
      IsSports: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('Gets or sets filter for sports.')),
      ),
      StartIndex: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description(
            'Gets or sets the record index to start at. All items with a lower index will be dropped from the results.',
          ),
        ),
      ),
      Limit: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the maximum number of records to return.'),
        ),
      ),
      SortBy: v.optional(
        v.pipe(
          v.nullable(v.array(ItemSortBySchema)),
          v.description(
            'Gets or sets specify one or more sort orders, comma delimited. Options: Name, StartDate.',
          ),
        ),
      ),
      SortOrder: v.optional(
        v.pipe(v.nullable(v.array(SortOrderSchema)), v.description('Gets or sets sort order.')),
      ),
      Genres: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the genres to return guide information for.'),
        ),
      ),
      GenreIds: v.optional(
        v.pipe(
          v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
          v.description('Gets or sets the genre ids to return guide information for.'),
        ),
      ),
      EnableImages: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets include image information in output.'),
        ),
      ),
      EnableTotalRecordCount: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Gets or sets a value indicating whether retrieve total record count.'),
      ),
      ImageTypeLimit: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the max number of images to return, per image type.'),
        ),
      ),
      EnableImageTypes: v.optional(
        v.pipe(
          v.nullable(v.array(ImageTypeSchema)),
          v.description('Gets or sets the image types to include in the output.'),
        ),
      ),
      EnableUserData: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('Gets or sets include user data.')),
      ),
      SeriesTimerId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets filter by series timer id.')),
      ),
      LibrarySeriesId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets filter by library series id.'),
        ),
      ),
      Fields: v.optional(
        v.pipe(
          v.nullable(v.array(ItemFieldsSchema)),
          v.description(
            'Gets or sets specify additional fields of information to return in the output.',
          ),
        ),
      ),
    }),
    v.description('Get programs dto.'),
  ),
  v.metadata({ ref: 'GetProgramsDto' }),
)

export type GetProgramsDto = v.InferOutput<typeof GetProgramsDtoSchema>

export const GroupStateTypeSchema = v.pipe(
  v.pipe(v.picklist(['Idle', 'Waiting', 'Paused', 'Playing']), v.description('Enum GroupState.')),
  v.metadata({ ref: 'GroupStateType' }),
)

export type GroupStateType = v.InferOutput<typeof GroupStateTypeSchema>

export const GroupInfoDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        GroupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets the group identifier.'),
        ),
        GroupName: v.pipe(v.string(), v.description('Gets the group name.')),
        State: v.pipe(GroupStateTypeSchema, v.description('Gets the group state.')),
        Participants: v.pipe(v.array(v.string()), v.description('Gets the participants.')),
        LastUpdatedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets the date when this DTO has been created.'),
        ),
      }),
    ),
    v.description('Class GroupInfoDto.'),
  ),
  v.metadata({ ref: 'GroupInfoDto' }),
)

export type GroupInfoDto = v.InferOutput<typeof GroupInfoDtoSchema>

export const GroupQueueModeSchema = v.pipe(
  v.pipe(v.picklist(['Queue', 'QueueNext']), v.description('Enum GroupQueueMode.')),
  v.metadata({ ref: 'GroupQueueMode' }),
)

export type GroupQueueMode = v.InferOutput<typeof GroupQueueModeSchema>

export const GroupRepeatModeSchema = v.pipe(
  v.pipe(
    v.picklist(['RepeatOne', 'RepeatAll', 'RepeatNone']),
    v.description('Enum GroupRepeatMode.'),
  ),
  v.metadata({ ref: 'GroupRepeatMode' }),
)

export type GroupRepeatMode = v.InferOutput<typeof GroupRepeatModeSchema>

export const GroupShuffleModeSchema = v.pipe(
  v.pipe(v.picklist(['Sorted', 'Shuffle']), v.description('Enum GroupShuffleMode.')),
  v.metadata({ ref: 'GroupShuffleMode' }),
)

export type GroupShuffleMode = v.InferOutput<typeof GroupShuffleModeSchema>

export const PlaybackRequestTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Enum PlaybackRequestType.'),
  ),
  v.metadata({ ref: 'PlaybackRequestType' }),
)

export type PlaybackRequestType = v.InferOutput<typeof PlaybackRequestTypeSchema>

export const GroupStateUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        State: v.pipe(GroupStateTypeSchema, v.description('Gets the state of the group.')),
        Reason: v.pipe(
          PlaybackRequestTypeSchema,
          v.description('Gets the reason of the state change.'),
        ),
      }),
    ),
    v.description('Class GroupStateUpdate.'),
  ),
  v.metadata({ ref: 'GroupStateUpdate' }),
)

export type GroupStateUpdate = v.InferOutput<typeof GroupStateUpdateSchema>

export const GroupUpdateTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'UserJoined',
      'UserLeft',
      'GroupJoined',
      'GroupLeft',
      'StateUpdate',
      'PlayQueue',
      'NotInGroup',
      'GroupDoesNotExist',
      'LibraryAccessDenied',
    ]),
    v.description('Enum GroupUpdateType.'),
  ),
  v.metadata({ ref: 'GroupUpdateType' }),
)

export type GroupUpdateType = v.InferOutput<typeof GroupUpdateTypeSchema>

export const SyncPlayGroupDoesNotExistUpdateSchema = v.pipe(
  v.strictObject({
    GroupId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets the group identifier.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    Data: v.optional(
      v.pipe(v.string(), v.description('Gets the update data.'), v.metadata({ readOnly: true })),
    ),
    Type: v.pipe(
      v.optional(GroupUpdateTypeSchema, 'GroupDoesNotExist'),
      v.description('Enum GroupUpdateType.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'SyncPlayGroupDoesNotExistUpdate' }),
)

export type SyncPlayGroupDoesNotExistUpdate = v.InferOutput<
  typeof SyncPlayGroupDoesNotExistUpdateSchema
>

export const SyncPlayGroupJoinedUpdateSchema = v.pipe(
  v.strictObject({
    GroupId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets the group identifier.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    Data: v.optional(
      v.pipe(
        GroupInfoDtoSchema,
        v.description('Gets the update data.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    Type: v.pipe(
      v.optional(GroupUpdateTypeSchema, 'GroupJoined'),
      v.description('Enum GroupUpdateType.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'SyncPlayGroupJoinedUpdate' }),
)

export type SyncPlayGroupJoinedUpdate = v.InferOutput<typeof SyncPlayGroupJoinedUpdateSchema>

export const SyncPlayGroupLeftUpdateSchema = v.pipe(
  v.strictObject({
    GroupId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets the group identifier.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    Data: v.optional(
      v.pipe(v.string(), v.description('Gets the update data.'), v.metadata({ readOnly: true })),
    ),
    Type: v.pipe(
      v.optional(GroupUpdateTypeSchema, 'GroupLeft'),
      v.description('Enum GroupUpdateType.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'SyncPlayGroupLeftUpdate' }),
)

export type SyncPlayGroupLeftUpdate = v.InferOutput<typeof SyncPlayGroupLeftUpdateSchema>

export const SyncPlayLibraryAccessDeniedUpdateSchema = v.pipe(
  v.strictObject({
    GroupId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets the group identifier.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    Data: v.optional(
      v.pipe(v.string(), v.description('Gets the update data.'), v.metadata({ readOnly: true })),
    ),
    Type: v.pipe(
      v.optional(GroupUpdateTypeSchema, 'LibraryAccessDenied'),
      v.description('Enum GroupUpdateType.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'SyncPlayLibraryAccessDeniedUpdate' }),
)

export type SyncPlayLibraryAccessDeniedUpdate = v.InferOutput<
  typeof SyncPlayLibraryAccessDeniedUpdateSchema
>

export const SyncPlayNotInGroupUpdateSchema = v.pipe(
  v.strictObject({
    GroupId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets the group identifier.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    Data: v.optional(
      v.pipe(v.string(), v.description('Gets the update data.'), v.metadata({ readOnly: true })),
    ),
    Type: v.pipe(
      v.optional(GroupUpdateTypeSchema, 'NotInGroup'),
      v.description('Enum GroupUpdateType.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'SyncPlayNotInGroupUpdate' }),
)

export type SyncPlayNotInGroupUpdate = v.InferOutput<typeof SyncPlayNotInGroupUpdateSchema>

export const PlayQueueUpdateReasonSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Enum PlayQueueUpdateReason.'),
  ),
  v.metadata({ ref: 'PlayQueueUpdateReason' }),
)

export type PlayQueueUpdateReason = v.InferOutput<typeof PlayQueueUpdateReasonSchema>

export const SyncPlayQueueItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        ItemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets the item identifier.'),
        ),
        PlaylistItemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets the playlist identifier of the item.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Class QueueItem.'),
  ),
  v.metadata({ ref: 'SyncPlayQueueItem' }),
)

export type SyncPlayQueueItem = v.InferOutput<typeof SyncPlayQueueItemSchema>

export const PlayQueueUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Reason: v.pipe(
          PlayQueueUpdateReasonSchema,
          v.description('Gets the request type that originated this update.'),
        ),
        LastUpdate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets the UTC time of the last change to the playing queue.'),
        ),
        Playlist: v.pipe(v.array(SyncPlayQueueItemSchema), v.description('Gets the playlist.')),
        PlayingItemIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets the playing item index in the playlist.'),
        ),
        StartPositionTicks: v.pipe(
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
          v.description('Gets the start position ticks.'),
        ),
        IsPlaying: v.pipe(
          v.boolean(),
          v.description('Gets a value indicating whether the current item is playing.'),
        ),
        ShuffleMode: v.pipe(GroupShuffleModeSchema, v.description('Gets the shuffle mode.')),
        RepeatMode: v.pipe(GroupRepeatModeSchema, v.description('Gets the repeat mode.')),
      }),
    ),
    v.description('Class PlayQueueUpdate.'),
  ),
  v.metadata({ ref: 'PlayQueueUpdate' }),
)

export type PlayQueueUpdate = v.InferOutput<typeof PlayQueueUpdateSchema>

export const SyncPlayPlayQueueUpdateSchema = v.pipe(
  v.strictObject({
    GroupId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets the group identifier.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    Data: v.optional(
      v.pipe(
        PlayQueueUpdateSchema,
        v.description('Gets the update data.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    Type: v.pipe(
      v.optional(GroupUpdateTypeSchema, 'PlayQueue'),
      v.description('Enum GroupUpdateType.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'SyncPlayPlayQueueUpdate' }),
)

export type SyncPlayPlayQueueUpdate = v.InferOutput<typeof SyncPlayPlayQueueUpdateSchema>

export const SyncPlayStateUpdateSchema = v.pipe(
  v.strictObject({
    GroupId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets the group identifier.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    Data: v.optional(
      v.pipe(
        GroupStateUpdateSchema,
        v.description('Gets the update data.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    Type: v.pipe(
      v.optional(GroupUpdateTypeSchema, 'StateUpdate'),
      v.description('Enum GroupUpdateType.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'SyncPlayStateUpdate' }),
)

export type SyncPlayStateUpdate = v.InferOutput<typeof SyncPlayStateUpdateSchema>

export const SyncPlayUserJoinedUpdateSchema = v.pipe(
  v.strictObject({
    GroupId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets the group identifier.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    Data: v.optional(
      v.pipe(v.string(), v.description('Gets the update data.'), v.metadata({ readOnly: true })),
    ),
    Type: v.pipe(
      v.optional(GroupUpdateTypeSchema, 'UserJoined'),
      v.description('Enum GroupUpdateType.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'SyncPlayUserJoinedUpdate' }),
)

export type SyncPlayUserJoinedUpdate = v.InferOutput<typeof SyncPlayUserJoinedUpdateSchema>

export const SyncPlayUserLeftUpdateSchema = v.pipe(
  v.strictObject({
    GroupId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets the group identifier.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    Data: v.optional(
      v.pipe(v.string(), v.description('Gets the update data.'), v.metadata({ readOnly: true })),
    ),
    Type: v.pipe(
      v.optional(GroupUpdateTypeSchema, 'UserLeft'),
      v.description('Enum GroupUpdateType.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'SyncPlayUserLeftUpdate' }),
)

export type SyncPlayUserLeftUpdate = v.InferOutput<typeof SyncPlayUserLeftUpdateSchema>

export const GroupUpdateSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        SyncPlayGroupDoesNotExistUpdateSchema,
        v.object({ Type: v.literal('GroupDoesNotExist') }),
      ]),
      v.intersect([SyncPlayGroupJoinedUpdateSchema, v.object({ Type: v.literal('GroupJoined') })]),
      v.intersect([SyncPlayGroupLeftUpdateSchema, v.object({ Type: v.literal('GroupLeft') })]),
      v.intersect([
        SyncPlayLibraryAccessDeniedUpdateSchema,
        v.object({ Type: v.literal('LibraryAccessDenied') }),
      ]),
      v.intersect([SyncPlayNotInGroupUpdateSchema, v.object({ Type: v.literal('NotInGroup') })]),
      v.intersect([SyncPlayPlayQueueUpdateSchema, v.object({ Type: v.literal('PlayQueue') })]),
      v.intersect([SyncPlayStateUpdateSchema, v.object({ Type: v.literal('StateUpdate') })]),
      v.intersect([SyncPlayUserJoinedUpdateSchema, v.object({ Type: v.literal('UserJoined') })]),
      v.intersect([SyncPlayUserLeftUpdateSchema, v.object({ Type: v.literal('UserLeft') })]),
    ]),
    v.description('Represents the list of possible group update types'),
  ),
  v.metadata({ ref: 'GroupUpdate' }),
)

export type GroupUpdate = v.InferOutput<typeof GroupUpdateSchema>

export const GuideInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      StartDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets or sets the start date.'),
      ),
      EndDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets or sets the end date.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GuideInfo' }),
)

export type GuideInfo = v.InferOutput<typeof GuideInfoSchema>

export const IPluginSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(
          v.nullable(v.string()),
          v.description('Gets the name of the plugin.'),
          v.metadata({ readOnly: true }),
        ),
        Description: v.pipe(
          v.nullable(v.string()),
          v.description('Gets the Description.'),
          v.metadata({ readOnly: true }),
        ),
        Id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets the unique id.'),
          v.metadata({ readOnly: true }),
        ),
        Version: v.pipe(
          v.nullable(v.string()),
          v.description('Gets the plugin version.'),
          v.metadata({ readOnly: true }),
        ),
        AssemblyFilePath: v.pipe(
          v.nullable(v.string()),
          v.description('Gets the path to the assembly file.'),
          v.metadata({ readOnly: true }),
        ),
        CanUninstall: v.pipe(
          v.boolean(),
          v.description('Gets a value indicating whether the plugin can be uninstalled.'),
          v.metadata({ readOnly: true }),
        ),
        DataFolderPath: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets the full path to the data folder, where the plugin can store any miscellaneous files needed.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Defines the MediaBrowser.Common.Plugins.IPlugin.'),
  ),
  v.metadata({ ref: 'IPlugin' }),
)

export type IPlugin = v.InferOutput<typeof IPluginSchema>

export const IgnoreWaitRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        IgnoreWait: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether the client should be ignored.'),
        ),
      }),
    ),
    v.description('Class IgnoreWaitRequestDto.'),
  ),
  v.metadata({ ref: 'IgnoreWaitRequestDto' }),
)

export type IgnoreWaitRequestDto = v.InferOutput<typeof IgnoreWaitRequestDtoSchema>

export const ImageFormatSchema = v.pipe(
  v.pipe(
    v.picklist(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp', 'Svg']),
    v.description('Enum ImageOutputFormat.'),
  ),
  v.metadata({ ref: 'ImageFormat' }),
)

export type ImageFormat = v.InferOutput<typeof ImageFormatSchema>

export const ImageInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        ImageType: v.pipe(ImageTypeSchema, v.description('Gets or sets the type of the image.')),
        ImageIndex: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the index of the image.'),
        ),
        ImageTag: v.pipe(v.nullable(v.string()), v.description('Gets or sets the image tag.')),
        Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
        BlurHash: v.pipe(v.nullable(v.string()), v.description('Gets or sets the blurhash.')),
        Height: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the height.'),
        ),
        Width: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the width.'),
        ),
        Size: v.pipe(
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
          v.description('Gets or sets the size.'),
        ),
      }),
    ),
    v.description('Class ImageInfo.'),
  ),
  v.metadata({ ref: 'ImageInfo' }),
)

export type ImageInfo = v.InferOutput<typeof ImageInfoSchema>

export const ImageProviderInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.string(), v.description('Gets the name.')),
        SupportedImages: v.pipe(
          v.array(ImageTypeSchema),
          v.description('Gets the supported image types.'),
        ),
      }),
    ),
    v.description('Class ImageProviderInfo.'),
  ),
  v.metadata({ ref: 'ImageProviderInfo' }),
)

export type ImageProviderInfo = v.InferOutput<typeof ImageProviderInfoSchema>

export const ImageResolutionSchema = v.pipe(
  v.pipe(
    v.picklist(['MatchSource', 'P144', 'P240', 'P360', 'P480', 'P720', 'P1080', 'P1440', 'P2160']),
    v.description('Enum ImageResolution.'),
  ),
  v.metadata({ ref: 'ImageResolution' }),
)

export type ImageResolution = v.InferOutput<typeof ImageResolutionSchema>

export const ImageSavingConventionSchema = v.pipe(
  v.pipe(
    v.picklist(['Legacy', 'Compatible']),
    v.description('The convention used for naming saved images.'),
  ),
  v.metadata({ ref: 'ImageSavingConvention' }),
)

export type ImageSavingConvention = v.InferOutput<typeof ImageSavingConventionSchema>

export const InboundKeepAliveMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'KeepAlive'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Keep alive websocket messages.'),
  ),
  v.metadata({ ref: 'InboundKeepAliveMessage' }),
)

export type InboundKeepAliveMessage = v.InferOutput<typeof InboundKeepAliveMessageSchema>

export const ScheduledTasksInfoStartMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the data.'))),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'ScheduledTasksInfoStart'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description(
      'Scheduled tasks info start message.\nData is the timing data encoded as "$initialDelay,$interval" in ms.',
    ),
  ),
  v.metadata({ ref: 'ScheduledTasksInfoStartMessage' }),
)

export type ScheduledTasksInfoStartMessage = v.InferOutput<
  typeof ScheduledTasksInfoStartMessageSchema
>

export const ScheduledTasksInfoStopMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'ScheduledTasksInfoStop'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Scheduled tasks info stop message.'),
  ),
  v.metadata({ ref: 'ScheduledTasksInfoStopMessage' }),
)

export type ScheduledTasksInfoStopMessage = v.InferOutput<
  typeof ScheduledTasksInfoStopMessageSchema
>

export const SessionsStartMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the data.'))),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'SessionsStart'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description(
      'Sessions start message.\nData is the timing data encoded as "$initialDelay,$interval" in ms.',
    ),
  ),
  v.metadata({ ref: 'SessionsStartMessage' }),
)

export type SessionsStartMessage = v.InferOutput<typeof SessionsStartMessageSchema>

export const SessionsStopMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'SessionsStop'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Sessions stop message.'),
  ),
  v.metadata({ ref: 'SessionsStopMessage' }),
)

export type SessionsStopMessage = v.InferOutput<typeof SessionsStopMessageSchema>

export const InboundWebSocketMessageSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        ActivityLogEntryStartMessageSchema,
        v.object({ MessageType: v.literal('ActivityLogEntryStart') }),
      ]),
      v.intersect([
        ActivityLogEntryStopMessageSchema,
        v.object({ MessageType: v.literal('ActivityLogEntryStop') }),
      ]),
      v.intersect([
        InboundKeepAliveMessageSchema,
        v.object({ MessageType: v.literal('KeepAlive') }),
      ]),
      v.intersect([
        ScheduledTasksInfoStartMessageSchema,
        v.object({ MessageType: v.literal('ScheduledTasksInfoStart') }),
      ]),
      v.intersect([
        ScheduledTasksInfoStopMessageSchema,
        v.object({ MessageType: v.literal('ScheduledTasksInfoStop') }),
      ]),
      v.intersect([
        SessionsStartMessageSchema,
        v.object({ MessageType: v.literal('SessionsStart') }),
      ]),
      v.intersect([
        SessionsStopMessageSchema,
        v.object({ MessageType: v.literal('SessionsStop') }),
      ]),
    ]),
    v.description('Represents the list of possible inbound websocket types'),
  ),
  v.metadata({ ref: 'InboundWebSocketMessage' }),
)

export type InboundWebSocketMessage = v.InferOutput<typeof InboundWebSocketMessageSchema>

export const VersionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        version: v.pipe(v.string(), v.description('Gets or sets the version.')),
        VersionNumber: v.pipe(
          v.string(),
          v.description('Gets the version as a System.Version.'),
          v.metadata({ readOnly: true }),
        ),
        changelog: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the changelog for this version.'),
        ),
        targetAbi: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the ABI that this version was built against.'),
        ),
        sourceUrl: v.pipe(v.nullable(v.string()), v.description('Gets or sets the source URL.')),
        checksum: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets a checksum for the binary.'),
        ),
        timestamp: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets a timestamp of when the binary was built.'),
        ),
        repositoryName: v.pipe(v.string(), v.description('Gets or sets the repository name.')),
        repositoryUrl: v.pipe(v.string(), v.description('Gets or sets the repository url.')),
      }),
    ),
    v.description('Defines the MediaBrowser.Model.Updates.VersionInfo class.'),
  ),
  v.metadata({ ref: 'VersionInfo' }),
)

export type VersionInfo = v.InferOutput<typeof VersionInfoSchema>

export const PackageInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        name: v.pipe(v.string(), v.description('Gets or sets the name.')),
        description: v.pipe(
          v.string(),
          v.description(
            'Gets or sets a long description of the plugin containing features or helpful explanations.',
          ),
        ),
        overview: v.pipe(
          v.string(),
          v.description('Gets or sets a short overview of what the plugin does.'),
        ),
        owner: v.pipe(v.string(), v.description('Gets or sets the owner.')),
        category: v.pipe(v.string(), v.description('Gets or sets the category.')),
        guid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Gets or sets the guid of the assembly associated with this plugin.\nThis is used to identify the proper item for automatic updates.',
          ),
        ),
        versions: v.pipe(v.array(VersionInfoSchema), v.description('Gets or sets the versions.')),
        imageUrl: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the image url for the package.'),
        ),
      }),
    ),
    v.description('Class PackageInfo.'),
  ),
  v.metadata({ ref: 'PackageInfo' }),
)

export type PackageInfo = v.InferOutput<typeof PackageInfoSchema>

export const InstallationInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Guid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the Id.'),
        ),
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        Version: v.pipe(v.nullable(v.string()), v.description('Gets or sets the version.')),
        Changelog: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the changelog for this version.'),
        ),
        SourceUrl: v.pipe(v.nullable(v.string()), v.description('Gets or sets the source URL.')),
        Checksum: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets a checksum for the binary.'),
        ),
        PackageInfo: v.pipe(
          v.nullable(PackageInfoSchema),
          v.description('Gets or sets package information for the installation.'),
        ),
      }),
    ),
    v.description('Class InstallationInfo.'),
  ),
  v.metadata({ ref: 'InstallationInfo' }),
)

export type InstallationInfo = v.InferOutput<typeof InstallationInfoSchema>

export const ItemCountsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        MovieCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the movie count.'),
        ),
        SeriesCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the series count.'),
        ),
        EpisodeCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the episode count.'),
        ),
        ArtistCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the artist count.'),
        ),
        ProgramCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the program count.'),
        ),
        TrailerCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the trailer count.'),
        ),
        SongCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the song count.'),
        ),
        AlbumCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the album count.'),
        ),
        MusicVideoCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the music video count.'),
        ),
        BoxSetCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the box set count.'),
        ),
        BookCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the book count.'),
        ),
        ItemCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the item count.'),
        ),
      }),
    ),
    v.description('Class LibrarySummary.'),
  ),
  v.metadata({ ref: 'ItemCounts' }),
)

export type ItemCounts = v.InferOutput<typeof ItemCountsSchema>

export const ItemFilterSchema = v.pipe(
  v.pipe(
    v.picklist([
      'IsFolder',
      'IsNotFolder',
      'IsUnplayed',
      'IsPlayed',
      'IsFavorite',
      'IsResumable',
      'Likes',
      'Dislikes',
      'IsFavoriteOrLikes',
    ]),
    v.description('Enum ItemFilter.'),
  ),
  v.metadata({ ref: 'ItemFilter' }),
)

export type ItemFilter = v.InferOutput<typeof ItemFilterSchema>

export const JoinGroupRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        GroupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the group identifier.'),
        ),
      }),
    ),
    v.description('Class JoinGroupRequestDto.'),
  ),
  v.metadata({ ref: 'JoinGroupRequestDto' }),
)

export type JoinGroupRequestDto = v.InferOutput<typeof JoinGroupRequestDtoSchema>

export const KeepUntilSchema = v.pipe(
  v.picklist(['UntilDeleted', 'UntilSpaceNeeded', 'UntilWatched', 'UntilDate']),
  v.metadata({ ref: 'KeepUntil' }),
)

export type KeepUntil = v.InferOutput<typeof KeepUntilSchema>

export const LibraryUpdateInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        FoldersAddedTo: v.pipe(
          v.array(v.string()),
          v.description('Gets or sets the folders added to.'),
        ),
        FoldersRemovedFrom: v.pipe(
          v.array(v.string()),
          v.description('Gets or sets the folders removed from.'),
        ),
        ItemsAdded: v.pipe(v.array(v.string()), v.description('Gets or sets the items added.')),
        ItemsRemoved: v.pipe(v.array(v.string()), v.description('Gets or sets the items removed.')),
        ItemsUpdated: v.pipe(v.array(v.string()), v.description('Gets or sets the items updated.')),
        CollectionFolders: v.array(v.string()),
        IsEmpty: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      }),
    ),
    v.description('Class LibraryUpdateInfo.'),
  ),
  v.metadata({ ref: 'LibraryUpdateInfo' }),
)

export type LibraryUpdateInfo = v.InferOutput<typeof LibraryUpdateInfoSchema>

export const LibraryChangedMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(v.nullable(LibraryUpdateInfoSchema), v.description('Class LibraryUpdateInfo.')),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'LibraryChanged'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Library changed message.'),
  ),
  v.metadata({ ref: 'LibraryChangedMessage' }),
)

export type LibraryChangedMessage = v.InferOutput<typeof LibraryChangedMessageSchema>

export const LibraryOptionInfoDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets name.')),
        DefaultEnabled: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether default enabled.'),
        ),
      }),
    ),
    v.description('Library option info dto.'),
  ),
  v.metadata({ ref: 'LibraryOptionInfoDto' }),
)

export type LibraryOptionInfoDto = v.InferOutput<typeof LibraryOptionInfoDtoSchema>

export const LibraryTypeOptionsDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Type: v.pipe(v.nullable(v.string()), v.description('Gets or sets the type.')),
        MetadataFetchers: v.pipe(
          v.array(LibraryOptionInfoDtoSchema),
          v.description('Gets or sets the metadata fetchers.'),
        ),
        ImageFetchers: v.pipe(
          v.array(LibraryOptionInfoDtoSchema),
          v.description('Gets or sets the image fetchers.'),
        ),
        SimilarItemProviders: v.pipe(
          v.array(LibraryOptionInfoDtoSchema),
          v.description('Gets or sets the similar item providers.'),
        ),
        SupportedImageTypes: v.pipe(
          v.array(ImageTypeSchema),
          v.description('Gets or sets the supported image types.'),
        ),
        DefaultImageOptions: v.pipe(
          v.array(ImageOptionSchema),
          v.description('Gets or sets the default image options.'),
        ),
      }),
    ),
    v.description('Library type options dto.'),
  ),
  v.metadata({ ref: 'LibraryTypeOptionsDto' }),
)

export type LibraryTypeOptionsDto = v.InferOutput<typeof LibraryTypeOptionsDtoSchema>

export const LibraryOptionsResultDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        MetadataSavers: v.pipe(
          v.array(LibraryOptionInfoDtoSchema),
          v.description('Gets or sets the metadata savers.'),
        ),
        MetadataReaders: v.pipe(
          v.array(LibraryOptionInfoDtoSchema),
          v.description('Gets or sets the metadata readers.'),
        ),
        SubtitleFetchers: v.pipe(
          v.array(LibraryOptionInfoDtoSchema),
          v.description('Gets or sets the subtitle fetchers.'),
        ),
        LyricFetchers: v.pipe(
          v.array(LibraryOptionInfoDtoSchema),
          v.description('Gets or sets the list of lyric fetchers.'),
        ),
        MediaSegmentProviders: v.pipe(
          v.array(LibraryOptionInfoDtoSchema),
          v.description('Gets or sets the list of MediaSegment Providers.'),
        ),
        TypeOptions: v.pipe(
          v.array(LibraryTypeOptionsDtoSchema),
          v.description('Gets or sets the type options.'),
        ),
      }),
    ),
    v.description('Library options result dto.'),
  ),
  v.metadata({ ref: 'LibraryOptionsResultDto' }),
)

export type LibraryOptionsResultDto = v.InferOutput<typeof LibraryOptionsResultDtoSchema>

export const LibraryStorageDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets or sets the Library Id.'),
      ),
      Name: v.pipe(v.string(), v.description('Gets or sets the name of the library.')),
      Folders: v.pipe(
        v.array(FolderStorageDtoSchema),
        v.description('Gets or sets the storage informations about the folders used in a library.'),
      ),
    }),
    v.description('Contains informations about a libraries storage informations.'),
  ),
  v.metadata({ ref: 'LibraryStorageDto' }),
)

export type LibraryStorageDto = v.InferOutput<typeof LibraryStorageDtoSchema>

export const ListingsProviderInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Id: v.nullable(v.string()),
      Type: v.nullable(v.string()),
      Username: v.nullable(v.string()),
      Password: v.nullable(v.string()),
      ListingsId: v.nullable(v.string()),
      ZipCode: v.nullable(v.string()),
      Country: v.nullable(v.string()),
      Path: v.nullable(v.string()),
      EnabledTuners: v.nullable(v.array(v.string())),
      EnableAllTuners: v.boolean(),
      NewsCategories: v.nullable(v.array(v.string())),
      SportsCategories: v.nullable(v.array(v.string())),
      KidsCategories: v.nullable(v.array(v.string())),
      MovieCategories: v.nullable(v.array(v.string())),
      ChannelMappings: v.nullable(v.array(NameValuePairSchema)),
      MoviePrefix: v.nullable(v.string()),
      PreferredLanguage: v.nullable(v.string()),
      UserAgent: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ListingsProviderInfo' }),
)

export type ListingsProviderInfo = v.InferOutput<typeof ListingsProviderInfoSchema>

export const LiveStreamResponseSchema = v.pipe(
  v.partial(v.strictObject({ MediaSource: MediaSourceInfoSchema })),
  v.metadata({ ref: 'LiveStreamResponse' }),
)

export type LiveStreamResponse = v.InferOutput<typeof LiveStreamResponseSchema>

export const LiveTvServiceStatusSchema = v.pipe(
  v.pipe(v.picklist(['Ok', 'Unavailable']), v.description('The status of a live TV service.')),
  v.metadata({ ref: 'LiveTvServiceStatus' }),
)

export type LiveTvServiceStatus = v.InferOutput<typeof LiveTvServiceStatusSchema>

export const LiveTvServiceInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        HomePageUrl: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the home page URL.'),
        ),
        Status: v.pipe(LiveTvServiceStatusSchema, v.description('Gets or sets the status.')),
        StatusMessage: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the status message.'),
        ),
        Version: v.pipe(v.nullable(v.string()), v.description('Gets or sets the version.')),
        HasUpdateAvailable: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this instance has update available.',
          ),
        ),
        IsVisible: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is visible.'),
        ),
        Tuners: v.nullable(v.array(v.string())),
      }),
    ),
    v.description('Class ServiceInfo.'),
  ),
  v.metadata({ ref: 'LiveTvServiceInfo' }),
)

export type LiveTvServiceInfo = v.InferOutput<typeof LiveTvServiceInfoSchema>

export const LiveTvInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Services: v.pipe(
        v.array(LiveTvServiceInfoSchema),
        v.description('Gets or sets the services.'),
      ),
      IsEnabled: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether this instance is enabled.'),
      ),
      EnabledUsers: v.pipe(v.array(v.string()), v.description('Gets or sets the enabled users.')),
    }),
  ),
  v.metadata({ ref: 'LiveTvInfo' }),
)

export type LiveTvInfo = v.InferOutput<typeof LiveTvInfoSchema>

export const TunerHostInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Id: v.nullable(v.string()),
      Url: v.nullable(v.string()),
      Type: v.nullable(v.string()),
      DeviceId: v.nullable(v.string()),
      FriendlyName: v.nullable(v.string()),
      ImportFavoritesOnly: v.boolean(),
      AllowHWTranscoding: v.boolean(),
      AllowFmp4TranscodingContainer: v.boolean(),
      AllowStreamSharing: v.boolean(),
      FallbackMaxStreamingBitrate: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      EnableStreamLooping: v.boolean(),
      Source: v.nullable(v.string()),
      TunerCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      UserAgent: v.nullable(v.string()),
      IgnoreDts: v.boolean(),
      ReadAtNativeFramerate: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'TunerHostInfo' }),
)

export type TunerHostInfo = v.InferOutput<typeof TunerHostInfoSchema>

export const LiveTvOptionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      GuideDays: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      RecordingPath: v.nullable(v.string()),
      MovieRecordingPath: v.nullable(v.string()),
      SeriesRecordingPath: v.nullable(v.string()),
      EnableRecordingSubfolders: v.boolean(),
      EnableOriginalAudioWithEncodedRecordings: v.boolean(),
      TunerHosts: v.nullable(v.array(TunerHostInfoSchema)),
      ListingProviders: v.nullable(v.array(ListingsProviderInfoSchema)),
      PrePaddingSeconds: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PostPaddingSeconds: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      MediaLocationsCreated: v.nullable(v.array(v.string())),
      RecordingPostProcessor: v.nullable(v.string()),
      RecordingPostProcessorArguments: v.nullable(v.string()),
      SaveRecordingNFO: v.boolean(),
      SaveRecordingImages: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'LiveTvOptions' }),
)

export type LiveTvOptions = v.InferOutput<typeof LiveTvOptionsSchema>

export const LocalizationOptionSchema = v.pipe(
  v.partial(v.strictObject({ Name: v.nullable(v.string()), Value: v.nullable(v.string()) })),
  v.metadata({ ref: 'LocalizationOption' }),
)

export type LocalizationOption = v.InferOutput<typeof LocalizationOptionSchema>

export const LogFileSchema = v.pipe(
  v.strictObject({
    DateCreated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets or sets the date created.'),
      ),
    ),
    DateModified: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets or sets the date modified.'),
      ),
    ),
    Size: v.optional(
      v.pipe(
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
        v.description('Gets or sets the size.'),
      ),
    ),
    Name: v.pipe(v.string(), v.description('Gets or sets the name.')),
  }),
  v.metadata({ ref: 'LogFile' }),
)

export type LogFile = v.InferOutput<typeof LogFileSchema>

export const LyricMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Artist: v.pipe(v.nullable(v.string()), v.description('Gets or sets the song artist.')),
        Album: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the album this song is on.'),
        ),
        Title: v.pipe(v.nullable(v.string()), v.description('Gets or sets the title of the song.')),
        Author: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the author of the lyric data.'),
        ),
        Length: v.pipe(
          v.nullable(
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
          v.description('Gets or sets the length of the song in ticks.'),
        ),
        By: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets who the LRC file was created by.'),
        ),
        Offset: v.pipe(
          v.nullable(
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
          v.description('Gets or sets the lyric offset compared to audio in ticks.'),
        ),
        Creator: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the software used to create the LRC file.'),
        ),
        Version: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the version of the creator used.'),
        ),
        IsSynced: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this lyric is synced.'),
        ),
      }),
    ),
    v.description('LyricMetadata model.'),
  ),
  v.metadata({ ref: 'LyricMetadata' }),
)

export type LyricMetadata = v.InferOutput<typeof LyricMetadataSchema>

export const LyricLineCueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Position: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets the start character index of the cue.'),
        ),
        EndPosition: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets the end character index of the cue.'),
        ),
        Start: v.pipe(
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
          v.description('Gets the timestamp the lyric is synced to in ticks.'),
        ),
        End: v.pipe(
          v.nullable(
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
          v.description('Gets the end timestamp the lyric is synced to in ticks.'),
        ),
      }),
    ),
    v.description(
      'LyricLineCue model, holds information about the timing of words within a LyricLine.',
    ),
  ),
  v.metadata({ ref: 'LyricLineCue' }),
)

export type LyricLineCue = v.InferOutput<typeof LyricLineCueSchema>

export const LyricLineSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Text: v.pipe(v.string(), v.description('Gets the text of this lyric line.')),
        Start: v.pipe(
          v.nullable(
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
          v.description('Gets the start time in ticks.'),
        ),
        Cues: v.pipe(
          v.nullable(v.array(LyricLineCueSchema)),
          v.description("Gets the time-aligned cues for the song's lyrics."),
        ),
      }),
    ),
    v.description('Lyric model.'),
  ),
  v.metadata({ ref: 'LyricLine' }),
)

export type LyricLine = v.InferOutput<typeof LyricLineSchema>

export const LyricDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Metadata: v.pipe(
          LyricMetadataSchema,
          v.description('Gets or sets Metadata for the lyrics.'),
        ),
        Lyrics: v.pipe(
          v.array(LyricLineSchema),
          v.description('Gets or sets a collection of individual lyric lines.'),
        ),
      }),
    ),
    v.description('LyricResponse model.'),
  ),
  v.metadata({ ref: 'LyricDto' }),
)

export type LyricDto = v.InferOutput<typeof LyricDtoSchema>

export const MediaPathDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Gets or sets the name of the library.'),
      ),
      Path: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the path to add.')),
      ),
      PathInfo: v.optional(
        v.pipe(v.nullable(MediaPathInfoSchema), v.description('Gets or sets the path info.')),
      ),
    }),
    v.description('Media Path dto.'),
  ),
  v.metadata({ ref: 'MediaPathDto' }),
)

export type MediaPathDto = v.InferOutput<typeof MediaPathDtoSchema>

export const MediaSegmentTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['Unknown', 'Commercial', 'Preview', 'Recap', 'Outro', 'Intro']),
    v.description(
      'Defines the types of content an individual Jellyfin.Database.Implementations.Entities.MediaSegment represents.',
    ),
  ),
  v.metadata({ ref: 'MediaSegmentType' }),
)

export type MediaSegmentType = v.InferOutput<typeof MediaSegmentTypeSchema>

export const MediaSegmentDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the id of the media segment.'),
        ),
      ),
      ItemId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the id of the associated item.'),
        ),
      ),
      Type: v.pipe(
        v.optional(MediaSegmentTypeSchema, 'Unknown'),
        v.description('Gets or sets the type of content this segment defines.'),
      ),
      StartTicks: v.optional(
        v.pipe(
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
          v.description('Gets or sets the start of the segment.'),
        ),
      ),
      EndTicks: v.optional(
        v.pipe(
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
          v.description('Gets or sets the end of the segment.'),
        ),
      ),
    }),
    v.description("Api model for MediaSegment's."),
  ),
  v.metadata({ ref: 'MediaSegmentDto' }),
)

export type MediaSegmentDto = v.InferOutput<typeof MediaSegmentDtoSchema>

export const MediaSegmentDtoQueryResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Items: v.pipe(v.array(MediaSegmentDtoSchema), v.description('Gets or sets the items.')),
        TotalRecordCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the total number of records available.'),
        ),
        StartIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the index of the first record in Items.'),
        ),
      }),
    ),
    v.description('Query result container.'),
  ),
  v.metadata({ ref: 'MediaSegmentDtoQueryResult' }),
)

export type MediaSegmentDtoQueryResult = v.InferOutput<typeof MediaSegmentDtoQueryResultSchema>

export const MediaUpdateInfoPathDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets media path.')),
        UpdateType: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets media update type.\nCreated, Modified, Deleted.'),
        ),
      }),
    ),
    v.description('The media update info path.'),
  ),
  v.metadata({ ref: 'MediaUpdateInfoPathDto' }),
)

export type MediaUpdateInfoPathDto = v.InferOutput<typeof MediaUpdateInfoPathDtoSchema>

export const MediaUpdateInfoDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Updates: v.pipe(
          v.array(MediaUpdateInfoPathDtoSchema),
          v.description('Gets or sets the list of updates.'),
        ),
      }),
    ),
    v.description('Media Update Info Dto.'),
  ),
  v.metadata({ ref: 'MediaUpdateInfoDto' }),
)

export type MediaUpdateInfoDto = v.InferOutput<typeof MediaUpdateInfoDtoSchema>

export const MessageCommandSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Header: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the message header.')),
      ),
      Text: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Gets or sets the message text.'),
      ),
      TimeoutMs: v.optional(
        v.pipe(
          v.nullable(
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
          v.description(
            'Gets or sets the timeout in milliseconds after which the message should be dismissed.',
          ),
        ),
      ),
    }),
    v.description('A command to display a message on a client.'),
  ),
  v.metadata({ ref: 'MessageCommand' }),
)

export type MessageCommand = v.InferOutput<typeof MessageCommandSchema>

export const MetadataConfigurationSchema = v.pipe(
  v.partial(v.strictObject({ UseFileCreationTimeForDateAdded: v.boolean() })),
  v.metadata({ ref: 'MetadataConfiguration' }),
)

export type MetadataConfiguration = v.InferOutput<typeof MetadataConfigurationSchema>

export const ParentalRatingScoreSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        score: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the score.'),
        ),
        subScore: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the sub score.'),
        ),
      }),
    ),
    v.description('A class representing an parental rating score.'),
  ),
  v.metadata({ ref: 'ParentalRatingScore' }),
)

export type ParentalRatingScore = v.InferOutput<typeof ParentalRatingScoreSchema>

export const ParentalRatingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.string(), v.description('Gets or sets the name.')),
        Value: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the value.'),
        ),
        RatingScore: v.pipe(
          v.nullable(ParentalRatingScoreSchema),
          v.description('Gets or sets the rating score.'),
        ),
      }),
    ),
    v.description('Class ParentalRating.'),
  ),
  v.metadata({ ref: 'ParentalRating' }),
)

export type ParentalRating = v.InferOutput<typeof ParentalRatingSchema>

export const MetadataEditorInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        ParentalRatingOptions: v.pipe(
          v.array(ParentalRatingSchema),
          v.description('Gets or sets the parental rating options.'),
        ),
        Countries: v.pipe(v.array(CountryInfoSchema), v.description('Gets or sets the countries.')),
        Cultures: v.pipe(v.array(CultureDtoSchema), v.description('Gets or sets the cultures.')),
        ExternalIdInfos: v.pipe(
          v.array(ExternalIdInfoSchema),
          v.description('Gets or sets the external id infos.'),
        ),
        ContentType: v.pipe(
          v.nullable(CollectionTypeSchema),
          v.description('Gets or sets the content type.'),
        ),
        ContentTypeOptions: v.pipe(
          v.array(NameValuePairSchema),
          v.description('Gets or sets the content type options.'),
        ),
      }),
    ),
    v.description('A class representing metadata editor information.'),
  ),
  v.metadata({ ref: 'MetadataEditorInfo' }),
)

export type MetadataEditorInfo = v.InferOutput<typeof MetadataEditorInfoSchema>

export const MetadataOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        ItemType: v.nullable(v.string()),
        DisabledMetadataSavers: v.nullable(v.array(v.string())),
        LocalMetadataReaderOrder: v.nullable(v.array(v.string())),
        DisabledMetadataFetchers: v.nullable(v.array(v.string())),
        MetadataFetcherOrder: v.nullable(v.array(v.string())),
        DisabledImageFetchers: v.nullable(v.array(v.string())),
        ImageFetcherOrder: v.nullable(v.array(v.string())),
      }),
    ),
    v.description('Class MetadataOptions.'),
  ),
  v.metadata({ ref: 'MetadataOptions' }),
)

export type MetadataOptions = v.InferOutput<typeof MetadataOptionsSchema>

export const MetadataRefreshModeSchema = v.pipe(
  v.picklist(['None', 'ValidationOnly', 'Default', 'FullRefresh']),
  v.metadata({ ref: 'MetadataRefreshMode' }),
)

export type MetadataRefreshMode = v.InferOutput<typeof MetadataRefreshModeSchema>

export const MovePlaylistItemRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        PlaylistItemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the playlist identifier of the item.'),
        ),
        NewIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the new position.'),
        ),
      }),
    ),
    v.description('Class MovePlaylistItemRequestDto.'),
  ),
  v.metadata({ ref: 'MovePlaylistItemRequestDto' }),
)

export type MovePlaylistItemRequestDto = v.InferOutput<typeof MovePlaylistItemRequestDtoSchema>

export const MovieInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        OriginalTitle: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the original title.'),
        ),
        Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
        MetadataLanguage: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the metadata language.'),
        ),
        MetadataCountryCode: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the metadata country code.'),
        ),
        ProviderIds: v.pipe(
          v.nullable(v.record(v.string(), v.nullable(v.string()))),
          v.description('Gets or sets the provider ids.'),
        ),
        Year: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the year.'),
        ),
        IndexNumber: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        ParentIndexNumber: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        PremiereDate: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        IsAutomated: v.boolean(),
      }),
    ),
    v.description('The lookup info for movies.'),
  ),
  v.metadata({ ref: 'MovieInfo' }),
)

export type MovieInfo = v.InferOutput<typeof MovieInfoSchema>

export const MovieInfoRemoteSearchQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      SearchInfo: v.pipe(v.nullable(MovieInfoSchema), v.description('The lookup info for movies.')),
      ItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      SearchProviderName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the provider name to search within if set.'),
      ),
      IncludeDisabledProviders: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether disabled providers should be included.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MovieInfoRemoteSearchQuery' }),
)

export type MovieInfoRemoteSearchQuery = v.InferOutput<typeof MovieInfoRemoteSearchQuerySchema>

export const MusicVideoInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      OriginalTitle: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the original title.'),
      ),
      Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
      MetadataLanguage: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata language.'),
      ),
      MetadataCountryCode: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the metadata country code.'),
      ),
      ProviderIds: v.pipe(
        v.nullable(v.record(v.string(), v.nullable(v.string()))),
        v.description('Gets or sets the provider ids.'),
      ),
      Year: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the year.'),
      ),
      IndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      ParentIndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      PremiereDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      IsAutomated: v.boolean(),
      Artists: v.nullable(v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'MusicVideoInfo' }),
)

export type MusicVideoInfo = v.InferOutput<typeof MusicVideoInfoSchema>

export const MusicVideoInfoRemoteSearchQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      SearchInfo: v.nullable(MusicVideoInfoSchema),
      ItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      SearchProviderName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the provider name to search within if set.'),
      ),
      IncludeDisabledProviders: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether disabled providers should be included.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MusicVideoInfoRemoteSearchQuery' }),
)

export type MusicVideoInfoRemoteSearchQuery = v.InferOutput<
  typeof MusicVideoInfoRemoteSearchQuerySchema
>

export const NetworkConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        BaseUrl: v.pipe(
          v.string(),
          v.description(
            'Gets or sets a value used to specify the URL prefix that your Jellyfin instance can be accessed at.',
          ),
        ),
        EnableHttps: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether to use HTTPS.'),
        ),
        RequireHttps: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the server should force connections over HTTPS.',
          ),
        ),
        CertificatePath: v.pipe(
          v.string(),
          v.description('Gets or sets the filesystem path of an X.509 certificate to use for SSL.'),
        ),
        CertificatePassword: v.pipe(
          v.string(),
          v.description(
            'Gets or sets the password required to access the X.509 certificate data in the file specified by MediaBrowser.Common.Net.NetworkConfiguration.CertificatePath.',
          ),
        ),
        InternalHttpPort: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the internal HTTP server port.'),
        ),
        InternalHttpsPort: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the internal HTTPS server port.'),
        ),
        PublicHttpPort: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the public HTTP port.'),
        ),
        PublicHttpsPort: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the public HTTPS port.'),
        ),
        AutoDiscovery: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether Autodiscovery is enabled.'),
        ),
        EnableUPnP: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether to enable automatic port forwarding.',
          ),
          v.metadata({ deprecated: true }),
        ),
        EnableIPv4: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether IPv6 is enabled.'),
        ),
        EnableIPv6: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether IPv6 is enabled.'),
        ),
        EnableRemoteAccess: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether access from outside of the LAN is permitted.',
          ),
        ),
        LocalNetworkSubnets: v.pipe(
          v.array(v.string()),
          v.description('Gets or sets the subnets that are deemed to make up the LAN.'),
        ),
        LocalNetworkAddresses: v.pipe(
          v.array(v.string()),
          v.description(
            'Gets or sets the interface addresses which Jellyfin will bind to. If empty, all interfaces will be used.',
          ),
        ),
        KnownProxies: v.pipe(v.array(v.string()), v.description('Gets or sets the known proxies.')),
        IgnoreVirtualInterfaces: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether address names that match MediaBrowser.Common.Net.NetworkConfiguration.VirtualInterfaceNames should be ignored for the purposes of binding.',
          ),
        ),
        VirtualInterfaceNames: v.pipe(
          v.array(v.string()),
          v.description(
            'Gets or sets a value indicating the interface name prefixes that should be ignored. The list can be comma separated and values are case-insensitive. <seealso cref="P:MediaBrowser.Common.Net.NetworkConfiguration.IgnoreVirtualInterfaces" />.',
          ),
        ),
        EnablePublishedServerUriByRequest: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the published server uri is based on information in HTTP requests.',
          ),
        ),
        PublishedServerUriBySubnet: v.pipe(
          v.array(v.string()),
          v.description(
            'Gets or sets the PublishedServerUriBySubnet\nGets or sets PublishedServerUri to advertise for specific subnets.',
          ),
        ),
        RemoteIPFilter: v.pipe(
          v.array(v.string()),
          v.description(
            'Gets or sets the filter for remote IP connectivity. Used in conjunction with <seealso cref="P:MediaBrowser.Common.Net.NetworkConfiguration.IsRemoteIPFilterBlacklist" />.',
          ),
        ),
        IsRemoteIPFilterBlacklist: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether <seealso cref="P:MediaBrowser.Common.Net.NetworkConfiguration.RemoteIPFilter" /> contains a blacklist or a whitelist. Default is a whitelist.',
          ),
        ),
      }),
    ),
    v.description('Defines the MediaBrowser.Common.Net.NetworkConfiguration.'),
  ),
  v.metadata({ ref: 'NetworkConfiguration' }),
)

export type NetworkConfiguration = v.InferOutput<typeof NetworkConfigurationSchema>

export const NewGroupRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        GroupName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description('Gets or sets the group name.'),
        ),
      }),
    ),
    v.description('Class NewGroupRequestDto.'),
  ),
  v.metadata({ ref: 'NewGroupRequestDto' }),
)

export type NewGroupRequestDto = v.InferOutput<typeof NewGroupRequestDtoSchema>

export const NextItemRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        PlaylistItemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the playing item identifier.'),
        ),
      }),
    ),
    v.description('Class NextItemRequestDto.'),
  ),
  v.metadata({ ref: 'NextItemRequestDto' }),
)

export type NextItemRequestDto = v.InferOutput<typeof NextItemRequestDtoSchema>

export const OpenLiveStreamDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        OpenToken: v.pipe(v.nullable(v.string()), v.description('Gets or sets the open token.')),
        UserId: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the user id.'),
        ),
        PlaySessionId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the play session id.'),
        ),
        MaxStreamingBitrate: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the max streaming bitrate.'),
        ),
        StartTimeTicks: v.pipe(
          v.nullable(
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
          v.description('Gets or sets the start time in ticks.'),
        ),
        AudioStreamIndex: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the audio stream index.'),
        ),
        SubtitleStreamIndex: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the subtitle stream index.'),
        ),
        MaxAudioChannels: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the max audio channels.'),
        ),
        ItemId: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the item id.'),
        ),
        EnableDirectPlay: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether to enable direct play.'),
        ),
        EnableDirectStream: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether to enable direct stream.'),
        ),
        AlwaysBurnInSubtitleWhenTranscoding: v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Gets or sets a value indicating whether always burn in subtitles when transcoding.',
          ),
        ),
        DeviceProfile: v.pipe(
          v.nullable(DeviceProfileSchema),
          v.description(
            'A MediaBrowser.Model.Dlna.DeviceProfile represents a set of metadata which determines which content a certain device is able to play.\n\n\nSpecifically, it defines the supported <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.ContainerProfiles">containers</see> and\n<see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.CodecProfiles">codecs</see> (video and/or audio, including codec profiles and levels)\nthe device is able to direct play (without transcoding or remuxing),\nas well as which <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.TranscodingProfiles">containers/codecs to transcode to</see> in case it isn\'t.',
          ),
        ),
        DirectPlayProtocols: v.pipe(
          v.array(MediaProtocolSchema),
          v.description('Gets or sets the device play protocols.'),
        ),
      }),
    ),
    v.description('Open live stream dto.'),
  ),
  v.metadata({ ref: 'OpenLiveStreamDto' }),
)

export type OpenLiveStreamDto = v.InferOutput<typeof OpenLiveStreamDtoSchema>

export const OutboundKeepAliveMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'KeepAlive'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Keep alive websocket messages.'),
  ),
  v.metadata({ ref: 'OutboundKeepAliveMessage' }),
)

export type OutboundKeepAliveMessage = v.InferOutput<typeof OutboundKeepAliveMessageSchema>

export const PlayCommandSchema = v.pipe(
  v.pipe(
    v.picklist(['PlayNow', 'PlayNext', 'PlayLast', 'PlayInstantMix', 'PlayShuffle']),
    v.description('Enum PlayCommand.'),
  ),
  v.metadata({ ref: 'PlayCommand' }),
)

export type PlayCommand = v.InferOutput<typeof PlayCommandSchema>

export const PlayRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        ItemIds: v.pipe(
          v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
          v.description('Gets or sets the item ids.'),
        ),
        StartPositionTicks: v.pipe(
          v.nullable(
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
          v.description(
            'Gets or sets the start position ticks that the first item should be played at.',
          ),
        ),
        PlayCommand: v.pipe(PlayCommandSchema, v.description('Gets or sets the play command.')),
        ControllingUserId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the controlling user identifier.'),
        ),
        SubtitleStreamIndex: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        AudioStreamIndex: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        MediaSourceId: v.nullable(v.string()),
        StartIndex: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    ),
    v.description('Class PlayRequest.'),
  ),
  v.metadata({ ref: 'PlayRequest' }),
)

export type PlayRequest = v.InferOutput<typeof PlayRequestSchema>

export const PlayMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(v.pipe(v.nullable(PlayRequestSchema), v.description('Class PlayRequest.'))),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'Play'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Play command websocket message.'),
  ),
  v.metadata({ ref: 'PlayMessage' }),
)

export type PlayMessage = v.InferOutput<typeof PlayMessageSchema>

export const PlaystateCommandSchema = v.pipe(
  v.pipe(
    v.picklist([
      'Stop',
      'Pause',
      'Unpause',
      'NextTrack',
      'PreviousTrack',
      'Seek',
      'Rewind',
      'FastForward',
      'PlayPause',
    ]),
    v.description('Enum PlaystateCommand.'),
  ),
  v.metadata({ ref: 'PlaystateCommand' }),
)

export type PlaystateCommand = v.InferOutput<typeof PlaystateCommandSchema>

export const PlaystateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Command: v.pipe(
          PlaystateCommandSchema,
          v.description('Gets or sets the playstate command.'),
        ),
        SeekPositionTicks: v.pipe(
          v.nullable(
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
          v.description('Gets or sets the seek position in ticks.'),
        ),
        ControllingUserId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the controlling user identifier.'),
        ),
      }),
    ),
    v.description('A request to change the playstate of a session.'),
  ),
  v.metadata({ ref: 'PlaystateRequest' }),
)

export type PlaystateRequest = v.InferOutput<typeof PlaystateRequestSchema>

export const PlaystateMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(
          v.nullable(PlaystateRequestSchema),
          v.description('A request to change the playstate of a session.'),
        ),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'Playstate'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Playstate message.'),
  ),
  v.metadata({ ref: 'PlaystateMessage' }),
)

export type PlaystateMessage = v.InferOutput<typeof PlaystateMessageSchema>

export const PluginInstallationCancelledMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(v.nullable(InstallationInfoSchema), v.description('Class InstallationInfo.')),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'PackageInstallationCancelled'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Plugin installation cancelled message.'),
  ),
  v.metadata({ ref: 'PluginInstallationCancelledMessage' }),
)

export type PluginInstallationCancelledMessage = v.InferOutput<
  typeof PluginInstallationCancelledMessageSchema
>

export const PluginInstallationCompletedMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(v.nullable(InstallationInfoSchema), v.description('Class InstallationInfo.')),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'PackageInstallationCompleted'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Plugin installation completed message.'),
  ),
  v.metadata({ ref: 'PluginInstallationCompletedMessage' }),
)

export type PluginInstallationCompletedMessage = v.InferOutput<
  typeof PluginInstallationCompletedMessageSchema
>

export const PluginInstallationFailedMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(v.nullable(InstallationInfoSchema), v.description('Class InstallationInfo.')),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'PackageInstallationFailed'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Plugin installation failed message.'),
  ),
  v.metadata({ ref: 'PluginInstallationFailedMessage' }),
)

export type PluginInstallationFailedMessage = v.InferOutput<
  typeof PluginInstallationFailedMessageSchema
>

export const PluginInstallingMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(v.nullable(InstallationInfoSchema), v.description('Class InstallationInfo.')),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'PackageInstalling'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Package installing message.'),
  ),
  v.metadata({ ref: 'PluginInstallingMessage' }),
)

export type PluginInstallingMessage = v.InferOutput<typeof PluginInstallingMessageSchema>

export const PluginStatusSchema = v.pipe(
  v.pipe(
    v.picklist([
      'Active',
      'Restart',
      'Deleted',
      'Superseded',
      'Superceded',
      'Malfunctioned',
      'NotSupported',
      'Disabled',
    ]),
    v.description('Plugin load status.'),
  ),
  v.metadata({ ref: 'PluginStatus' }),
)

export type PluginStatus = v.InferOutput<typeof PluginStatusSchema>

export const PluginInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.string(), v.description('Gets or sets the name.')),
        Version: v.pipe(v.string(), v.description('Gets or sets the version.')),
        ConfigurationFileName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the configuration file.'),
        ),
        Description: v.pipe(v.string(), v.description('Gets or sets the description.')),
        Id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the unique id.'),
        ),
        CanUninstall: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether the plugin can be uninstalled.'),
        ),
        HasImage: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this plugin has a valid image.'),
        ),
        Status: v.pipe(
          PluginStatusSchema,
          v.description('Gets or sets a value indicating the status of the plugin.'),
        ),
      }),
    ),
    v.description(
      'This is a serializable stub class that is used by the api to provide information about installed plugins.',
    ),
  ),
  v.metadata({ ref: 'PluginInfo' }),
)

export type PluginInfo = v.InferOutput<typeof PluginInfoSchema>

export const PluginUninstalledMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(
          v.nullable(PluginInfoSchema),
          v.description(
            'This is a serializable stub class that is used by the api to provide information about installed plugins.',
          ),
        ),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'PackageUninstalled'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Plugin uninstalled message.'),
  ),
  v.metadata({ ref: 'PluginUninstalledMessage' }),
)

export type PluginUninstalledMessage = v.InferOutput<typeof PluginUninstalledMessageSchema>

export const RefreshProgressMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(
          v.nullable(v.record(v.string(), v.nullable(v.string()))),
          v.description('Gets or sets the data.'),
        ),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'RefreshProgress'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Refresh progress message.'),
  ),
  v.metadata({ ref: 'RefreshProgressMessage' }),
)

export type RefreshProgressMessage = v.InferOutput<typeof RefreshProgressMessageSchema>

export const RestartRequiredMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'RestartRequired'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Restart required.'),
  ),
  v.metadata({ ref: 'RestartRequiredMessage' }),
)

export type RestartRequiredMessage = v.InferOutput<typeof RestartRequiredMessageSchema>

export const TaskCompletionStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['Completed', 'Failed', 'Cancelled', 'Aborted']),
    v.description('Enum TaskCompletionStatus.'),
  ),
  v.metadata({ ref: 'TaskCompletionStatus' }),
)

export type TaskCompletionStatus = v.InferOutput<typeof TaskCompletionStatusSchema>

export const TaskResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        StartTimeUtc: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the start time UTC.'),
        ),
        EndTimeUtc: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the end time UTC.'),
        ),
        Status: v.pipe(TaskCompletionStatusSchema, v.description('Gets or sets the status.')),
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        Key: v.pipe(v.nullable(v.string()), v.description('Gets or sets the key.')),
        Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the id.')),
        ErrorMessage: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the error message.'),
        ),
        LongErrorMessage: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the long error message.'),
        ),
      }),
    ),
    v.description('Class TaskExecutionInfo.'),
  ),
  v.metadata({ ref: 'TaskResult' }),
)

export type TaskResult = v.InferOutput<typeof TaskResultSchema>

export const ScheduledTaskEndedMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(v.nullable(TaskResultSchema), v.description('Class TaskExecutionInfo.')),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'ScheduledTaskEnded'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Scheduled task ended message.'),
  ),
  v.metadata({ ref: 'ScheduledTaskEndedMessage' }),
)

export type ScheduledTaskEndedMessage = v.InferOutput<typeof ScheduledTaskEndedMessageSchema>

export const TaskStateSchema = v.pipe(
  v.pipe(v.picklist(['Idle', 'Cancelling', 'Running']), v.description('Enum TaskState.')),
  v.metadata({ ref: 'TaskState' }),
)

export type TaskState = v.InferOutput<typeof TaskStateSchema>

export const TaskTriggerInfoTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['DailyTrigger', 'WeeklyTrigger', 'IntervalTrigger', 'StartupTrigger']),
    v.description('Enum TaskTriggerInfoType.'),
  ),
  v.metadata({ ref: 'TaskTriggerInfoType' }),
)

export type TaskTriggerInfoType = v.InferOutput<typeof TaskTriggerInfoTypeSchema>

export const TaskTriggerInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Type: v.pipe(TaskTriggerInfoTypeSchema, v.description('Gets or sets the type.')),
        TimeOfDayTicks: v.pipe(
          v.nullable(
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
          v.description('Gets or sets the time of day.'),
        ),
        IntervalTicks: v.pipe(
          v.nullable(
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
          v.description('Gets or sets the interval.'),
        ),
        DayOfWeek: v.pipe(
          v.nullable(DayOfWeekSchema),
          v.description('Gets or sets the day of week.'),
        ),
        MaxRuntimeTicks: v.pipe(
          v.nullable(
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
          v.description('Gets or sets the maximum runtime ticks.'),
        ),
      }),
    ),
    v.description('Class TaskTriggerInfo.'),
  ),
  v.metadata({ ref: 'TaskTriggerInfo' }),
)

export type TaskTriggerInfo = v.InferOutput<typeof TaskTriggerInfoSchema>

export const TaskInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        State: v.pipe(TaskStateSchema, v.description('Gets or sets the state of the task.')),
        CurrentProgressPercentage: v.pipe(
          v.nullable(v.number()),
          v.description('Gets or sets the progress.'),
        ),
        Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the id.')),
        LastExecutionResult: v.pipe(
          v.nullable(TaskResultSchema),
          v.description('Gets or sets the last execution result.'),
        ),
        Triggers: v.pipe(
          v.nullable(v.array(TaskTriggerInfoSchema)),
          v.description('Gets or sets the triggers.'),
        ),
        Description: v.pipe(v.nullable(v.string()), v.description('Gets or sets the description.')),
        Category: v.pipe(v.nullable(v.string()), v.description('Gets or sets the category.')),
        IsHidden: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is hidden.'),
        ),
        Key: v.pipe(v.nullable(v.string()), v.description('Gets or sets the key.')),
      }),
    ),
    v.description('Class TaskInfo.'),
  ),
  v.metadata({ ref: 'TaskInfo' }),
)

export type TaskInfo = v.InferOutput<typeof TaskInfoSchema>

export const ScheduledTasksInfoMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(v.nullable(v.array(TaskInfoSchema)), v.description('Gets or sets the data.')),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'ScheduledTasksInfo'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Scheduled tasks info message.'),
  ),
  v.metadata({ ref: 'ScheduledTasksInfoMessage' }),
)

export type ScheduledTasksInfoMessage = v.InferOutput<typeof ScheduledTasksInfoMessageSchema>

export const TimerEventInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Id: v.string(),
      ProgramId: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TimerEventInfo' }),
)

export type TimerEventInfo = v.InferOutput<typeof TimerEventInfoSchema>

export const SeriesTimerCancelledMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(v.nullable(TimerEventInfoSchema), v.description('Gets or sets the data.')),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'SeriesTimerCancelled'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Series timer cancelled message.'),
  ),
  v.metadata({ ref: 'SeriesTimerCancelledMessage' }),
)

export type SeriesTimerCancelledMessage = v.InferOutput<typeof SeriesTimerCancelledMessageSchema>

export const SeriesTimerCreatedMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(v.nullable(TimerEventInfoSchema), v.description('Gets or sets the data.')),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'SeriesTimerCreated'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Series timer created message.'),
  ),
  v.metadata({ ref: 'SeriesTimerCreatedMessage' }),
)

export type SeriesTimerCreatedMessage = v.InferOutput<typeof SeriesTimerCreatedMessageSchema>

export const ServerRestartingMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'ServerRestarting'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Server restarting down message.'),
  ),
  v.metadata({ ref: 'ServerRestartingMessage' }),
)

export type ServerRestartingMessage = v.InferOutput<typeof ServerRestartingMessageSchema>

export const ServerShuttingDownMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'ServerShuttingDown'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Server shutting down message.'),
  ),
  v.metadata({ ref: 'ServerShuttingDownMessage' }),
)

export type ServerShuttingDownMessage = v.InferOutput<typeof ServerShuttingDownMessageSchema>

export const SessionsMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(v.nullable(v.array(SessionInfoDtoSchema)), v.description('Gets or sets the data.')),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'Sessions'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Sessions message.'),
  ),
  v.metadata({ ref: 'SessionsMessage' }),
)

export type SessionsMessage = v.InferOutput<typeof SessionsMessageSchema>

export const SendCommandTypeSchema = v.pipe(
  v.pipe(v.picklist(['Unpause', 'Pause', 'Stop', 'Seek']), v.description('Enum SendCommandType.')),
  v.metadata({ ref: 'SendCommandType' }),
)

export type SendCommandType = v.InferOutput<typeof SendCommandTypeSchema>

export const SendCommandSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        GroupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets the group identifier.'),
        ),
        PlaylistItemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets the playlist identifier of the playing item.'),
        ),
        When: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the UTC time when to execute the command.'),
        ),
        PositionTicks: v.pipe(
          v.nullable(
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
          v.description('Gets the position ticks.'),
        ),
        Command: v.pipe(SendCommandTypeSchema, v.description('Gets the command.')),
        EmittedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets the UTC time when this command has been emitted.'),
        ),
      }),
    ),
    v.description('Class SendCommand.'),
  ),
  v.metadata({ ref: 'SendCommand' }),
)

export type SendCommand = v.InferOutput<typeof SendCommandSchema>

export const SyncPlayCommandMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(v.pipe(v.nullable(SendCommandSchema), v.description('Class SendCommand.'))),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'SyncPlayCommand'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Sync play command.'),
  ),
  v.metadata({ ref: 'SyncPlayCommandMessage' }),
)

export type SyncPlayCommandMessage = v.InferOutput<typeof SyncPlayCommandMessageSchema>

export const TimerCancelledMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(v.nullable(TimerEventInfoSchema), v.description('Gets or sets the data.')),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'TimerCancelled'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Timer cancelled message.'),
  ),
  v.metadata({ ref: 'TimerCancelledMessage' }),
)

export type TimerCancelledMessage = v.InferOutput<typeof TimerCancelledMessageSchema>

export const TimerCreatedMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(v.nullable(TimerEventInfoSchema), v.description('Gets or sets the data.')),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'TimerCreated'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Timer created message.'),
  ),
  v.metadata({ ref: 'TimerCreatedMessage' }),
)

export type TimerCreatedMessage = v.InferOutput<typeof TimerCreatedMessageSchema>

export const UserDataChangeInfoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      UserId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the user id.'),
        ),
      ),
      UserDataList: v.pipe(
        v.array(UserItemDataDtoSchema),
        v.description('Gets or sets the user data list.'),
      ),
    }),
    v.description('Class UserDataChangeInfo.'),
  ),
  v.metadata({ ref: 'UserDataChangeInfo' }),
)

export type UserDataChangeInfo = v.InferOutput<typeof UserDataChangeInfoSchema>

export const UserDataChangedMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(v.nullable(UserDataChangeInfoSchema), v.description('Class UserDataChangeInfo.')),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'UserDataChanged'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('User data changed message.'),
  ),
  v.metadata({ ref: 'UserDataChangedMessage' }),
)

export type UserDataChangedMessage = v.InferOutput<typeof UserDataChangedMessageSchema>

export const UserDeletedMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the data.'),
        ),
      ),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'UserDeleted'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('User deleted message.'),
  ),
  v.metadata({ ref: 'UserDeletedMessage' }),
)

export type UserDeletedMessage = v.InferOutput<typeof UserDeletedMessageSchema>

export const UserUpdatedMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(v.pipe(v.nullable(UserDtoSchema), v.description('Class UserDto.'))),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'UserUpdated'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('User updated message.'),
  ),
  v.metadata({ ref: 'UserUpdatedMessage' }),
)

export type UserUpdatedMessage = v.InferOutput<typeof UserUpdatedMessageSchema>

export const SyncPlayGroupUpdateMessageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.optional(v.pipe(GroupUpdateSchema, v.description('Group update data'))),
      MessageId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the message id.'),
        ),
      ),
      MessageType: v.pipe(
        v.optional(SessionMessageTypeSchema, 'SyncPlayGroupUpdate'),
        v.description('The different kinds of messages that are used in the WebSocket api.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Untyped sync play command.'),
  ),
  v.metadata({ ref: 'SyncPlayGroupUpdateMessage' }),
)

export type SyncPlayGroupUpdateMessage = v.InferOutput<typeof SyncPlayGroupUpdateMessageSchema>

export const OutboundWebSocketMessageSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        ActivityLogEntryMessageSchema,
        v.object({ MessageType: v.literal('ActivityLogEntry') }),
      ]),
      v.intersect([
        ForceKeepAliveMessageSchema,
        v.object({ MessageType: v.literal('ForceKeepAlive') }),
      ]),
      v.intersect([
        GeneralCommandMessageSchema,
        v.object({ MessageType: v.literal('GeneralCommand') }),
      ]),
      v.intersect([
        LibraryChangedMessageSchema,
        v.object({ MessageType: v.literal('LibraryChanged') }),
      ]),
      v.intersect([
        OutboundKeepAliveMessageSchema,
        v.object({ MessageType: v.literal('KeepAlive') }),
      ]),
      v.intersect([PlayMessageSchema, v.object({ MessageType: v.literal('Play') })]),
      v.intersect([PlaystateMessageSchema, v.object({ MessageType: v.literal('Playstate') })]),
      v.intersect([
        PluginInstallationCancelledMessageSchema,
        v.object({ MessageType: v.literal('PackageInstallationCancelled') }),
      ]),
      v.intersect([
        PluginInstallationCompletedMessageSchema,
        v.object({ MessageType: v.literal('PackageInstallationCompleted') }),
      ]),
      v.intersect([
        PluginInstallationFailedMessageSchema,
        v.object({ MessageType: v.literal('PackageInstallationFailed') }),
      ]),
      v.intersect([
        PluginInstallingMessageSchema,
        v.object({ MessageType: v.literal('PackageInstalling') }),
      ]),
      v.intersect([
        PluginUninstalledMessageSchema,
        v.object({ MessageType: v.literal('PackageUninstalled') }),
      ]),
      v.intersect([
        RefreshProgressMessageSchema,
        v.object({ MessageType: v.literal('RefreshProgress') }),
      ]),
      v.intersect([
        RestartRequiredMessageSchema,
        v.object({ MessageType: v.literal('RestartRequired') }),
      ]),
      v.intersect([
        ScheduledTaskEndedMessageSchema,
        v.object({ MessageType: v.literal('ScheduledTaskEnded') }),
      ]),
      v.intersect([
        ScheduledTasksInfoMessageSchema,
        v.object({ MessageType: v.literal('ScheduledTasksInfo') }),
      ]),
      v.intersect([
        SeriesTimerCancelledMessageSchema,
        v.object({ MessageType: v.literal('SeriesTimerCancelled') }),
      ]),
      v.intersect([
        SeriesTimerCreatedMessageSchema,
        v.object({ MessageType: v.literal('SeriesTimerCreated') }),
      ]),
      v.intersect([
        ServerRestartingMessageSchema,
        v.object({ MessageType: v.literal('ServerRestarting') }),
      ]),
      v.intersect([
        ServerShuttingDownMessageSchema,
        v.object({ MessageType: v.literal('ServerShuttingDown') }),
      ]),
      v.intersect([SessionsMessageSchema, v.object({ MessageType: v.literal('Sessions') })]),
      v.intersect([
        SyncPlayCommandMessageSchema,
        v.object({ MessageType: v.literal('SyncPlayCommand') }),
      ]),
      v.intersect([
        TimerCancelledMessageSchema,
        v.object({ MessageType: v.literal('TimerCancelled') }),
      ]),
      v.intersect([
        TimerCreatedMessageSchema,
        v.object({ MessageType: v.literal('TimerCreated') }),
      ]),
      v.intersect([
        UserDataChangedMessageSchema,
        v.object({ MessageType: v.literal('UserDataChanged') }),
      ]),
      v.intersect([UserDeletedMessageSchema, v.object({ MessageType: v.literal('UserDeleted') })]),
      v.intersect([UserUpdatedMessageSchema, v.object({ MessageType: v.literal('UserUpdated') })]),
      v.intersect([
        SyncPlayGroupUpdateMessageSchema,
        v.object({ MessageType: v.literal('SyncPlayGroupUpdate') }),
      ]),
    ]),
    v.description('Represents the list of possible outbound websocket types'),
  ),
  v.metadata({ ref: 'OutboundWebSocketMessage' }),
)

export type OutboundWebSocketMessage = v.InferOutput<typeof OutboundWebSocketMessageSchema>

export const PathSubstitutionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        From: v.pipe(v.string(), v.description('Gets or sets the value to substitute.')),
        To: v.pipe(v.string(), v.description('Gets or sets the value to substitution with.')),
      }),
    ),
    v.description('Defines the MediaBrowser.Model.Configuration.PathSubstitution.'),
  ),
  v.metadata({ ref: 'PathSubstitution' }),
)

export type PathSubstitution = v.InferOutput<typeof PathSubstitutionSchema>

export const PersonLookupInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        OriginalTitle: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the original title.'),
        ),
        Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
        MetadataLanguage: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the metadata language.'),
        ),
        MetadataCountryCode: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the metadata country code.'),
        ),
        ProviderIds: v.pipe(
          v.nullable(v.record(v.string(), v.nullable(v.string()))),
          v.description('Gets or sets the provider ids.'),
        ),
        Year: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the year.'),
        ),
        IndexNumber: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        ParentIndexNumber: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        PremiereDate: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        IsAutomated: v.boolean(),
      }),
    ),
    v.description('The lookup info for persons.'),
  ),
  v.metadata({ ref: 'PersonLookupInfo' }),
)

export type PersonLookupInfo = v.InferOutput<typeof PersonLookupInfoSchema>

export const PersonLookupInfoRemoteSearchQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      SearchInfo: v.pipe(
        v.nullable(PersonLookupInfoSchema),
        v.description('The lookup info for persons.'),
      ),
      ItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      SearchProviderName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the provider name to search within if set.'),
      ),
      IncludeDisabledProviders: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether disabled providers should be included.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PersonLookupInfoRemoteSearchQuery' }),
)

export type PersonLookupInfoRemoteSearchQuery = v.InferOutput<
  typeof PersonLookupInfoRemoteSearchQuerySchema
>

export const PinRedeemResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      Success: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether this MediaBrowser.Model.Users.PinRedeemResult is success.',
        ),
      ),
      UsersReset: v.pipe(v.array(v.string()), v.description('Gets or sets the users reset.')),
    }),
  ),
  v.metadata({ ref: 'PinRedeemResult' }),
)

export type PinRedeemResult = v.InferOutput<typeof PinRedeemResultSchema>

export const PingRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Ping: v.pipe(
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
          v.description('Gets or sets the ping time.'),
        ),
      }),
    ),
    v.description('Class PingRequestDto.'),
  ),
  v.metadata({ ref: 'PingRequestDto' }),
)

export type PingRequestDto = v.InferOutput<typeof PingRequestDtoSchema>

export const PlayRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        PlayingQueue: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the playing queue.'),
        ),
        PlayingItemPosition: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the position of the playing item in the queue.'),
        ),
        StartPositionTicks: v.pipe(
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
          v.description('Gets or sets the start position ticks.'),
        ),
      }),
    ),
    v.description('Class PlayRequestDto.'),
  ),
  v.metadata({ ref: 'PlayRequestDto' }),
)

export type PlayRequestDto = v.InferOutput<typeof PlayRequestDtoSchema>

export const PlaybackErrorCodeSchema = v.pipe(
  v.pipe(
    v.picklist(['NotAllowed', 'NoCompatibleStream', 'RateLimitExceeded']),
    v.description('The playback error code.'),
  ),
  v.metadata({ ref: 'PlaybackErrorCode' }),
)

export type PlaybackErrorCode = v.InferOutput<typeof PlaybackErrorCodeSchema>

export const PlaybackInfoDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        UserId: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the playback userId.'),
        ),
        MaxStreamingBitrate: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the max streaming bitrate.'),
        ),
        StartTimeTicks: v.pipe(
          v.nullable(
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
          v.description('Gets or sets the start time in ticks.'),
        ),
        AudioStreamIndex: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the audio stream index.'),
        ),
        SubtitleStreamIndex: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the subtitle stream index.'),
        ),
        MaxAudioChannels: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the max audio channels.'),
        ),
        MediaSourceId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the media source id.'),
        ),
        LiveStreamId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the live stream id.'),
        ),
        DeviceProfile: v.pipe(
          v.nullable(DeviceProfileSchema),
          v.description(
            'A MediaBrowser.Model.Dlna.DeviceProfile represents a set of metadata which determines which content a certain device is able to play.\n\n\nSpecifically, it defines the supported <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.ContainerProfiles">containers</see> and\n<see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.CodecProfiles">codecs</see> (video and/or audio, including codec profiles and levels)\nthe device is able to direct play (without transcoding or remuxing),\nas well as which <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.TranscodingProfiles">containers/codecs to transcode to</see> in case it isn\'t.',
          ),
        ),
        EnableDirectPlay: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether to enable direct play.'),
        ),
        EnableDirectStream: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether to enable direct stream.'),
        ),
        EnableTranscoding: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether to enable transcoding.'),
        ),
        AllowVideoStreamCopy: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether to enable video stream copy.'),
        ),
        AllowAudioStreamCopy: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether to allow audio stream copy.'),
        ),
        AutoOpenLiveStream: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether to auto open the live stream.'),
        ),
        AlwaysBurnInSubtitleWhenTranscoding: v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Gets or sets a value indicating whether always burn in subtitles when transcoding.',
          ),
        ),
      }),
    ),
    v.description('Playback info dto.'),
  ),
  v.metadata({ ref: 'PlaybackInfoDto' }),
)

export type PlaybackInfoDto = v.InferOutput<typeof PlaybackInfoDtoSchema>

export const PlaybackInfoResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        MediaSources: v.pipe(
          v.array(MediaSourceInfoSchema),
          v.description('Gets or sets the media sources.'),
        ),
        PlaySessionId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the play session identifier.'),
        ),
        ErrorCode: v.pipe(
          v.nullable(PlaybackErrorCodeSchema),
          v.description('Gets or sets the error code.'),
        ),
      }),
    ),
    v.description('Class PlaybackInfoResponse.'),
  ),
  v.metadata({ ref: 'PlaybackInfoResponse' }),
)

export type PlaybackInfoResponse = v.InferOutput<typeof PlaybackInfoResponseSchema>

export const PlaybackProgressInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        CanSeek: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance can seek.'),
        ),
        Item: v.pipe(v.nullable(BaseItemDtoSchema), v.description('Gets or sets the item.')),
        ItemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the item identifier.'),
        ),
        SessionId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the session id.')),
        MediaSourceId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the media version identifier.'),
        ),
        AudioStreamIndex: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the index of the audio stream.'),
        ),
        SubtitleStreamIndex: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the index of the subtitle stream.'),
        ),
        IsPaused: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is paused.'),
        ),
        IsMuted: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is muted.'),
        ),
        PositionTicks: v.pipe(
          v.nullable(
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
          v.description('Gets or sets the position ticks.'),
        ),
        PlaybackStartTimeTicks: v.nullable(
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
        VolumeLevel: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the volume level.'),
        ),
        Brightness: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        AspectRatio: v.nullable(v.string()),
        PlayMethod: v.pipe(PlayMethodSchema, v.description('Gets or sets the play method.')),
        LiveStreamId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the live stream identifier.'),
        ),
        PlaySessionId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the play session identifier.'),
        ),
        RepeatMode: v.pipe(RepeatModeSchema, v.description('Gets or sets the repeat mode.')),
        PlaybackOrder: v.pipe(
          PlaybackOrderSchema,
          v.description('Gets or sets the playback order.'),
        ),
        NowPlayingQueue: v.nullable(v.array(QueueItemSchema)),
        PlaylistItemId: v.nullable(v.string()),
      }),
    ),
    v.description('Class PlaybackProgressInfo.'),
  ),
  v.metadata({ ref: 'PlaybackProgressInfo' }),
)

export type PlaybackProgressInfo = v.InferOutput<typeof PlaybackProgressInfoSchema>

export const PlaybackStartInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        CanSeek: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance can seek.'),
        ),
        Item: v.pipe(v.nullable(BaseItemDtoSchema), v.description('Gets or sets the item.')),
        ItemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the item identifier.'),
        ),
        SessionId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the session id.')),
        MediaSourceId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the media version identifier.'),
        ),
        AudioStreamIndex: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the index of the audio stream.'),
        ),
        SubtitleStreamIndex: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the index of the subtitle stream.'),
        ),
        IsPaused: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is paused.'),
        ),
        IsMuted: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is muted.'),
        ),
        PositionTicks: v.pipe(
          v.nullable(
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
          v.description('Gets or sets the position ticks.'),
        ),
        PlaybackStartTimeTicks: v.nullable(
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
        VolumeLevel: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the volume level.'),
        ),
        Brightness: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        AspectRatio: v.nullable(v.string()),
        PlayMethod: v.pipe(PlayMethodSchema, v.description('Gets or sets the play method.')),
        LiveStreamId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the live stream identifier.'),
        ),
        PlaySessionId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the play session identifier.'),
        ),
        RepeatMode: v.pipe(RepeatModeSchema, v.description('Gets or sets the repeat mode.')),
        PlaybackOrder: v.pipe(
          PlaybackOrderSchema,
          v.description('Gets or sets the playback order.'),
        ),
        NowPlayingQueue: v.nullable(v.array(QueueItemSchema)),
        PlaylistItemId: v.nullable(v.string()),
      }),
    ),
    v.description('Class PlaybackStartInfo.'),
  ),
  v.metadata({ ref: 'PlaybackStartInfo' }),
)

export type PlaybackStartInfo = v.InferOutput<typeof PlaybackStartInfoSchema>

export const PlaybackStopInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Item: v.pipe(v.nullable(BaseItemDtoSchema), v.description('Gets or sets the item.')),
        ItemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the item identifier.'),
        ),
        SessionId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the session id.')),
        MediaSourceId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the media version identifier.'),
        ),
        PositionTicks: v.pipe(
          v.nullable(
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
          v.description('Gets or sets the position ticks.'),
        ),
        LiveStreamId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the live stream identifier.'),
        ),
        PlaySessionId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the play session identifier.'),
        ),
        Failed: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this MediaBrowser.Model.Session.PlaybackStopInfo is failed.',
          ),
        ),
        NextMediaType: v.nullable(v.string()),
        PlaylistItemId: v.nullable(v.string()),
        NowPlayingQueue: v.nullable(v.array(QueueItemSchema)),
      }),
    ),
    v.description('Class PlaybackStopInfo.'),
  ),
  v.metadata({ ref: 'PlaybackStopInfo' }),
)

export type PlaybackStopInfo = v.InferOutput<typeof PlaybackStopInfoSchema>

export const PlaylistCreationResultSchema = v.pipe(
  v.partial(v.strictObject({ Id: v.string() })),
  v.metadata({ ref: 'PlaylistCreationResult' }),
)

export type PlaylistCreationResult = v.InferOutput<typeof PlaylistCreationResultSchema>

export const PlaylistDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      OpenAccess: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the playlist is publicly readable.',
          ),
        ),
      ),
      Shares: v.pipe(
        v.array(PlaylistUserPermissionsSchema),
        v.description('Gets or sets the share permissions.'),
      ),
      ItemIds: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Gets or sets the item ids.'),
      ),
    }),
    v.description('DTO for playlists.'),
  ),
  v.metadata({ ref: 'PlaylistDto' }),
)

export type PlaylistDto = v.InferOutput<typeof PlaylistDtoSchema>

export const PreviousItemRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        PlaylistItemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the playing item identifier.'),
        ),
      }),
    ),
    v.description('Class PreviousItemRequestDto.'),
  ),
  v.metadata({ ref: 'PreviousItemRequestDto' }),
)

export type PreviousItemRequestDto = v.InferOutput<typeof PreviousItemRequestDtoSchema>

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

export const ProcessPriorityClassSchema = v.pipe(
  v.picklist(['Normal', 'Idle', 'High', 'RealTime', 'BelowNormal', 'AboveNormal']),
  v.metadata({ ref: 'ProcessPriorityClass' }),
)

export type ProcessPriorityClass = v.InferOutput<typeof ProcessPriorityClassSchema>

export const PublicSystemInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      LocalAddress: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the local address.'),
      ),
      ServerName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the name of the server.'),
      ),
      Version: v.pipe(v.nullable(v.string()), v.description('Gets or sets the server version.')),
      ProductName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the product name. This is the AssemblyProduct name.'),
      ),
      OperatingSystem: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the operating system.'),
        v.metadata({ deprecated: true }),
      ),
      Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the id.')),
      StartupWizardCompleted: v.pipe(
        v.nullable(v.boolean()),
        v.description('Gets or sets a value indicating whether the startup wizard is completed.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PublicSystemInfo' }),
)

export type PublicSystemInfo = v.InferOutput<typeof PublicSystemInfoSchema>

export const QueryFiltersSchema = v.pipe(
  v.partial(
    v.strictObject({
      Genres: v.nullable(v.array(NameGuidPairSchema)),
      Tags: v.nullable(v.array(v.string())),
      AudioLanguages: v.nullable(v.array(NameValuePairSchema)),
      SubtitleLanguages: v.nullable(v.array(NameValuePairSchema)),
    }),
  ),
  v.metadata({ ref: 'QueryFilters' }),
)

export type QueryFilters = v.InferOutput<typeof QueryFiltersSchema>

export const QueryFiltersLegacySchema = v.pipe(
  v.partial(
    v.strictObject({
      Genres: v.nullable(v.array(v.string())),
      Tags: v.nullable(v.array(v.string())),
      OfficialRatings: v.nullable(v.array(v.string())),
      Years: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
    }),
  ),
  v.metadata({ ref: 'QueryFiltersLegacy' }),
)

export type QueryFiltersLegacy = v.InferOutput<typeof QueryFiltersLegacySchema>

export const QueueRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        ItemIds: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the items to enqueue.'),
        ),
        Mode: v.pipe(GroupQueueModeSchema, v.description('Enum GroupQueueMode.')),
      }),
    ),
    v.description('Class QueueRequestDto.'),
  ),
  v.metadata({ ref: 'QueueRequestDto' }),
)

export type QueueRequestDto = v.InferOutput<typeof QueueRequestDtoSchema>

export const QuickConnectDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Secret: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Gets or sets the quick connect secret.'),
      ),
    }),
    v.description('The quick connect request body.'),
  ),
  v.metadata({ ref: 'QuickConnectDto' }),
)

export type QuickConnectDto = v.InferOutput<typeof QuickConnectDtoSchema>

export const QuickConnectResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Authenticated: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this request is authorized.'),
        ),
        Secret: v.pipe(
          v.string(),
          v.description(
            'Gets the secret value used to uniquely identify this request. Can be used to retrieve authentication information.',
          ),
        ),
        Code: v.pipe(
          v.string(),
          v.description(
            'Gets the user facing code used so the user can quickly differentiate this request from others.',
          ),
        ),
        DeviceId: v.pipe(v.string(), v.description('Gets the requesting device id.')),
        DeviceName: v.pipe(v.string(), v.description('Gets the requesting device name.')),
        AppName: v.pipe(v.string(), v.description('Gets the requesting app name.')),
        AppVersion: v.pipe(v.string(), v.description('Gets the requesting app version.')),
        DateAdded: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the DateTime that this request was created.'),
        ),
      }),
    ),
    v.description('Stores the state of an quick connect request.'),
  ),
  v.metadata({ ref: 'QuickConnectResult' }),
)

export type QuickConnectResult = v.InferOutput<typeof QuickConnectResultSchema>

export const RatingTypeSchema = v.pipe(
  v.pipe(v.picklist(['Score', 'Likes']), v.description('The type of a community rating.')),
  v.metadata({ ref: 'RatingType' }),
)

export type RatingType = v.InferOutput<typeof RatingTypeSchema>

export const ReadyRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        When: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets when the request has been made by the client.'),
        ),
        PositionTicks: v.pipe(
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
          v.description('Gets or sets the position ticks.'),
        ),
        IsPlaying: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether the client playback is unpaused.'),
        ),
        PlaylistItemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the playlist item identifier of the playing item.'),
        ),
      }),
    ),
    v.description('Class ReadyRequest.'),
  ),
  v.metadata({ ref: 'ReadyRequestDto' }),
)

export type ReadyRequestDto = v.InferOutput<typeof ReadyRequestDtoSchema>

export const RecommendationTypeSchema = v.pipe(
  v.picklist([
    'SimilarToRecentlyPlayed',
    'SimilarToLikedItem',
    'HasDirectorFromRecentlyPlayed',
    'HasActorFromRecentlyPlayed',
    'HasLikedDirector',
    'HasLikedActor',
  ]),
  v.metadata({ ref: 'RecommendationType' }),
)

export type RecommendationType = v.InferOutput<typeof RecommendationTypeSchema>

export const RecommendationDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Items: v.nullable(v.array(BaseItemDtoSchema)),
      RecommendationType: RecommendationTypeSchema,
      BaselineItemName: v.nullable(v.string()),
      CategoryId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'RecommendationDto' }),
)

export type RecommendationDto = v.InferOutput<typeof RecommendationDtoSchema>

export const RecordingStatusSchema = v.pipe(
  v.picklist([
    'New',
    'InProgress',
    'Completed',
    'Cancelled',
    'ConflictedOk',
    'ConflictedNotOk',
    'Error',
  ]),
  v.metadata({ ref: 'RecordingStatus' }),
)

export type RecordingStatus = v.InferOutput<typeof RecordingStatusSchema>

export const RemoteImageInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        ProviderName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the provider.'),
        ),
        Url: v.pipe(v.nullable(v.string()), v.description('Gets or sets the URL.')),
        ThumbnailUrl: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets a url used for previewing a smaller version.'),
        ),
        Height: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the height.'),
        ),
        Width: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the width.'),
        ),
        CommunityRating: v.pipe(
          v.nullable(v.number()),
          v.description('Gets or sets the community rating.'),
        ),
        VoteCount: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the vote count.'),
        ),
        Language: v.pipe(v.nullable(v.string()), v.description('Gets or sets the language.')),
        Type: v.pipe(ImageTypeSchema, v.description('Gets or sets the type.')),
        RatingType: v.pipe(RatingTypeSchema, v.description('Gets or sets the type of the rating.')),
      }),
    ),
    v.description('Class RemoteImageInfo.'),
  ),
  v.metadata({ ref: 'RemoteImageInfo' }),
)

export type RemoteImageInfo = v.InferOutput<typeof RemoteImageInfoSchema>

export const RemoteImageResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Images: v.pipe(
          v.nullable(v.array(RemoteImageInfoSchema)),
          v.description('Gets or sets the images.'),
        ),
        TotalRecordCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the total record count.'),
        ),
        Providers: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the providers.'),
        ),
      }),
    ),
    v.description('Class RemoteImageResult.'),
  ),
  v.metadata({ ref: 'RemoteImageResult' }),
)

export type RemoteImageResult = v.InferOutput<typeof RemoteImageResultSchema>

export const RemoteLyricInfoDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Id: v.pipe(v.string(), v.description('Gets or sets the id for the lyric.')),
      ProviderName: v.pipe(v.string(), v.description('Gets the provider name.')),
      Lyrics: v.pipe(LyricDtoSchema, v.description('Gets the lyrics.')),
    }),
    v.description('The remote lyric info dto.'),
  ),
  v.metadata({ ref: 'RemoteLyricInfoDto' }),
)

export type RemoteLyricInfoDto = v.InferOutput<typeof RemoteLyricInfoDtoSchema>

type RemoteSearchResultType = {
  Name?: (string | null) | undefined
  ProviderIds?: { [key: string]: string } | undefined
  ProductionYear?: (number | null) | undefined
  IndexNumber?: (number | null) | undefined
  IndexNumberEnd?: (number | null) | undefined
  ParentIndexNumber?: (number | null) | undefined
  PremiereDate?: (string | null) | undefined
  ImageUrl?: (string | null) | undefined
  SearchProviderName?: (string | null) | undefined
  Overview?: (string | null) | undefined
  AlbumArtist?: RemoteSearchResultType | undefined
  Artists?: RemoteSearchResultType[] | undefined
}

export const RemoteSearchResultSchema: v.GenericSchema<RemoteSearchResultType> = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      ProviderIds: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Gets or sets the provider ids.'),
      ),
      ProductionYear: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Gets or sets the year.'),
      ),
      IndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      IndexNumberEnd: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      ParentIndexNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      PremiereDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ImageUrl: v.nullable(v.string()),
      SearchProviderName: v.nullable(v.string()),
      Overview: v.nullable(v.string()),
      AlbumArtist: v.nullable(v.lazy(() => RemoteSearchResultSchema)),
      Artists: v.array(v.lazy(() => RemoteSearchResultSchema)),
    }),
  ),
  v.metadata({ ref: 'RemoteSearchResult' }),
)

export type RemoteSearchResult = v.InferOutput<typeof RemoteSearchResultSchema>

export const RemoteSubtitleInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      ThreeLetterISOLanguageName: v.nullable(v.string()),
      Id: v.nullable(v.string()),
      ProviderName: v.nullable(v.string()),
      Name: v.nullable(v.string()),
      Format: v.nullable(v.string()),
      Author: v.nullable(v.string()),
      Comment: v.nullable(v.string()),
      DateCreated: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      CommunityRating: v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      FrameRate: v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      DownloadCount: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      IsHashMatch: v.nullable(v.boolean()),
      AiTranslated: v.nullable(v.boolean()),
      MachineTranslated: v.nullable(v.boolean()),
      Forced: v.nullable(v.boolean()),
      HearingImpaired: v.nullable(v.boolean()),
    }),
  ),
  v.metadata({ ref: 'RemoteSubtitleInfo' }),
)

export type RemoteSubtitleInfo = v.InferOutput<typeof RemoteSubtitleInfoSchema>

export const RemoveFromPlaylistRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        PlaylistItemIds: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Gets or sets the playlist identifiers of the items. Ignored when clearing the playlist.',
          ),
        ),
        ClearPlaylist: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the entire playlist should be cleared.',
          ),
        ),
        ClearPlayingItem: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the playing item should be removed as well. Used only when clearing the playlist.',
          ),
        ),
      }),
    ),
    v.description('Class RemoveFromPlaylistRequestDto.'),
  ),
  v.metadata({ ref: 'RemoveFromPlaylistRequestDto' }),
)

export type RemoveFromPlaylistRequestDto = v.InferOutput<typeof RemoveFromPlaylistRequestDtoSchema>

export const RepositoryInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        Url: v.pipe(v.nullable(v.string()), v.description('Gets or sets the URL.')),
        Enabled: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether the repository is enabled.'),
        ),
      }),
    ),
    v.description('Class RepositoryInfo.'),
  ),
  v.metadata({ ref: 'RepositoryInfo' }),
)

export type RepositoryInfo = v.InferOutput<typeof RepositoryInfoSchema>

export const SearchHintSchema = v.pipe(
  v.pipe(
    v.strictObject({
      ItemId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the item id.'),
          v.metadata({ deprecated: true }),
        ),
      ),
      Id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the item id.'),
        ),
      ),
      Name: v.optional(v.pipe(v.string(), v.description('Gets or sets the name.'))),
      MatchedTerm: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the matched term.')),
      ),
      IndexNumber: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the index number.'),
        ),
      ),
      ProductionYear: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the production year.'),
        ),
      ),
      ParentIndexNumber: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the parent index number.'),
        ),
      ),
      PrimaryImageTag: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the image tag.')),
      ),
      ThumbImageTag: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the thumb image tag.')),
      ),
      ThumbImageItemId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the thumb image item identifier.'),
        ),
      ),
      BackdropImageTag: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the backdrop image tag.')),
      ),
      BackdropImageItemId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the backdrop image item identifier.'),
        ),
      ),
      Type: v.optional(v.pipe(BaseItemKindSchema, v.description('The base item kind.'))),
      IsFolder: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is folder.'),
        ),
      ),
      RunTimeTicks: v.optional(
        v.pipe(
          v.nullable(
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
          v.description('Gets or sets the run time ticks.'),
        ),
      ),
      MediaType: v.pipe(v.optional(MediaTypeSchema, 'Unknown'), v.description('Media types.')),
      StartDate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the start date.'),
        ),
      ),
      EndDate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the end date.'),
        ),
      ),
      Series: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the series.'))),
      Status: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the status.'))),
      Album: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the album.'))),
      AlbumId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the album id.'),
        ),
      ),
      AlbumArtist: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the album artist.')),
      ),
      Artists: v.optional(v.pipe(v.array(v.string()), v.description('Gets or sets the artists.'))),
      SongCount: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the song count.'),
        ),
      ),
      EpisodeCount: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the episode count.'),
        ),
      ),
      ChannelId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the channel identifier.'),
        ),
      ),
      ChannelName: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the name of the channel.')),
      ),
      PrimaryImageAspectRatio: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description('Gets or sets the primary image aspect ratio.'),
        ),
      ),
    }),
    v.description('Class SearchHintResult.'),
  ),
  v.metadata({ ref: 'SearchHint' }),
)

export type SearchHint = v.InferOutput<typeof SearchHintSchema>

export const SearchHintResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        SearchHints: v.pipe(v.array(SearchHintSchema), v.description('Gets the search hints.')),
        TotalRecordCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets the total record count.'),
        ),
      }),
    ),
    v.description('Class SearchHintResult.'),
  ),
  v.metadata({ ref: 'SearchHintResult' }),
)

export type SearchHintResult = v.InferOutput<typeof SearchHintResultSchema>

export const SeekRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        PositionTicks: v.pipe(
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
          v.description('Gets or sets the position ticks.'),
        ),
      }),
    ),
    v.description('Class SeekRequestDto.'),
  ),
  v.metadata({ ref: 'SeekRequestDto' }),
)

export type SeekRequestDto = v.InferOutput<typeof SeekRequestDtoSchema>

export const SeriesInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        OriginalTitle: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the original title.'),
        ),
        Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
        MetadataLanguage: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the metadata language.'),
        ),
        MetadataCountryCode: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the metadata country code.'),
        ),
        ProviderIds: v.pipe(
          v.nullable(v.record(v.string(), v.nullable(v.string()))),
          v.description('Gets or sets the provider ids.'),
        ),
        Year: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the year.'),
        ),
        IndexNumber: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        ParentIndexNumber: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        PremiereDate: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        IsAutomated: v.boolean(),
      }),
    ),
    v.description('The lookup info for series.'),
  ),
  v.metadata({ ref: 'SeriesInfo' }),
)

export type SeriesInfo = v.InferOutput<typeof SeriesInfoSchema>

export const SeriesInfoRemoteSearchQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      SearchInfo: v.pipe(
        v.nullable(SeriesInfoSchema),
        v.description('The lookup info for series.'),
      ),
      ItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      SearchProviderName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the provider name to search within if set.'),
      ),
      IncludeDisabledProviders: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether disabled providers should be included.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SeriesInfoRemoteSearchQuery' }),
)

export type SeriesInfoRemoteSearchQuery = v.InferOutput<typeof SeriesInfoRemoteSearchQuerySchema>

export const SeriesStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['Continuing', 'Ended', 'Unreleased']),
    v.description('The status of a series.'),
  ),
  v.metadata({ ref: 'SeriesStatus' }),
)

export type SeriesStatus = v.InferOutput<typeof SeriesStatusSchema>

export const SeriesTimerInfoDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the Id of the recording.')),
        Type: v.nullable(v.string()),
        ServerId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the server identifier.'),
        ),
        ExternalId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the external identifier.'),
        ),
        ChannelId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the channel id of the recording.'),
        ),
        ExternalChannelId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the external channel identifier.'),
        ),
        ChannelName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the channel name of the recording.'),
        ),
        ChannelPrimaryImageTag: v.nullable(v.string()),
        ProgramId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the program identifier.'),
        ),
        ExternalProgramId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the external program identifier.'),
        ),
        Name: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the recording.'),
        ),
        Overview: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the description of the recording.'),
        ),
        StartDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the start date of the recording, in UTC.'),
        ),
        EndDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the end date of the recording, in UTC.'),
        ),
        ServiceName: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the service.'),
        ),
        Priority: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the priority.'),
        ),
        PrePaddingSeconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the pre padding seconds.'),
        ),
        PostPaddingSeconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the post padding seconds.'),
        ),
        IsPrePaddingRequired: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this instance is pre padding required.',
          ),
        ),
        ParentBackdropItemId: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets or sets the Id of the Parent that has a backdrop if the item does not have one.',
          ),
        ),
        ParentBackdropImageTags: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the parent backdrop image tags.'),
        ),
        IsPostPaddingRequired: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this instance is post padding required.',
          ),
        ),
        KeepUntil: KeepUntilSchema,
        RecordAnyTime: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [record any time].'),
        ),
        SkipEpisodesInLibrary: v.boolean(),
        RecordAnyChannel: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [record any channel].'),
        ),
        KeepUpTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        RecordNewOnly: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [record new only].'),
        ),
        Days: v.pipe(v.nullable(v.array(DayOfWeekSchema)), v.description('Gets or sets the days.')),
        DayPattern: v.pipe(
          v.nullable(DayPatternSchema),
          v.description('Gets or sets the day pattern.'),
        ),
        ImageTags: v.pipe(
          v.nullable(v.record(v.string(), v.nullable(v.string()))),
          v.description('Gets or sets the image tags.'),
        ),
        ParentThumbItemId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the parent thumb item id.'),
        ),
        ParentThumbImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the parent thumb image tag.'),
        ),
        ParentPrimaryImageItemId: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the parent primary image item identifier.'),
        ),
        ParentPrimaryImageTag: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the parent primary image tag.'),
        ),
      }),
    ),
    v.description('Class SeriesTimerInfoDto.'),
  ),
  v.metadata({ ref: 'SeriesTimerInfoDto' }),
)

export type SeriesTimerInfoDto = v.InferOutput<typeof SeriesTimerInfoDtoSchema>

export const SeriesTimerInfoDtoQueryResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Items: v.pipe(v.array(SeriesTimerInfoDtoSchema), v.description('Gets or sets the items.')),
        TotalRecordCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the total number of records available.'),
        ),
        StartIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the index of the first record in Items.'),
        ),
      }),
    ),
    v.description('Query result container.'),
  ),
  v.metadata({ ref: 'SeriesTimerInfoDtoQueryResult' }),
)

export type SeriesTimerInfoDtoQueryResult = v.InferOutput<
  typeof SeriesTimerInfoDtoQueryResultSchema
>

export const TrickplayScanBehaviorSchema = v.pipe(
  v.pipe(v.picklist(['Blocking', 'NonBlocking']), v.description('Enum TrickplayScanBehavior.')),
  v.metadata({ ref: 'TrickplayScanBehavior' }),
)

export type TrickplayScanBehavior = v.InferOutput<typeof TrickplayScanBehaviorSchema>

export const TrickplayOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        EnableHwAcceleration: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether or not to use HW acceleration.'),
        ),
        EnableHwEncoding: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether or not to use HW accelerated MJPEG encoding.',
          ),
        ),
        EnableKeyFrameOnlyExtraction: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether to only extract key frames.\nSignificantly faster, but is not compatible with all decoders and/or video files.',
          ),
        ),
        ScanBehavior: v.pipe(
          TrickplayScanBehaviorSchema,
          v.description(
            'Gets or sets the behavior used by trickplay provider on library scan/update.',
          ),
        ),
        ProcessPriority: v.pipe(
          ProcessPriorityClassSchema,
          v.description('Gets or sets the process priority for the ffmpeg process.'),
        ),
        Interval: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the interval, in ms, between each new trickplay image.'),
        ),
        WidthResolutions: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'Gets or sets the target width resolutions, in px, to generates preview images for.',
          ),
        ),
        TileWidth: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets number of tile images to allow in X dimension.'),
        ),
        TileHeight: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets number of tile images to allow in Y dimension.'),
        ),
        Qscale: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the ffmpeg output quality level.'),
        ),
        JpegQuality: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the jpeg quality to use for image tiles.'),
        ),
        ProcessThreads: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the number of threads to be used by ffmpeg.'),
        ),
      }),
    ),
    v.description('Class TrickplayOptions.'),
  ),
  v.metadata({ ref: 'TrickplayOptions' }),
)

export type TrickplayOptions = v.InferOutput<typeof TrickplayOptionsSchema>

export const ServerConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        LogFileRetentionDays: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the number of days we should retain log files.'),
        ),
        IsStartupWizardCompleted: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether this instance is first run.'),
        ),
        CachePath: v.pipe(v.nullable(v.string()), v.description('Gets or sets the cache path.')),
        PreviousVersion: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Gets or sets the last known version that was ran using the configuration.',
          ),
        ),
        PreviousVersionStr: v.pipe(
          v.nullable(v.string()),
          v.description(
            "Gets or sets the stringified PreviousVersion to be stored/loaded,\nbecause System.Version itself isn't xml-serializable.",
          ),
        ),
        EnableMetrics: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether to enable prometheus metrics exporting.',
          ),
        ),
        EnableNormalizedItemByNameIds: v.boolean(),
        IsPortAuthorized: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this instance is port authorized.',
          ),
        ),
        QuickConnectAvailable: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether quick connect is available for use on this server.',
          ),
        ),
        EnableCaseSensitiveItemIds: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether [enable case-sensitive item ids].',
          ),
        ),
        DisableLiveTvChannelUserDataName: v.boolean(),
        MetadataPath: v.pipe(v.string(), v.description('Gets or sets the metadata path.')),
        PreferredMetadataLanguage: v.pipe(
          v.string(),
          v.description('Gets or sets the preferred metadata language.'),
        ),
        MetadataCountryCode: v.pipe(
          v.string(),
          v.description('Gets or sets the metadata country code.'),
        ),
        SortReplaceCharacters: v.pipe(
          v.array(v.string()),
          v.description(
            "Gets or sets characters to be replaced with a ' ' in strings to create a sort name.",
          ),
        ),
        SortRemoveCharacters: v.pipe(
          v.array(v.string()),
          v.description(
            'Gets or sets characters to be removed from strings to create a sort name.',
          ),
        ),
        SortRemoveWords: v.pipe(
          v.array(v.string()),
          v.description('Gets or sets words to be removed from strings to create a sort name.'),
        ),
        MinResumePct: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Gets or sets the minimum percentage of an item that must be played in order for playstate to be updated.',
          ),
        ),
        MaxResumePct: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Gets or sets the maximum percentage of an item that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
          ),
        ),
        MinResumeDurationSeconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Gets or sets the minimum duration that an item must have in order to be eligible for playstate updates..',
          ),
        ),
        MinAudiobookResume: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Gets or sets the minimum minutes of a book that must be played in order for playstate to be updated.',
          ),
        ),
        MaxAudiobookResume: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Gets or sets the remaining minutes of a book that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
          ),
        ),
        InactiveSessionThreshold: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Gets or sets the threshold in minutes after a inactive session gets closed automatically.\nIf set to 0 the check for inactive sessions gets disabled.',
          ),
        ),
        LibraryMonitorDelay: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Gets or sets the delay in seconds that we will wait after a file system change to try and discover what has been added/removed\nSome delay is necessary with some items because their creation is not atomic.  It involves the creation of several\ndifferent directories and files.',
          ),
        ),
        LibraryUpdateDuration: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Gets or sets the duration in seconds that we will wait after a library updated event before executing the library changed notification.',
          ),
        ),
        CacheSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the maximum amount of items to cache.'),
        ),
        ImageSavingConvention: v.pipe(
          ImageSavingConventionSchema,
          v.description('Gets or sets the image saving convention.'),
        ),
        MetadataOptions: v.array(MetadataOptionsSchema),
        SkipDeserializationForBasicTypes: v.boolean(),
        ServerName: v.string(),
        UICulture: v.string(),
        SaveMetadataHidden: v.boolean(),
        ContentTypes: v.array(NameValuePairSchema),
        RemoteClientBitrateLimit: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        EnableFolderView: v.boolean(),
        EnableGroupingMoviesIntoCollections: v.boolean(),
        EnableGroupingShowsIntoCollections: v.boolean(),
        DisplaySpecialsWithinSeasons: v.boolean(),
        CodecsUsed: v.array(v.string()),
        PluginRepositories: v.array(RepositoryInfoSchema),
        EnableExternalContentInSuggestions: v.boolean(),
        ImageExtractionTimeoutMs: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        PathSubstitutions: v.array(PathSubstitutionSchema),
        EnableSlowResponseWarning: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether slow server responses should be logged as a warning.',
          ),
        ),
        SlowResponseThresholdMs: v.pipe(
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
          v.description('Gets or sets the threshold for the slow response time warning in ms.'),
        ),
        CorsHosts: v.pipe(v.array(v.string()), v.description('Gets or sets the cors hosts.')),
        ActivityLogRetentionDays: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the number of days we should retain activity logs.'),
        ),
        LibraryScanFanoutConcurrency: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the how the library scan fans out.'),
        ),
        LibraryMetadataRefreshConcurrency: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the how many metadata refreshes can run concurrently.'),
        ),
        AllowClientLogUpload: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether clients should be allowed to upload logs.',
          ),
        ),
        DummyChapterDuration: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Gets or sets the dummy chapter duration in seconds, use 0 (zero) or less to disable generation altogether.',
          ),
        ),
        ChapterImageResolution: v.pipe(
          ImageResolutionSchema,
          v.description('Gets or sets the chapter image resolution.'),
        ),
        ParallelImageEncodingLimit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the limit for parallel image encoding.'),
        ),
        CastReceiverApplications: v.pipe(
          v.array(CastReceiverApplicationSchema),
          v.description('Gets or sets the list of cast receiver applications.'),
        ),
        TrickplayOptions: v.pipe(
          TrickplayOptionsSchema,
          v.description('Gets or sets the trickplay options.'),
        ),
        EnableLegacyAuthorization: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether old authorization methods are allowed.',
          ),
        ),
      }),
    ),
    v.description('Represents the server configuration.'),
  ),
  v.metadata({ ref: 'ServerConfiguration' }),
)

export type ServerConfiguration = v.InferOutput<typeof ServerConfigurationSchema>

export const ServerDiscoveryInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Address: v.pipe(v.string(), v.description('Gets the address.')),
        Id: v.pipe(v.string(), v.description('Gets the server identifier.')),
        Name: v.pipe(v.string(), v.description('Gets the name.')),
        EndpointAddress: v.pipe(
          v.nullable(v.string()),
          v.description('Gets the endpoint address.'),
        ),
      }),
    ),
    v.description('The server discovery info model.'),
  ),
  v.metadata({ ref: 'ServerDiscoveryInfo' }),
)

export type ServerDiscoveryInfo = v.InferOutput<typeof ServerDiscoveryInfoSchema>

export const SetChannelMappingDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      ProviderId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Gets or sets the provider id.'),
      ),
      TunerChannelId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Gets or sets the tuner channel id.'),
      ),
      ProviderChannelId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Gets or sets the provider channel id.'),
      ),
    }),
    v.description('Set channel mapping dto.'),
  ),
  v.metadata({ ref: 'SetChannelMappingDto' }),
)

export type SetChannelMappingDto = v.InferOutput<typeof SetChannelMappingDtoSchema>

export const SetPlaylistItemRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        PlaylistItemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the playlist identifier of the playing item.'),
        ),
      }),
    ),
    v.description('Class SetPlaylistItemRequestDto.'),
  ),
  v.metadata({ ref: 'SetPlaylistItemRequestDto' }),
)

export type SetPlaylistItemRequestDto = v.InferOutput<typeof SetPlaylistItemRequestDtoSchema>

export const SetRepeatModeRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Mode: v.pipe(GroupRepeatModeSchema, v.description('Enum GroupRepeatMode.')),
      }),
    ),
    v.description('Class SetRepeatModeRequestDto.'),
  ),
  v.metadata({ ref: 'SetRepeatModeRequestDto' }),
)

export type SetRepeatModeRequestDto = v.InferOutput<typeof SetRepeatModeRequestDtoSchema>

export const SetShuffleModeRequestDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Mode: v.pipe(GroupShuffleModeSchema, v.description('Enum GroupShuffleMode.')),
      }),
    ),
    v.description('Class SetShuffleModeRequestDto.'),
  ),
  v.metadata({ ref: 'SetShuffleModeRequestDto' }),
)

export type SetShuffleModeRequestDto = v.InferOutput<typeof SetShuffleModeRequestDtoSchema>

export const SpecialViewOptionDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets view option name.')),
        Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets view option id.')),
      }),
    ),
    v.description('Special view option dto.'),
  ),
  v.metadata({ ref: 'SpecialViewOptionDto' }),
)

export type SpecialViewOptionDto = v.InferOutput<typeof SpecialViewOptionDtoSchema>

export const StartupConfigurationDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        ServerName: v.pipe(v.nullable(v.string()), v.description('Gets or sets the server name.')),
        UICulture: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets UI language culture.'),
        ),
        MetadataCountryCode: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the metadata country code.'),
        ),
        PreferredMetadataLanguage: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the preferred language for the metadata.'),
        ),
      }),
    ),
    v.description('The startup configuration DTO.'),
  ),
  v.metadata({ ref: 'StartupConfigurationDto' }),
)

export type StartupConfigurationDto = v.InferOutput<typeof StartupConfigurationDtoSchema>

export const StartupRemoteAccessDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      EnableRemoteAccess: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether enable remote access.'),
      ),
    }),
    v.description('Startup remote access dto.'),
  ),
  v.metadata({ ref: 'StartupRemoteAccessDto' }),
)

export type StartupRemoteAccessDto = v.InferOutput<typeof StartupRemoteAccessDtoSchema>

export const StartupUserDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the username.')),
        Password: v.pipe(
          v.nullable(v.string()),
          v.description("Gets or sets the user's password."),
        ),
      }),
    ),
    v.description('The startup user DTO.'),
  ),
  v.metadata({ ref: 'StartupUserDto' }),
)

export type StartupUserDto = v.InferOutput<typeof StartupUserDtoSchema>

export const SystemInfoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      LocalAddress: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the local address.')),
      ),
      ServerName: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the name of the server.')),
      ),
      Version: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the server version.')),
      ),
      ProductName: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the product name. This is the AssemblyProduct name.'),
        ),
      ),
      OperatingSystem: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the operating system.'),
          v.metadata({ deprecated: true }),
        ),
      ),
      Id: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the id.'))),
      StartupWizardCompleted: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether the startup wizard is completed.'),
        ),
      ),
      OperatingSystemDisplayName: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the display name of the operating system.'),
          v.metadata({ deprecated: true }),
        ),
      ),
      PackageName: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the package name.')),
      ),
      HasPendingRestart: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this instance has pending restart.',
          ),
        ),
      ),
      IsShuttingDown: v.optional(v.boolean()),
      SupportsLibraryMonitor: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [supports library monitor].'),
        ),
      ),
      WebSocketPortNumber: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the web socket port number.'),
        ),
      ),
      CompletedInstallations: v.optional(
        v.pipe(
          v.nullable(v.array(InstallationInfoSchema)),
          v.description('Gets or sets the completed installations.'),
        ),
      ),
      CanSelfRestart: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Gets or sets a value indicating whether this instance can self restart.'),
        v.metadata({ deprecated: true }),
      ),
      CanLaunchWebBrowser: v.pipe(v.optional(v.boolean(), false), v.metadata({ deprecated: true })),
      ProgramDataPath: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the program data path.'),
          v.metadata({ deprecated: true }),
        ),
      ),
      WebPath: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the web UI resources path.'),
          v.metadata({ deprecated: true }),
        ),
      ),
      ItemsByNamePath: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the items by name path.'),
          v.metadata({ deprecated: true }),
        ),
      ),
      CachePath: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the cache path.'),
          v.metadata({ deprecated: true }),
        ),
      ),
      LogPath: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the log path.'),
          v.metadata({ deprecated: true }),
        ),
      ),
      InternalMetadataPath: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the internal metadata path.'),
          v.metadata({ deprecated: true }),
        ),
      ),
      TranscodingTempPath: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the transcode path.'),
          v.metadata({ deprecated: true }),
        ),
      ),
      CastReceiverApplications: v.optional(
        v.pipe(
          v.nullable(v.array(CastReceiverApplicationSchema)),
          v.description('Gets or sets the list of cast receiver applications.'),
        ),
      ),
      HasUpdateAvailable: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Gets or sets a value indicating whether this instance has update available.',
        ),
        v.metadata({ deprecated: true }),
      ),
      EncoderLocation: v.pipe(
        v.optional(v.nullable(v.string()), 'System'),
        v.metadata({ deprecated: true }),
      ),
      SystemArchitecture: v.pipe(
        v.optional(v.nullable(v.string()), 'X64'),
        v.metadata({ deprecated: true }),
      ),
    }),
    v.description('Class SystemInfo.'),
  ),
  v.metadata({ ref: 'SystemInfo' }),
)

export type SystemInfo = v.InferOutput<typeof SystemInfoSchema>

export const SystemStorageDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      ProgramDataFolder: v.pipe(
        FolderStorageDtoSchema,
        v.description('Gets or sets the Storage information of the program data folder.'),
      ),
      WebFolder: v.pipe(
        FolderStorageDtoSchema,
        v.description('Gets or sets the Storage information of the web UI resources folder.'),
      ),
      ImageCacheFolder: v.pipe(
        FolderStorageDtoSchema,
        v.description(
          'Gets or sets the Storage information of the folder where images are cached.',
        ),
      ),
      CacheFolder: v.pipe(
        FolderStorageDtoSchema,
        v.description('Gets or sets the Storage information of the cache folder.'),
      ),
      LogFolder: v.pipe(
        FolderStorageDtoSchema,
        v.description(
          'Gets or sets the Storage information of the folder where logfiles are saved to.',
        ),
      ),
      InternalMetadataFolder: v.pipe(
        FolderStorageDtoSchema,
        v.description(
          'Gets or sets the Storage information of the folder where metadata is stored.',
        ),
      ),
      TranscodingTempFolder: v.pipe(
        FolderStorageDtoSchema,
        v.description('Gets or sets the Storage information of the transcoding cache.'),
      ),
      Libraries: v.pipe(
        v.array(LibraryStorageDtoSchema),
        v.description('Gets or sets the storage informations of all libraries.'),
      ),
    }),
    v.description('Contains informations about the systems storage.'),
  ),
  v.metadata({ ref: 'SystemStorageDto' }),
)

export type SystemStorageDto = v.InferOutput<typeof SystemStorageDtoSchema>

export const TimerInfoDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the Id of the recording.')),
      Type: v.nullable(v.string()),
      ServerId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the server identifier.'),
      ),
      ExternalId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the external identifier.'),
      ),
      ChannelId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets or sets the channel id of the recording.'),
      ),
      ExternalChannelId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the external channel identifier.'),
      ),
      ChannelName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the channel name of the recording.'),
      ),
      ChannelPrimaryImageTag: v.nullable(v.string()),
      ProgramId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the program identifier.'),
      ),
      ExternalProgramId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the external program identifier.'),
      ),
      Name: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the name of the recording.'),
      ),
      Overview: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the description of the recording.'),
      ),
      StartDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets or sets the start date of the recording, in UTC.'),
      ),
      EndDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets or sets the end date of the recording, in UTC.'),
      ),
      ServiceName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the name of the service.'),
      ),
      Priority: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Gets or sets the priority.'),
      ),
      PrePaddingSeconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Gets or sets the pre padding seconds.'),
      ),
      PostPaddingSeconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Gets or sets the post padding seconds.'),
      ),
      IsPrePaddingRequired: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether this instance is pre padding required.',
        ),
      ),
      ParentBackdropItemId: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Gets or sets the Id of the Parent that has a backdrop if the item does not have one.',
        ),
      ),
      ParentBackdropImageTags: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Gets or sets the parent backdrop image tags.'),
      ),
      IsPostPaddingRequired: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether this instance is post padding required.',
        ),
      ),
      KeepUntil: KeepUntilSchema,
      Status: v.pipe(RecordingStatusSchema, v.description('Gets or sets the status.')),
      SeriesTimerId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the series timer identifier.'),
      ),
      ExternalSeriesTimerId: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the external series timer identifier.'),
      ),
      RunTimeTicks: v.pipe(
        v.nullable(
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
        v.description('Gets or sets the run time ticks.'),
      ),
      ProgramInfo: v.pipe(
        v.nullable(BaseItemDtoSchema),
        v.description('Gets or sets the program information.'),
      ),
    }),
  ),
  v.metadata({ ref: 'TimerInfoDto' }),
)

export type TimerInfoDto = v.InferOutput<typeof TimerInfoDtoSchema>

export const TimerInfoDtoQueryResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Items: v.pipe(v.array(TimerInfoDtoSchema), v.description('Gets or sets the items.')),
        TotalRecordCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the total number of records available.'),
        ),
        StartIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the index of the first record in Items.'),
        ),
      }),
    ),
    v.description('Query result container.'),
  ),
  v.metadata({ ref: 'TimerInfoDtoQueryResult' }),
)

export type TimerInfoDtoQueryResult = v.InferOutput<typeof TimerInfoDtoQueryResultSchema>

export const TrailerInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        OriginalTitle: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the original title.'),
        ),
        Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
        MetadataLanguage: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the metadata language.'),
        ),
        MetadataCountryCode: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the metadata country code.'),
        ),
        ProviderIds: v.pipe(
          v.nullable(v.record(v.string(), v.nullable(v.string()))),
          v.description('Gets or sets the provider ids.'),
        ),
        Year: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the year.'),
        ),
        IndexNumber: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        ParentIndexNumber: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        PremiereDate: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        IsAutomated: v.boolean(),
      }),
    ),
    v.description('The lookup info for trailers.'),
  ),
  v.metadata({ ref: 'TrailerInfo' }),
)

export type TrailerInfo = v.InferOutput<typeof TrailerInfoSchema>

export const TrailerInfoRemoteSearchQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      SearchInfo: v.pipe(
        v.nullable(TrailerInfoSchema),
        v.description('The lookup info for trailers.'),
      ),
      ItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      SearchProviderName: v.pipe(
        v.nullable(v.string()),
        v.description('Gets or sets the provider name to search within if set.'),
      ),
      IncludeDisabledProviders: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether disabled providers should be included.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TrailerInfoRemoteSearchQuery' }),
)

export type TrailerInfoRemoteSearchQuery = v.InferOutput<typeof TrailerInfoRemoteSearchQuerySchema>

export const UpdateLibraryOptionsDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gets or sets the library item id.'),
        ),
        LibraryOptions: v.pipe(
          v.nullable(LibraryOptionsSchema),
          v.description('Gets or sets library options.'),
        ),
      }),
    ),
    v.description('Update library options dto.'),
  ),
  v.metadata({ ref: 'UpdateLibraryOptionsDto' }),
)

export type UpdateLibraryOptionsDto = v.InferOutput<typeof UpdateLibraryOptionsDtoSchema>

export const UpdateMediaPathRequestDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Gets or sets the library name.'),
      ),
      PathInfo: v.pipe(
        MediaPathInfoSchema,
        v.description('Gets or sets library folder path information.'),
      ),
    }),
    v.description('Update library options dto.'),
  ),
  v.metadata({ ref: 'UpdateMediaPathRequestDto' }),
)

export type UpdateMediaPathRequestDto = v.InferOutput<typeof UpdateMediaPathRequestDtoSchema>

export const UpdatePlaylistDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the name of the new playlist.'),
        ),
        Ids: v.pipe(
          v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
          v.description('Gets or sets item ids of the playlist.'),
        ),
        Users: v.pipe(
          v.nullable(v.array(PlaylistUserPermissionsSchema)),
          v.description('Gets or sets the playlist users.'),
        ),
        IsPublic: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether the playlist is public.'),
        ),
      }),
    ),
    v.description(
      'Update existing playlist dto. Fields set to `null` will not be updated and keep their current values.',
    ),
  ),
  v.metadata({ ref: 'UpdatePlaylistDto' }),
)

export type UpdatePlaylistDto = v.InferOutput<typeof UpdatePlaylistDtoSchema>

export const UpdatePlaylistUserDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        CanEdit: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether the user can edit the playlist.'),
        ),
      }),
    ),
    v.description(
      'Update existing playlist user dto. Fields set to `null` will not be updated and keep their current values.',
    ),
  ),
  v.metadata({ ref: 'UpdatePlaylistUserDto' }),
)

export type UpdatePlaylistUserDto = v.InferOutput<typeof UpdatePlaylistUserDtoSchema>

export const UpdateUserItemDataDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Rating: v.pipe(v.nullable(v.number()), v.description('Gets or sets the rating.')),
        PlayedPercentage: v.pipe(
          v.nullable(v.number()),
          v.description('Gets or sets the played percentage.'),
        ),
        UnplayedItemCount: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the unplayed item count.'),
        ),
        PlaybackPositionTicks: v.pipe(
          v.nullable(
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
          v.description('Gets or sets the playback position ticks.'),
        ),
        PlayCount: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Gets or sets the play count.'),
        ),
        IsFavorite: v.pipe(
          v.nullable(v.boolean()),
          v.description('Gets or sets a value indicating whether this instance is favorite.'),
        ),
        Likes: v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UpdateUserItemDataDto is likes.',
          ),
        ),
        LastPlayedDate: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Gets or sets the last played date.'),
        ),
        Played: v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is played.',
          ),
        ),
        Key: v.pipe(v.nullable(v.string()), v.description('Gets or sets the key.')),
        ItemId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the item identifier.')),
      }),
    ),
    v.description('This is used by the api to get information about a item user data.'),
  ),
  v.metadata({ ref: 'UpdateUserItemDataDto' }),
)

export type UpdateUserItemDataDto = v.InferOutput<typeof UpdateUserItemDataDtoSchema>

export const UpdateUserPasswordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        CurrentPassword: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the current sha1-hashed password.'),
        ),
        CurrentPw: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the current plain text password.'),
        ),
        NewPw: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the new plain text password.'),
        ),
        ResetPassword: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether to reset the password.'),
        ),
      }),
    ),
    v.description('The update user password request body.'),
  ),
  v.metadata({ ref: 'UpdateUserPassword' }),
)

export type UpdateUserPassword = v.InferOutput<typeof UpdateUserPasswordSchema>

export const UploadSubtitleDtoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Language: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Gets or sets the subtitle language.'),
      ),
      Format: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Gets or sets the subtitle format.'),
      ),
      IsForced: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether the subtitle is forced.'),
      ),
      IsHearingImpaired: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether the subtitle is for hearing impaired.',
        ),
      ),
      Data: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Gets or sets the subtitle data.'),
      ),
    }),
    v.description('Upload subtitles dto.'),
  ),
  v.metadata({ ref: 'UploadSubtitleDto' }),
)

export type UploadSubtitleDto = v.InferOutput<typeof UploadSubtitleDtoSchema>

export const UtcTimeResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        RequestReceptionTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets the UTC time when request has been received.'),
        ),
        ResponseTransmissionTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets the UTC time when response has been sent.'),
        ),
      }),
    ),
    v.description('Class UtcTimeResponse.'),
  ),
  v.metadata({ ref: 'UtcTimeResponse' }),
)

export type UtcTimeResponse = v.InferOutput<typeof UtcTimeResponseSchema>

export const ValidatePathDtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        ValidateWritable: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether validate if path is writable.'),
        ),
        Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
        IsFile: v.pipe(v.nullable(v.boolean()), v.description('Gets or sets is path file.')),
      }),
    ),
    v.description('Validate path object.'),
  ),
  v.metadata({ ref: 'ValidatePathDto' }),
)

export type ValidatePathDto = v.InferOutput<typeof ValidatePathDtoSchema>

export const VirtualFolderInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
        Locations: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the locations.'),
        ),
        CollectionType: v.pipe(
          v.nullable(CollectionTypeOptionsSchema),
          v.description('Gets or sets the type of the collection.'),
        ),
        LibraryOptions: v.nullable(LibraryOptionsSchema),
        ItemId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the item identifier.')),
        PrimaryImageItemId: v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the primary image item identifier.'),
        ),
        RefreshProgress: v.nullable(v.number()),
        RefreshStatus: v.nullable(v.string()),
      }),
    ),
    v.description("Used to hold information about a user's list of configured virtual folders."),
  ),
  v.metadata({ ref: 'VirtualFolderInfo' }),
)

export type VirtualFolderInfo = v.InferOutput<typeof VirtualFolderInfoSchema>

export const WebSocketMessageSchema = v.pipe(
  v.pipe(
    v.union([InboundWebSocketMessageSchema, OutboundWebSocketMessageSchema]),
    v.description('Represents the possible websocket types'),
  ),
  v.metadata({ ref: 'WebSocketMessage' }),
)

export type WebSocketMessage = v.InferOutput<typeof WebSocketMessageSchema>

export const XbmcMetadataOptionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      UserId: v.nullable(v.string()),
      ReleaseDateFormat: v.string(),
      SaveImagePathsInNfo: v.boolean(),
      EnablePathSubstitution: v.boolean(),
      EnableExtraThumbsDuplication: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'XbmcMetadataOptions' }),
)

export type XbmcMetadataOptions = v.InferOutput<typeof XbmcMetadataOptionsSchema>

export const CustomAuthenticationSecurityScheme = {
  type: 'apiKey',
  description: 'API key header parameter',
  name: 'Authorization',
  in: 'header',
}
