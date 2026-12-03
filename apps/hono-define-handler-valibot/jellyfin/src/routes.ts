import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DynamicDayOfWeekSchema = v.pipe(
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
)

export type DynamicDayOfWeek = v.InferOutput<typeof DynamicDayOfWeekSchema>

export const AccessScheduleSchema = v.pipe(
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
)

export type AccessSchedule = v.InferOutput<typeof AccessScheduleSchema>

export const LogLevelSchema = v.picklist([
  'Trace',
  'Debug',
  'Information',
  'Warning',
  'Error',
  'Critical',
  'None',
])

export type LogLevel = v.InferOutput<typeof LogLevelSchema>

export const ActivityLogEntrySchema = v.pipe(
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
)

export type ActivityLogEntry = v.InferOutput<typeof ActivityLogEntrySchema>

export const SessionMessageTypeSchema = v.pipe(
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
)

export type SessionMessageType = v.InferOutput<typeof SessionMessageTypeSchema>

export const ActivityLogEntryMessageSchema = v.pipe(
  v.strictObject({
    Data: v.optional(
      v.pipe(v.nullable(v.array(ActivityLogEntrySchema)), v.description('Gets or sets the data.')),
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
)

export type ActivityLogEntryMessage = v.InferOutput<typeof ActivityLogEntryMessageSchema>

export const ActivityLogEntryQueryResultSchema = v.pipe(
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
)

export type ActivityLogEntryQueryResult = v.InferOutput<typeof ActivityLogEntryQueryResultSchema>

export const ActivityLogEntryStartMessageSchema = v.pipe(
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
)

export type ActivityLogEntryStartMessage = v.InferOutput<typeof ActivityLogEntryStartMessageSchema>

export const ActivityLogEntryStopMessageSchema = v.pipe(
  v.strictObject({
    MessageType: v.pipe(
      v.optional(SessionMessageTypeSchema, 'ActivityLogEntryStop'),
      v.description('The different kinds of messages that are used in the WebSocket api.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Activity log entry stop message.'),
)

export type ActivityLogEntryStopMessage = v.InferOutput<typeof ActivityLogEntryStopMessageSchema>

export const ActivityLogSortBySchema = v.pipe(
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
)

export type ActivityLogSortBy = v.InferOutput<typeof ActivityLogSortBySchema>

export const MediaPathInfoSchema = v.partial(v.strictObject({ Path: v.string() }))

export type MediaPathInfo = v.InferOutput<typeof MediaPathInfoSchema>

export const EmbeddedSubtitleOptionsSchema = v.pipe(
  v.picklist(['AllowAll', 'AllowText', 'AllowImage', 'AllowNone']),
  v.description('An enum representing the options to disable embedded subs.'),
)

export type EmbeddedSubtitleOptions = v.InferOutput<typeof EmbeddedSubtitleOptionsSchema>

export const ImageTypeSchema = v.pipe(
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
)

export type ImageType = v.InferOutput<typeof ImageTypeSchema>

export const ImageOptionSchema = v.partial(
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
)

export type ImageOption = v.InferOutput<typeof ImageOptionSchema>

export const TypeOptionsSchema = v.partial(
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
)

export type TypeOptions = v.InferOutput<typeof TypeOptionsSchema>

export const LibraryOptionsSchema = v.strictObject({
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
    v.pipe(v.nullable(v.string()), v.description('Gets or sets the preferred metadata language.')),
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
})

export type LibraryOptions = v.InferOutput<typeof LibraryOptionsSchema>

export const AddVirtualFolderDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      LibraryOptions: v.pipe(
        v.nullable(LibraryOptionsSchema),
        v.description('Gets or sets library options.'),
      ),
    }),
  ),
  v.description('Add virtual folder dto.'),
)

export type AddVirtualFolderDto = v.InferOutput<typeof AddVirtualFolderDtoSchema>

export const SongInfoSchema = v.partial(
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
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
)

export type SongInfo = v.InferOutput<typeof SongInfoSchema>

export const AlbumInfoSchema = v.partial(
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
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
)

export type AlbumInfo = v.InferOutput<typeof AlbumInfoSchema>

export const AlbumInfoRemoteSearchQuerySchema = v.partial(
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
)

export type AlbumInfoRemoteSearchQuery = v.InferOutput<typeof AlbumInfoRemoteSearchQuerySchema>

export const ExtraTypeSchema = v.picklist([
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
])

export type ExtraType = v.InferOutput<typeof ExtraTypeSchema>

export const Video3DFormatSchema = v.picklist([
  'HalfSideBySide',
  'FullSideBySide',
  'FullTopAndBottom',
  'HalfTopAndBottom',
  'MVC',
])

export type Video3DFormat = v.InferOutput<typeof Video3DFormatSchema>

export const ExternalUrlSchema = v.partial(
  v.strictObject({
    Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
    Url: v.pipe(v.nullable(v.string()), v.description('Gets or sets the type of the item.')),
  }),
)

export type ExternalUrl = v.InferOutput<typeof ExternalUrlSchema>

export const MediaProtocolSchema = v.picklist(['File', 'Http', 'Rtmp', 'Rtsp', 'Udp', 'Rtp', 'Ftp'])

export type MediaProtocol = v.InferOutput<typeof MediaProtocolSchema>

export const MediaSourceTypeSchema = v.pipe(
  v.picklist(['Default', 'Grouping', 'Placeholder']),
  v.description('The type of a media source.'),
)

export type MediaSourceType = v.InferOutput<typeof MediaSourceTypeSchema>

export const VideoTypeSchema = v.pipe(
  v.picklist(['VideoFile', 'Iso', 'Dvd', 'BluRay']),
  v.description('Enum VideoType.'),
)

export type VideoType = v.InferOutput<typeof VideoTypeSchema>

export const IsoTypeSchema = v.pipe(v.picklist(['Dvd', 'BluRay']), v.description('Enum IsoType.'))

export type IsoType = v.InferOutput<typeof IsoTypeSchema>

export const VideoRangeSchema = v.pipe(
  v.picklist(['Unknown', 'SDR', 'HDR']),
  v.description('An enum representing video ranges.'),
)

export type VideoRange = v.InferOutput<typeof VideoRangeSchema>

export const VideoRangeTypeSchema = v.pipe(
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
)

export type VideoRangeType = v.InferOutput<typeof VideoRangeTypeSchema>

export const AudioSpatialFormatSchema = v.pipe(
  v.picklist(['None', 'DolbyAtmos', 'DTSX']),
  v.description('An enum representing formats of spatial audio.'),
)

export type AudioSpatialFormat = v.InferOutput<typeof AudioSpatialFormatSchema>

export const MediaStreamTypeSchema = v.pipe(
  v.picklist(['Audio', 'Video', 'Subtitle', 'EmbeddedImage', 'Data', 'Lyric']),
  v.description('Enum MediaStreamType.'),
)

export type MediaStreamType = v.InferOutput<typeof MediaStreamTypeSchema>

export const SubtitleDeliveryMethodSchema = v.pipe(
  v.picklist(['Encode', 'Embed', 'External', 'Hls', 'Drop']),
  v.description('Delivery method to use during playback of a specific subtitle format.'),
)

export type SubtitleDeliveryMethod = v.InferOutput<typeof SubtitleDeliveryMethodSchema>

export const MediaStreamSchema = v.pipe(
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
    Comment: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the comment.'))),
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
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description('Gets or sets the average frame rate.'),
      ),
    ),
    RealFrameRate: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description('Gets or sets the real frame rate.'),
      ),
    ),
    ReferenceFrameRate: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description(
          'Gets the framerate used as reference.\nPrefer AverageFrameRate, if that is null or an unrealistic value\nthen fallback to RealFrameRate.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    Profile: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the profile.'))),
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
)

export type MediaStream = v.InferOutput<typeof MediaStreamSchema>

export const MediaAttachmentSchema = v.pipe(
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
      DeliveryUrl: v.pipe(v.nullable(v.string()), v.description('Gets or sets the delivery URL.')),
    }),
  ),
  v.description('Class MediaAttachment.'),
)

export type MediaAttachment = v.InferOutput<typeof MediaAttachmentSchema>

export const TransportStreamTimestampSchema = v.pipe(
  v.picklist(['None', 'Zero', 'Valid']),
  v.description('The type of timestamps used in a transport stream.'),
)

export type TransportStreamTimestamp = v.InferOutput<typeof TransportStreamTimestampSchema>

export const MediaStreamProtocolSchema = v.pipe(
  v.picklist(['http', 'hls']),
  v.description('Media streaming protocol.\nLowercase for backwards compatibility.'),
)

export type MediaStreamProtocol = v.InferOutput<typeof MediaStreamProtocolSchema>

export const MediaSourceInfoSchema = v.strictObject({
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
})

export type MediaSourceInfo = v.InferOutput<typeof MediaSourceInfoSchema>

export const PlayAccessSchema = v.pipe(
  v.picklist(['Full', 'None']),
  v.description('The play access of an item.'),
)

export type PlayAccess = v.InferOutput<typeof PlayAccessSchema>

export const MediaUrlSchema = v.partial(
  v.strictObject({ Url: v.nullable(v.string()), Name: v.nullable(v.string()) }),
)

export type MediaUrl = v.InferOutput<typeof MediaUrlSchema>

export const BaseItemKindSchema = v.pipe(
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
)

export type BaseItemKind = v.InferOutput<typeof BaseItemKindSchema>

export const PersonKindSchema = v.pipe(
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
)

export type PersonKind = v.InferOutput<typeof PersonKindSchema>

export const BaseItemPersonSchema = v.pipe(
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
)

export type BaseItemPerson = v.InferOutput<typeof BaseItemPersonSchema>

export const NameGuidPairSchema = v.partial(
  v.strictObject({
    Name: v.nullable(v.string()),
    Id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type NameGuidPair = v.InferOutput<typeof NameGuidPairSchema>

export const UserItemDataDtoSchema = v.pipe(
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
)

export type UserItemDataDto = v.InferOutput<typeof UserItemDataDtoSchema>

export const DayOfWeekSchema = v.picklist([
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
])

export type DayOfWeek = v.InferOutput<typeof DayOfWeekSchema>

export const CollectionTypeSchema = v.pipe(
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
)

export type CollectionType = v.InferOutput<typeof CollectionTypeSchema>

export const ChapterInfoSchema = v.pipe(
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
)

export type ChapterInfo = v.InferOutput<typeof ChapterInfoSchema>

export const TrickplayInfoDtoSchema = v.pipe(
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
)

export type TrickplayInfoDto = v.InferOutput<typeof TrickplayInfoDtoSchema>

export const LocationTypeSchema = v.pipe(
  v.picklist(['FileSystem', 'Remote', 'Virtual', 'Offline']),
  v.description('Enum LocationType.'),
)

export type LocationType = v.InferOutput<typeof LocationTypeSchema>

export const MediaTypeSchema = v.pipe(
  v.picklist(['Unknown', 'Video', 'Audio', 'Photo', 'Book']),
  v.description('Media types.'),
)

export type MediaType = v.InferOutput<typeof MediaTypeSchema>

export const MetadataFieldSchema = v.pipe(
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
)

export type MetadataField = v.InferOutput<typeof MetadataFieldSchema>

export const ImageOrientationSchema = v.picklist([
  'TopLeft',
  'TopRight',
  'BottomRight',
  'BottomLeft',
  'LeftTop',
  'RightTop',
  'RightBottom',
  'LeftBottom',
])

export type ImageOrientation = v.InferOutput<typeof ImageOrientationSchema>

export const ChannelTypeSchema = v.pipe(
  v.picklist(['TV', 'Radio']),
  v.description('Enum ChannelType.'),
)

export type ChannelType = v.InferOutput<typeof ChannelTypeSchema>

export const ProgramAudioSchema = v.picklist([
  'Mono',
  'Stereo',
  'Dolby',
  'DolbyDigital',
  'Thx',
  'Atmos',
])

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
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    AirsAfterSeasonNumber: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    AirsBeforeEpisodeNumber: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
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
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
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
      v.pipe(v.nullable(v.array(MediaUrlSchema)), v.description('Gets or sets the trailer urls.')),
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
      v.pipe(v.nullable(v.array(BaseItemPersonSchema)), v.description('Gets or sets the people.')),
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
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
        v.nullable(v.record(v.string(), v.nullable(v.record(v.string(), TrickplayInfoDtoSchema)))),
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
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    Height: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    SeriesTimerId: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Gets or sets the series timer identifier.')),
    ),
    ProgramId: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Gets or sets the program identifier.')),
    ),
    ChannelPrimaryImageTag: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Gets or sets the channel primary image tag.')),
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
      v.pipe(v.nullable(ChannelTypeSchema), v.description('Gets or sets the type of the channel.')),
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
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description('Gets or sets the gain required for audio normalization.'),
      ),
    ),
    AlbumNormalizationGain: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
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
)

export type BaseItemDto = v.InferOutput<typeof BaseItemDtoSchema>

export const ThemeMediaResultSchema = v.pipe(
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
)

export type ThemeMediaResult = v.InferOutput<typeof ThemeMediaResultSchema>

export const AllThemeMediaResultSchema = v.partial(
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
)

export type AllThemeMediaResult = v.InferOutput<typeof AllThemeMediaResultSchema>

export const ArtistInfoSchema = v.partial(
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
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
)

export type ArtistInfo = v.InferOutput<typeof ArtistInfoSchema>

export const ArtistInfoRemoteSearchQuerySchema = v.partial(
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
)

export type ArtistInfoRemoteSearchQuery = v.InferOutput<typeof ArtistInfoRemoteSearchQuerySchema>

export const AuthenticateUserByNameSchema = v.pipe(
  v.partial(
    v.strictObject({
      Username: v.pipe(v.nullable(v.string()), v.description('Gets or sets the username.')),
      Pw: v.pipe(v.nullable(v.string()), v.description('Gets or sets the plain text password.')),
    }),
  ),
  v.description('The authenticate user by name request body.'),
)

export type AuthenticateUserByName = v.InferOutput<typeof AuthenticateUserByNameSchema>

export const AuthenticationInfoSchema = v.partial(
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
    DeviceId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the device identifier.')),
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
)

export type AuthenticationInfo = v.InferOutput<typeof AuthenticationInfoSchema>

export const AuthenticationInfoQueryResultSchema = v.pipe(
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
)

export type AuthenticationInfoQueryResult = v.InferOutput<
  typeof AuthenticationInfoQueryResultSchema
>

export const SubtitlePlaybackModeSchema = v.pipe(
  v.picklist(['Default', 'Always', 'OnlyForced', 'None', 'Smart']),
  v.description('An enum representing a subtitle playback mode.'),
)

export type SubtitlePlaybackMode = v.InferOutput<typeof SubtitlePlaybackModeSchema>

export const UserConfigurationSchema = v.pipe(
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
)

export type UserConfiguration = v.InferOutput<typeof UserConfigurationSchema>

export const UnratedItemSchema = v.pipe(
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
)

export type UnratedItem = v.InferOutput<typeof UnratedItemSchema>

export const SyncPlayUserAccessTypeSchema = v.pipe(
  v.picklist(['CreateAndJoinGroups', 'JoinGroups', 'None']),
  v.description('Enum SyncPlayUserAccessType.'),
)

export type SyncPlayUserAccessType = v.InferOutput<typeof SyncPlayUserAccessTypeSchema>

export const UserPolicySchema = v.strictObject({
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
    v.description('Gets or sets a value indicating whether this instance can manage collections.'),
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
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
      v.description('Gets or sets a value indicating what SyncPlay features the user can access.'),
    ),
  ),
})

export type UserPolicy = v.InferOutput<typeof UserPolicySchema>

export const UserDtoSchema = v.pipe(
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
)

export type UserDto = v.InferOutput<typeof UserDtoSchema>

export const PlayMethodSchema = v.pipe(
  v.picklist(['Transcode', 'DirectStream', 'DirectPlay']),
  v.description('The play method.'),
)

export type PlayMethod = v.InferOutput<typeof PlayMethodSchema>

export const RepeatModeSchema = v.pipe(
  v.picklist(['RepeatNone', 'RepeatAll', 'RepeatOne']),
  v.description('The repeat mode of a play queue.'),
)

export type RepeatMode = v.InferOutput<typeof RepeatModeSchema>

export const PlaybackOrderSchema = v.pipe(
  v.picklist(['Default', 'Shuffle']),
  v.description('Enum PlaybackOrder.'),
)

export type PlaybackOrder = v.InferOutput<typeof PlaybackOrderSchema>

export const PlayerStateInfoSchema = v.partial(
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
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Gets or sets the volume level.'),
    ),
    AudioStreamIndex: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Gets or sets the index of the now playing audio stream.'),
    ),
    SubtitleStreamIndex: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
)

export type PlayerStateInfo = v.InferOutput<typeof PlayerStateInfoSchema>

export const SessionUserInfoSchema = v.pipe(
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
      UserName: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name of the user.')),
    }),
  ),
  v.description('Class SessionUserInfo.'),
)

export type SessionUserInfo = v.InferOutput<typeof SessionUserInfoSchema>

export const GeneralCommandTypeSchema = v.pipe(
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
)

export type GeneralCommandType = v.InferOutput<typeof GeneralCommandTypeSchema>

export const DlnaProfileTypeSchema = v.picklist(['Audio', 'Video', 'Photo', 'Subtitle', 'Lyric'])

export type DlnaProfileType = v.InferOutput<typeof DlnaProfileTypeSchema>

export const DirectPlayProfileSchema = v.pipe(
  v.partial(
    v.strictObject({
      Container: v.pipe(v.string(), v.description('Gets or sets the container.')),
      AudioCodec: v.pipe(v.nullable(v.string()), v.description('Gets or sets the audio codec.')),
      VideoCodec: v.pipe(v.nullable(v.string()), v.description('Gets or sets the video codec.')),
      Type: v.pipe(DlnaProfileTypeSchema, v.description('Gets or sets the Dlna profile type.')),
    }),
  ),
  v.description('Defines the MediaBrowser.Model.Dlna.DirectPlayProfile.'),
)

export type DirectPlayProfile = v.InferOutput<typeof DirectPlayProfileSchema>

export const TranscodeSeekInfoSchema = v.pipe(
  v.picklist(['Auto', 'Bytes']),
  v.description('The transcode seek info.'),
)

export type TranscodeSeekInfo = v.InferOutput<typeof TranscodeSeekInfoSchema>

export const EncodingContextSchema = v.pipe(
  v.picklist(['Streaming', 'Static']),
  v.description('The encoding context.'),
)

export type EncodingContext = v.InferOutput<typeof EncodingContextSchema>

export const ProfileConditionTypeSchema = v.picklist([
  'Equals',
  'NotEquals',
  'LessThanEqual',
  'GreaterThanEqual',
  'EqualsAny',
])

export type ProfileConditionType = v.InferOutput<typeof ProfileConditionTypeSchema>

export const ProfileConditionValueSchema = v.picklist([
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
])

export type ProfileConditionValue = v.InferOutput<typeof ProfileConditionValueSchema>

export const ProfileConditionSchema = v.partial(
  v.strictObject({
    Condition: ProfileConditionTypeSchema,
    Property: ProfileConditionValueSchema,
    Value: v.nullable(v.string()),
    IsRequired: v.boolean(),
  }),
)

export type ProfileCondition = v.InferOutput<typeof ProfileConditionSchema>

export const TranscodingProfileSchema = v.pipe(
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
)

export type TranscodingProfile = v.InferOutput<typeof TranscodingProfileSchema>

export const ContainerProfileSchema = v.pipe(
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
)

export type ContainerProfile = v.InferOutput<typeof ContainerProfileSchema>

export const CodecTypeSchema = v.pipe(
  v.picklist(['Video', 'VideoAudio', 'Audio']),
  v.description('The codec type of a codec profile.'),
)

export type CodecType = v.InferOutput<typeof CodecTypeSchema>

export const CodecProfileSchema = v.pipe(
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
)

export type CodecProfile = v.InferOutput<typeof CodecProfileSchema>

export const SubtitleProfileSchema = v.pipe(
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
)

export type SubtitleProfile = v.InferOutput<typeof SubtitleProfileSchema>

export const DeviceProfileSchema = v.pipe(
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
)

export type DeviceProfile = v.InferOutput<typeof DeviceProfileSchema>

export const ClientCapabilitiesDtoSchema = v.pipe(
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
      AppStoreUrl: v.pipe(v.nullable(v.string()), v.description('Gets or sets the app store url.')),
      IconUrl: v.pipe(v.nullable(v.string()), v.description('Gets or sets the icon url.')),
    }),
  ),
  v.description('Client capabilities dto.'),
)

export type ClientCapabilitiesDto = v.InferOutput<typeof ClientCapabilitiesDtoSchema>

export const HardwareAccelerationTypeSchema = v.pipe(
  v.picklist(['none', 'amf', 'qsv', 'nvenc', 'v4l2m2m', 'vaapi', 'videotoolbox', 'rkmpp']),
  v.description('Enum containing hardware acceleration types.'),
)

export type HardwareAccelerationType = v.InferOutput<typeof HardwareAccelerationTypeSchema>

export const TranscodeReasonSchema = v.picklist([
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
])

export type TranscodeReason = v.InferOutput<typeof TranscodeReasonSchema>

export const TranscodingInfoSchema = v.pipe(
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
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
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
)

export type TranscodingInfo = v.InferOutput<typeof TranscodingInfoSchema>

export const QueueItemSchema = v.pipe(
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
)

export type QueueItem = v.InferOutput<typeof QueueItemSchema>

export const SessionInfoDtoSchema = v.pipe(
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
      Client: v.pipe(v.nullable(v.string()), v.description('Gets or sets the type of the client.')),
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
)

export type SessionInfoDto = v.InferOutput<typeof SessionInfoDtoSchema>

export const AuthenticationResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      User: v.pipe(v.nullable(UserDtoSchema), v.description('Class UserDto.')),
      SessionInfo: v.pipe(v.nullable(SessionInfoDtoSchema), v.description('Session info DTO.')),
      AccessToken: v.pipe(v.nullable(v.string()), v.description('Gets or sets the access token.')),
      ServerId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the server id.')),
    }),
  ),
  v.description('A class representing an authentication result.'),
)

export type AuthenticationResult = v.InferOutput<typeof AuthenticationResultSchema>

export const BackupOptionsDtoSchema = v.pipe(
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
)

export type BackupOptionsDto = v.InferOutput<typeof BackupOptionsDtoSchema>

export const BackupManifestDtoSchema = v.pipe(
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
)

export type BackupManifestDto = v.InferOutput<typeof BackupManifestDtoSchema>

export const BackupRestoreRequestDtoSchema = v.pipe(
  v.strictObject({
    ArchiveFileName: v.pipe(
      v.string(),
      v.description(
        'Gets or Sets the name of the backup archive to restore from. Must be present in MediaBrowser.Common.Configuration.IApplicationPaths.BackupPath.',
      ),
    ),
  }),
  v.description('Defines properties used to start a restore process.'),
)

export type BackupRestoreRequestDto = v.InferOutput<typeof BackupRestoreRequestDtoSchema>

export const BaseItemDtoQueryResultSchema = v.pipe(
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
)

export type BaseItemDtoQueryResult = v.InferOutput<typeof BaseItemDtoQueryResultSchema>

export const BasePluginConfigurationSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.description('Class BasePluginConfiguration.'),
)

export type BasePluginConfiguration = v.InferOutput<typeof BasePluginConfigurationSchema>

export const BookInfoSchema = v.pipe(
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
)

export type BookInfo = v.InferOutput<typeof BookInfoSchema>

export const BookInfoRemoteSearchQuerySchema = v.partial(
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
)

export type BookInfoRemoteSearchQuery = v.InferOutput<typeof BookInfoRemoteSearchQuerySchema>

export const BoxSetInfoSchema = v.pipe(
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
)

export type BoxSetInfo = v.InferOutput<typeof BoxSetInfoSchema>

export const BoxSetInfoRemoteSearchQuerySchema = v.partial(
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
)

export type BoxSetInfoRemoteSearchQuery = v.InferOutput<typeof BoxSetInfoRemoteSearchQuerySchema>

export const BrandingOptionsDtoSchema = v.pipe(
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
)

export type BrandingOptionsDto = v.InferOutput<typeof BrandingOptionsDtoSchema>

export const BufferRequestDtoSchema = v.pipe(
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
)

export type BufferRequestDto = v.InferOutput<typeof BufferRequestDtoSchema>

export const CastReceiverApplicationSchema = v.pipe(
  v.strictObject({
    Id: v.pipe(v.string(), v.description('Gets or sets the cast receiver application id.')),
    Name: v.pipe(v.string(), v.description('Gets or sets the cast receiver application name.')),
  }),
  v.description('The cast receiver application model.'),
)

export type CastReceiverApplication = v.InferOutput<typeof CastReceiverApplicationSchema>

export const ChannelMediaTypeSchema = v.picklist(['Audio', 'Video', 'Photo'])

export type ChannelMediaType = v.InferOutput<typeof ChannelMediaTypeSchema>

export const ChannelMediaContentTypeSchema = v.picklist([
  'Clip',
  'Podcast',
  'Trailer',
  'Movie',
  'Episode',
  'Song',
  'MovieExtra',
  'TvExtra',
])

export type ChannelMediaContentType = v.InferOutput<typeof ChannelMediaContentTypeSchema>

export const ChannelItemSortFieldSchema = v.picklist([
  'Name',
  'CommunityRating',
  'PremiereDate',
  'DateCreated',
  'Runtime',
  'PlayCount',
  'CommunityPlayCount',
])

export type ChannelItemSortField = v.InferOutput<typeof ChannelItemSortFieldSchema>

export const ChannelFeaturesSchema = v.partial(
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
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'Gets or sets the maximum number of records the channel allows retrieving at a time.',
      ),
    ),
    AutoRefreshLevels: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
)

export type ChannelFeatures = v.InferOutput<typeof ChannelFeaturesSchema>

export const TunerChannelMappingSchema = v.partial(
  v.strictObject({
    Name: v.nullable(v.string()),
    ProviderChannelName: v.nullable(v.string()),
    ProviderChannelId: v.nullable(v.string()),
    Id: v.nullable(v.string()),
  }),
)

export type TunerChannelMapping = v.InferOutput<typeof TunerChannelMappingSchema>

export const NameIdPairSchema = v.partial(
  v.strictObject({
    Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
    Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the identifier.')),
  }),
)

export type NameIdPair = v.InferOutput<typeof NameIdPairSchema>

export const NameValuePairSchema = v.partial(
  v.strictObject({
    Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
    Value: v.pipe(v.nullable(v.string()), v.description('Gets or sets the value.')),
  }),
)

export type NameValuePair = v.InferOutput<typeof NameValuePairSchema>

export const ChannelMappingOptionsDtoSchema = v.pipe(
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
)

export type ChannelMappingOptionsDto = v.InferOutput<typeof ChannelMappingOptionsDtoSchema>

export const ClientLogDocumentResponseDtoSchema = v.pipe(
  v.partial(
    v.strictObject({ FileName: v.pipe(v.string(), v.description('Gets the resulting filename.')) }),
  ),
  v.description('Client log document response dto.'),
)

export type ClientLogDocumentResponseDto = v.InferOutput<typeof ClientLogDocumentResponseDtoSchema>

export const CollectionCreationResultSchema = v.partial(
  v.strictObject({
    Id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type CollectionCreationResult = v.InferOutput<typeof CollectionCreationResultSchema>

export const CollectionTypeOptionsSchema = v.pipe(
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
)

export type CollectionTypeOptions = v.InferOutput<typeof CollectionTypeOptionsSchema>

export const ConfigurationPageInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.pipe(v.string(), v.description('Gets or sets the name.')),
      EnableInMainMenu: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether the configurations page is enabled in the main menu.',
        ),
      ),
      MenuSection: v.pipe(v.nullable(v.string()), v.description('Gets or sets the menu section.')),
      MenuIcon: v.pipe(v.nullable(v.string()), v.description('Gets or sets the menu icon.')),
      DisplayName: v.pipe(v.nullable(v.string()), v.description('Gets or sets the display name.')),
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
)

export type ConfigurationPageInfo = v.InferOutput<typeof ConfigurationPageInfoSchema>

export const CountryInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      DisplayName: v.pipe(v.nullable(v.string()), v.description('Gets or sets the display name.')),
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
)

export type CountryInfo = v.InferOutput<typeof CountryInfoSchema>

export const PlaylistUserPermissionsSchema = v.pipe(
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
)

export type PlaylistUserPermissions = v.InferOutput<typeof PlaylistUserPermissionsSchema>

export const CreatePlaylistDtoSchema = v.pipe(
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
)

export type CreatePlaylistDto = v.InferOutput<typeof CreatePlaylistDtoSchema>

export const CreateUserByNameSchema = v.pipe(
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
)

export type CreateUserByName = v.InferOutput<typeof CreateUserByNameSchema>

export const CultureDtoSchema = v.pipe(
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
)

export type CultureDto = v.InferOutput<typeof CultureDtoSchema>

export const CustomDatabaseOptionSchema = v.pipe(
  v.strictObject({
    Key: v.pipe(v.string(), v.description('Gets or sets the key of the value.')),
    Value: v.pipe(v.string(), v.description('Gets or sets the value.')),
  }),
  v.description('The custom value option for custom database providers.'),
)

export type CustomDatabaseOption = v.InferOutput<typeof CustomDatabaseOptionSchema>

export const CustomDatabaseOptionsSchema = v.pipe(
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
)

export type CustomDatabaseOptions = v.InferOutput<typeof CustomDatabaseOptionsSchema>

export const DatabaseLockingBehaviorTypesSchema = v.pipe(
  v.picklist(['NoLock', 'Pessimistic', 'Optimistic']),
  v.description('Defines all possible methods for locking database access for concurrent queries.'),
)

export type DatabaseLockingBehaviorTypes = v.InferOutput<typeof DatabaseLockingBehaviorTypesSchema>

export const DatabaseConfigurationOptionsSchema = v.pipe(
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
)

export type DatabaseConfigurationOptions = v.InferOutput<typeof DatabaseConfigurationOptionsSchema>

export const DayPatternSchema = v.pipe(
  v.picklist(['Daily', 'Weekdays', 'Weekends']),
  v.description('The day pattern of a recurring timer.'),
)

export type DayPattern = v.InferOutput<typeof DayPatternSchema>

export const DefaultDirectoryBrowserInfoDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Path: v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.')),
    }),
  ),
  v.description('Default directory browser info.'),
)

export type DefaultDirectoryBrowserInfoDto = v.InferOutput<
  typeof DefaultDirectoryBrowserInfoDtoSchema
>

export const DeinterlaceMethodSchema = v.pipe(
  v.picklist(['yadif', 'bwdif']),
  v.description('Enum containing deinterlace methods.'),
)

export type DeinterlaceMethod = v.InferOutput<typeof DeinterlaceMethodSchema>

export const DeviceInfoDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      CustomName: v.pipe(v.nullable(v.string()), v.description('Gets or sets the custom name.')),
      AccessToken: v.pipe(v.nullable(v.string()), v.description('Gets or sets the access token.')),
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
)

export type DeviceInfoDto = v.InferOutput<typeof DeviceInfoDtoSchema>

export const DeviceInfoDtoQueryResultSchema = v.pipe(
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
)

export type DeviceInfoDtoQueryResult = v.InferOutput<typeof DeviceInfoDtoQueryResultSchema>

export const DeviceOptionsDtoSchema = v.pipe(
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
)

export type DeviceOptionsDto = v.InferOutput<typeof DeviceOptionsDtoSchema>

export const ScrollDirectionSchema = v.pipe(
  v.picklist(['Horizontal', 'Vertical']),
  v.description('An enum representing the axis that should be scrolled.'),
)

export type ScrollDirection = v.InferOutput<typeof ScrollDirectionSchema>

export const SortOrderSchema = v.pipe(
  v.picklist(['Ascending', 'Descending']),
  v.description('An enum representing the sorting order.'),
)

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const DisplayPreferencesDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the user id.')),
      ViewType: v.pipe(v.nullable(v.string()), v.description('Gets or sets the type of the view.')),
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
)

export type DisplayPreferencesDto = v.InferOutput<typeof DisplayPreferencesDtoSchema>

export const DownMixStereoAlgorithmsSchema = v.pipe(
  v.picklist(['None', 'Dave750', 'NightmodeDialogue', 'Rfc7845', 'Ac4']),
  v.description('An enum representing an algorithm to downmix surround sound to stereo.'),
)

export type DownMixStereoAlgorithms = v.InferOutput<typeof DownMixStereoAlgorithmsSchema>

export const EncoderPresetSchema = v.pipe(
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
)

export type EncoderPreset = v.InferOutput<typeof EncoderPresetSchema>

export const TonemappingAlgorithmSchema = v.pipe(
  v.picklist(['none', 'clip', 'linear', 'gamma', 'reinhard', 'hable', 'mobius', 'bt2390']),
  v.description('Enum containing tonemapping algorithms.'),
)

export type TonemappingAlgorithm = v.InferOutput<typeof TonemappingAlgorithmSchema>

export const TonemappingModeSchema = v.pipe(
  v.picklist(['auto', 'max', 'rgb', 'lum', 'itp']),
  v.description('Enum containing tonemapping modes.'),
)

export type TonemappingMode = v.InferOutput<typeof TonemappingModeSchema>

export const TonemappingRangeSchema = v.pipe(
  v.picklist(['auto', 'tv', 'pc']),
  v.description('Enum containing tonemapping ranges.'),
)

export type TonemappingRange = v.InferOutput<typeof TonemappingRangeSchema>

export const HlsAudioSeekStrategySchema = v.pipe(
  v.picklist(['TrimCopiedAudio', 'TranscodeAudio']),
  v.description(
    'An enum representing the options to seek the input audio stream when\ntranscoding HLS segments.',
  ),
)

export type HlsAudioSeekStrategy = v.InferOutput<typeof HlsAudioSeekStrategySchema>

export const EncodingOptionsSchema = v.pipe(
  v.strictObject({
    EncodingThreadCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Gets or sets the thread count used for encoding.'),
      ),
    ),
    TranscodingTempPath: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Gets or sets the temporary transcoding path.')),
    ),
    FallbackFontPath: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Gets or sets the path to the fallback font.')),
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
      v.pipe(TonemappingAlgorithmSchema, v.description('Gets or sets the tone-mapping algorithm.')),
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
)

export type EncodingOptions = v.InferOutput<typeof EncodingOptionsSchema>

export const EndPointInfoSchema = v.partial(
  v.strictObject({ IsLocal: v.boolean(), IsInNetwork: v.boolean() }),
)

export type EndPointInfo = v.InferOutput<typeof EndPointInfoSchema>

export const ExternalIdMediaTypeSchema = v.pipe(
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
)

export type ExternalIdMediaType = v.InferOutput<typeof ExternalIdMediaTypeSchema>

export const ExternalIdInfoSchema = v.pipe(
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
)

export type ExternalIdInfo = v.InferOutput<typeof ExternalIdInfoSchema>

export const FileSystemEntryTypeSchema = v.pipe(
  v.picklist(['File', 'Directory', 'NetworkComputer', 'NetworkShare']),
  v.description('Enum FileSystemEntryType.'),
)

export type FileSystemEntryType = v.InferOutput<typeof FileSystemEntryTypeSchema>

export const FileSystemEntryInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.pipe(v.string(), v.description('Gets the name.')),
      Path: v.pipe(v.string(), v.description('Gets the path.')),
      Type: v.pipe(FileSystemEntryTypeSchema, v.description('Gets the type.')),
    }),
  ),
  v.description('Class FileSystemEntryInfo.'),
)

export type FileSystemEntryInfo = v.InferOutput<typeof FileSystemEntryInfoSchema>

export const FolderStorageDtoSchema = v.pipe(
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
)

export type FolderStorageDto = v.InferOutput<typeof FolderStorageDtoSchema>

export const FontFileSchema = v.pipe(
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
)

export type FontFile = v.InferOutput<typeof FontFileSchema>

export const ForceKeepAliveMessageSchema = v.pipe(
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
)

export type ForceKeepAliveMessage = v.InferOutput<typeof ForceKeepAliveMessageSchema>

export const ForgotPasswordActionSchema = v.picklist([
  'ContactAdmin',
  'PinCode',
  'InNetworkRequired',
])

export type ForgotPasswordAction = v.InferOutput<typeof ForgotPasswordActionSchema>

export const ForgotPasswordDtoSchema = v.pipe(
  v.strictObject({
    EnteredUsername: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Gets or sets the entered username to have its password reset.'),
    ),
  }),
  v.description('Forgot Password request body DTO.'),
)

export type ForgotPasswordDto = v.InferOutput<typeof ForgotPasswordDtoSchema>

export const ForgotPasswordPinDtoSchema = v.pipe(
  v.strictObject({
    Pin: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Gets or sets the entered pin to have the password reset.'),
    ),
  }),
  v.description('Forgot Password Pin enter request body DTO.'),
)

export type ForgotPasswordPinDto = v.InferOutput<typeof ForgotPasswordPinDtoSchema>

export const ForgotPasswordResultSchema = v.partial(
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
)

export type ForgotPasswordResult = v.InferOutput<typeof ForgotPasswordResultSchema>

export const GeneralCommandSchema = v.partial(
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
)

export type GeneralCommand = v.InferOutput<typeof GeneralCommandSchema>

export const GeneralCommandMessageSchema = v.pipe(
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
)

export type GeneralCommandMessage = v.InferOutput<typeof GeneralCommandMessageSchema>

export const ItemSortBySchema = v.pipe(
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
)

export type ItemSortBy = v.InferOutput<typeof ItemSortBySchema>

export const ItemFieldsSchema = v.pipe(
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
)

export type ItemFields = v.InferOutput<typeof ItemFieldsSchema>

export const GetProgramsDtoSchema = v.pipe(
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
)

export type GetProgramsDto = v.InferOutput<typeof GetProgramsDtoSchema>

export const GroupStateTypeSchema = v.pipe(
  v.picklist(['Idle', 'Waiting', 'Paused', 'Playing']),
  v.description('Enum GroupState.'),
)

export type GroupStateType = v.InferOutput<typeof GroupStateTypeSchema>

export const GroupInfoDtoSchema = v.pipe(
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
)

export type GroupInfoDto = v.InferOutput<typeof GroupInfoDtoSchema>

export const GroupQueueModeSchema = v.pipe(
  v.picklist(['Queue', 'QueueNext']),
  v.description('Enum GroupQueueMode.'),
)

export type GroupQueueMode = v.InferOutput<typeof GroupQueueModeSchema>

export const GroupRepeatModeSchema = v.pipe(
  v.picklist(['RepeatOne', 'RepeatAll', 'RepeatNone']),
  v.description('Enum GroupRepeatMode.'),
)

export type GroupRepeatMode = v.InferOutput<typeof GroupRepeatModeSchema>

export const GroupShuffleModeSchema = v.pipe(
  v.picklist(['Sorted', 'Shuffle']),
  v.description('Enum GroupShuffleMode.'),
)

export type GroupShuffleMode = v.InferOutput<typeof GroupShuffleModeSchema>

export const PlaybackRequestTypeSchema = v.pipe(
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
)

export type PlaybackRequestType = v.InferOutput<typeof PlaybackRequestTypeSchema>

export const GroupStateUpdateSchema = v.pipe(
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
)

export type GroupStateUpdate = v.InferOutput<typeof GroupStateUpdateSchema>

export const GroupUpdateTypeSchema = v.pipe(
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
)

export type GroupUpdateType = v.InferOutput<typeof GroupUpdateTypeSchema>

export const SyncPlayGroupDoesNotExistUpdateSchema = v.strictObject({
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
})

export type SyncPlayGroupDoesNotExistUpdate = v.InferOutput<
  typeof SyncPlayGroupDoesNotExistUpdateSchema
>

export const SyncPlayGroupJoinedUpdateSchema = v.strictObject({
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
})

export type SyncPlayGroupJoinedUpdate = v.InferOutput<typeof SyncPlayGroupJoinedUpdateSchema>

export const SyncPlayGroupLeftUpdateSchema = v.strictObject({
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
})

export type SyncPlayGroupLeftUpdate = v.InferOutput<typeof SyncPlayGroupLeftUpdateSchema>

export const SyncPlayLibraryAccessDeniedUpdateSchema = v.strictObject({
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
})

export type SyncPlayLibraryAccessDeniedUpdate = v.InferOutput<
  typeof SyncPlayLibraryAccessDeniedUpdateSchema
>

export const SyncPlayNotInGroupUpdateSchema = v.strictObject({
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
})

export type SyncPlayNotInGroupUpdate = v.InferOutput<typeof SyncPlayNotInGroupUpdateSchema>

export const PlayQueueUpdateReasonSchema = v.pipe(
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
)

export type PlayQueueUpdateReason = v.InferOutput<typeof PlayQueueUpdateReasonSchema>

export const SyncPlayQueueItemSchema = v.pipe(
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
)

export type SyncPlayQueueItem = v.InferOutput<typeof SyncPlayQueueItemSchema>

export const PlayQueueUpdateSchema = v.pipe(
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
)

export type PlayQueueUpdate = v.InferOutput<typeof PlayQueueUpdateSchema>

export const SyncPlayPlayQueueUpdateSchema = v.strictObject({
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
})

export type SyncPlayPlayQueueUpdate = v.InferOutput<typeof SyncPlayPlayQueueUpdateSchema>

export const SyncPlayStateUpdateSchema = v.strictObject({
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
})

export type SyncPlayStateUpdate = v.InferOutput<typeof SyncPlayStateUpdateSchema>

export const SyncPlayUserJoinedUpdateSchema = v.strictObject({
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
})

export type SyncPlayUserJoinedUpdate = v.InferOutput<typeof SyncPlayUserJoinedUpdateSchema>

export const SyncPlayUserLeftUpdateSchema = v.strictObject({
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
})

export type SyncPlayUserLeftUpdate = v.InferOutput<typeof SyncPlayUserLeftUpdateSchema>

export const GroupUpdateSchema = v.pipe(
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
)

export type GroupUpdate = v.InferOutput<typeof GroupUpdateSchema>

export const GuideInfoSchema = v.partial(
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
)

export type GuideInfo = v.InferOutput<typeof GuideInfoSchema>

export const IPluginSchema = v.pipe(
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
)

export type IPlugin = v.InferOutput<typeof IPluginSchema>

export const IgnoreWaitRequestDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      IgnoreWait: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether the client should be ignored.'),
      ),
    }),
  ),
  v.description('Class IgnoreWaitRequestDto.'),
)

export type IgnoreWaitRequestDto = v.InferOutput<typeof IgnoreWaitRequestDtoSchema>

export const ImageFormatSchema = v.pipe(
  v.picklist(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp', 'Svg']),
  v.description('Enum ImageOutputFormat.'),
)

export type ImageFormat = v.InferOutput<typeof ImageFormatSchema>

export const ImageInfoSchema = v.pipe(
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
)

export type ImageInfo = v.InferOutput<typeof ImageInfoSchema>

export const ImageProviderInfoSchema = v.pipe(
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
)

export type ImageProviderInfo = v.InferOutput<typeof ImageProviderInfoSchema>

export const ImageResolutionSchema = v.pipe(
  v.picklist(['MatchSource', 'P144', 'P240', 'P360', 'P480', 'P720', 'P1080', 'P1440', 'P2160']),
  v.description('Enum ImageResolution.'),
)

export type ImageResolution = v.InferOutput<typeof ImageResolutionSchema>

export const ImageSavingConventionSchema = v.pipe(
  v.picklist(['Legacy', 'Compatible']),
  v.description('The convention used for naming saved images.'),
)

export type ImageSavingConvention = v.InferOutput<typeof ImageSavingConventionSchema>

export const InboundKeepAliveMessageSchema = v.pipe(
  v.strictObject({
    MessageType: v.pipe(
      v.optional(SessionMessageTypeSchema, 'KeepAlive'),
      v.description('The different kinds of messages that are used in the WebSocket api.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Keep alive websocket messages.'),
)

export type InboundKeepAliveMessage = v.InferOutput<typeof InboundKeepAliveMessageSchema>

export const ScheduledTasksInfoStartMessageSchema = v.pipe(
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
)

export type ScheduledTasksInfoStartMessage = v.InferOutput<
  typeof ScheduledTasksInfoStartMessageSchema
>

export const ScheduledTasksInfoStopMessageSchema = v.pipe(
  v.strictObject({
    MessageType: v.pipe(
      v.optional(SessionMessageTypeSchema, 'ScheduledTasksInfoStop'),
      v.description('The different kinds of messages that are used in the WebSocket api.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Scheduled tasks info stop message.'),
)

export type ScheduledTasksInfoStopMessage = v.InferOutput<
  typeof ScheduledTasksInfoStopMessageSchema
>

export const SessionsStartMessageSchema = v.pipe(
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
)

export type SessionsStartMessage = v.InferOutput<typeof SessionsStartMessageSchema>

export const SessionsStopMessageSchema = v.pipe(
  v.strictObject({
    MessageType: v.pipe(
      v.optional(SessionMessageTypeSchema, 'SessionsStop'),
      v.description('The different kinds of messages that are used in the WebSocket api.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Sessions stop message.'),
)

export type SessionsStopMessage = v.InferOutput<typeof SessionsStopMessageSchema>

export const InboundWebSocketMessageSchema = v.pipe(
  v.union([
    v.intersect([
      ActivityLogEntryStartMessageSchema,
      v.object({ MessageType: v.literal('ActivityLogEntryStart') }),
    ]),
    v.intersect([
      ActivityLogEntryStopMessageSchema,
      v.object({ MessageType: v.literal('ActivityLogEntryStop') }),
    ]),
    v.intersect([InboundKeepAliveMessageSchema, v.object({ MessageType: v.literal('KeepAlive') })]),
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
    v.intersect([SessionsStopMessageSchema, v.object({ MessageType: v.literal('SessionsStop') })]),
  ]),
  v.description('Represents the list of possible inbound websocket types'),
)

export type InboundWebSocketMessage = v.InferOutput<typeof InboundWebSocketMessageSchema>

export const VersionInfoSchema = v.pipe(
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
)

export type VersionInfo = v.InferOutput<typeof VersionInfoSchema>

export const PackageInfoSchema = v.pipe(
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
)

export type PackageInfo = v.InferOutput<typeof PackageInfoSchema>

export const InstallationInfoSchema = v.pipe(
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
)

export type InstallationInfo = v.InferOutput<typeof InstallationInfoSchema>

export const ItemCountsSchema = v.pipe(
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
)

export type ItemCounts = v.InferOutput<typeof ItemCountsSchema>

export const ItemFilterSchema = v.pipe(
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
)

export type ItemFilter = v.InferOutput<typeof ItemFilterSchema>

export const JoinGroupRequestDtoSchema = v.pipe(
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
)

export type JoinGroupRequestDto = v.InferOutput<typeof JoinGroupRequestDtoSchema>

export const KeepUntilSchema = v.picklist([
  'UntilDeleted',
  'UntilSpaceNeeded',
  'UntilWatched',
  'UntilDate',
])

export type KeepUntil = v.InferOutput<typeof KeepUntilSchema>

export const LibraryUpdateInfoSchema = v.pipe(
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
)

export type LibraryUpdateInfo = v.InferOutput<typeof LibraryUpdateInfoSchema>

export const LibraryChangedMessageSchema = v.pipe(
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
)

export type LibraryChangedMessage = v.InferOutput<typeof LibraryChangedMessageSchema>

export const LibraryOptionInfoDtoSchema = v.pipe(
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
)

export type LibraryOptionInfoDto = v.InferOutput<typeof LibraryOptionInfoDtoSchema>

export const LibraryTypeOptionsDtoSchema = v.pipe(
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
)

export type LibraryTypeOptionsDto = v.InferOutput<typeof LibraryTypeOptionsDtoSchema>

export const LibraryOptionsResultDtoSchema = v.pipe(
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
)

export type LibraryOptionsResultDto = v.InferOutput<typeof LibraryOptionsResultDtoSchema>

export const LibraryStorageDtoSchema = v.pipe(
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
)

export type LibraryStorageDto = v.InferOutput<typeof LibraryStorageDtoSchema>

export const ListingsProviderInfoSchema = v.partial(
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
)

export type ListingsProviderInfo = v.InferOutput<typeof ListingsProviderInfoSchema>

export const LiveStreamResponseSchema = v.partial(
  v.strictObject({ MediaSource: MediaSourceInfoSchema }),
)

export type LiveStreamResponse = v.InferOutput<typeof LiveStreamResponseSchema>

export const LiveTvServiceStatusSchema = v.pipe(
  v.picklist(['Ok', 'Unavailable']),
  v.description('The status of a live TV service.'),
)

export type LiveTvServiceStatus = v.InferOutput<typeof LiveTvServiceStatusSchema>

export const LiveTvServiceInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
      HomePageUrl: v.pipe(v.nullable(v.string()), v.description('Gets or sets the home page URL.')),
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
)

export type LiveTvServiceInfo = v.InferOutput<typeof LiveTvServiceInfoSchema>

export const LiveTvInfoSchema = v.partial(
  v.strictObject({
    Services: v.pipe(v.array(LiveTvServiceInfoSchema), v.description('Gets or sets the services.')),
    IsEnabled: v.pipe(
      v.boolean(),
      v.description('Gets or sets a value indicating whether this instance is enabled.'),
    ),
    EnabledUsers: v.pipe(v.array(v.string()), v.description('Gets or sets the enabled users.')),
  }),
)

export type LiveTvInfo = v.InferOutput<typeof LiveTvInfoSchema>

export const TunerHostInfoSchema = v.partial(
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
)

export type TunerHostInfo = v.InferOutput<typeof TunerHostInfoSchema>

export const LiveTvOptionsSchema = v.partial(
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
)

export type LiveTvOptions = v.InferOutput<typeof LiveTvOptionsSchema>

export const LocalizationOptionSchema = v.partial(
  v.strictObject({ Name: v.nullable(v.string()), Value: v.nullable(v.string()) }),
)

export type LocalizationOption = v.InferOutput<typeof LocalizationOptionSchema>

export const LogFileSchema = v.strictObject({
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
})

export type LogFile = v.InferOutput<typeof LogFileSchema>

export const LyricMetadataSchema = v.pipe(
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
)

export type LyricMetadata = v.InferOutput<typeof LyricMetadataSchema>

export const LyricLineCueSchema = v.pipe(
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
)

export type LyricLineCue = v.InferOutput<typeof LyricLineCueSchema>

export const LyricLineSchema = v.pipe(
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
)

export type LyricLine = v.InferOutput<typeof LyricLineSchema>

export const LyricDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Metadata: v.pipe(LyricMetadataSchema, v.description('Gets or sets Metadata for the lyrics.')),
      Lyrics: v.pipe(
        v.array(LyricLineSchema),
        v.description('Gets or sets a collection of individual lyric lines.'),
      ),
    }),
  ),
  v.description('LyricResponse model.'),
)

export type LyricDto = v.InferOutput<typeof LyricDtoSchema>

export const MediaPathDtoSchema = v.pipe(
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
)

export type MediaPathDto = v.InferOutput<typeof MediaPathDtoSchema>

export const MediaSegmentTypeSchema = v.pipe(
  v.picklist(['Unknown', 'Commercial', 'Preview', 'Recap', 'Outro', 'Intro']),
  v.description(
    'Defines the types of content an individual Jellyfin.Database.Implementations.Entities.MediaSegment represents.',
  ),
)

export type MediaSegmentType = v.InferOutput<typeof MediaSegmentTypeSchema>

export const MediaSegmentDtoSchema = v.pipe(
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
)

export type MediaSegmentDto = v.InferOutput<typeof MediaSegmentDtoSchema>

export const MediaSegmentDtoQueryResultSchema = v.pipe(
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
)

export type MediaSegmentDtoQueryResult = v.InferOutput<typeof MediaSegmentDtoQueryResultSchema>

export const MediaUpdateInfoPathDtoSchema = v.pipe(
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
)

export type MediaUpdateInfoPathDto = v.InferOutput<typeof MediaUpdateInfoPathDtoSchema>

export const MediaUpdateInfoDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Updates: v.pipe(
        v.array(MediaUpdateInfoPathDtoSchema),
        v.description('Gets or sets the list of updates.'),
      ),
    }),
  ),
  v.description('Media Update Info Dto.'),
)

export type MediaUpdateInfoDto = v.InferOutput<typeof MediaUpdateInfoDtoSchema>

export const MessageCommandSchema = v.pipe(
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
)

export type MessageCommand = v.InferOutput<typeof MessageCommandSchema>

export const MetadataConfigurationSchema = v.partial(
  v.strictObject({ UseFileCreationTimeForDateAdded: v.boolean() }),
)

export type MetadataConfiguration = v.InferOutput<typeof MetadataConfigurationSchema>

export const ParentalRatingScoreSchema = v.pipe(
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
)

export type ParentalRatingScore = v.InferOutput<typeof ParentalRatingScoreSchema>

export const ParentalRatingSchema = v.pipe(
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
)

export type ParentalRating = v.InferOutput<typeof ParentalRatingSchema>

export const MetadataEditorInfoSchema = v.pipe(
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
)

export type MetadataEditorInfo = v.InferOutput<typeof MetadataEditorInfoSchema>

export const MetadataOptionsSchema = v.pipe(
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
)

export type MetadataOptions = v.InferOutput<typeof MetadataOptionsSchema>

export const MetadataRefreshModeSchema = v.picklist([
  'None',
  'ValidationOnly',
  'Default',
  'FullRefresh',
])

export type MetadataRefreshMode = v.InferOutput<typeof MetadataRefreshModeSchema>

export const MovePlaylistItemRequestDtoSchema = v.pipe(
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
)

export type MovePlaylistItemRequestDto = v.InferOutput<typeof MovePlaylistItemRequestDtoSchema>

export const MovieInfoSchema = v.pipe(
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
)

export type MovieInfo = v.InferOutput<typeof MovieInfoSchema>

export const MovieInfoRemoteSearchQuerySchema = v.partial(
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
)

export type MovieInfoRemoteSearchQuery = v.InferOutput<typeof MovieInfoRemoteSearchQuerySchema>

export const MusicVideoInfoSchema = v.partial(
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
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
)

export type MusicVideoInfo = v.InferOutput<typeof MusicVideoInfoSchema>

export const MusicVideoInfoRemoteSearchQuerySchema = v.partial(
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
)

export type MusicVideoInfoRemoteSearchQuery = v.InferOutput<
  typeof MusicVideoInfoRemoteSearchQuerySchema
>

export const NetworkConfigurationSchema = v.pipe(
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
)

export type NetworkConfiguration = v.InferOutput<typeof NetworkConfigurationSchema>

export const NewGroupRequestDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      GroupName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
        v.description('Gets or sets the group name.'),
      ),
    }),
  ),
  v.description('Class NewGroupRequestDto.'),
)

export type NewGroupRequestDto = v.InferOutput<typeof NewGroupRequestDtoSchema>

export const NextItemRequestDtoSchema = v.pipe(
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
)

export type NextItemRequestDto = v.InferOutput<typeof NextItemRequestDtoSchema>

export const OpenLiveStreamDtoSchema = v.pipe(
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
)

export type OpenLiveStreamDto = v.InferOutput<typeof OpenLiveStreamDtoSchema>

export const OutboundKeepAliveMessageSchema = v.pipe(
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
)

export type OutboundKeepAliveMessage = v.InferOutput<typeof OutboundKeepAliveMessageSchema>

export const PlayCommandSchema = v.pipe(
  v.picklist(['PlayNow', 'PlayNext', 'PlayLast', 'PlayInstantMix', 'PlayShuffle']),
  v.description('Enum PlayCommand.'),
)

export type PlayCommand = v.InferOutput<typeof PlayCommandSchema>

export const PlayRequestSchema = v.pipe(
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
)

export type PlayRequest = v.InferOutput<typeof PlayRequestSchema>

export const PlayMessageSchema = v.pipe(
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
)

export type PlayMessage = v.InferOutput<typeof PlayMessageSchema>

export const PlaystateCommandSchema = v.pipe(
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
)

export type PlaystateCommand = v.InferOutput<typeof PlaystateCommandSchema>

export const PlaystateRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      Command: v.pipe(PlaystateCommandSchema, v.description('Gets or sets the playstate command.')),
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
)

export type PlaystateRequest = v.InferOutput<typeof PlaystateRequestSchema>

export const PlaystateMessageSchema = v.pipe(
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
)

export type PlaystateMessage = v.InferOutput<typeof PlaystateMessageSchema>

export const PluginInstallationCancelledMessageSchema = v.pipe(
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
)

export type PluginInstallationCancelledMessage = v.InferOutput<
  typeof PluginInstallationCancelledMessageSchema
>

export const PluginInstallationCompletedMessageSchema = v.pipe(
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
)

export type PluginInstallationCompletedMessage = v.InferOutput<
  typeof PluginInstallationCompletedMessageSchema
>

export const PluginInstallationFailedMessageSchema = v.pipe(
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
)

export type PluginInstallationFailedMessage = v.InferOutput<
  typeof PluginInstallationFailedMessageSchema
>

export const PluginInstallingMessageSchema = v.pipe(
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
)

export type PluginInstallingMessage = v.InferOutput<typeof PluginInstallingMessageSchema>

export const PluginStatusSchema = v.pipe(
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
)

export type PluginStatus = v.InferOutput<typeof PluginStatusSchema>

export const PluginInfoSchema = v.pipe(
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
)

export type PluginInfo = v.InferOutput<typeof PluginInfoSchema>

export const PluginUninstalledMessageSchema = v.pipe(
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
)

export type PluginUninstalledMessage = v.InferOutput<typeof PluginUninstalledMessageSchema>

export const RefreshProgressMessageSchema = v.pipe(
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
)

export type RefreshProgressMessage = v.InferOutput<typeof RefreshProgressMessageSchema>

export const RestartRequiredMessageSchema = v.pipe(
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
)

export type RestartRequiredMessage = v.InferOutput<typeof RestartRequiredMessageSchema>

export const TaskCompletionStatusSchema = v.pipe(
  v.picklist(['Completed', 'Failed', 'Cancelled', 'Aborted']),
  v.description('Enum TaskCompletionStatus.'),
)

export type TaskCompletionStatus = v.InferOutput<typeof TaskCompletionStatusSchema>

export const TaskResultSchema = v.pipe(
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
)

export type TaskResult = v.InferOutput<typeof TaskResultSchema>

export const ScheduledTaskEndedMessageSchema = v.pipe(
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
)

export type ScheduledTaskEndedMessage = v.InferOutput<typeof ScheduledTaskEndedMessageSchema>

export const TaskStateSchema = v.pipe(
  v.picklist(['Idle', 'Cancelling', 'Running']),
  v.description('Enum TaskState.'),
)

export type TaskState = v.InferOutput<typeof TaskStateSchema>

export const TaskTriggerInfoTypeSchema = v.pipe(
  v.picklist(['DailyTrigger', 'WeeklyTrigger', 'IntervalTrigger', 'StartupTrigger']),
  v.description('Enum TaskTriggerInfoType.'),
)

export type TaskTriggerInfoType = v.InferOutput<typeof TaskTriggerInfoTypeSchema>

export const TaskTriggerInfoSchema = v.pipe(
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
)

export type TaskTriggerInfo = v.InferOutput<typeof TaskTriggerInfoSchema>

export const TaskInfoSchema = v.pipe(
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
)

export type TaskInfo = v.InferOutput<typeof TaskInfoSchema>

export const ScheduledTasksInfoMessageSchema = v.pipe(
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
)

export type ScheduledTasksInfoMessage = v.InferOutput<typeof ScheduledTasksInfoMessageSchema>

export const TimerEventInfoSchema = v.partial(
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
)

export type TimerEventInfo = v.InferOutput<typeof TimerEventInfoSchema>

export const SeriesTimerCancelledMessageSchema = v.pipe(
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
)

export type SeriesTimerCancelledMessage = v.InferOutput<typeof SeriesTimerCancelledMessageSchema>

export const SeriesTimerCreatedMessageSchema = v.pipe(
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
)

export type SeriesTimerCreatedMessage = v.InferOutput<typeof SeriesTimerCreatedMessageSchema>

export const ServerRestartingMessageSchema = v.pipe(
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
)

export type ServerRestartingMessage = v.InferOutput<typeof ServerRestartingMessageSchema>

export const ServerShuttingDownMessageSchema = v.pipe(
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
)

export type ServerShuttingDownMessage = v.InferOutput<typeof ServerShuttingDownMessageSchema>

export const SessionsMessageSchema = v.pipe(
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
)

export type SessionsMessage = v.InferOutput<typeof SessionsMessageSchema>

export const SendCommandTypeSchema = v.pipe(
  v.picklist(['Unpause', 'Pause', 'Stop', 'Seek']),
  v.description('Enum SendCommandType.'),
)

export type SendCommandType = v.InferOutput<typeof SendCommandTypeSchema>

export const SendCommandSchema = v.pipe(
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
)

export type SendCommand = v.InferOutput<typeof SendCommandSchema>

export const SyncPlayCommandMessageSchema = v.pipe(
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
)

export type SyncPlayCommandMessage = v.InferOutput<typeof SyncPlayCommandMessageSchema>

export const TimerCancelledMessageSchema = v.pipe(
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
)

export type TimerCancelledMessage = v.InferOutput<typeof TimerCancelledMessageSchema>

export const TimerCreatedMessageSchema = v.pipe(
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
)

export type TimerCreatedMessage = v.InferOutput<typeof TimerCreatedMessageSchema>

export const UserDataChangeInfoSchema = v.pipe(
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
)

export type UserDataChangeInfo = v.InferOutput<typeof UserDataChangeInfoSchema>

export const UserDataChangedMessageSchema = v.pipe(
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
)

export type UserDataChangedMessage = v.InferOutput<typeof UserDataChangedMessageSchema>

export const UserDeletedMessageSchema = v.pipe(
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
)

export type UserDeletedMessage = v.InferOutput<typeof UserDeletedMessageSchema>

export const UserUpdatedMessageSchema = v.pipe(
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
)

export type UserUpdatedMessage = v.InferOutput<typeof UserUpdatedMessageSchema>

export const SyncPlayGroupUpdateMessageSchema = v.pipe(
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
)

export type SyncPlayGroupUpdateMessage = v.InferOutput<typeof SyncPlayGroupUpdateMessageSchema>

export const OutboundWebSocketMessageSchema = v.pipe(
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
    v.intersect([TimerCreatedMessageSchema, v.object({ MessageType: v.literal('TimerCreated') })]),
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
)

export type OutboundWebSocketMessage = v.InferOutput<typeof OutboundWebSocketMessageSchema>

export const PathSubstitutionSchema = v.pipe(
  v.partial(
    v.strictObject({
      From: v.pipe(v.string(), v.description('Gets or sets the value to substitute.')),
      To: v.pipe(v.string(), v.description('Gets or sets the value to substitution with.')),
    }),
  ),
  v.description('Defines the MediaBrowser.Model.Configuration.PathSubstitution.'),
)

export type PathSubstitution = v.InferOutput<typeof PathSubstitutionSchema>

export const PersonLookupInfoSchema = v.pipe(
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
)

export type PersonLookupInfo = v.InferOutput<typeof PersonLookupInfoSchema>

export const PersonLookupInfoRemoteSearchQuerySchema = v.partial(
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
)

export type PersonLookupInfoRemoteSearchQuery = v.InferOutput<
  typeof PersonLookupInfoRemoteSearchQuerySchema
>

export const PinRedeemResultSchema = v.partial(
  v.strictObject({
    Success: v.pipe(
      v.boolean(),
      v.description(
        'Gets or sets a value indicating whether this MediaBrowser.Model.Users.PinRedeemResult is success.',
      ),
    ),
    UsersReset: v.pipe(v.array(v.string()), v.description('Gets or sets the users reset.')),
  }),
)

export type PinRedeemResult = v.InferOutput<typeof PinRedeemResultSchema>

export const PingRequestDtoSchema = v.pipe(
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
)

export type PingRequestDto = v.InferOutput<typeof PingRequestDtoSchema>

export const PlayRequestDtoSchema = v.pipe(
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
)

export type PlayRequestDto = v.InferOutput<typeof PlayRequestDtoSchema>

export const PlaybackErrorCodeSchema = v.pipe(
  v.picklist(['NotAllowed', 'NoCompatibleStream', 'RateLimitExceeded']),
  v.description('The playback error code.'),
)

export type PlaybackErrorCode = v.InferOutput<typeof PlaybackErrorCodeSchema>

export const PlaybackInfoDtoSchema = v.pipe(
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
)

export type PlaybackInfoDto = v.InferOutput<typeof PlaybackInfoDtoSchema>

export const PlaybackInfoResponseSchema = v.pipe(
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
)

export type PlaybackInfoResponse = v.InferOutput<typeof PlaybackInfoResponseSchema>

export const PlaybackProgressInfoSchema = v.pipe(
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
      PlaybackOrder: v.pipe(PlaybackOrderSchema, v.description('Gets or sets the playback order.')),
      NowPlayingQueue: v.nullable(v.array(QueueItemSchema)),
      PlaylistItemId: v.nullable(v.string()),
    }),
  ),
  v.description('Class PlaybackProgressInfo.'),
)

export type PlaybackProgressInfo = v.InferOutput<typeof PlaybackProgressInfoSchema>

export const PlaybackStartInfoSchema = v.pipe(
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
      PlaybackOrder: v.pipe(PlaybackOrderSchema, v.description('Gets or sets the playback order.')),
      NowPlayingQueue: v.nullable(v.array(QueueItemSchema)),
      PlaylistItemId: v.nullable(v.string()),
    }),
  ),
  v.description('Class PlaybackStartInfo.'),
)

export type PlaybackStartInfo = v.InferOutput<typeof PlaybackStartInfoSchema>

export const PlaybackStopInfoSchema = v.pipe(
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
)

export type PlaybackStopInfo = v.InferOutput<typeof PlaybackStopInfoSchema>

export const PlaylistCreationResultSchema = v.partial(v.strictObject({ Id: v.string() }))

export type PlaylistCreationResult = v.InferOutput<typeof PlaylistCreationResultSchema>

export const PlaylistDtoSchema = v.pipe(
  v.strictObject({
    OpenAccess: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether the playlist is publicly readable.'),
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
)

export type PlaylistDto = v.InferOutput<typeof PlaylistDtoSchema>

export const PreviousItemRequestDtoSchema = v.pipe(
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
)

export type PreviousItemRequestDto = v.InferOutput<typeof PreviousItemRequestDtoSchema>

export const ProblemDetailsSchema = v.pipe(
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
)

export type ProblemDetails = v.InferOutput<typeof ProblemDetailsSchema>

export const ProcessPriorityClassSchema = v.picklist([
  'Normal',
  'Idle',
  'High',
  'RealTime',
  'BelowNormal',
  'AboveNormal',
])

export type ProcessPriorityClass = v.InferOutput<typeof ProcessPriorityClassSchema>

export const PublicSystemInfoSchema = v.partial(
  v.strictObject({
    LocalAddress: v.pipe(v.nullable(v.string()), v.description('Gets or sets the local address.')),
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
)

export type PublicSystemInfo = v.InferOutput<typeof PublicSystemInfoSchema>

export const QueryFiltersSchema = v.partial(
  v.strictObject({
    Genres: v.nullable(v.array(NameGuidPairSchema)),
    Tags: v.nullable(v.array(v.string())),
    AudioLanguages: v.nullable(v.array(NameValuePairSchema)),
    SubtitleLanguages: v.nullable(v.array(NameValuePairSchema)),
  }),
)

export type QueryFilters = v.InferOutput<typeof QueryFiltersSchema>

export const QueryFiltersLegacySchema = v.partial(
  v.strictObject({
    Genres: v.nullable(v.array(v.string())),
    Tags: v.nullable(v.array(v.string())),
    OfficialRatings: v.nullable(v.array(v.string())),
    Years: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type QueryFiltersLegacy = v.InferOutput<typeof QueryFiltersLegacySchema>

export const QueueRequestDtoSchema = v.pipe(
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
)

export type QueueRequestDto = v.InferOutput<typeof QueueRequestDtoSchema>

export const QuickConnectDtoSchema = v.pipe(
  v.strictObject({
    Secret: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Gets or sets the quick connect secret.'),
    ),
  }),
  v.description('The quick connect request body.'),
)

export type QuickConnectDto = v.InferOutput<typeof QuickConnectDtoSchema>

export const QuickConnectResultSchema = v.pipe(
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
)

export type QuickConnectResult = v.InferOutput<typeof QuickConnectResultSchema>

export const RatingTypeSchema = v.pipe(
  v.picklist(['Score', 'Likes']),
  v.description('The type of a community rating.'),
)

export type RatingType = v.InferOutput<typeof RatingTypeSchema>

export const ReadyRequestDtoSchema = v.pipe(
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
)

export type ReadyRequestDto = v.InferOutput<typeof ReadyRequestDtoSchema>

export const RecommendationTypeSchema = v.picklist([
  'SimilarToRecentlyPlayed',
  'SimilarToLikedItem',
  'HasDirectorFromRecentlyPlayed',
  'HasActorFromRecentlyPlayed',
  'HasLikedDirector',
  'HasLikedActor',
])

export type RecommendationType = v.InferOutput<typeof RecommendationTypeSchema>

export const RecommendationDtoSchema = v.partial(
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
)

export type RecommendationDto = v.InferOutput<typeof RecommendationDtoSchema>

export const RecordingStatusSchema = v.picklist([
  'New',
  'InProgress',
  'Completed',
  'Cancelled',
  'ConflictedOk',
  'ConflictedNotOk',
  'Error',
])

export type RecordingStatus = v.InferOutput<typeof RecordingStatusSchema>

export const RemoteImageInfoSchema = v.pipe(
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
)

export type RemoteImageInfo = v.InferOutput<typeof RemoteImageInfoSchema>

export const RemoteImageResultSchema = v.pipe(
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
)

export type RemoteImageResult = v.InferOutput<typeof RemoteImageResultSchema>

export const RemoteLyricInfoDtoSchema = v.pipe(
  v.strictObject({
    Id: v.pipe(v.string(), v.description('Gets or sets the id for the lyric.')),
    ProviderName: v.pipe(v.string(), v.description('Gets the provider name.')),
    Lyrics: v.pipe(LyricDtoSchema, v.description('Gets the lyrics.')),
  }),
  v.description('The remote lyric info dto.'),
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

export const RemoteSearchResultSchema: v.GenericSchema<RemoteSearchResultType> = v.partial(
  v.strictObject({
    Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.')),
    ProviderIds: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Gets or sets the provider ids.'),
    ),
    ProductionYear: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
)

export type RemoteSearchResult = v.InferOutput<typeof RemoteSearchResultSchema>

export const RemoteSubtitleInfoSchema = v.partial(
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
)

export type RemoteSubtitleInfo = v.InferOutput<typeof RemoteSubtitleInfoSchema>

export const RemoveFromPlaylistRequestDtoSchema = v.pipe(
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
)

export type RemoveFromPlaylistRequestDto = v.InferOutput<typeof RemoveFromPlaylistRequestDtoSchema>

export const RepositoryInfoSchema = v.pipe(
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
)

export type RepositoryInfo = v.InferOutput<typeof RepositoryInfoSchema>

export const SearchHintSchema = v.pipe(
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
      v.pipe(v.nullable(v.number()), v.description('Gets or sets the primary image aspect ratio.')),
    ),
  }),
  v.description('Class SearchHintResult.'),
)

export type SearchHint = v.InferOutput<typeof SearchHintSchema>

export const SearchHintResultSchema = v.pipe(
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
)

export type SearchHintResult = v.InferOutput<typeof SearchHintResultSchema>

export const SeekRequestDtoSchema = v.pipe(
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
)

export type SeekRequestDto = v.InferOutput<typeof SeekRequestDtoSchema>

export const SeriesInfoSchema = v.pipe(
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
)

export type SeriesInfo = v.InferOutput<typeof SeriesInfoSchema>

export const SeriesInfoRemoteSearchQuerySchema = v.partial(
  v.strictObject({
    SearchInfo: v.pipe(v.nullable(SeriesInfoSchema), v.description('The lookup info for series.')),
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
)

export type SeriesInfoRemoteSearchQuery = v.InferOutput<typeof SeriesInfoRemoteSearchQuerySchema>

export const SeriesStatusSchema = v.pipe(
  v.picklist(['Continuing', 'Ended', 'Unreleased']),
  v.description('The status of a series.'),
)

export type SeriesStatus = v.InferOutput<typeof SeriesStatusSchema>

export const SeriesTimerInfoDtoSchema = v.pipe(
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
)

export type SeriesTimerInfoDto = v.InferOutput<typeof SeriesTimerInfoDtoSchema>

export const SeriesTimerInfoDtoQueryResultSchema = v.pipe(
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
)

export type SeriesTimerInfoDtoQueryResult = v.InferOutput<
  typeof SeriesTimerInfoDtoQueryResultSchema
>

export const TrickplayScanBehaviorSchema = v.pipe(
  v.picklist(['Blocking', 'NonBlocking']),
  v.description('Enum TrickplayScanBehavior.'),
)

export type TrickplayScanBehavior = v.InferOutput<typeof TrickplayScanBehaviorSchema>

export const TrickplayOptionsSchema = v.pipe(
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
)

export type TrickplayOptions = v.InferOutput<typeof TrickplayOptionsSchema>

export const ServerConfigurationSchema = v.pipe(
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
        v.description('Gets or sets the last known version that was ran using the configuration.'),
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
        v.description('Gets or sets a value indicating whether this instance is port authorized.'),
      ),
      QuickConnectAvailable: v.pipe(
        v.boolean(),
        v.description(
          'Gets or sets a value indicating whether quick connect is available for use on this server.',
        ),
      ),
      EnableCaseSensitiveItemIds: v.pipe(
        v.boolean(),
        v.description('Gets or sets a value indicating whether [enable case-sensitive item ids].'),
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
        v.description('Gets or sets characters to be removed from strings to create a sort name.'),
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
)

export type ServerConfiguration = v.InferOutput<typeof ServerConfigurationSchema>

export const ServerDiscoveryInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Address: v.pipe(v.string(), v.description('Gets the address.')),
      Id: v.pipe(v.string(), v.description('Gets the server identifier.')),
      Name: v.pipe(v.string(), v.description('Gets the name.')),
      EndpointAddress: v.pipe(v.nullable(v.string()), v.description('Gets the endpoint address.')),
    }),
  ),
  v.description('The server discovery info model.'),
)

export type ServerDiscoveryInfo = v.InferOutput<typeof ServerDiscoveryInfoSchema>

export const SetChannelMappingDtoSchema = v.pipe(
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
)

export type SetChannelMappingDto = v.InferOutput<typeof SetChannelMappingDtoSchema>

export const SetPlaylistItemRequestDtoSchema = v.pipe(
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
)

export type SetPlaylistItemRequestDto = v.InferOutput<typeof SetPlaylistItemRequestDtoSchema>

export const SetRepeatModeRequestDtoSchema = v.pipe(
  v.partial(
    v.strictObject({ Mode: v.pipe(GroupRepeatModeSchema, v.description('Enum GroupRepeatMode.')) }),
  ),
  v.description('Class SetRepeatModeRequestDto.'),
)

export type SetRepeatModeRequestDto = v.InferOutput<typeof SetRepeatModeRequestDtoSchema>

export const SetShuffleModeRequestDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Mode: v.pipe(GroupShuffleModeSchema, v.description('Enum GroupShuffleMode.')),
    }),
  ),
  v.description('Class SetShuffleModeRequestDto.'),
)

export type SetShuffleModeRequestDto = v.InferOutput<typeof SetShuffleModeRequestDtoSchema>

export const SpecialViewOptionDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets view option name.')),
      Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets view option id.')),
    }),
  ),
  v.description('Special view option dto.'),
)

export type SpecialViewOptionDto = v.InferOutput<typeof SpecialViewOptionDtoSchema>

export const StartupConfigurationDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      ServerName: v.pipe(v.nullable(v.string()), v.description('Gets or sets the server name.')),
      UICulture: v.pipe(v.nullable(v.string()), v.description('Gets or sets UI language culture.')),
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
)

export type StartupConfigurationDto = v.InferOutput<typeof StartupConfigurationDtoSchema>

export const StartupRemoteAccessDtoSchema = v.pipe(
  v.strictObject({
    EnableRemoteAccess: v.pipe(
      v.boolean(),
      v.description('Gets or sets a value indicating whether enable remote access.'),
    ),
  }),
  v.description('Startup remote access dto.'),
)

export type StartupRemoteAccessDto = v.InferOutput<typeof StartupRemoteAccessDtoSchema>

export const StartupUserDtoSchema = v.pipe(
  v.partial(
    v.strictObject({
      Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the username.')),
      Password: v.pipe(v.nullable(v.string()), v.description("Gets or sets the user's password.")),
    }),
  ),
  v.description('The startup user DTO.'),
)

export type StartupUserDto = v.InferOutput<typeof StartupUserDtoSchema>

export const SystemInfoSchema = v.pipe(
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
        v.description('Gets or sets a value indicating whether this instance has pending restart.'),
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
      v.description('Gets or sets a value indicating whether this instance has update available.'),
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
)

export type SystemInfo = v.InferOutput<typeof SystemInfoSchema>

export const SystemStorageDtoSchema = v.pipe(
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
      v.description('Gets or sets the Storage information of the folder where images are cached.'),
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
      v.description('Gets or sets the Storage information of the folder where metadata is stored.'),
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
)

export type SystemStorageDto = v.InferOutput<typeof SystemStorageDtoSchema>

export const TimerInfoDtoSchema = v.partial(
  v.strictObject({
    Id: v.pipe(v.nullable(v.string()), v.description('Gets or sets the Id of the recording.')),
    Type: v.nullable(v.string()),
    ServerId: v.pipe(v.nullable(v.string()), v.description('Gets or sets the server identifier.')),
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
    Name: v.pipe(v.nullable(v.string()), v.description('Gets or sets the name of the recording.')),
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
)

export type TimerInfoDto = v.InferOutput<typeof TimerInfoDtoSchema>

export const TimerInfoDtoQueryResultSchema = v.pipe(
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
)

export type TimerInfoDtoQueryResult = v.InferOutput<typeof TimerInfoDtoQueryResultSchema>

export const TrailerInfoSchema = v.pipe(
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
)

export type TrailerInfo = v.InferOutput<typeof TrailerInfoSchema>

export const TrailerInfoRemoteSearchQuerySchema = v.partial(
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
)

export type TrailerInfoRemoteSearchQuery = v.InferOutput<typeof TrailerInfoRemoteSearchQuerySchema>

export const UpdateLibraryOptionsDtoSchema = v.pipe(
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
)

export type UpdateLibraryOptionsDto = v.InferOutput<typeof UpdateLibraryOptionsDtoSchema>

export const UpdateMediaPathRequestDtoSchema = v.pipe(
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
)

export type UpdateMediaPathRequestDto = v.InferOutput<typeof UpdateMediaPathRequestDtoSchema>

export const UpdatePlaylistDtoSchema = v.pipe(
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
)

export type UpdatePlaylistDto = v.InferOutput<typeof UpdatePlaylistDtoSchema>

export const UpdatePlaylistUserDtoSchema = v.pipe(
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
)

export type UpdatePlaylistUserDto = v.InferOutput<typeof UpdatePlaylistUserDtoSchema>

export const UpdateUserItemDataDtoSchema = v.pipe(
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
)

export type UpdateUserItemDataDto = v.InferOutput<typeof UpdateUserItemDataDtoSchema>

export const UpdateUserPasswordSchema = v.pipe(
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
)

export type UpdateUserPassword = v.InferOutput<typeof UpdateUserPasswordSchema>

export const UploadSubtitleDtoSchema = v.pipe(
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
)

export type UploadSubtitleDto = v.InferOutput<typeof UploadSubtitleDtoSchema>

export const UtcTimeResponseSchema = v.pipe(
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
)

export type UtcTimeResponse = v.InferOutput<typeof UtcTimeResponseSchema>

export const ValidatePathDtoSchema = v.pipe(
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
)

export type ValidatePathDto = v.InferOutput<typeof ValidatePathDtoSchema>

export const VirtualFolderInfoSchema = v.pipe(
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
)

export type VirtualFolderInfo = v.InferOutput<typeof VirtualFolderInfoSchema>

export const WebSocketMessageSchema = v.pipe(
  v.union([InboundWebSocketMessageSchema, OutboundWebSocketMessageSchema]),
  v.description('Represents the possible websocket types'),
)

export type WebSocketMessage = v.InferOutput<typeof WebSocketMessageSchema>

export const XbmcMetadataOptionsSchema = v.partial(
  v.strictObject({
    UserId: v.nullable(v.string()),
    ReleaseDateFormat: v.string(),
    SaveImagePathsInNfo: v.boolean(),
    EnablePathSubstitution: v.boolean(),
    EnableExtraThumbsDuplication: v.boolean(),
  }),
)

export type XbmcMetadataOptions = v.InferOutput<typeof XbmcMetadataOptionsSchema>

export const CustomAuthenticationSecurityScheme = {
  type: 'apiKey',
  description: 'API key header parameter',
  name: 'Authorization',
  in: 'header',
}

export const getSystemActivityLogEntriesHandler = defineHandler({
  query: v.partial(
    v.object({
      startIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      minDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      maxDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      hasUserId: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      name: v.string(),
      overview: v.string(),
      shortOverview: v.string(),
      type: v.string(),
      itemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      username: v.string(),
      severity: LogLevelSchema,
      sortBy: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ActivityLogSortBySchema),
      ),
      sortOrder: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SortOrderSchema),
      ),
    }),
  ),
  response: ActivityLogEntryQueryResultSchema,
})

export const getSystemConfigurationHandler = defineHandler({ response: ServerConfigurationSchema })

export const postSystemConfigurationHandler = defineHandler({
  json: v.pipe(ServerConfigurationSchema, v.description('Represents the server configuration.')),
})

export const getSystemConfigurationKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  response: v.file(),
})

export const postSystemConfigurationKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  json: v.any(),
})

export const postSystemConfigurationBrandingHandler = defineHandler({
  json: v.pipe(
    BrandingOptionsDtoSchema,
    v.description(
      'The branding options DTO for API use.\nThis DTO excludes SplashscreenLocation to prevent it from being updated via API.',
    ),
  ),
})

export const getSystemConfigurationMetadataOptionsDefaultHandler = defineHandler({
  response: MetadataOptionsSchema,
})

export const getSystemEndpointHandler = defineHandler({ response: EndPointInfoSchema })

export const getSystemInfoHandler = defineHandler({ response: SystemInfoSchema })

export const getSystemInfoPublicHandler = defineHandler({ response: PublicSystemInfoSchema })

export const getSystemInfoStorageHandler = defineHandler({ response: SystemStorageDtoSchema })

export const getSystemLogsHandler = defineHandler({ response: v.array(LogFileSchema) })

export const getSystemLogsLogHandler = defineHandler({ query: v.object({ name: v.string() }) })

export const getSystemPingHandler = defineHandler({ response: v.string() })

export const postSystemPingHandler = defineHandler({ response: v.string() })

export const postSystemRestartHandler = defineHandler({})

export const postSystemShutdownHandler = defineHandler({})

export const getAuthKeysHandler = defineHandler({ response: AuthenticationInfoQueryResultSchema })

export const postAuthKeysHandler = defineHandler({ query: v.object({ app: v.string() }) })

export const deleteAuthKeysKeyHandler = defineHandler({ param: v.object({ key: v.string() }) })

export const getAuthPasswordResetProvidersHandler = defineHandler({
  response: v.array(NameIdPairSchema),
})

export const getAuthProvidersHandler = defineHandler({ response: v.array(NameIdPairSchema) })

export const getArtistsHandler = defineHandler({
  query: v.object({
    minCommunityRating: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    searchTerm: v.optional(v.string()),
    parentId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    ),
    excludeItemTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
    ),
    includeItemTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
    ),
    filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFilterSchema),
      ),
    ),
    isFavorite: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    mediaTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MediaTypeSchema),
      ),
    ),
    genres: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    genreIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    officialRatings: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    years: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    enableUserData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    imageTypeLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    enableImageTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    ),
    person: v.optional(v.string()),
    personIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    personTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    studios: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    studioIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    nameStartsWithOrGreater: v.optional(v.string()),
    nameStartsWith: v.optional(v.string()),
    nameLessThan: v.optional(v.string()),
    sortBy: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemSortBySchema),
      ),
    ),
    sortOrder: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SortOrderSchema),
      ),
    ),
    enableImages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    enableTotalRecordCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getArtistsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: BaseItemDtoSchema,
})

export const getArtistsAlbumArtistsHandler = defineHandler({
  query: v.object({
    minCommunityRating: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    searchTerm: v.optional(v.string()),
    parentId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    ),
    excludeItemTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
    ),
    includeItemTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
    ),
    filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFilterSchema),
      ),
    ),
    isFavorite: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    mediaTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MediaTypeSchema),
      ),
    ),
    genres: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    genreIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    officialRatings: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    years: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    enableUserData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    imageTypeLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    enableImageTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    ),
    person: v.optional(v.string()),
    personIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    personTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    studios: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    studioIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    nameStartsWithOrGreater: v.optional(v.string()),
    nameStartsWith: v.optional(v.string()),
    nameLessThan: v.optional(v.string()),
    sortBy: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemSortBySchema),
      ),
    ),
    sortOrder: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SortOrderSchema),
      ),
    ),
    enableImages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    enableTotalRecordCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getArtistsNameImagesImageTypeImageIndexHandler = defineHandler({
  param: v.object({
    name: v.string(),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
    imageIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      tag: v.string(),
      format: ImageFormatSchema,
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
    }),
  ),
})

export const headArtistsNameImagesImageTypeImageIndexHandler = defineHandler({
  param: v.object({
    name: v.string(),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
    imageIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      tag: v.string(),
      format: ImageFormatSchema,
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
    }),
  ),
})

export const getArtistsItemIdInstantMixHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
      enableImages: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      enableUserData: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      imageTypeLimit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableImageTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const getArtistsItemIdSimilarHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      excludeArtistIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const getAudioItemIdStreamHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    container: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    static: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    params: v.optional(v.string()),
    tag: v.optional(v.string()),
    deviceProfileId: v.optional(v.string()),
    playSessionId: v.optional(v.string()),
    segmentContainer: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    segmentLength: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    minSegments: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    mediaSourceId: v.optional(v.string()),
    deviceId: v.optional(v.string()),
    audioCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    enableAutoStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    allowVideoStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    allowAudioStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    audioSampleRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxAudioBitDepth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    audioBitRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    audioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    profile: v.optional(v.string()),
    level: v.optional(v.pipe(v.string(), v.regex(/-?[0-9]+(?:\.[0-9]+)?/))),
    framerate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    maxFramerate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    copyTimestamps: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    startTimeTicks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    width: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    videoBitRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    subtitleStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
    maxRefFrames: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxVideoBitDepth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    requireAvc: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    deInterlace: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    requireNonAnamorphic: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    transcodingMaxAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    cpuCoreLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    liveStreamId: v.optional(v.string()),
    enableMpegtsM2TsMode: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    videoCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    subtitleCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    transcodeReasons: v.optional(v.string()),
    audioStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    videoStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    context: v.optional(EncodingContextSchema),
    streamOptions: v.optional(v.record(v.string(), v.nullable(v.string()))),
    enableAudioVbrEncoding: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const headAudioItemIdStreamHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    container: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    static: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    params: v.optional(v.string()),
    tag: v.optional(v.string()),
    deviceProfileId: v.optional(v.string()),
    playSessionId: v.optional(v.string()),
    segmentContainer: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    segmentLength: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    minSegments: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    mediaSourceId: v.optional(v.string()),
    deviceId: v.optional(v.string()),
    audioCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    enableAutoStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    allowVideoStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    allowAudioStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    audioSampleRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxAudioBitDepth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    audioBitRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    audioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    profile: v.optional(v.string()),
    level: v.optional(v.pipe(v.string(), v.regex(/-?[0-9]+(?:\.[0-9]+)?/))),
    framerate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    maxFramerate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    copyTimestamps: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    startTimeTicks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    width: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    videoBitRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    subtitleStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
    maxRefFrames: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxVideoBitDepth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    requireAvc: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    deInterlace: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    requireNonAnamorphic: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    transcodingMaxAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    cpuCoreLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    liveStreamId: v.optional(v.string()),
    enableMpegtsM2TsMode: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    videoCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    subtitleCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    transcodeReasons: v.optional(v.string()),
    audioStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    videoStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    context: v.optional(EncodingContextSchema),
    streamOptions: v.optional(v.record(v.string(), v.nullable(v.string()))),
    enableAudioVbrEncoding: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const getAudioItemIdStreamContainerHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    container: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
  }),
  query: v.object({
    static: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    params: v.optional(v.string()),
    tag: v.optional(v.string()),
    deviceProfileId: v.optional(v.string()),
    playSessionId: v.optional(v.string()),
    segmentContainer: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    segmentLength: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    minSegments: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    mediaSourceId: v.optional(v.string()),
    deviceId: v.optional(v.string()),
    audioCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    enableAutoStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    allowVideoStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    allowAudioStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    audioSampleRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxAudioBitDepth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    audioBitRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    audioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    profile: v.optional(v.string()),
    level: v.optional(v.pipe(v.string(), v.regex(/-?[0-9]+(?:\.[0-9]+)?/))),
    framerate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    maxFramerate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    copyTimestamps: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    startTimeTicks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    width: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    videoBitRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    subtitleStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
    maxRefFrames: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxVideoBitDepth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    requireAvc: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    deInterlace: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    requireNonAnamorphic: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    transcodingMaxAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    cpuCoreLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    liveStreamId: v.optional(v.string()),
    enableMpegtsM2TsMode: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    videoCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    subtitleCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    transcodeReasons: v.optional(v.string()),
    audioStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    videoStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    context: v.optional(EncodingContextSchema),
    streamOptions: v.optional(v.record(v.string(), v.nullable(v.string()))),
    enableAudioVbrEncoding: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const headAudioItemIdStreamContainerHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    container: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
  }),
  query: v.object({
    static: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    params: v.optional(v.string()),
    tag: v.optional(v.string()),
    deviceProfileId: v.optional(v.string()),
    playSessionId: v.optional(v.string()),
    segmentContainer: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    segmentLength: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    minSegments: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    mediaSourceId: v.optional(v.string()),
    deviceId: v.optional(v.string()),
    audioCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    enableAutoStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    allowVideoStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    allowAudioStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    audioSampleRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxAudioBitDepth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    audioBitRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    audioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    profile: v.optional(v.string()),
    level: v.optional(v.pipe(v.string(), v.regex(/-?[0-9]+(?:\.[0-9]+)?/))),
    framerate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    maxFramerate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    copyTimestamps: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    startTimeTicks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    width: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    videoBitRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    subtitleStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
    maxRefFrames: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxVideoBitDepth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    requireAvc: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    deInterlace: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    requireNonAnamorphic: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    transcodingMaxAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    cpuCoreLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    liveStreamId: v.optional(v.string()),
    enableMpegtsM2TsMode: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    videoCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    subtitleCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    transcodeReasons: v.optional(v.string()),
    audioStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    videoStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    context: v.optional(EncodingContextSchema),
    streamOptions: v.optional(v.record(v.string(), v.nullable(v.string()))),
    enableAudioVbrEncoding: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const getAudioItemIdLyricsHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: LyricDtoSchema,
})

export const postAudioItemIdLyricsHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({ fileName: v.string() }),
  response: LyricDtoSchema,
})

export const deleteAudioItemIdLyricsHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getAudioItemIdRemoteSearchLyricsHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(RemoteLyricInfoDtoSchema),
})

export const postAudioItemIdRemoteSearchLyricsLyricIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    lyricId: v.string(),
  }),
  response: LyricDtoSchema,
})

export const getAudioItemIdUniversalHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    container: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    mediaSourceId: v.optional(v.string()),
    deviceId: v.optional(v.string()),
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    audioCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    maxAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    transcodingAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxStreamingBitrate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    audioBitRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    startTimeTicks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    transcodingContainer: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    transcodingProtocol: v.optional(MediaStreamProtocolSchema),
    maxAudioSampleRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxAudioBitDepth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    enableRemoteMedia: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    enableAudioVbrEncoding: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    enableRedirection: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const headAudioItemIdUniversalHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    container: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    mediaSourceId: v.optional(v.string()),
    deviceId: v.optional(v.string()),
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    audioCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    maxAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    transcodingAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxStreamingBitrate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    audioBitRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    startTimeTicks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    transcodingContainer: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    transcodingProtocol: v.optional(MediaStreamProtocolSchema),
    maxAudioSampleRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxAudioBitDepth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    enableRemoteMedia: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    enableAudioVbrEncoding: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    enableRedirection: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const getBackupHandler = defineHandler({ response: v.array(BackupManifestDtoSchema) })

export const postBackupCreateHandler = defineHandler({
  json: v.pipe(
    BackupOptionsDtoSchema,
    v.description('Defines the optional contents of the backup archive.'),
  ),
  response: BackupManifestDtoSchema,
})

export const getBackupManifestHandler = defineHandler({
  query: v.object({ path: v.string() }),
  response: BackupManifestDtoSchema,
})

export const postBackupRestoreHandler = defineHandler({
  json: v.pipe(
    BackupRestoreRequestDtoSchema,
    v.description('Defines properties used to start a restore process.'),
  ),
})

export const getBrandingConfigurationHandler = defineHandler({ response: BrandingOptionsDtoSchema })

export const getBrandingCssHandler = defineHandler({ response: v.string() })

export const getBrandingCssCssHandler = defineHandler({ response: v.string() })

export const getBrandingSplashscreenHandler = defineHandler({
  query: v.partial(v.object({ tag: v.string(), format: ImageFormatSchema })),
})

export const postBrandingSplashscreenHandler = defineHandler({})

export const deleteBrandingSplashscreenHandler = defineHandler({})

export const getChannelsHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      startIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      supportsLatestItems: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      supportsMediaDeletion: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isFavorite: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const getChannelsChannelIdFeaturesHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ChannelFeaturesSchema,
})

export const getChannelsChannelIdItemsHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      folderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      startIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sortOrder: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SortOrderSchema),
      ),
      filters: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFilterSchema),
      ),
      sortBy: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemSortBySchema),
      ),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const getChannelsFeaturesHandler = defineHandler({
  response: v.array(ChannelFeaturesSchema),
})

export const getChannelsItemsLatestHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      startIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filters: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFilterSchema),
      ),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
      channelIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const postClientLogDocumentHandler = defineHandler({
  response: ClientLogDocumentResponseDtoSchema,
})

export const postCollectionsHandler = defineHandler({
  query: v.object({
    name: v.optional(v.string()),
    ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    parentId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    isLocked: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: CollectionCreationResultSchema,
})

export const postCollectionsCollectionIdItemsHandler = defineHandler({
  param: v.object({
    collectionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
  }),
})

export const deleteCollectionsCollectionIdItemsHandler = defineHandler({
  param: v.object({
    collectionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
  }),
})

export const getWebConfigurationPageHandler = defineHandler({
  query: v.partial(v.object({ name: v.string() })),
})

export const getWebConfigurationPagesHandler = defineHandler({
  query: v.partial(
    v.object({
      enableInMainMenu: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(ConfigurationPageInfoSchema),
})

export const getDevicesHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: DeviceInfoDtoQueryResultSchema,
})

export const deleteDevicesHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
})

export const getDevicesInfoHandler = defineHandler({
  query: v.object({ id: v.string() }),
  response: DeviceInfoDtoSchema,
})

export const getDevicesOptionsHandler = defineHandler({
  query: v.object({ id: v.string() }),
  response: DeviceOptionsDtoSchema,
})

export const postDevicesOptionsHandler = defineHandler({
  query: v.object({ id: v.string() }),
  json: v.pipe(
    DeviceOptionsDtoSchema,
    v.description('A dto representing custom options for a device.'),
  ),
})

export const getDisplayPreferencesDisplayPreferencesIdHandler = defineHandler({
  param: v.object({ displayPreferencesId: v.string() }),
  query: v.object({
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    client: v.string(),
  }),
  response: DisplayPreferencesDtoSchema,
})

export const postDisplayPreferencesDisplayPreferencesIdHandler = defineHandler({
  param: v.object({ displayPreferencesId: v.string() }),
  query: v.object({
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    client: v.string(),
  }),
  json: v.pipe(
    DisplayPreferencesDtoSchema,
    v.description(
      'Defines the display preferences for any item that supports them (usually Folders).',
    ),
  ),
})

export const getEnvironmentDefaultDirectoryBrowserHandler = defineHandler({
  response: DefaultDirectoryBrowserInfoDtoSchema,
})

export const getEnvironmentDirectoryContentsHandler = defineHandler({
  query: v.object({
    path: v.string(),
    includeFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includeDirectories: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(FileSystemEntryInfoSchema),
})

export const getEnvironmentDrivesHandler = defineHandler({
  response: v.array(FileSystemEntryInfoSchema),
})

export const getEnvironmentParentPathHandler = defineHandler({
  query: v.object({ path: v.string() }),
  response: v.string(),
})

export const postEnvironmentValidatePathHandler = defineHandler({
  json: v.pipe(ValidatePathDtoSchema, v.description('Validate path object.')),
})

export const getItemsFiltersHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      parentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      includeItemTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
      mediaTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MediaTypeSchema),
      ),
    }),
  ),
  response: QueryFiltersLegacySchema,
})

export const getItemsFilters2Handler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      parentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      includeItemTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
      isAiring: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isMovie: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isSports: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isKids: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isNews: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isSeries: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      recursive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: QueryFiltersSchema,
})

export const getItemsItemIdImagesHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(ImageInfoSchema),
})

export const getItemsItemIdImagesImageTypeHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
  }),
  query: v.partial(
    v.object({
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      tag: v.string(),
      format: ImageFormatSchema,
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
      imageIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
})

export const postItemsItemIdImagesImageTypeHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
  }),
})

export const deleteItemsItemIdImagesImageTypeHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
  }),
  query: v.partial(
    v.object({
      imageIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
})

export const headItemsItemIdImagesImageTypeHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
  }),
  query: v.partial(
    v.object({
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      tag: v.string(),
      format: ImageFormatSchema,
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
      imageIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
})

export const getItemsItemIdImagesImageTypeImageIndexHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
    imageIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      tag: v.string(),
      format: ImageFormatSchema,
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
    }),
  ),
})

export const postItemsItemIdImagesImageTypeImageIndexHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
    imageIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const deleteItemsItemIdImagesImageTypeImageIndexHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
    imageIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const headItemsItemIdImagesImageTypeImageIndexHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
    imageIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      tag: v.string(),
      format: ImageFormatSchema,
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
    }),
  ),
})

export const getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountHandler =
  defineHandler({
    param: v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      tag: v.string(),
      format: v.pipe(ImageFormatSchema, v.description('Enum ImageOutputFormat.')),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      imageIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
    query: v.partial(
      v.object({
        width: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        height: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        quality: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        fillWidth: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        fillHeight: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        blur: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        backgroundColor: v.string(),
        foregroundLayer: v.string(),
      }),
    ),
  })

export const headItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountHandler =
  defineHandler({
    param: v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      tag: v.string(),
      format: v.pipe(ImageFormatSchema, v.description('Enum ImageOutputFormat.')),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      imageIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
    query: v.partial(
      v.object({
        width: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        height: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        quality: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        fillWidth: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        fillHeight: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        blur: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        backgroundColor: v.string(),
        foregroundLayer: v.string(),
      }),
    ),
  })

export const postItemsItemIdImagesImageTypeImageIndexIndexHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
    imageIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    newIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getItemsItemIdInstantMixHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
      enableImages: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      enableUserData: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      imageTypeLimit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableImageTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const getItemsItemIdExternalIdInfosHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(ExternalIdInfoSchema),
})

export const postItemsRemoteSearchApplyItemIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    replaceAllImages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: RemoteSearchResultSchema,
})

export const postItemsRemoteSearchBookHandler = defineHandler({
  json: BookInfoRemoteSearchQuerySchema,
  response: v.array(RemoteSearchResultSchema),
})

export const postItemsRemoteSearchBoxSetHandler = defineHandler({
  json: BoxSetInfoRemoteSearchQuerySchema,
  response: v.array(RemoteSearchResultSchema),
})

export const postItemsRemoteSearchMovieHandler = defineHandler({
  json: MovieInfoRemoteSearchQuerySchema,
  response: v.array(RemoteSearchResultSchema),
})

export const postItemsRemoteSearchMusicAlbumHandler = defineHandler({
  json: AlbumInfoRemoteSearchQuerySchema,
  response: v.array(RemoteSearchResultSchema),
})

export const postItemsRemoteSearchMusicArtistHandler = defineHandler({
  json: ArtistInfoRemoteSearchQuerySchema,
  response: v.array(RemoteSearchResultSchema),
})

export const postItemsRemoteSearchMusicVideoHandler = defineHandler({
  json: MusicVideoInfoRemoteSearchQuerySchema,
  response: v.array(RemoteSearchResultSchema),
})

export const postItemsRemoteSearchPersonHandler = defineHandler({
  json: PersonLookupInfoRemoteSearchQuerySchema,
  response: v.array(RemoteSearchResultSchema),
})

export const postItemsRemoteSearchSeriesHandler = defineHandler({
  json: SeriesInfoRemoteSearchQuerySchema,
  response: v.array(RemoteSearchResultSchema),
})

export const postItemsRemoteSearchTrailerHandler = defineHandler({
  json: TrailerInfoRemoteSearchQuerySchema,
  response: v.array(RemoteSearchResultSchema),
})

export const postItemsItemIdRefreshHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    metadataRefreshMode: v.optional(MetadataRefreshModeSchema, 'None'),
    imageRefreshMode: v.optional(MetadataRefreshModeSchema, 'None'),
    replaceAllMetadata: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    replaceAllImages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    regenerateTrickplay: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getItemsHandler = defineHandler({
  query: v.object({
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    maxOfficialRating: v.optional(v.string()),
    hasThemeSong: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasThemeVideo: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasSubtitles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasSpecialFeature: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasTrailer: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    adjacentTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    indexNumber: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    parentIndexNumber: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    hasParentalRating: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isHd: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    is4K: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    locationTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(LocationTypeSchema),
      ),
    ),
    excludeLocationTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(LocationTypeSchema),
      ),
    ),
    isMissing: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isUnaired: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    minCommunityRating: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    minCriticRating: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    minPremiereDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    minDateLastSaved: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    minDateLastSavedForUser: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    maxPremiereDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    hasOverview: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasImdbId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasTmdbId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasTvdbId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isMovie: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isSeries: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isNews: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isKids: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isSports: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    excludeItemIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    recursive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    searchTerm: v.optional(v.string()),
    sortOrder: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SortOrderSchema),
      ),
    ),
    parentId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    ),
    excludeItemTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
    ),
    includeItemTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
    ),
    filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFilterSchema),
      ),
    ),
    isFavorite: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    mediaTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MediaTypeSchema),
      ),
    ),
    imageTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    ),
    sortBy: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemSortBySchema),
      ),
    ),
    isPlayed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    genres: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    officialRatings: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    years: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    enableUserData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    imageTypeLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    enableImageTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    ),
    person: v.optional(v.string()),
    personIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    personTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    studios: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    artists: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    excludeArtistIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    artistIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    albumArtistIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    contributingArtistIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    albums: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    albumIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    videoTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(VideoTypeSchema),
      ),
    ),
    minOfficialRating: v.optional(v.string()),
    isLocked: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isPlaceHolder: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasOfficialRating: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    collapseBoxSetItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    minWidth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    minHeight: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxWidth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxHeight: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    is3D: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    seriesStatus: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SeriesStatusSchema),
      ),
    ),
    nameStartsWithOrGreater: v.optional(v.string()),
    nameStartsWith: v.optional(v.string()),
    nameLessThan: v.optional(v.string()),
    studioIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    genreIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    audioLanguages: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    subtitleLanguages: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    enableTotalRecordCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    enableImages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const deleteItemsHandler = defineHandler({
  query: v.partial(
    v.object({
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    }),
  ),
})

export const getItemsItemIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: BaseItemDtoSchema,
})

export const postItemsItemIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.pipe(
    BaseItemDtoSchema,
    v.description(
      'This is strictly used as a data transfer object from the api layer.\nThis holds information about a BaseItem in a format that is convenient for the client.',
    ),
  ),
})

export const deleteItemsItemIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postItemsItemIdContentTypeHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ contentType: v.string() })),
})

export const getItemsItemIdMetadataEditorHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: MetadataEditorInfoSchema,
})

export const getItemsItemIdAncestorsHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: v.array(BaseItemDtoSchema),
})

export const getItemsItemIdCollectionsHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      startIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const getItemsItemIdDownloadHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getItemsItemIdFileHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getItemsItemIdSimilarHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      excludeArtistIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const getItemsItemIdThemeMediaHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    inheritFromParent: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sortBy: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemSortBySchema),
      ),
    ),
    sortOrder: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SortOrderSchema),
      ),
    ),
  }),
  response: AllThemeMediaResultSchema,
})

export const getItemsItemIdThemeSongsHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    inheritFromParent: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sortBy: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemSortBySchema),
      ),
    ),
    sortOrder: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SortOrderSchema),
      ),
    ),
  }),
  response: ThemeMediaResultSchema,
})

export const getItemsItemIdThemeVideosHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    inheritFromParent: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sortBy: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemSortBySchema),
      ),
    ),
    sortOrder: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SortOrderSchema),
      ),
    ),
  }),
  response: ThemeMediaResultSchema,
})

export const getItemsCountsHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      isFavorite: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ItemCountsSchema,
})

export const getItemsItemIdPlaybackInfoHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: PlaybackInfoResponseSchema,
})

export const postItemsItemIdPlaybackInfoHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      maxStreamingBitrate: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      startTimeTicks: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      audioStreamIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      subtitleStreamIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxAudioChannels: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      mediaSourceId: v.string(),
      liveStreamId: v.string(),
      autoOpenLiveStream: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      enableDirectPlay: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      enableDirectStream: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      enableTranscoding: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      allowVideoStreamCopy: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      allowAudioStreamCopy: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.pipe(PlaybackInfoDtoSchema, v.description('Playback info dto.')),
  response: PlaybackInfoResponseSchema,
})

export const getItemsItemIdRemoteImagesHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    type: v.optional(ImageTypeSchema),
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    providerName: v.optional(v.string()),
    includeAllLanguages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: RemoteImageResultSchema,
})

export const postItemsItemIdRemoteImagesDownloadHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    type: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
    imageUrl: v.optional(v.string()),
  }),
})

export const getItemsItemIdRemoteImagesProvidersHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(ImageProviderInfoSchema),
})

export const getItemsItemIdRemoteSearchSubtitlesLanguageHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    language: v.string(),
  }),
  query: v.partial(
    v.object({
      isPerfectMatch: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(RemoteSubtitleInfoSchema),
})

export const postItemsItemIdRemoteSearchSubtitlesSubtitleIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    subtitleId: v.string(),
  }),
})

export const getItemsSuggestionsHandler = defineHandler({
  query: v.object({
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    mediaType: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MediaTypeSchema),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
    ),
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    enableTotalRecordCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getItemsItemIdIntrosHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const getItemsItemIdLocalTrailersHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: v.array(BaseItemDtoSchema),
})

export const getItemsItemIdSpecialFeaturesHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: v.array(BaseItemDtoSchema),
})

export const getItemsLatestHandler = defineHandler({
  query: v.object({
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    parentId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    ),
    includeItemTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
    ),
    isPlayed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    enableImages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    imageTypeLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    enableImageTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    ),
    enableUserData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    groupItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.array(BaseItemDtoSchema),
})

export const getItemsRootHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: BaseItemDtoSchema,
})

export const getGenresHandler = defineHandler({
  query: v.object({
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    searchTerm: v.optional(v.string()),
    parentId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    ),
    excludeItemTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
    ),
    includeItemTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
    ),
    isFavorite: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    imageTypeLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    enableImageTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    ),
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    nameStartsWithOrGreater: v.optional(v.string()),
    nameStartsWith: v.optional(v.string()),
    nameLessThan: v.optional(v.string()),
    sortBy: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemSortBySchema),
      ),
    ),
    sortOrder: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SortOrderSchema),
      ),
    ),
    enableImages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    enableTotalRecordCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getGenresGenreNameHandler = defineHandler({
  param: v.object({ genreName: v.string() }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: BaseItemDtoSchema,
})

export const getGenresNameImagesImageTypeHandler = defineHandler({
  param: v.object({
    name: v.string(),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
  }),
  query: v.partial(
    v.object({
      tag: v.string(),
      format: ImageFormatSchema,
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
      imageIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
})

export const headGenresNameImagesImageTypeHandler = defineHandler({
  param: v.object({
    name: v.string(),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
  }),
  query: v.partial(
    v.object({
      tag: v.string(),
      format: ImageFormatSchema,
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
      imageIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
})

export const getGenresNameImagesImageTypeImageIndexHandler = defineHandler({
  param: v.object({
    name: v.string(),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
    imageIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      tag: v.string(),
      format: ImageFormatSchema,
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
    }),
  ),
})

export const headGenresNameImagesImageTypeImageIndexHandler = defineHandler({
  param: v.object({
    name: v.string(),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
    imageIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      tag: v.string(),
      format: ImageFormatSchema,
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
    }),
  ),
})

export const getMusicGenresNameImagesImageTypeHandler = defineHandler({
  param: v.object({
    name: v.string(),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
  }),
  query: v.partial(
    v.object({
      tag: v.string(),
      format: ImageFormatSchema,
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
      imageIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
})

export const headMusicGenresNameImagesImageTypeHandler = defineHandler({
  param: v.object({
    name: v.string(),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
  }),
  query: v.partial(
    v.object({
      tag: v.string(),
      format: ImageFormatSchema,
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
      imageIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
})

export const getMusicGenresNameImagesImageTypeImageIndexHandler = defineHandler({
  param: v.object({
    name: v.string(),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
    imageIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      tag: v.string(),
      format: ImageFormatSchema,
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
    }),
  ),
})

export const headMusicGenresNameImagesImageTypeImageIndexHandler = defineHandler({
  param: v.object({
    name: v.string(),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
    imageIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      tag: v.string(),
      format: ImageFormatSchema,
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
    }),
  ),
})

export const getMusicGenresNameInstantMixHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
      enableImages: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      enableUserData: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      imageTypeLimit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableImageTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const getMusicGenresInstantMixHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    ),
    enableImages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    enableUserData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    imageTypeLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    enableImageTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    ),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getMusicGenresGenreNameHandler = defineHandler({
  param: v.object({ genreName: v.string() }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: BaseItemDtoSchema,
})

export const getPersonsNameImagesImageTypeHandler = defineHandler({
  param: v.object({
    name: v.string(),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
  }),
  query: v.partial(
    v.object({
      tag: v.string(),
      format: ImageFormatSchema,
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
      imageIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
})

export const headPersonsNameImagesImageTypeHandler = defineHandler({
  param: v.object({
    name: v.string(),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
  }),
  query: v.partial(
    v.object({
      tag: v.string(),
      format: ImageFormatSchema,
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
      imageIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
})

export const getPersonsNameImagesImageTypeImageIndexHandler = defineHandler({
  param: v.object({
    name: v.string(),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
    imageIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      tag: v.string(),
      format: ImageFormatSchema,
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
    }),
  ),
})

export const headPersonsNameImagesImageTypeImageIndexHandler = defineHandler({
  param: v.object({
    name: v.string(),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
    imageIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      tag: v.string(),
      format: ImageFormatSchema,
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
    }),
  ),
})

export const getPersonsHandler = defineHandler({
  query: v.object({
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    searchTerm: v.optional(v.string()),
    nameStartsWith: v.optional(v.string()),
    nameLessThan: v.optional(v.string()),
    nameStartsWithOrGreater: v.optional(v.string()),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    ),
    filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFilterSchema),
      ),
    ),
    isFavorite: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    enableUserData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    imageTypeLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    enableImageTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    ),
    excludePersonTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    personTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    parentId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    appearsInItemId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    enableImages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getPersonsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: BaseItemDtoSchema,
})

export const getStudiosNameImagesImageTypeHandler = defineHandler({
  param: v.object({
    name: v.string(),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
  }),
  query: v.partial(
    v.object({
      tag: v.string(),
      format: ImageFormatSchema,
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
      imageIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
})

export const headStudiosNameImagesImageTypeHandler = defineHandler({
  param: v.object({
    name: v.string(),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
  }),
  query: v.partial(
    v.object({
      tag: v.string(),
      format: ImageFormatSchema,
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
      imageIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
})

export const getStudiosNameImagesImageTypeImageIndexHandler = defineHandler({
  param: v.object({
    name: v.string(),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
    imageIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      tag: v.string(),
      format: ImageFormatSchema,
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
    }),
  ),
})

export const headStudiosNameImagesImageTypeImageIndexHandler = defineHandler({
  param: v.object({
    name: v.string(),
    imageType: v.pipe(ImageTypeSchema, v.description('Enum ImageType.')),
    imageIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      tag: v.string(),
      format: ImageFormatSchema,
      maxWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      percentPlayed: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      unplayedCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillWidth: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fillHeight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blur: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      backgroundColor: v.string(),
      foregroundLayer: v.string(),
    }),
  ),
})

export const getStudiosHandler = defineHandler({
  query: v.object({
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    searchTerm: v.optional(v.string()),
    parentId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    ),
    excludeItemTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
    ),
    includeItemTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
    ),
    isFavorite: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    enableUserData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    imageTypeLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    enableImageTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    ),
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    nameStartsWithOrGreater: v.optional(v.string()),
    nameStartsWith: v.optional(v.string()),
    nameLessThan: v.optional(v.string()),
    enableImages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    enableTotalRecordCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getStudiosNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: BaseItemDtoSchema,
})

export const getUserImageHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tag: v.string(),
      format: ImageFormatSchema,
    }),
  ),
})

export const postUserImageHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const deleteUserImageHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const headUserImageHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tag: v.string(),
      format: ImageFormatSchema,
    }),
  ),
})

export const getAlbumsItemIdInstantMixHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
      enableImages: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      enableUserData: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      imageTypeLimit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableImageTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const getAlbumsItemIdSimilarHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      excludeArtistIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const getPlaylistsItemIdInstantMixHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
      enableImages: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      enableUserData: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      imageTypeLimit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableImageTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const postPlaylistsHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.string(),
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      mediaType: MediaTypeSchema,
    }),
  ),
  json: v.pipe(CreatePlaylistDtoSchema, v.description('Create new playlist dto.')),
  response: PlaylistCreationResultSchema,
})

export const getPlaylistsPlaylistIdHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PlaylistDtoSchema,
})

export const postPlaylistsPlaylistIdHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.pipe(
    UpdatePlaylistDtoSchema,
    v.description(
      'Update existing playlist dto. Fields set to `null` will not be updated and keep their current values.',
    ),
  ),
})

export const getPlaylistsPlaylistIdItemsHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      startIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
      enableImages: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      enableUserData: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      imageTypeLimit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableImageTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const postPlaylistsPlaylistIdItemsHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      position: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const deletePlaylistsPlaylistIdItemsHandler = defineHandler({
  param: v.object({ playlistId: v.string() }),
  query: v.partial(
    v.object({
      entryIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
})

export const postPlaylistsPlaylistIdItemsItemIdMoveNewIndexHandler = defineHandler({
  param: v.object({
    playlistId: v.string(),
    itemId: v.string(),
    newIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getPlaylistsPlaylistIdUsersHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(PlaylistUserPermissionsSchema),
})

export const getPlaylistsPlaylistIdUsersUserIdHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PlaylistUserPermissionsSchema,
})

export const postPlaylistsPlaylistIdUsersUserIdHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.pipe(
    UpdatePlaylistUserDtoSchema,
    v.description(
      'Update existing playlist user dto. Fields set to `null` will not be updated and keep their current values.',
    ),
  ),
})

export const deletePlaylistsPlaylistIdUsersUserIdHandler = defineHandler({
  param: v.object({
    playlistId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getSongsItemIdInstantMixHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
      enableImages: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      enableUserData: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      imageTypeLimit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableImageTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const getUserItemsItemIdUserDataHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: UserItemDataDtoSchema,
})

export const postUserItemsItemIdUserDataHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: v.pipe(
    UpdateUserItemDataDtoSchema,
    v.description('This is used by the api to get information about a item user data.'),
  ),
  response: UserItemDataDtoSchema,
})

export const getUserItemsResumeHandler = defineHandler({
  query: v.object({
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    searchTerm: v.optional(v.string()),
    parentId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    ),
    mediaTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MediaTypeSchema),
      ),
    ),
    enableUserData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    imageTypeLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    enableImageTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    ),
    excludeItemTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
    ),
    includeItemTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
    ),
    enableTotalRecordCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    enableImages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    excludeActiveSessions: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const postUserItemsItemIdRatingHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      likes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: UserItemDataDtoSchema,
})

export const deleteUserItemsItemIdRatingHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: UserItemDataDtoSchema,
})

export const getLibrariesAvailableOptionsHandler = defineHandler({
  query: v.object({
    libraryContentType: v.optional(CollectionTypeSchema),
    isNewLibrary: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: LibraryOptionsResultDtoSchema,
})

export const postLibraryMediaUpdatedHandler = defineHandler({
  json: v.pipe(MediaUpdateInfoDtoSchema, v.description('Media Update Info Dto.')),
})

export const getLibraryMediaFoldersHandler = defineHandler({
  query: v.partial(
    v.object({
      isHidden: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const postLibraryMoviesAddedHandler = defineHandler({
  query: v.partial(v.object({ tmdbId: v.string(), imdbId: v.string() })),
})

export const postLibraryMoviesUpdatedHandler = defineHandler({
  query: v.partial(v.object({ tmdbId: v.string(), imdbId: v.string() })),
})

export const getLibraryPhysicalPathsHandler = defineHandler({ response: v.array(v.string()) })

export const postLibraryRefreshHandler = defineHandler({})

export const postLibrarySeriesAddedHandler = defineHandler({
  query: v.partial(v.object({ tvdbId: v.string() })),
})

export const postLibrarySeriesUpdatedHandler = defineHandler({
  query: v.partial(v.object({ tvdbId: v.string() })),
})

export const getLibraryVirtualFoldersHandler = defineHandler({
  response: v.array(VirtualFolderInfoSchema),
})

export const postLibraryVirtualFoldersHandler = defineHandler({
  query: v.object({
    name: v.optional(v.pipe(v.string(), v.regex(/^(?:\S(?:.*\S)?)$/))),
    collectionType: v.optional(CollectionTypeOptionsSchema),
    paths: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    refreshLibrary: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: v.pipe(AddVirtualFolderDtoSchema, v.description('Add virtual folder dto.')),
})

export const deleteLibraryVirtualFoldersHandler = defineHandler({
  query: v.object({
    name: v.optional(v.string()),
    refreshLibrary: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const postLibraryVirtualFoldersLibraryOptionsHandler = defineHandler({
  json: v.pipe(UpdateLibraryOptionsDtoSchema, v.description('Update library options dto.')),
})

export const postLibraryVirtualFoldersNameHandler = defineHandler({
  query: v.object({
    name: v.optional(v.string()),
    newName: v.optional(v.string()),
    refreshLibrary: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const postLibraryVirtualFoldersPathsHandler = defineHandler({
  query: v.object({
    refreshLibrary: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: v.pipe(MediaPathDtoSchema, v.description('Media Path dto.')),
})

export const deleteLibraryVirtualFoldersPathsHandler = defineHandler({
  query: v.object({
    name: v.optional(v.string()),
    path: v.optional(v.string()),
    refreshLibrary: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const postLibraryVirtualFoldersPathsUpdateHandler = defineHandler({
  json: v.pipe(UpdateMediaPathRequestDtoSchema, v.description('Update library options dto.')),
})

export const getMoviesItemIdSimilarHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      excludeArtistIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const getMoviesRecommendationsHandler = defineHandler({
  query: v.object({
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    parentId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    ),
    categoryLimit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5',
      ),
      v.metadata({ default: 5 }),
    ),
    itemLimit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '8',
      ),
      v.metadata({ default: 8 }),
    ),
  }),
  response: v.array(RecommendationDtoSchema),
})

export const getShowsItemIdSimilarHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      excludeArtistIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const getShowsSeriesIdEpisodesHandler = defineHandler({
  param: v.object({
    seriesId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
      season: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      seasonId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      isMissing: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      adjacentTo: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      startItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      startIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableImages: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      imageTypeLimit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableImageTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
      enableUserData: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      sortBy: ItemSortBySchema,
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const getShowsSeriesIdSeasonsHandler = defineHandler({
  param: v.object({
    seriesId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
      isSpecialSeason: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isMissing: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      adjacentTo: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      enableImages: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      imageTypeLimit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableImageTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
      enableUserData: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const getShowsNextUpHandler = defineHandler({
  query: v.object({
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    ),
    seriesId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    parentId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    enableImages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    imageTypeLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    enableImageTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    ),
    enableUserData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    nextUpDateCutoff: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    enableTotalRecordCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    enableResumable: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    enableRewatching: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getShowsUpcomingHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      startIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
      parentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      enableImages: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      imageTypeLimit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableImageTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
      enableUserData: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const getTrailersItemIdSimilarHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      excludeArtistIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const getTrailersHandler = defineHandler({
  query: v.object({
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    maxOfficialRating: v.optional(v.string()),
    hasThemeSong: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasThemeVideo: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasSubtitles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasSpecialFeature: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasTrailer: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    adjacentTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    parentIndexNumber: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    hasParentalRating: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isHd: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    is4K: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    locationTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(LocationTypeSchema),
      ),
    ),
    excludeLocationTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(LocationTypeSchema),
      ),
    ),
    isMissing: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isUnaired: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    minCommunityRating: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    minCriticRating: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    minPremiereDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    minDateLastSaved: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    minDateLastSavedForUser: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    maxPremiereDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    hasOverview: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasImdbId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasTmdbId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasTvdbId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isMovie: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isSeries: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isNews: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isKids: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isSports: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    excludeItemIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    recursive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    searchTerm: v.optional(v.string()),
    sortOrder: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SortOrderSchema),
      ),
    ),
    parentId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    ),
    excludeItemTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
    ),
    filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFilterSchema),
      ),
    ),
    isFavorite: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    mediaTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MediaTypeSchema),
      ),
    ),
    imageTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    ),
    sortBy: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemSortBySchema),
      ),
    ),
    isPlayed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    genres: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    officialRatings: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    years: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    enableUserData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    imageTypeLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    enableImageTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    ),
    person: v.optional(v.string()),
    personIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    personTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    studios: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    artists: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    excludeArtistIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    artistIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    albumArtistIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    contributingArtistIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    albums: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    albumIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    videoTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(VideoTypeSchema),
      ),
    ),
    minOfficialRating: v.optional(v.string()),
    isLocked: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isPlaceHolder: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasOfficialRating: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    collapseBoxSetItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    minWidth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    minHeight: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxWidth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxHeight: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    is3D: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    seriesStatus: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SeriesStatusSchema),
      ),
    ),
    nameStartsWithOrGreater: v.optional(v.string()),
    nameStartsWith: v.optional(v.string()),
    nameLessThan: v.optional(v.string()),
    studioIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    genreIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    audioLanguages: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    subtitleLanguages: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    enableTotalRecordCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    enableImages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getLiveTvChannelMappingOptionsHandler = defineHandler({
  query: v.partial(v.object({ providerId: v.string() })),
  response: ChannelMappingOptionsDtoSchema,
})

export const postLiveTvChannelMappingsHandler = defineHandler({
  json: v.pipe(SetChannelMappingDtoSchema, v.description('Set channel mapping dto.')),
  response: TunerChannelMappingSchema,
})

export const getLiveTvChannelsHandler = defineHandler({
  query: v.object({
    type: v.optional(ChannelTypeSchema),
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    isMovie: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isSeries: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isNews: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isKids: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isSports: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    isFavorite: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isLiked: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isDisliked: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    enableImages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    imageTypeLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    enableImageTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    ),
    enableUserData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    sortBy: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemSortBySchema),
      ),
    ),
    sortOrder: v.optional(SortOrderSchema),
    enableFavoriteSorting: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    addCurrentProgram: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getLiveTvChannelsChannelIdHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: BaseItemDtoSchema,
})

export const getLiveTvGuideInfoHandler = defineHandler({ response: GuideInfoSchema })

export const getLiveTvInfoHandler = defineHandler({ response: LiveTvInfoSchema })

export const postLiveTvListingProvidersHandler = defineHandler({
  query: v.object({
    pw: v.optional(v.string()),
    validateListings: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    validateLogin: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ListingsProviderInfoSchema,
  response: ListingsProviderInfoSchema,
})

export const deleteLiveTvListingProvidersHandler = defineHandler({
  query: v.partial(v.object({ id: v.string() })),
})

export const getLiveTvListingProvidersDefaultHandler = defineHandler({
  response: ListingsProviderInfoSchema,
})

export const getLiveTvListingProvidersLineupsHandler = defineHandler({
  query: v.partial(
    v.object({ id: v.string(), type: v.string(), location: v.string(), country: v.string() }),
  ),
  response: v.array(NameIdPairSchema),
})

export const getLiveTvListingProvidersSchedulesDirectCountriesHandler = defineHandler({
  response: v.file(),
})

export const getLiveTvLiveRecordingsRecordingIdStreamHandler = defineHandler({
  param: v.object({ recordingId: v.string() }),
})

export const getLiveTvLiveStreamFilesStreamIdStreamContainerHandler = defineHandler({
  param: v.object({
    streamId: v.string(),
    container: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
  }),
})

export const getLiveTvProgramsHandler = defineHandler({
  query: v.object({
    channelIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    minStartDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    hasAired: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isAiring: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    maxStartDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    minEndDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    maxEndDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    isMovie: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isSeries: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isNews: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isKids: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isSports: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    sortBy: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemSortBySchema),
      ),
    ),
    sortOrder: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SortOrderSchema),
      ),
    ),
    genres: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    genreIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    enableImages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    imageTypeLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    enableImageTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    ),
    enableUserData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    seriesTimerId: v.optional(v.string()),
    librarySeriesId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    ),
    enableTotalRecordCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const postLiveTvProgramsHandler = defineHandler({
  json: v.pipe(GetProgramsDtoSchema, v.description('Get programs dto.')),
  response: BaseItemDtoQueryResultSchema,
})

export const getLiveTvProgramsProgramIdHandler = defineHandler({
  param: v.object({ programId: v.string() }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: BaseItemDtoSchema,
})

export const getLiveTvProgramsRecommendedHandler = defineHandler({
  query: v.object({
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    isAiring: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    hasAired: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isSeries: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isMovie: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isNews: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isKids: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isSports: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    enableImages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    imageTypeLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    enableImageTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    ),
    genreIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    ),
    enableUserData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    enableTotalRecordCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getLiveTvRecordingsHandler = defineHandler({
  query: v.object({
    channelId: v.optional(v.string()),
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    status: v.optional(RecordingStatusSchema),
    isInProgress: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    seriesTimerId: v.optional(v.string()),
    enableImages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    imageTypeLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    enableImageTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    ),
    enableUserData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isMovie: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isSeries: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isKids: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isSports: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isNews: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isLibraryItem: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    enableTotalRecordCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getLiveTvRecordingsRecordingIdHandler = defineHandler({
  param: v.object({
    recordingId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: BaseItemDtoSchema,
})

export const deleteLiveTvRecordingsRecordingIdHandler = defineHandler({
  param: v.object({
    recordingId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getLiveTvRecordingsFoldersHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const getLiveTvSeriesTimersHandler = defineHandler({
  query: v.partial(v.object({ sortBy: v.string(), sortOrder: SortOrderSchema })),
  response: SeriesTimerInfoDtoQueryResultSchema,
})

export const postLiveTvSeriesTimersHandler = defineHandler({
  json: v.pipe(SeriesTimerInfoDtoSchema, v.description('Class SeriesTimerInfoDto.')),
})

export const getLiveTvSeriesTimersTimerIdHandler = defineHandler({
  param: v.object({ timerId: v.string() }),
  response: SeriesTimerInfoDtoSchema,
})

export const postLiveTvSeriesTimersTimerIdHandler = defineHandler({
  param: v.object({ timerId: v.string() }),
  json: v.pipe(SeriesTimerInfoDtoSchema, v.description('Class SeriesTimerInfoDto.')),
})

export const deleteLiveTvSeriesTimersTimerIdHandler = defineHandler({
  param: v.object({ timerId: v.string() }),
})

export const getLiveTvTimersHandler = defineHandler({
  query: v.partial(
    v.object({
      channelId: v.string(),
      seriesTimerId: v.string(),
      isActive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isScheduled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: TimerInfoDtoQueryResultSchema,
})

export const postLiveTvTimersHandler = defineHandler({ json: TimerInfoDtoSchema })

export const getLiveTvTimersTimerIdHandler = defineHandler({
  param: v.object({ timerId: v.string() }),
  response: TimerInfoDtoSchema,
})

export const postLiveTvTimersTimerIdHandler = defineHandler({
  param: v.object({ timerId: v.string() }),
  json: TimerInfoDtoSchema,
})

export const deleteLiveTvTimersTimerIdHandler = defineHandler({
  param: v.object({ timerId: v.string() }),
})

export const getLiveTvTimersDefaultsHandler = defineHandler({
  query: v.partial(v.object({ programId: v.string() })),
  response: SeriesTimerInfoDtoSchema,
})

export const postLiveTvTunerHostsHandler = defineHandler({
  json: TunerHostInfoSchema,
  response: TunerHostInfoSchema,
})

export const deleteLiveTvTunerHostsHandler = defineHandler({
  query: v.partial(v.object({ id: v.string() })),
})

export const getLiveTvTunerHostsTypesHandler = defineHandler({
  response: v.array(NameIdPairSchema),
})

export const postLiveTvTunersTunerIdResetHandler = defineHandler({
  param: v.object({ tunerId: v.string() }),
})

export const getLiveTvTunersDiscoverHandler = defineHandler({
  query: v.object({
    newDevicesOnly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(TunerHostInfoSchema),
})

export const getLiveTvTunersDiscvoverHandler = defineHandler({
  query: v.object({
    newDevicesOnly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(TunerHostInfoSchema),
})

export const getLocalizationCountriesHandler = defineHandler({
  response: v.array(CountryInfoSchema),
})

export const getLocalizationCulturesHandler = defineHandler({ response: v.array(CultureDtoSchema) })

export const getLocalizationOptionsHandler = defineHandler({
  response: v.array(LocalizationOptionSchema),
})

export const getLocalizationParentalRatingsHandler = defineHandler({
  response: v.array(ParentalRatingSchema),
})

export const getProvidersLyricsLyricIdHandler = defineHandler({
  param: v.object({ lyricId: v.string() }),
  response: LyricDtoSchema,
})

export const getProvidersSubtitlesSubtitlesSubtitleIdHandler = defineHandler({
  param: v.object({ subtitleId: v.string() }),
})

export const postLiveStreamsCloseHandler = defineHandler({
  query: v.object({ liveStreamId: v.string() }),
})

export const postLiveStreamsOpenHandler = defineHandler({
  query: v.partial(
    v.object({
      openToken: v.string(),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      playSessionId: v.string(),
      maxStreamingBitrate: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      startTimeTicks: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      audioStreamIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      subtitleStreamIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxAudioChannels: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      itemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      enableDirectPlay: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      enableDirectStream: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      alwaysBurnInSubtitleWhenTranscoding: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.pipe(OpenLiveStreamDtoSchema, v.description('Open live stream dto.')),
  response: LiveStreamResponseSchema,
})

export const getPlaybackBitrateTestHandler = defineHandler({
  query: v.object({
    size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000000),
        ),
        '102400',
      ),
      v.metadata({ default: 102400 }),
    ),
  }),
})

export const getMediaSegmentsItemIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      includeSegmentTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MediaSegmentTypeSchema),
      ),
    }),
  ),
  response: MediaSegmentDtoQueryResultSchema,
})

export const getPackagesHandler = defineHandler({ response: v.array(PackageInfoSchema) })

export const getPackagesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      assemblyGuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: PackageInfoSchema,
})

export const postPackagesInstalledNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      assemblyGuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      version: v.string(),
      repositoryUrl: v.string(),
    }),
  ),
})

export const deletePackagesInstallingPackageIdHandler = defineHandler({
  param: v.object({
    packageId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getRepositoriesHandler = defineHandler({ response: v.array(RepositoryInfoSchema) })

export const postRepositoriesHandler = defineHandler({ json: v.array(RepositoryInfoSchema) })

export const postSessionsPlayingHandler = defineHandler({
  json: v.pipe(PlaybackStartInfoSchema, v.description('Class PlaybackStartInfo.')),
})

export const postSessionsPlayingPingHandler = defineHandler({
  query: v.object({ playSessionId: v.string() }),
})

export const postSessionsPlayingProgressHandler = defineHandler({
  json: v.pipe(PlaybackProgressInfoSchema, v.description('Class PlaybackProgressInfo.')),
})

export const postSessionsPlayingStoppedHandler = defineHandler({
  json: v.pipe(PlaybackStopInfoSchema, v.description('Class PlaybackStopInfo.')),
})

export const getSessionsHandler = defineHandler({
  query: v.partial(
    v.object({
      controllableByUserId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      deviceId: v.string(),
      activeWithinSeconds: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(SessionInfoDtoSchema),
})

export const postSessionsSessionIdCommandHandler = defineHandler({
  param: v.object({ sessionId: v.string() }),
  json: GeneralCommandSchema,
})

export const postSessionsSessionIdCommandCommandHandler = defineHandler({
  param: v.object({
    sessionId: v.string(),
    command: v.pipe(
      GeneralCommandTypeSchema,
      v.description('This exists simply to identify a set of known commands.'),
    ),
  }),
})

export const postSessionsSessionIdMessageHandler = defineHandler({
  param: v.object({ sessionId: v.string() }),
  json: v.pipe(MessageCommandSchema, v.description('A command to display a message on a client.')),
})

export const postSessionsSessionIdPlayingHandler = defineHandler({
  param: v.object({ sessionId: v.string() }),
  query: v.object({
    playCommand: v.pipe(PlayCommandSchema, v.description('Enum PlayCommand.')),
    itemIds: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    startPositionTicks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    mediaSourceId: v.optional(v.string()),
    audioStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    subtitleStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
})

export const postSessionsSessionIdPlayingCommandHandler = defineHandler({
  param: v.object({
    sessionId: v.string(),
    command: v.pipe(PlaystateCommandSchema, v.description('Enum PlaystateCommand.')),
  }),
  query: v.partial(
    v.object({
      seekPositionTicks: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      controllingUserId: v.string(),
    }),
  ),
})

export const postSessionsSessionIdSystemCommandHandler = defineHandler({
  param: v.object({
    sessionId: v.string(),
    command: v.pipe(
      GeneralCommandTypeSchema,
      v.description('This exists simply to identify a set of known commands.'),
    ),
  }),
})

export const postSessionsSessionIdUserUserIdHandler = defineHandler({
  param: v.object({
    sessionId: v.string(),
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const deleteSessionsSessionIdUserUserIdHandler = defineHandler({
  param: v.object({
    sessionId: v.string(),
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postSessionsSessionIdViewingHandler = defineHandler({
  param: v.object({ sessionId: v.string() }),
  query: v.object({
    itemType: v.pipe(BaseItemKindSchema, v.description('The base item kind.')),
    itemId: v.string(),
    itemName: v.string(),
  }),
})

export const postSessionsCapabilitiesHandler = defineHandler({
  query: v.object({
    id: v.optional(v.string()),
    playableMediaTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MediaTypeSchema),
      ),
    ),
    supportedCommands: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(GeneralCommandTypeSchema),
      ),
    ),
    supportsMediaControl: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    supportsPersistentIdentifier: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const postSessionsCapabilitiesFullHandler = defineHandler({
  query: v.partial(v.object({ id: v.string() })),
  json: v.pipe(ClientCapabilitiesDtoSchema, v.description('Client capabilities dto.')),
})

export const postSessionsLogoutHandler = defineHandler({})

export const postSessionsViewingHandler = defineHandler({
  query: v.object({ sessionId: v.optional(v.string()), itemId: v.string() }),
})

export const postUserPlayedItemsItemIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      datePlayed: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: UserItemDataDtoSchema,
})

export const deleteUserPlayedItemsItemIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: UserItemDataDtoSchema,
})

export const getPluginsHandler = defineHandler({ response: v.array(PluginInfoSchema) })

export const deletePluginsPluginIdHandler = defineHandler({
  param: v.object({
    pluginId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const deletePluginsPluginIdVersionHandler = defineHandler({
  param: v.object({
    pluginId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    version: v.string(),
  }),
})

export const postPluginsPluginIdVersionDisableHandler = defineHandler({
  param: v.object({
    pluginId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    version: v.string(),
  }),
})

export const postPluginsPluginIdVersionEnableHandler = defineHandler({
  param: v.object({
    pluginId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    version: v.string(),
  }),
})

export const getPluginsPluginIdVersionImageHandler = defineHandler({
  param: v.object({
    pluginId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    version: v.string(),
  }),
})

export const getPluginsPluginIdConfigurationHandler = defineHandler({
  param: v.object({
    pluginId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: BasePluginConfigurationSchema,
})

export const postPluginsPluginIdConfigurationHandler = defineHandler({
  param: v.object({
    pluginId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postPluginsPluginIdManifestHandler = defineHandler({
  param: v.object({
    pluginId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postQuickConnectAuthorizeHandler = defineHandler({
  query: v.object({
    code: v.string(),
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  }),
  response: v.boolean(),
})

export const getQuickConnectConnectHandler = defineHandler({
  query: v.object({ secret: v.string() }),
  response: QuickConnectResultSchema,
})

export const getQuickConnectEnabledHandler = defineHandler({ response: v.boolean() })

export const postQuickConnectInitiateHandler = defineHandler({ response: QuickConnectResultSchema })

export const getScheduledTasksHandler = defineHandler({
  query: v.partial(
    v.object({
      isHidden: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isEnabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(TaskInfoSchema),
})

export const getScheduledTasksTaskIdHandler = defineHandler({
  param: v.object({ taskId: v.string() }),
  response: TaskInfoSchema,
})

export const postScheduledTasksTaskIdTriggersHandler = defineHandler({
  param: v.object({ taskId: v.string() }),
  json: v.array(TaskTriggerInfoSchema),
})

export const postScheduledTasksRunningTaskIdHandler = defineHandler({
  param: v.object({ taskId: v.string() }),
})

export const deleteScheduledTasksRunningTaskIdHandler = defineHandler({
  param: v.object({ taskId: v.string() }),
})

export const getSearchHintsHandler = defineHandler({
  query: v.object({
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    searchTerm: v.string(),
    includeItemTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
    ),
    excludeItemTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
    ),
    mediaTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MediaTypeSchema),
      ),
    ),
    parentId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    isMovie: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isSeries: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isNews: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isKids: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isSports: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    includePeople: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    includeMedia: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    includeGenres: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    includeStudios: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    includeArtists: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: SearchHintResultSchema,
})

export const postStartupCompleteHandler = defineHandler({})

export const getStartupConfigurationHandler = defineHandler({
  response: StartupConfigurationDtoSchema,
})

export const postStartupConfigurationHandler = defineHandler({
  json: v.pipe(StartupConfigurationDtoSchema, v.description('The startup configuration DTO.')),
})

export const getStartupFirstUserHandler = defineHandler({ response: StartupUserDtoSchema })

export const postStartupRemoteAccessHandler = defineHandler({
  json: v.pipe(StartupRemoteAccessDtoSchema, v.description('Startup remote access dto.')),
})

export const getStartupUserHandler = defineHandler({ response: StartupUserDtoSchema })

export const postStartupUserHandler = defineHandler({
  json: v.pipe(StartupUserDtoSchema, v.description('The startup user DTO.')),
})

export const getFallbackFontFontsHandler = defineHandler({ response: v.array(FontFileSchema) })

export const getFallbackFontFontsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
})

export const getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8Handler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    mediaSourceId: v.string(),
  }),
  query: v.object({
    segmentLength: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postVideosItemIdSubtitlesHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.pipe(UploadSubtitleDtoSchema, v.description('Upload subtitles dto.')),
})

export const deleteVideosItemIdSubtitlesIndexHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getVideosRouteItemIdRouteMediaSourceIdSubtitlesRouteIndexRouteStartPositionTicksStreamRouteFormatHandler =
  defineHandler({
    param: v.object({
      routeItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      routeMediaSourceId: v.string(),
      routeIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      routeStartPositionTicks: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      routeFormat: v.string(),
    }),
    query: v.object({
      itemId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      mediaSourceId: v.optional(v.string()),
      index: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      startPositionTicks: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      format: v.optional(v.string()),
      endPositionTicks: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      copyTimestamps: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      addVttTimeMap: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getVideosRouteItemIdRouteMediaSourceIdSubtitlesRouteIndexStreamRouteFormatHandler =
  defineHandler({
    param: v.object({
      routeItemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      routeMediaSourceId: v.string(),
      routeIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      routeFormat: v.string(),
    }),
    query: v.object({
      itemId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      mediaSourceId: v.optional(v.string()),
      index: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      format: v.optional(v.string()),
      endPositionTicks: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      copyTimestamps: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      addVttTimeMap: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      startPositionTicks: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        '0',
      ),
    }),
  })

export const getVideosItemIdTrickplayWidthIndexJpgHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    width: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      mediaSourceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const getVideosItemIdTrickplayWidthTilesM3u8Handler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    width: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      mediaSourceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const getVideosVideoIdMediaSourceIdAttachmentsIndexHandler = defineHandler({
  param: v.object({
    videoId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    mediaSourceId: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getVideosItemIdAdditionalPartsHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: BaseItemDtoQueryResultSchema,
})

export const deleteVideosItemIdAlternateSourcesHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getVideosItemIdStreamHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    container: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    static: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    params: v.optional(v.string()),
    tag: v.optional(v.string()),
    deviceProfileId: v.optional(v.string()),
    playSessionId: v.optional(v.string()),
    segmentContainer: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    segmentLength: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    minSegments: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    mediaSourceId: v.optional(v.string()),
    deviceId: v.optional(v.string()),
    audioCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    enableAutoStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    allowVideoStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    allowAudioStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    audioSampleRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxAudioBitDepth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    audioBitRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    audioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    profile: v.optional(v.string()),
    level: v.optional(v.pipe(v.string(), v.regex(/-?[0-9]+(?:\.[0-9]+)?/))),
    framerate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    maxFramerate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    copyTimestamps: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    startTimeTicks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    width: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxWidth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxHeight: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    videoBitRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    subtitleStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
    maxRefFrames: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxVideoBitDepth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    requireAvc: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    deInterlace: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    requireNonAnamorphic: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    transcodingMaxAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    cpuCoreLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    liveStreamId: v.optional(v.string()),
    enableMpegtsM2TsMode: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    videoCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    subtitleCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    transcodeReasons: v.optional(v.string()),
    audioStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    videoStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    context: v.optional(EncodingContextSchema),
    streamOptions: v.optional(v.record(v.string(), v.nullable(v.string()))),
    enableAudioVbrEncoding: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const headVideosItemIdStreamHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    container: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    static: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    params: v.optional(v.string()),
    tag: v.optional(v.string()),
    deviceProfileId: v.optional(v.string()),
    playSessionId: v.optional(v.string()),
    segmentContainer: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    segmentLength: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    minSegments: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    mediaSourceId: v.optional(v.string()),
    deviceId: v.optional(v.string()),
    audioCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    enableAutoStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    allowVideoStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    allowAudioStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    audioSampleRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxAudioBitDepth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    audioBitRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    audioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    profile: v.optional(v.string()),
    level: v.optional(v.pipe(v.string(), v.regex(/-?[0-9]+(?:\.[0-9]+)?/))),
    framerate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    maxFramerate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    copyTimestamps: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    startTimeTicks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    width: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxWidth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxHeight: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    videoBitRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    subtitleStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
    maxRefFrames: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxVideoBitDepth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    requireAvc: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    deInterlace: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    requireNonAnamorphic: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    transcodingMaxAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    cpuCoreLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    liveStreamId: v.optional(v.string()),
    enableMpegtsM2TsMode: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    videoCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    subtitleCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    transcodeReasons: v.optional(v.string()),
    audioStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    videoStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    context: v.optional(EncodingContextSchema),
    streamOptions: v.optional(v.record(v.string(), v.nullable(v.string()))),
    enableAudioVbrEncoding: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const getVideosItemIdStreamContainerHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    container: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
  }),
  query: v.object({
    static: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    params: v.optional(v.string()),
    tag: v.optional(v.string()),
    deviceProfileId: v.optional(v.string()),
    playSessionId: v.optional(v.string()),
    segmentContainer: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    segmentLength: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    minSegments: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    mediaSourceId: v.optional(v.string()),
    deviceId: v.optional(v.string()),
    audioCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    enableAutoStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    allowVideoStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    allowAudioStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    audioSampleRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxAudioBitDepth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    audioBitRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    audioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    profile: v.optional(v.string()),
    level: v.optional(v.pipe(v.string(), v.regex(/-?[0-9]+(?:\.[0-9]+)?/))),
    framerate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    maxFramerate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    copyTimestamps: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    startTimeTicks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    width: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxWidth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxHeight: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    videoBitRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    subtitleStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
    maxRefFrames: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxVideoBitDepth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    requireAvc: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    deInterlace: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    requireNonAnamorphic: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    transcodingMaxAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    cpuCoreLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    liveStreamId: v.optional(v.string()),
    enableMpegtsM2TsMode: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    videoCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    subtitleCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    transcodeReasons: v.optional(v.string()),
    audioStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    videoStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    context: v.optional(EncodingContextSchema),
    streamOptions: v.optional(v.record(v.string(), v.nullable(v.string()))),
    enableAudioVbrEncoding: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const headVideosItemIdStreamContainerHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    container: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
  }),
  query: v.object({
    static: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    params: v.optional(v.string()),
    tag: v.optional(v.string()),
    deviceProfileId: v.optional(v.string()),
    playSessionId: v.optional(v.string()),
    segmentContainer: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    segmentLength: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    minSegments: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    mediaSourceId: v.optional(v.string()),
    deviceId: v.optional(v.string()),
    audioCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    enableAutoStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    allowVideoStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    allowAudioStreamCopy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    audioSampleRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxAudioBitDepth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    audioBitRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    audioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    profile: v.optional(v.string()),
    level: v.optional(v.pipe(v.string(), v.regex(/-?[0-9]+(?:\.[0-9]+)?/))),
    framerate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    maxFramerate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    copyTimestamps: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    startTimeTicks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    width: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxWidth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxHeight: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    videoBitRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    subtitleStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
    maxRefFrames: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    maxVideoBitDepth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    requireAvc: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    deInterlace: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    requireNonAnamorphic: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    transcodingMaxAudioChannels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    cpuCoreLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    liveStreamId: v.optional(v.string()),
    enableMpegtsM2TsMode: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    videoCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    subtitleCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
    transcodeReasons: v.optional(v.string()),
    audioStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    videoStreamIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    context: v.optional(EncodingContextSchema),
    streamOptions: v.optional(v.record(v.string(), v.nullable(v.string()))),
    enableAudioVbrEncoding: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const postVideosMergeVersionsHandler = defineHandler({
  query: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
  }),
})

export const getSyncPlayIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: GroupInfoDtoSchema,
})

export const postSyncPlayBufferingHandler = defineHandler({
  json: v.pipe(BufferRequestDtoSchema, v.description('Class BufferRequestDto.')),
})

export const postSyncPlayJoinHandler = defineHandler({
  json: v.pipe(JoinGroupRequestDtoSchema, v.description('Class JoinGroupRequestDto.')),
})

export const postSyncPlayLeaveHandler = defineHandler({})

export const getSyncPlayListHandler = defineHandler({ response: v.array(GroupInfoDtoSchema) })

export const postSyncPlayMovePlaylistItemHandler = defineHandler({
  json: v.pipe(
    MovePlaylistItemRequestDtoSchema,
    v.description('Class MovePlaylistItemRequestDto.'),
  ),
})

export const postSyncPlayNewHandler = defineHandler({
  json: v.pipe(NewGroupRequestDtoSchema, v.description('Class NewGroupRequestDto.')),
  response: GroupInfoDtoSchema,
})

export const postSyncPlayNextItemHandler = defineHandler({
  json: v.pipe(NextItemRequestDtoSchema, v.description('Class NextItemRequestDto.')),
})

export const postSyncPlayPauseHandler = defineHandler({})

export const postSyncPlayPingHandler = defineHandler({
  json: v.pipe(PingRequestDtoSchema, v.description('Class PingRequestDto.')),
})

export const postSyncPlayPreviousItemHandler = defineHandler({
  json: v.pipe(PreviousItemRequestDtoSchema, v.description('Class PreviousItemRequestDto.')),
})

export const postSyncPlayQueueHandler = defineHandler({
  json: v.pipe(QueueRequestDtoSchema, v.description('Class QueueRequestDto.')),
})

export const postSyncPlayReadyHandler = defineHandler({
  json: v.pipe(ReadyRequestDtoSchema, v.description('Class ReadyRequest.')),
})

export const postSyncPlayRemoveFromPlaylistHandler = defineHandler({
  json: v.pipe(
    RemoveFromPlaylistRequestDtoSchema,
    v.description('Class RemoveFromPlaylistRequestDto.'),
  ),
})

export const postSyncPlaySeekHandler = defineHandler({
  json: v.pipe(SeekRequestDtoSchema, v.description('Class SeekRequestDto.')),
})

export const postSyncPlaySetIgnoreWaitHandler = defineHandler({
  json: v.pipe(IgnoreWaitRequestDtoSchema, v.description('Class IgnoreWaitRequestDto.')),
})

export const postSyncPlaySetNewQueueHandler = defineHandler({
  json: v.pipe(PlayRequestDtoSchema, v.description('Class PlayRequestDto.')),
})

export const postSyncPlaySetPlaylistItemHandler = defineHandler({
  json: v.pipe(SetPlaylistItemRequestDtoSchema, v.description('Class SetPlaylistItemRequestDto.')),
})

export const postSyncPlaySetRepeatModeHandler = defineHandler({
  json: v.pipe(SetRepeatModeRequestDtoSchema, v.description('Class SetRepeatModeRequestDto.')),
})

export const postSyncPlaySetShuffleModeHandler = defineHandler({
  json: v.pipe(SetShuffleModeRequestDtoSchema, v.description('Class SetShuffleModeRequestDto.')),
})

export const postSyncPlayStopHandler = defineHandler({})

export const postSyncPlayUnpauseHandler = defineHandler({})

export const getGetUtcTimeHandler = defineHandler({ response: UtcTimeResponseSchema })

export const getUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      isHidden: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      isDisabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(UserDtoSchema),
})

export const postUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: v.pipe(UserDtoSchema, v.description('Class UserDto.')),
})

export const getUsersUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: UserDtoSchema,
})

export const deleteUsersUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postUsersUserIdPolicyHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UserPolicySchema,
})

export const postUsersAuthenticateByNameHandler = defineHandler({
  json: v.pipe(
    AuthenticateUserByNameSchema,
    v.description('The authenticate user by name request body.'),
  ),
  response: AuthenticationResultSchema,
})

export const postUsersAuthenticateWithQuickConnectHandler = defineHandler({
  json: v.pipe(QuickConnectDtoSchema, v.description('The quick connect request body.')),
  response: AuthenticationResultSchema,
})

export const postUsersConfigurationHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: v.pipe(UserConfigurationSchema, v.description('Class UserConfiguration.')),
})

export const postUsersForgotPasswordHandler = defineHandler({
  json: v.pipe(ForgotPasswordDtoSchema, v.description('Forgot Password request body DTO.')),
  response: ForgotPasswordResultSchema,
})

export const postUsersForgotPasswordPinHandler = defineHandler({
  json: v.pipe(
    ForgotPasswordPinDtoSchema,
    v.description('Forgot Password Pin enter request body DTO.'),
  ),
  response: PinRedeemResultSchema,
})

export const getUsersMeHandler = defineHandler({ response: UserDtoSchema })

export const postUsersNewHandler = defineHandler({
  json: v.pipe(CreateUserByNameSchema, v.description('The create user by name request body.')),
  response: UserDtoSchema,
})

export const postUsersPasswordHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: v.pipe(UpdateUserPasswordSchema, v.description('The update user password request body.')),
})

export const getUsersPublicHandler = defineHandler({ response: v.array(UserDtoSchema) })

export const postUserFavoriteItemsItemIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: UserItemDataDtoSchema,
})

export const deleteUserFavoriteItemsItemIdHandler = defineHandler({
  param: v.object({
    itemId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: UserItemDataDtoSchema,
})

export const getUserViewsHandler = defineHandler({
  query: v.object({
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    includeExternalContent: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    presetViews: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(CollectionTypeSchema),
      ),
    ),
    includeHidden: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getUserViewsGroupingOptionsHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: v.array(SpecialViewOptionDtoSchema),
})

export const getYearsHandler = defineHandler({
  query: v.object({
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    sortOrder: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SortOrderSchema),
      ),
    ),
    parentId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemFieldsSchema),
      ),
    ),
    excludeItemTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
    ),
    includeItemTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BaseItemKindSchema),
      ),
    ),
    mediaTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MediaTypeSchema),
      ),
    ),
    sortBy: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ItemSortBySchema),
      ),
    ),
    enableUserData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    imageTypeLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    enableImageTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ImageTypeSchema),
      ),
    ),
    userId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    recursive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    enableImages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getYearsYearHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: BaseItemDtoSchema,
})
