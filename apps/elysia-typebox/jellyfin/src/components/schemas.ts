import { t } from 'elysia'

export const DynamicDayOfWeekSchema = t.UnionEnum(
  [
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
  ],
  {
    description: 'An enum that represents a day of the week, weekdays, weekends, or all days.',
    default: undefined,
  },
)

export const AccessScheduleSchema = t.Object(
  {
    Id: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets the id of this instance.',
        readOnly: true,
      }),
    ),
    UserId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets the id of the associated user.' }),
    ),
    DayOfWeek: t.Optional(DynamicDayOfWeekSchema),
    StartHour: t.Optional(
      t.Number({ format: 'double', description: 'Gets or sets the start hour.' }),
    ),
    EndHour: t.Optional(t.Number({ format: 'double', description: 'Gets or sets the end hour.' })),
  },
  { additionalProperties: false, description: "An entity representing a user's access schedule." },
)

export const LogLevelSchema = t.UnionEnum(
  ['Trace', 'Debug', 'Information', 'Warning', 'Error', 'Critical', 'None'],
  { default: undefined },
)

export const ActivityLogEntrySchema = t.Object(
  {
    Id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the identifier.',
      }),
    ),
    Name: t.Optional(t.String({ description: 'Gets or sets the name.' })),
    Overview: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the overview.' }), t.Null()]),
    ),
    ShortOverview: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the short overview.' }), t.Null()]),
    ),
    Type: t.Optional(t.String({ description: 'Gets or sets the type.' })),
    ItemId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the item identifier.' }), t.Null()]),
    ),
    Date: t.Optional(t.Date({ description: 'Gets or sets the date.' })),
    UserId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the user identifier.' }),
    ),
    UserPrimaryImageTag: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the user primary image tag.', deprecated: true }),
        t.Null(),
      ]),
    ),
    Severity: t.Optional(LogLevelSchema),
  },
  { additionalProperties: false, description: 'An activity log entry.' },
)

export const SessionMessageTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    description: 'The different kinds of messages that are used in the WebSocket api.',
    default: undefined,
  },
)

export const ActivityLogEntryMessageSchema = t.Object(
  {
    Data: t.Optional(
      t.Union([
        t.Array(ActivityLogEntrySchema, { description: 'Gets or sets the data.' }),
        t.Null(),
      ]),
    ),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Activity log created message.' },
)

export const ActivityLogEntryQueryResultSchema = t.Object(
  {
    Items: t.Optional(t.Array(ActivityLogEntrySchema, { description: 'Gets or sets the items.' })),
    TotalRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the total number of records available.',
      }),
    ),
    StartIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the index of the first record in Items.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Query result container.' },
)

export const ActivityLogEntryStartMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([t.String({ description: 'Gets or sets the data.' }), t.Null()])),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  {
    additionalProperties: false,
    description:
      'Activity log entry start message.\nData is the timing data encoded as "$initialDelay,$interval" in ms.',
  },
)

export const ActivityLogEntryStopMessageSchema = t.Object(
  { MessageType: t.ReadonlyOptional(SessionMessageTypeSchema) },
  { additionalProperties: false, description: 'Activity log entry stop message.' },
)

export const ActivityLogSortBySchema = t.UnionEnum(
  ['Name', 'Overiew', 'ShortOverview', 'Type', 'DateCreated', 'Username', 'LogSeverity'],
  { description: 'Activity log sorting options.', default: undefined },
)

export const MediaPathInfoSchema = t.Object(
  { Path: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const EmbeddedSubtitleOptionsSchema = t.UnionEnum(
  ['AllowAll', 'AllowText', 'AllowImage', 'AllowNone'],
  { description: 'An enum representing the options to disable embedded subs.', default: undefined },
)

export const ImageTypeSchema = t.UnionEnum(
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
  ],
  { description: 'Enum ImageType.', default: undefined },
)

export const ImageOptionSchema = t.Object(
  {
    Type: t.Optional(ImageTypeSchema),
    Limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the limit.',
      }),
    ),
    MinWidth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the minimum width.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TypeOptionsSchema = t.Object(
  {
    Type: t.Optional(t.Union([t.String(), t.Null()])),
    MetadataFetchers: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    MetadataFetcherOrder: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    ImageFetchers: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    ImageFetcherOrder: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    ImageOptions: t.Optional(t.Union([t.Array(ImageOptionSchema), t.Null()])),
    SimilarItemProviders: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    SimilarItemProviderOrder: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const LibraryOptionsSchema = t.Object(
  {
    Enabled: t.Optional(t.Boolean()),
    EnablePhotos: t.Optional(t.Boolean()),
    EnableRealtimeMonitor: t.Optional(t.Boolean()),
    EnableLUFSScan: t.Optional(t.Boolean()),
    EnableChapterImageExtraction: t.Optional(t.Boolean()),
    ExtractChapterImagesDuringLibraryScan: t.Optional(t.Boolean()),
    EnableTrickplayImageExtraction: t.Optional(t.Boolean()),
    ExtractTrickplayImagesDuringLibraryScan: t.Optional(t.Boolean()),
    PathInfos: t.Optional(t.Array(MediaPathInfoSchema)),
    SaveLocalMetadata: t.Optional(t.Boolean()),
    EnableInternetProviders: t.Optional(t.Boolean({ deprecated: true })),
    EnableAutomaticSeriesGrouping: t.Optional(t.Boolean()),
    EnableEmbeddedTitles: t.Optional(t.Boolean()),
    EnableEmbeddedExtrasTitles: t.Optional(t.Boolean()),
    EnableEmbeddedEpisodeInfos: t.Optional(t.Boolean()),
    AutomaticRefreshIntervalDays: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PreferredMetadataLanguage: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the preferred metadata language.' }),
        t.Null(),
      ]),
    ),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    SeasonZeroDisplayName: t.Optional(t.String()),
    MetadataSavers: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    DisabledLocalMetadataReaders: t.Optional(t.Array(t.String())),
    LocalMetadataReaderOrder: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    DisabledSubtitleFetchers: t.Optional(t.Array(t.String())),
    SubtitleFetcherOrder: t.Optional(t.Array(t.String())),
    DisabledMediaSegmentProviders: t.Optional(t.Array(t.String())),
    MediaSegmentProviderOrder: t.Optional(t.Array(t.String())),
    SkipSubtitlesIfEmbeddedSubtitlesPresent: t.Optional(t.Boolean()),
    SkipSubtitlesIfAudioTrackMatches: t.Optional(t.Boolean()),
    SubtitleDownloadLanguages: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    RequirePerfectSubtitleMatch: t.Optional(t.Boolean()),
    SaveSubtitlesWithMedia: t.Optional(t.Boolean()),
    SaveLyricsWithMedia: t.Optional(t.Boolean({ default: false })),
    SaveTrickplayWithMedia: t.Optional(t.Boolean({ default: false })),
    DisabledLyricFetchers: t.Optional(t.Array(t.String())),
    LyricFetcherOrder: t.Optional(t.Array(t.String())),
    PreferNonstandardArtistsTag: t.Optional(t.Boolean({ default: false })),
    UseCustomTagDelimiters: t.Optional(t.Boolean({ default: false })),
    CustomTagDelimiters: t.Optional(t.Array(t.String())),
    DelimiterWhitelist: t.Optional(t.Array(t.String())),
    AutomaticallyAddToCollection: t.Optional(t.Boolean()),
    AllowEmbeddedSubtitles: t.Optional(EmbeddedSubtitleOptionsSchema),
    TypeOptions: t.Optional(t.Array(TypeOptionsSchema)),
  },
  { additionalProperties: false },
)

export const AddVirtualFolderDtoSchema = t.Object(
  { LibraryOptions: t.Optional(t.Union([LibraryOptionsSchema, t.Null()])) },
  { additionalProperties: false, description: 'Add virtual folder dto.' },
)

export const SongInfoSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    OriginalTitle: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the original title.' }), t.Null()]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.Union([t.String(), t.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        t.Null(),
      ]),
    ),
    Year: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the year.',
        }),
        t.Null(),
      ]),
    ),
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    IsAutomated: t.Optional(t.Boolean()),
    AlbumArtists: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    Album: t.Optional(t.Union([t.String(), t.Null()])),
    Artists: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const AlbumInfoSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    OriginalTitle: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the original title.' }), t.Null()]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.Union([t.String(), t.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        t.Null(),
      ]),
    ),
    Year: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the year.',
        }),
        t.Null(),
      ]),
    ),
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    IsAutomated: t.Optional(t.Boolean()),
    AlbumArtists: t.Optional(
      t.Array(t.String(), { description: 'Gets or sets the album artist.' }),
    ),
    ArtistProviderIds: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Gets or sets the artist provider ids.' }),
    ),
    SongInfos: t.Optional(t.Array(SongInfoSchema)),
  },
  { additionalProperties: false },
)

export const AlbumInfoRemoteSearchQuerySchema = t.Object(
  {
    SearchInfo: t.Optional(t.Union([AlbumInfoSchema, t.Null()])),
    ItemId: t.Optional(t.String({ format: 'uuid' })),
    SearchProviderName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the provider name to search within if set.' }),
        t.Null(),
      ]),
    ),
    IncludeDisabledProviders: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ExtraTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const Video3DFormatSchema = t.UnionEnum(
  ['HalfSideBySide', 'FullSideBySide', 'FullTopAndBottom', 'HalfTopAndBottom', 'MVC'],
  { default: undefined },
)

export const ExternalUrlSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    Url: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the type of the item.' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const MediaProtocolSchema = t.UnionEnum(
  ['File', 'Http', 'Rtmp', 'Rtsp', 'Udp', 'Rtp', 'Ftp'],
  { default: undefined },
)

export const MediaSourceTypeSchema = t.UnionEnum(['Default', 'Grouping', 'Placeholder'], {
  description: 'The type of a media source.',
  default: undefined,
})

export const VideoTypeSchema = t.UnionEnum(['VideoFile', 'Iso', 'Dvd', 'BluRay'], {
  description: 'Enum VideoType.',
  default: undefined,
})

export const IsoTypeSchema = t.UnionEnum(['Dvd', 'BluRay'], {
  description: 'Enum IsoType.',
  default: undefined,
})

export const VideoRangeSchema = t.UnionEnum(['Unknown', 'SDR', 'HDR'], {
  description: 'An enum representing video ranges.',
  default: undefined,
})

export const VideoRangeTypeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'An enum representing types of video ranges.', default: undefined },
)

export const AudioSpatialFormatSchema = t.UnionEnum(['None', 'DolbyAtmos', 'DTSX'], {
  description: 'An enum representing formats of spatial audio.',
  default: undefined,
})

export const MediaStreamTypeSchema = t.UnionEnum(
  ['Audio', 'Video', 'Subtitle', 'EmbeddedImage', 'Data', 'Lyric'],
  { description: 'Enum MediaStreamType.', default: undefined },
)

export const SubtitleDeliveryMethodSchema = t.UnionEnum(
  ['Encode', 'Embed', 'External', 'Hls', 'Drop'],
  {
    description: 'Delivery method to use during playback of a specific subtitle format.',
    default: undefined,
  },
)

export const MediaStreamSchema = t.Object(
  {
    Codec: t.Optional(t.Union([t.String({ description: 'Gets or sets the codec.' }), t.Null()])),
    CodecTag: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the codec tag.' }), t.Null()]),
    ),
    Language: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the language.' }), t.Null()]),
    ),
    ColorRange: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the color range.' }), t.Null()]),
    ),
    ColorSpace: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the color space.' }), t.Null()]),
    ),
    ColorTransfer: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the color transfer.' }), t.Null()]),
    ),
    ColorPrimaries: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the color primaries.' }), t.Null()]),
    ),
    DvVersionMajor: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the Dolby Vision version major.',
        }),
        t.Null(),
      ]),
    ),
    DvVersionMinor: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the Dolby Vision version minor.',
        }),
        t.Null(),
      ]),
    ),
    DvProfile: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the Dolby Vision profile.',
        }),
        t.Null(),
      ]),
    ),
    DvLevel: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the Dolby Vision level.',
        }),
        t.Null(),
      ]),
    ),
    RpuPresentFlag: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the Dolby Vision rpu present flag.',
        }),
        t.Null(),
      ]),
    ),
    ElPresentFlag: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the Dolby Vision el present flag.',
        }),
        t.Null(),
      ]),
    ),
    BlPresentFlag: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the Dolby Vision bl present flag.',
        }),
        t.Null(),
      ]),
    ),
    DvBlSignalCompatibilityId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the Dolby Vision bl signal compatibility id.',
        }),
        t.Null(),
      ]),
    ),
    Rotation: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the Rotation in degrees.',
        }),
        t.Null(),
      ]),
    ),
    Comment: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the comment.' }), t.Null()]),
    ),
    TimeBase: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the time base.' }), t.Null()]),
    ),
    CodecTimeBase: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the codec time base.' }), t.Null()]),
    ),
    Title: t.Optional(t.Union([t.String({ description: 'Gets or sets the title.' }), t.Null()])),
    Hdr10PlusPresentFlag: t.Optional(t.Union([t.Boolean(), t.Null()])),
    VideoRange: t.ReadonlyOptional(VideoRangeSchema),
    VideoRangeType: t.ReadonlyOptional(VideoRangeTypeSchema),
    VideoDoViTitle: t.ReadonlyOptional(
      t.Union([t.String({ description: 'Gets the video dovi title.', readOnly: true }), t.Null()]),
    ),
    AudioSpatialFormat: t.ReadonlyOptional(AudioSpatialFormatSchema),
    LocalizedUndefined: t.Optional(t.Union([t.String(), t.Null()])),
    LocalizedDefault: t.Optional(t.Union([t.String(), t.Null()])),
    LocalizedForced: t.Optional(t.Union([t.String(), t.Null()])),
    LocalizedExternal: t.Optional(t.Union([t.String(), t.Null()])),
    LocalizedHearingImpaired: t.Optional(t.Union([t.String(), t.Null()])),
    LocalizedLanguage: t.Optional(t.Union([t.String(), t.Null()])),
    LocalizedOriginal: t.Optional(t.Union([t.String(), t.Null()])),
    DisplayTitle: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    NalLengthSize: t.Optional(t.Union([t.String(), t.Null()])),
    IsInterlaced: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is interlaced.',
      }),
    ),
    IsAVC: t.Optional(t.Union([t.Boolean(), t.Null()])),
    ChannelLayout: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the channel layout.' }), t.Null()]),
    ),
    BitRate: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the bit rate.',
        }),
        t.Null(),
      ]),
    ),
    BitDepth: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the bit depth.',
        }),
        t.Null(),
      ]),
    ),
    RefFrames: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the reference frames.',
        }),
        t.Null(),
      ]),
    ),
    PacketLength: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the length of the packet.',
        }),
        t.Null(),
      ]),
    ),
    Channels: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the channels.',
        }),
        t.Null(),
      ]),
    ),
    SampleRate: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the sample rate.',
        }),
        t.Null(),
      ]),
    ),
    IsDefault: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is default.',
      }),
    ),
    IsForced: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is forced.',
      }),
    ),
    IsHearingImpaired: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether this instance is for the hearing impaired.',
      }),
    ),
    IsOriginal: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is original.',
      }),
    ),
    Height: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the height.',
        }),
        t.Null(),
      ]),
    ),
    Width: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the width.',
        }),
        t.Null(),
      ]),
    ),
    AverageFrameRate: t.Optional(
      t.Union([
        t.Number({ format: 'float', description: 'Gets or sets the average frame rate.' }),
        t.Null(),
      ]),
    ),
    RealFrameRate: t.Optional(
      t.Union([
        t.Number({ format: 'float', description: 'Gets or sets the real frame rate.' }),
        t.Null(),
      ]),
    ),
    ReferenceFrameRate: t.ReadonlyOptional(
      t.Union([
        t.Number({
          format: 'float',
          description:
            'Gets the framerate used as reference.\nPrefer AverageFrameRate, if that is null or an unrealistic value\nthen fallback to RealFrameRate.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    Profile: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the profile.' }), t.Null()]),
    ),
    Type: t.Optional(MediaStreamTypeSchema),
    AspectRatio: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the aspect ratio.' }), t.Null()]),
    ),
    Index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the index.',
      }),
    ),
    Score: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the score.',
        }),
        t.Null(),
      ]),
    ),
    IsExternal: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is external.',
      }),
    ),
    DeliveryMethod: t.Optional(t.Union([SubtitleDeliveryMethodSchema, t.Null()])),
    DeliveryUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the delivery URL.' }), t.Null()]),
    ),
    IsExternalUrl: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether this instance is external URL.',
        }),
        t.Null(),
      ]),
    ),
    IsTextSubtitleStream: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    SupportsExternalStream: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether [supports external stream].',
      }),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the filename.' }), t.Null()])),
    PixelFormat: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the pixel format.' }), t.Null()]),
    ),
    Level: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'Gets or sets the level.' }), t.Null()]),
    ),
    IsAnamorphic: t.Optional(
      t.Union([
        t.Boolean({ description: 'Gets or sets whether this instance is anamorphic.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Class MediaStream.' },
)

export const MediaAttachmentSchema = t.Object(
  {
    Codec: t.Optional(t.Union([t.String({ description: 'Gets or sets the codec.' }), t.Null()])),
    CodecTag: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the codec tag.' }), t.Null()]),
    ),
    Comment: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the comment.' }), t.Null()]),
    ),
    Index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the index.',
      }),
    ),
    FileName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the filename.' }), t.Null()]),
    ),
    MimeType: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the MIME type.' }), t.Null()]),
    ),
    DeliveryUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the delivery URL.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Class MediaAttachment.' },
)

export const TransportStreamTimestampSchema = t.UnionEnum(['None', 'Zero', 'Valid'], {
  description: 'The type of timestamps used in a transport stream.',
  default: undefined,
})

export const MediaStreamProtocolSchema = t.UnionEnum(['http', 'hls'], {
  description: 'Media streaming protocol.\nLowercase for backwards compatibility.',
  default: undefined,
})

export const MediaSourceInfoSchema = t.Object(
  {
    Protocol: t.Optional(MediaProtocolSchema),
    Id: t.Optional(t.Union([t.String(), t.Null()])),
    Path: t.Optional(t.Union([t.String(), t.Null()])),
    EncoderPath: t.Optional(t.Union([t.String(), t.Null()])),
    EncoderProtocol: t.Optional(t.Union([MediaProtocolSchema, t.Null()])),
    Type: t.Optional(MediaSourceTypeSchema),
    Container: t.Optional(t.Union([t.String(), t.Null()])),
    Size: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    Name: t.Optional(t.Union([t.String(), t.Null()])),
    IsRemote: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the media is remote.\nDifferentiate internet url vs local network.',
      }),
    ),
    ETag: t.Optional(t.Union([t.String(), t.Null()])),
    RunTimeTicks: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    ReadAtNativeFramerate: t.Optional(t.Boolean()),
    IgnoreDts: t.Optional(t.Boolean()),
    IgnoreIndex: t.Optional(t.Boolean()),
    GenPtsInput: t.Optional(t.Boolean()),
    SupportsTranscoding: t.Optional(t.Boolean()),
    SupportsDirectStream: t.Optional(t.Boolean()),
    SupportsDirectPlay: t.Optional(t.Boolean()),
    IsInfiniteStream: t.Optional(t.Boolean()),
    UseMostCompatibleTranscodingProfile: t.Optional(t.Boolean({ default: false })),
    RequiresOpening: t.Optional(t.Boolean()),
    OpenToken: t.Optional(t.Union([t.String(), t.Null()])),
    RequiresClosing: t.Optional(t.Boolean()),
    LiveStreamId: t.Optional(t.Union([t.String(), t.Null()])),
    BufferMs: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    RequiresLooping: t.Optional(t.Boolean()),
    SupportsProbing: t.Optional(t.Boolean()),
    VideoType: t.Optional(t.Union([VideoTypeSchema, t.Null()])),
    IsoType: t.Optional(t.Union([IsoTypeSchema, t.Null()])),
    Video3DFormat: t.Optional(t.Union([Video3DFormatSchema, t.Null()])),
    MediaStreams: t.Optional(t.Union([t.Array(MediaStreamSchema), t.Null()])),
    MediaAttachments: t.Optional(t.Union([t.Array(MediaAttachmentSchema), t.Null()])),
    Formats: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    Bitrate: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    FallbackMaxStreamingBitrate: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    Timestamp: t.Optional(t.Union([TransportStreamTimestampSchema, t.Null()])),
    RequiredHttpHeaders: t.Optional(
      t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()]),
    ),
    TranscodingUrl: t.Optional(t.Union([t.String(), t.Null()])),
    TranscodingSubProtocol: t.Optional(MediaStreamProtocolSchema),
    TranscodingContainer: t.Optional(t.Union([t.String(), t.Null()])),
    AnalyzeDurationMs: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    DefaultAudioStreamIndex: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    DefaultSubtitleStreamIndex: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    HasSegments: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const PlayAccessSchema = t.UnionEnum(['Full', 'None'], {
  description: 'The play access of an item.',
  default: undefined,
})

export const MediaUrlSchema = t.Object(
  {
    Url: t.Optional(t.Union([t.String(), t.Null()])),
    Name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BaseItemKindSchema = t.UnionEnum(
  [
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
  ],
  { description: 'The base item kind.', default: undefined },
)

export const PersonKindSchema = t.UnionEnum(
  [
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
  ],
  { description: 'The person kind.', default: undefined },
)

export const BaseItemPersonSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    Id: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the identifier.' })),
    Role: t.Optional(t.Union([t.String({ description: 'Gets or sets the role.' }), t.Null()])),
    Type: t.Optional(PersonKindSchema),
    PrimaryImageTag: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the primary image tag.' }), t.Null()]),
    ),
    ImageBlurHashes: t.Optional(
      t.Union([
        t.Object(
          {
            Primary: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
            Art: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
            Backdrop: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
            Banner: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
            Logo: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
            Thumb: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
            Disc: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
            Box: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
            Screenshot: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
            Menu: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
            Chapter: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
            BoxRear: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
            Profile: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
          },
          { additionalProperties: false, description: 'Gets or sets the primary image blurhash.' },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'This is used by the api to get information about a Person within a BaseItem.',
  },
)

export const NameGuidPairSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String(), t.Null()])),
    Id: t.Optional(t.String({ format: 'uuid' })),
  },
  { additionalProperties: false },
)

export const UserItemDataDtoSchema = t.Object(
  {
    Rating: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'Gets or sets the rating.' }), t.Null()]),
    ),
    PlayedPercentage: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Gets or sets the played percentage.' }),
        t.Null(),
      ]),
    ),
    UnplayedItemCount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the unplayed item count.',
        }),
        t.Null(),
      ]),
    ),
    PlaybackPositionTicks: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the playback position ticks.',
      }),
    ),
    PlayCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the play count.',
      }),
    ),
    IsFavorite: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is favorite.',
      }),
    ),
    Likes: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is likes.',
        }),
        t.Null(),
      ]),
    ),
    LastPlayedDate: t.Optional(
      t.Union([t.Date({ description: 'Gets or sets the last played date.' }), t.Null()]),
    ),
    Played: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is played.',
      }),
    ),
    Key: t.String({ description: 'Gets or sets the key.' }),
    ItemId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the item identifier.' }),
    ),
  },
  { additionalProperties: false, description: 'Class UserItemDataDto.' },
)

export const DayOfWeekSchema = t.UnionEnum(
  ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  { default: undefined },
)

export const CollectionTypeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Collection type.', default: undefined },
)

export const ChapterInfoSchema = t.Object(
  {
    StartPositionTicks: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the start position ticks.',
      }),
    ),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    ImagePath: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the image path.' }), t.Null()]),
    ),
    ImageDateModified: t.Optional(t.Date()),
    ImageTag: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false, description: 'Class ChapterInfo.' },
)

export const TrickplayInfoDtoSchema = t.Object(
  {
    Width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets the width of an individual thumbnail.',
      }),
    ),
    Height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets the height of an individual thumbnail.',
      }),
    ),
    TileWidth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets the amount of thumbnails per row.',
      }),
    ),
    TileHeight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets the amount of thumbnails per column.',
      }),
    ),
    ThumbnailCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets the total amount of non-black thumbnails.',
      }),
    ),
    Interval: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets the interval in milliseconds between each trickplay thumbnail.',
      }),
    ),
    Bandwidth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets the peak bandwidth usage in bits per second.',
      }),
    ),
  },
  { additionalProperties: false, description: 'The trickplay api model.' },
)

export const LocationTypeSchema = t.UnionEnum(['FileSystem', 'Remote', 'Virtual', 'Offline'], {
  description: 'Enum LocationType.',
  default: undefined,
})

export const MediaTypeSchema = t.UnionEnum(['Unknown', 'Video', 'Audio', 'Photo', 'Book'], {
  description: 'Media types.',
  default: undefined,
})

export const MetadataFieldSchema = t.UnionEnum(
  [
    'Cast',
    'Genres',
    'ProductionLocations',
    'Studios',
    'Tags',
    'Name',
    'Overview',
    'Runtime',
    'OfficialRating',
  ],
  { description: 'Enum MetadataFields.', default: undefined },
)

export const ImageOrientationSchema = t.UnionEnum(
  [
    'TopLeft',
    'TopRight',
    'BottomRight',
    'BottomLeft',
    'LeftTop',
    'RightTop',
    'RightBottom',
    'LeftBottom',
  ],
  { default: undefined },
)

export const ChannelTypeSchema = t.UnionEnum(['TV', 'Radio'], {
  description: 'Enum ChannelType.',
  default: undefined,
})

export const ProgramAudioSchema = t.UnionEnum(
  ['Mono', 'Stereo', 'Dolby', 'DolbyDigital', 'Thx', 'Atmos'],
  { default: undefined },
)

export const BaseItemDtoSchema = t.Recursive((Self) =>
  t.Object(
    {
      Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
      OriginalTitle: t.Optional(t.Union([t.String(), t.Null()])),
      ServerId: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the server identifier.' }), t.Null()]),
      ),
      Id: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the id.' })),
      Etag: t.Optional(t.Union([t.String({ description: 'Gets or sets the etag.' }), t.Null()])),
      SourceType: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the type of the source.' }), t.Null()]),
      ),
      PlaylistItemId: t.Optional(
        t.Union([
          t.String({ description: 'Gets or sets the playlist item identifier.' }),
          t.Null(),
        ]),
      ),
      DateCreated: t.Optional(
        t.Union([t.Date({ description: 'Gets or sets the date created.' }), t.Null()]),
      ),
      DateLastMediaAdded: t.Optional(t.Union([t.Date(), t.Null()])),
      ExtraType: t.Optional(t.Union([ExtraTypeSchema, t.Null()])),
      AirsBeforeSeasonNumber: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      AirsAfterSeasonNumber: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      AirsBeforeEpisodeNumber: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      CanDelete: t.Optional(t.Union([t.Boolean(), t.Null()])),
      CanDownload: t.Optional(t.Union([t.Boolean(), t.Null()])),
      HasLyrics: t.Optional(t.Union([t.Boolean(), t.Null()])),
      HasSubtitles: t.Optional(t.Union([t.Boolean(), t.Null()])),
      PreferredMetadataLanguage: t.Optional(t.Union([t.String(), t.Null()])),
      PreferredMetadataCountryCode: t.Optional(t.Union([t.String(), t.Null()])),
      Container: t.Optional(t.Union([t.String(), t.Null()])),
      SortName: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the name of the sort.' }), t.Null()]),
      ),
      ForcedSortName: t.Optional(t.Union([t.String(), t.Null()])),
      Video3DFormat: t.Optional(t.Union([Video3DFormatSchema, t.Null()])),
      PremiereDate: t.Optional(
        t.Union([t.Date({ description: 'Gets or sets the premiere date.' }), t.Null()]),
      ),
      ExternalUrls: t.Optional(
        t.Union([
          t.Array(ExternalUrlSchema, { description: 'Gets or sets the external urls.' }),
          t.Null(),
        ]),
      ),
      MediaSources: t.Optional(
        t.Union([
          t.Array(MediaSourceInfoSchema, { description: 'Gets or sets the media versions.' }),
          t.Null(),
        ]),
      ),
      CriticRating: t.Optional(
        t.Union([
          t.Number({ format: 'float', description: 'Gets or sets the critic rating.' }),
          t.Null(),
        ]),
      ),
      ProductionLocations: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
      Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
      EnableMediaSourceDisplay: t.Optional(t.Union([t.Boolean(), t.Null()])),
      OfficialRating: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the official rating.' }), t.Null()]),
      ),
      CustomRating: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the custom rating.' }), t.Null()]),
      ),
      ChannelId: t.Optional(
        t.Union([
          t.String({ format: 'uuid', description: 'Gets or sets the channel identifier.' }),
          t.Null(),
        ]),
      ),
      ChannelName: t.Optional(t.Union([t.String(), t.Null()])),
      Overview: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the overview.' }), t.Null()]),
      ),
      Taglines: t.Optional(
        t.Union([t.Array(t.String(), { description: 'Gets or sets the taglines.' }), t.Null()]),
      ),
      Genres: t.Optional(
        t.Union([t.Array(t.String(), { description: 'Gets or sets the genres.' }), t.Null()]),
      ),
      CommunityRating: t.Optional(
        t.Union([
          t.Number({ format: 'float', description: 'Gets or sets the community rating.' }),
          t.Null(),
        ]),
      ),
      CumulativeRunTimeTicks: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Gets or sets the cumulative run time ticks.',
          }),
          t.Null(),
        ]),
      ),
      RunTimeTicks: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Gets or sets the run time ticks.',
          }),
          t.Null(),
        ]),
      ),
      PlayAccess: t.Optional(t.Union([PlayAccessSchema, t.Null()])),
      AspectRatio: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the aspect ratio.' }), t.Null()]),
      ),
      ProductionYear: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Gets or sets the production year.',
          }),
          t.Null(),
        ]),
      ),
      IsPlaceHolder: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether this instance is place holder.',
          }),
          t.Null(),
        ]),
      ),
      Number: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the number.' }), t.Null()]),
      ),
      ChannelNumber: t.Optional(t.Union([t.String(), t.Null()])),
      IndexNumber: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Gets or sets the index number.',
          }),
          t.Null(),
        ]),
      ),
      IndexNumberEnd: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Gets or sets the index number end.',
          }),
          t.Null(),
        ]),
      ),
      ParentIndexNumber: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Gets or sets the parent index number.',
          }),
          t.Null(),
        ]),
      ),
      RemoteTrailers: t.Optional(
        t.Union([
          t.Array(MediaUrlSchema, { description: 'Gets or sets the trailer urls.' }),
          t.Null(),
        ]),
      ),
      ProviderIds: t.Optional(
        t.Union([
          t.Record(t.String(), t.Union([t.String(), t.Null()]), {
            description: 'Gets or sets the provider ids.',
          }),
          t.Null(),
        ]),
      ),
      IsHD: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether this instance is HD.',
          }),
          t.Null(),
        ]),
      ),
      IsFolder: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether this instance is folder.',
          }),
          t.Null(),
        ]),
      ),
      ParentId: t.Optional(
        t.Union([
          t.String({ format: 'uuid', description: 'Gets or sets the parent id.' }),
          t.Null(),
        ]),
      ),
      Type: t.Optional(BaseItemKindSchema),
      People: t.Optional(
        t.Union([
          t.Array(BaseItemPersonSchema, { description: 'Gets or sets the people.' }),
          t.Null(),
        ]),
      ),
      Studios: t.Optional(
        t.Union([
          t.Array(NameGuidPairSchema, { description: 'Gets or sets the studios.' }),
          t.Null(),
        ]),
      ),
      GenreItems: t.Optional(t.Union([t.Array(NameGuidPairSchema), t.Null()])),
      ParentLogoItemId: t.Optional(
        t.Union([
          t.String({
            format: 'uuid',
            description:
              'Gets or sets whether the item has a logo, this will hold the Id of the Parent that has one.',
          }),
          t.Null(),
        ]),
      ),
      ParentBackdropItemId: t.Optional(
        t.Union([
          t.String({
            format: 'uuid',
            description:
              'Gets or sets whether the item has any backdrops, this will hold the Id of the Parent that has one.',
          }),
          t.Null(),
        ]),
      ),
      ParentBackdropImageTags: t.Optional(
        t.Union([
          t.Array(t.String(), { description: 'Gets or sets the parent backdrop image tags.' }),
          t.Null(),
        ]),
      ),
      LocalTrailerCount: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Gets or sets the local trailer count.',
          }),
          t.Null(),
        ]),
      ),
      UserData: t.Optional(t.Union([UserItemDataDtoSchema, t.Null()])),
      RecursiveItemCount: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Gets or sets the recursive item count.',
          }),
          t.Null(),
        ]),
      ),
      ChildCount: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Gets or sets the child count.',
          }),
          t.Null(),
        ]),
      ),
      SeriesName: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the name of the series.' }), t.Null()]),
      ),
      SeriesId: t.Optional(
        t.Union([
          t.String({ format: 'uuid', description: 'Gets or sets the series id.' }),
          t.Null(),
        ]),
      ),
      SeasonId: t.Optional(
        t.Union([
          t.String({ format: 'uuid', description: 'Gets or sets the season identifier.' }),
          t.Null(),
        ]),
      ),
      SpecialFeatureCount: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Gets or sets the special feature count.',
          }),
          t.Null(),
        ]),
      ),
      DisplayPreferencesId: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the display preferences id.' }), t.Null()]),
      ),
      Status: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the status.' }), t.Null()]),
      ),
      AirTime: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the air time.' }), t.Null()]),
      ),
      AirDays: t.Optional(
        t.Union([
          t.Array(DayOfWeekSchema, { description: 'Gets or sets the air days.' }),
          t.Null(),
        ]),
      ),
      Tags: t.Optional(
        t.Union([t.Array(t.String(), { description: 'Gets or sets the tags.' }), t.Null()]),
      ),
      PrimaryImageAspectRatio: t.Optional(
        t.Union([
          t.Number({
            format: 'double',
            description: 'Gets or sets the primary image aspect ratio, after image enhancements.',
          }),
          t.Null(),
        ]),
      ),
      Artists: t.Optional(
        t.Union([t.Array(t.String(), { description: 'Gets or sets the artists.' }), t.Null()]),
      ),
      ArtistItems: t.Optional(
        t.Union([
          t.Array(NameGuidPairSchema, { description: 'Gets or sets the artist items.' }),
          t.Null(),
        ]),
      ),
      Album: t.Optional(t.Union([t.String({ description: 'Gets or sets the album.' }), t.Null()])),
      CollectionType: t.Optional(t.Union([CollectionTypeSchema, t.Null()])),
      DisplayOrder: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the display order.' }), t.Null()]),
      ),
      AlbumId: t.Optional(
        t.Union([
          t.String({ format: 'uuid', description: 'Gets or sets the album id.' }),
          t.Null(),
        ]),
      ),
      AlbumPrimaryImageTag: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the album image tag.' }), t.Null()]),
      ),
      SeriesPrimaryImageTag: t.Optional(
        t.Union([
          t.String({ description: 'Gets or sets the series primary image tag.' }),
          t.Null(),
        ]),
      ),
      AlbumArtist: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the album artist.' }), t.Null()]),
      ),
      AlbumArtists: t.Optional(
        t.Union([
          t.Array(NameGuidPairSchema, { description: 'Gets or sets the album artists.' }),
          t.Null(),
        ]),
      ),
      SeasonName: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the name of the season.' }), t.Null()]),
      ),
      MediaStreams: t.Optional(
        t.Union([
          t.Array(MediaStreamSchema, { description: 'Gets or sets the media streams.' }),
          t.Null(),
        ]),
      ),
      VideoType: t.Optional(t.Union([VideoTypeSchema, t.Null()])),
      PartCount: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Gets or sets the part count.',
          }),
          t.Null(),
        ]),
      ),
      MediaSourceCount: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      ImageTags: t.Optional(
        t.Union([
          t.Record(t.String(), t.Union([t.String(), t.Null()]), {
            description: 'Gets or sets the image tags.',
          }),
          t.Null(),
        ]),
      ),
      BackdropImageTags: t.Optional(
        t.Union([
          t.Array(t.String(), { description: 'Gets or sets the backdrop image tags.' }),
          t.Null(),
        ]),
      ),
      ScreenshotImageTags: t.Optional(
        t.Union([
          t.Array(t.String(), { description: 'Gets or sets the screenshot image tags.' }),
          t.Null(),
        ]),
      ),
      ParentLogoImageTag: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the parent logo image tag.' }), t.Null()]),
      ),
      ParentArtItemId: t.Optional(
        t.Union([
          t.String({
            format: 'uuid',
            description:
              'Gets or sets whether the item has fan art, this will hold the Id of the Parent that has one.',
          }),
          t.Null(),
        ]),
      ),
      ParentArtImageTag: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the parent art image tag.' }), t.Null()]),
      ),
      SeriesThumbImageTag: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the series thumb image tag.' }), t.Null()]),
      ),
      ImageBlurHashes: t.Optional(
        t.Union([
          t.Object(
            {
              Primary: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
              Art: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
              Backdrop: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
              Banner: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
              Logo: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
              Thumb: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
              Disc: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
              Box: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
              Screenshot: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
              Menu: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
              Chapter: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
              BoxRear: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
              Profile: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
            },
            {
              additionalProperties: false,
              description:
                'Gets or sets the blurhashes for the image tags.\nMaps image type to dictionary mapping image tag to blurhash value.',
            },
          ),
          t.Null(),
        ]),
      ),
      SeriesStudio: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the series studio.' }), t.Null()]),
      ),
      ParentThumbItemId: t.Optional(
        t.Union([
          t.String({ format: 'uuid', description: 'Gets or sets the parent thumb item id.' }),
          t.Null(),
        ]),
      ),
      ParentThumbImageTag: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the parent thumb image tag.' }), t.Null()]),
      ),
      ParentPrimaryImageItemId: t.Optional(
        t.Union([
          t.String({
            format: 'uuid',
            description: 'Gets or sets the parent primary image item identifier.',
          }),
          t.Null(),
        ]),
      ),
      ParentPrimaryImageTag: t.Optional(
        t.Union([
          t.String({ description: 'Gets or sets the parent primary image tag.' }),
          t.Null(),
        ]),
      ),
      Chapters: t.Optional(
        t.Union([
          t.Array(ChapterInfoSchema, { description: 'Gets or sets the chapters.' }),
          t.Null(),
        ]),
      ),
      Trickplay: t.Optional(
        t.Union([
          t.Record(t.String(), t.Union([t.Record(t.String(), TrickplayInfoDtoSchema), t.Null()]), {
            description: 'Gets or sets the trickplay manifest.',
          }),
          t.Null(),
        ]),
      ),
      LocationType: t.Optional(t.Union([LocationTypeSchema, t.Null()])),
      IsoType: t.Optional(t.Union([IsoTypeSchema, t.Null()])),
      MediaType: t.Optional(MediaTypeSchema),
      EndDate: t.Optional(
        t.Union([t.Date({ description: 'Gets or sets the end date.' }), t.Null()]),
      ),
      LockedFields: t.Optional(
        t.Union([
          t.Array(MetadataFieldSchema, { description: 'Gets or sets the locked fields.' }),
          t.Null(),
        ]),
      ),
      TrailerCount: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Gets or sets the trailer count.',
          }),
          t.Null(),
        ]),
      ),
      MovieCount: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Gets or sets the movie count.',
          }),
          t.Null(),
        ]),
      ),
      SeriesCount: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Gets or sets the series count.',
          }),
          t.Null(),
        ]),
      ),
      ProgramCount: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      EpisodeCount: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Gets or sets the episode count.',
          }),
          t.Null(),
        ]),
      ),
      SongCount: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Gets or sets the song count.',
          }),
          t.Null(),
        ]),
      ),
      AlbumCount: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Gets or sets the album count.',
          }),
          t.Null(),
        ]),
      ),
      ArtistCount: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      MusicVideoCount: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Gets or sets the music video count.',
          }),
          t.Null(),
        ]),
      ),
      LockData: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether [enable internet providers].',
          }),
          t.Null(),
        ]),
      ),
      Width: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      Height: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      CameraMake: t.Optional(t.Union([t.String(), t.Null()])),
      CameraModel: t.Optional(t.Union([t.String(), t.Null()])),
      Software: t.Optional(t.Union([t.String(), t.Null()])),
      ExposureTime: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
      FocalLength: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
      ImageOrientation: t.Optional(t.Union([ImageOrientationSchema, t.Null()])),
      Aperture: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
      ShutterSpeed: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
      Latitude: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
      Longitude: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
      Altitude: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
      IsoSpeedRating: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      SeriesTimerId: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the series timer identifier.' }), t.Null()]),
      ),
      ProgramId: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the program identifier.' }), t.Null()]),
      ),
      ChannelPrimaryImageTag: t.Optional(
        t.Union([
          t.String({ description: 'Gets or sets the channel primary image tag.' }),
          t.Null(),
        ]),
      ),
      StartDate: t.Optional(
        t.Union([
          t.Date({ description: 'Gets or sets the start date of the recording, in UTC.' }),
          t.Null(),
        ]),
      ),
      CompletionPercentage: t.Optional(
        t.Union([
          t.Number({ format: 'double', description: 'Gets or sets the completion percentage.' }),
          t.Null(),
        ]),
      ),
      IsRepeat: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether this instance is repeat.',
          }),
          t.Null(),
        ]),
      ),
      EpisodeTitle: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the episode title.' }), t.Null()]),
      ),
      ChannelType: t.Optional(t.Union([ChannelTypeSchema, t.Null()])),
      Audio: t.Optional(t.Union([ProgramAudioSchema, t.Null()])),
      IsMovie: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether this instance is movie.',
          }),
          t.Null(),
        ]),
      ),
      IsSports: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether this instance is sports.',
          }),
          t.Null(),
        ]),
      ),
      IsSeries: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether this instance is series.',
          }),
          t.Null(),
        ]),
      ),
      IsLive: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether this instance is live.',
          }),
          t.Null(),
        ]),
      ),
      IsNews: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether this instance is news.',
          }),
          t.Null(),
        ]),
      ),
      IsKids: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether this instance is kids.',
          }),
          t.Null(),
        ]),
      ),
      IsPremiere: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Gets or sets a value indicating whether this instance is premiere.',
          }),
          t.Null(),
        ]),
      ),
      TimerId: t.Optional(
        t.Union([t.String({ description: 'Gets or sets the timer identifier.' }), t.Null()]),
      ),
      NormalizationGain: t.Optional(
        t.Union([
          t.Number({
            format: 'float',
            description: 'Gets or sets the gain required for audio normalization.',
          }),
          t.Null(),
        ]),
      ),
      AlbumNormalizationGain: t.Optional(
        t.Union([
          t.Number({
            format: 'float',
            description:
              'Gets or sets the gain required for audio normalization. This field is inherited from music album normalization gain.',
          }),
          t.Null(),
        ]),
      ),
      CurrentProgram: t.Optional(t.Union([Self, t.Null()])),
      OriginalLanguage: t.Optional(t.Union([t.String(), t.Null()])),
    },
    {
      additionalProperties: false,
      description:
        'This is strictly used as a data transfer object from the api layer.\nThis holds information about a BaseItem in a format that is convenient for the client.',
    },
  ),
)

export const ThemeMediaResultSchema = t.Object(
  {
    Items: t.Optional(t.Array(BaseItemDtoSchema, { description: 'Gets or sets the items.' })),
    TotalRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the total number of records available.',
      }),
    ),
    StartIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the index of the first record in Items.',
      }),
    ),
    OwnerId: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the owner id.' })),
  },
  { additionalProperties: false, description: 'Class ThemeMediaResult.' },
)

export const AllThemeMediaResultSchema = t.Object(
  {
    ThemeVideosResult: t.Optional(t.Union([ThemeMediaResultSchema, t.Null()])),
    ThemeSongsResult: t.Optional(t.Union([ThemeMediaResultSchema, t.Null()])),
    SoundtrackSongsResult: t.Optional(t.Union([ThemeMediaResultSchema, t.Null()])),
  },
  { additionalProperties: false },
)

export const ArtistInfoSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    OriginalTitle: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the original title.' }), t.Null()]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.Union([t.String(), t.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        t.Null(),
      ]),
    ),
    Year: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the year.',
        }),
        t.Null(),
      ]),
    ),
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    IsAutomated: t.Optional(t.Boolean()),
    SongInfos: t.Optional(t.Array(SongInfoSchema)),
  },
  { additionalProperties: false },
)

export const ArtistInfoRemoteSearchQuerySchema = t.Object(
  {
    SearchInfo: t.Optional(t.Union([ArtistInfoSchema, t.Null()])),
    ItemId: t.Optional(t.String({ format: 'uuid' })),
    SearchProviderName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the provider name to search within if set.' }),
        t.Null(),
      ]),
    ),
    IncludeDisabledProviders: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AuthenticateUserByNameSchema = t.Object(
  {
    Username: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the username.' }), t.Null()]),
    ),
    Pw: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the plain text password.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'The authenticate user by name request body.' },
)

export const AuthenticationInfoSchema = t.Object(
  {
    Id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the identifier.',
      }),
    ),
    AccessToken: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the access token.' }), t.Null()]),
    ),
    DeviceId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the device identifier.' }), t.Null()]),
    ),
    AppName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the application.' }), t.Null()]),
    ),
    AppVersion: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the application version.' }), t.Null()]),
    ),
    DeviceName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the device.' }), t.Null()]),
    ),
    UserId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the user identifier.' }),
    ),
    IsActive: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is active.',
      }),
    ),
    DateCreated: t.Optional(t.Date({ description: 'Gets or sets the date created.' })),
    DateRevoked: t.Optional(
      t.Union([t.Date({ description: 'Gets or sets the date revoked.' }), t.Null()]),
    ),
    DateLastActivity: t.Optional(t.Date()),
    UserName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AuthenticationInfoQueryResultSchema = t.Object(
  {
    Items: t.Optional(
      t.Array(AuthenticationInfoSchema, { description: 'Gets or sets the items.' }),
    ),
    TotalRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the total number of records available.',
      }),
    ),
    StartIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the index of the first record in Items.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Query result container.' },
)

export const SubtitlePlaybackModeSchema = t.UnionEnum(
  ['Default', 'Always', 'OnlyForced', 'None', 'Smart'],
  { description: 'An enum representing a subtitle playback mode.', default: undefined },
)

export const UserConfigurationSchema = t.Object(
  {
    AudioLanguagePreference: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the audio language preference.' }), t.Null()]),
    ),
    PlayDefaultAudioTrack: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether [play default audio track].',
      }),
    ),
    SubtitleLanguagePreference: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the subtitle language preference.' }),
        t.Null(),
      ]),
    ),
    DisplayMissingEpisodes: t.Optional(t.Boolean()),
    GroupedFolders: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    SubtitleMode: t.Optional(SubtitlePlaybackModeSchema),
    DisplayCollectionsView: t.Optional(t.Boolean()),
    EnableLocalPassword: t.Optional(t.Boolean()),
    OrderedViews: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    LatestItemsExcludes: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    MyMediaExcludes: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    HidePlayedInLatest: t.Optional(t.Boolean()),
    RememberAudioSelections: t.Optional(t.Boolean()),
    RememberSubtitleSelections: t.Optional(t.Boolean()),
    EnableNextEpisodeAutoPlay: t.Optional(t.Boolean()),
    CastReceiverId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the id of the selected cast receiver.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Class UserConfiguration.' },
)

export const UnratedItemSchema = t.UnionEnum(
  [
    'Movie',
    'Trailer',
    'Series',
    'Music',
    'Book',
    'LiveTvChannel',
    'LiveTvProgram',
    'ChannelContent',
    'Other',
  ],
  { description: 'An enum representing an unrated item.', default: undefined },
)

export const SyncPlayUserAccessTypeSchema = t.UnionEnum(
  ['CreateAndJoinGroups', 'JoinGroups', 'None'],
  { description: 'Enum SyncPlayUserAccessType.', default: undefined },
)

export const UserPolicySchema = t.Object(
  {
    IsAdministrator: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is administrator.',
      }),
    ),
    IsHidden: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is hidden.',
      }),
    ),
    EnableCollectionManagement: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether this instance can manage collections.',
        default: false,
      }),
    ),
    EnableSubtitleManagement: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance can manage subtitles.',
        default: false,
      }),
    ),
    EnableLyricManagement: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this user can manage lyrics.',
        default: false,
      }),
    ),
    IsDisabled: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is disabled.',
      }),
    ),
    MaxParentalRating: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the max parental rating.',
        }),
        t.Null(),
      ]),
    ),
    MaxParentalSubRating: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    BlockedTags: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    AllowedTags: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    EnableUserPreferenceAccess: t.Optional(t.Boolean()),
    AccessSchedules: t.Optional(t.Union([t.Array(AccessScheduleSchema), t.Null()])),
    BlockUnratedItems: t.Optional(t.Union([t.Array(UnratedItemSchema), t.Null()])),
    EnableRemoteControlOfOtherUsers: t.Optional(t.Boolean()),
    EnableSharedDeviceControl: t.Optional(t.Boolean()),
    EnableRemoteAccess: t.Optional(t.Boolean()),
    EnableLiveTvManagement: t.Optional(t.Boolean()),
    EnableLiveTvAccess: t.Optional(t.Boolean()),
    EnableMediaPlayback: t.Optional(t.Boolean()),
    EnableAudioPlaybackTranscoding: t.Optional(t.Boolean()),
    EnableVideoPlaybackTranscoding: t.Optional(t.Boolean()),
    EnablePlaybackRemuxing: t.Optional(t.Boolean()),
    ForceRemoteSourceTranscoding: t.Optional(t.Boolean()),
    EnableContentDeletion: t.Optional(t.Boolean()),
    EnableContentDeletionFromFolders: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    EnableContentDownloading: t.Optional(t.Boolean()),
    EnableSyncTranscoding: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether [enable synchronize].' }),
    ),
    EnableMediaConversion: t.Optional(t.Boolean()),
    EnabledDevices: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    EnableAllDevices: t.Optional(t.Boolean()),
    EnabledChannels: t.Optional(t.Union([t.Array(t.String({ format: 'uuid' })), t.Null()])),
    EnableAllChannels: t.Optional(t.Boolean()),
    EnabledFolders: t.Optional(t.Union([t.Array(t.String({ format: 'uuid' })), t.Null()])),
    EnableAllFolders: t.Optional(t.Boolean()),
    InvalidLoginAttemptCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    LoginAttemptsBeforeLockout: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    MaxActiveSessions: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    EnablePublicSharing: t.Optional(t.Boolean()),
    BlockedMediaFolders: t.Optional(t.Union([t.Array(t.String({ format: 'uuid' })), t.Null()])),
    BlockedChannels: t.Optional(t.Union([t.Array(t.String({ format: 'uuid' })), t.Null()])),
    RemoteClientBitrateLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    AuthenticationProviderId: t.String({ minLength: 1 }),
    PasswordResetProviderId: t.String({ minLength: 1 }),
    SyncPlayAccess: t.Optional(SyncPlayUserAccessTypeSchema),
  },
  { additionalProperties: false },
)

export const UserDtoSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    ServerId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the server identifier.' }), t.Null()]),
    ),
    ServerName: t.Optional(
      t.Union([
        t.String({
          description:
            'Gets or sets the name of the server.\nThis is not used by the server and is for client-side usage only.',
        }),
        t.Null(),
      ]),
    ),
    Id: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the id.' })),
    PrimaryImageTag: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the primary image tag.' }), t.Null()]),
    ),
    HasPassword: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether this instance has password.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    HasConfiguredPassword: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Gets or sets a value indicating whether this instance has configured password.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    HasConfiguredEasyPassword: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Gets or sets a value indicating whether this instance has configured easy password.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    EnableAutoLogin: t.Optional(
      t.Union([
        t.Boolean({ description: 'Gets or sets whether async login is enabled or not.' }),
        t.Null(),
      ]),
    ),
    LastLoginDate: t.Optional(
      t.Union([t.Date({ description: 'Gets or sets the last login date.' }), t.Null()]),
    ),
    LastActivityDate: t.Optional(
      t.Union([t.Date({ description: 'Gets or sets the last activity date.' }), t.Null()]),
    ),
    Configuration: t.Optional(t.Union([UserConfigurationSchema, t.Null()])),
    Policy: t.Optional(t.Union([UserPolicySchema, t.Null()])),
    PrimaryImageAspectRatio: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Gets or sets the primary image aspect ratio.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Class UserDto.' },
)

export const PlayMethodSchema = t.UnionEnum(['Transcode', 'DirectStream', 'DirectPlay'], {
  description: 'The play method.',
  default: undefined,
})

export const RepeatModeSchema = t.UnionEnum(['RepeatNone', 'RepeatAll', 'RepeatOne'], {
  description: 'The repeat mode of a play queue.',
  default: undefined,
})

export const PlaybackOrderSchema = t.UnionEnum(['Default', 'Shuffle'], {
  description: 'Enum PlaybackOrder.',
  default: undefined,
})

export const PlayerStateInfoSchema = t.Object(
  {
    PositionTicks: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Gets or sets the now playing position ticks.',
        }),
        t.Null(),
      ]),
    ),
    CanSeek: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether this instance can seek.' }),
    ),
    IsPaused: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is paused.',
      }),
    ),
    IsMuted: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether this instance is muted.' }),
    ),
    VolumeLevel: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the volume level.',
        }),
        t.Null(),
      ]),
    ),
    AudioStreamIndex: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the index of the now playing audio stream.',
        }),
        t.Null(),
      ]),
    ),
    SubtitleStreamIndex: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the index of the now playing subtitle stream.',
        }),
        t.Null(),
      ]),
    ),
    MediaSourceId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the now playing media version identifier.' }),
        t.Null(),
      ]),
    ),
    PlayMethod: t.Optional(t.Union([PlayMethodSchema, t.Null()])),
    RepeatMode: t.Optional(RepeatModeSchema),
    PlaybackOrder: t.Optional(PlaybackOrderSchema),
    LiveStreamId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the now playing live stream identifier.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const SessionUserInfoSchema = t.Object(
  {
    UserId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the user identifier.' }),
    ),
    UserName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the user.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Class SessionUserInfo.' },
)

export const GeneralCommandTypeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'This exists simply to identify a set of known commands.', default: undefined },
)

export const DlnaProfileTypeSchema = t.UnionEnum(['Audio', 'Video', 'Photo', 'Subtitle', 'Lyric'], {
  default: undefined,
})

export const DirectPlayProfileSchema = t.Object(
  {
    Container: t.Optional(t.String({ description: 'Gets or sets the container.' })),
    AudioCodec: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the audio codec.' }), t.Null()]),
    ),
    VideoCodec: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the video codec.' }), t.Null()]),
    ),
    Type: t.Optional(DlnaProfileTypeSchema),
  },
  {
    additionalProperties: false,
    description: 'Defines the MediaBrowser.Model.Dlna.DirectPlayProfile.',
  },
)

export const TranscodeSeekInfoSchema = t.UnionEnum(['Auto', 'Bytes'], {
  description: 'The transcode seek info.',
  default: undefined,
})

export const EncodingContextSchema = t.UnionEnum(['Streaming', 'Static'], {
  description: 'The encoding context.',
  default: undefined,
})

export const ProfileConditionTypeSchema = t.UnionEnum(
  ['Equals', 'NotEquals', 'LessThanEqual', 'GreaterThanEqual', 'EqualsAny'],
  { default: undefined },
)

export const ProfileConditionValueSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ProfileConditionSchema = t.Object(
  {
    Condition: t.Optional(ProfileConditionTypeSchema),
    Property: t.Optional(ProfileConditionValueSchema),
    Value: t.Optional(t.Union([t.String(), t.Null()])),
    IsRequired: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const TranscodingProfileSchema = t.Object(
  {
    Container: t.Optional(t.String({ description: 'Gets or sets the container.' })),
    Type: t.Optional(DlnaProfileTypeSchema),
    VideoCodec: t.Optional(t.String({ description: 'Gets or sets the video codec.' })),
    AudioCodec: t.Optional(t.String({ description: 'Gets or sets the audio codec.' })),
    Protocol: t.Optional(MediaStreamProtocolSchema),
    EstimateContentLength: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the content length should be estimated.',
        default: false,
      }),
    ),
    EnableMpegtsM2TsMode: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether M2TS mode is enabled.',
        default: false,
      }),
    ),
    TranscodeSeekInfo: t.Optional(TranscodeSeekInfoSchema),
    CopyTimestamps: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether timestamps should be copied.',
        default: false,
      }),
    ),
    Context: t.Optional(EncodingContextSchema),
    EnableSubtitlesInManifest: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether subtitles are allowed in the manifest.',
        default: false,
      }),
    ),
    MaxAudioChannels: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the maximum audio channels.' }), t.Null()]),
    ),
    MinSegments: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the minimum amount of segments.',
        default: 0,
      }),
    ),
    SegmentLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the segment length.',
        default: 0,
      }),
    ),
    BreakOnNonKeyFrames: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Gets or sets a value indicating whether breaking the video stream on non-keyframes is supported.',
          default: false,
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    Conditions: t.Optional(
      t.Array(ProfileConditionSchema, { description: 'Gets or sets the profile conditions.' }),
    ),
    EnableAudioVbrEncoding: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether variable bitrate encoding is supported.',
        default: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A class for transcoding profile information.\nNote for client developers: Conditions defined in MediaBrowser.Model.Dlna.CodecProfile has higher priority and can override values defined here.',
  },
)

export const ContainerProfileSchema = t.Object(
  {
    Type: t.Optional(DlnaProfileTypeSchema),
    Conditions: t.Optional(
      t.Array(ProfileConditionSchema, {
        description:
          'Gets or sets the list of MediaBrowser.Model.Dlna.ProfileCondition which this container will be applied to.',
      }),
    ),
    Container: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the container(s) which this container must meet.' }),
        t.Null(),
      ]),
    ),
    SubContainer: t.Optional(
      t.Union([
        t.String({
          description: 'Gets or sets the sub container(s) which this container must meet.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Defines the MediaBrowser.Model.Dlna.ContainerProfile.',
  },
)

export const CodecTypeSchema = t.UnionEnum(['Video', 'VideoAudio', 'Audio'], {
  description: 'The codec type of a codec profile.',
  default: undefined,
})

export const CodecProfileSchema = t.Object(
  {
    Type: t.Optional(CodecTypeSchema),
    Conditions: t.Optional(
      t.Array(ProfileConditionSchema, {
        description:
          'Gets or sets the list of MediaBrowser.Model.Dlna.ProfileCondition which this profile must meet.',
      }),
    ),
    ApplyConditions: t.Optional(
      t.Array(ProfileConditionSchema, {
        description:
          'Gets or sets the list of MediaBrowser.Model.Dlna.ProfileCondition to apply if this profile is met.',
      }),
    ),
    Codec: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the codec(s) that this profile applies to.' }),
        t.Null(),
      ]),
    ),
    Container: t.Optional(
      t.Union([
        t.String({
          description: 'Gets or sets the container(s) which this profile will be applied to.',
        }),
        t.Null(),
      ]),
    ),
    SubContainer: t.Optional(
      t.Union([
        t.String({
          description: 'Gets or sets the sub-container(s) which this profile will be applied to.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Defines the MediaBrowser.Model.Dlna.CodecProfile.' },
)

export const SubtitleProfileSchema = t.Object(
  {
    Format: t.Optional(t.Union([t.String({ description: 'Gets or sets the format.' }), t.Null()])),
    Method: t.Optional(SubtitleDeliveryMethodSchema),
    DidlMode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the DIDL mode.' }), t.Null()]),
    ),
    Language: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the language.' }), t.Null()]),
    ),
    Container: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the container.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'A class for subtitle profile information.' },
)

export const DeviceProfileSchema = t.Object(
  {
    Name: t.Optional(
      t.Union([
        t.String({
          description:
            'Gets or sets the name of this device profile. User profiles must have a unique name.',
        }),
        t.Null(),
      ]),
    ),
    Id: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Gets or sets the unique internal identifier.' }),
        t.Null(),
      ]),
    ),
    MaxStreamingBitrate: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the maximum allowed bitrate for all streamed content.',
        }),
        t.Null(),
      ]),
    ),
    MaxStaticBitrate: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Gets or sets the maximum allowed bitrate for statically streamed content (= direct played files).',
        }),
        t.Null(),
      ]),
    ),
    MusicStreamingTranscodingBitrate: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the maximum allowed bitrate for transcoded music streams.',
        }),
        t.Null(),
      ]),
    ),
    MaxStaticMusicBitrate: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Gets or sets the maximum allowed bitrate for statically streamed (= direct played) music files.',
        }),
        t.Null(),
      ]),
    ),
    DirectPlayProfiles: t.Optional(
      t.Array(DirectPlayProfileSchema, { description: 'Gets or sets the direct play profiles.' }),
    ),
    TranscodingProfiles: t.Optional(
      t.Array(TranscodingProfileSchema, { description: 'Gets or sets the transcoding profiles.' }),
    ),
    ContainerProfiles: t.Optional(
      t.Array(ContainerProfileSchema, {
        description:
          'Gets or sets the container profiles. Failing to meet these optional conditions causes transcoding to occur.',
      }),
    ),
    CodecProfiles: t.Optional(
      t.Array(CodecProfileSchema, { description: 'Gets or sets the codec profiles.' }),
    ),
    SubtitleProfiles: t.Optional(
      t.Array(SubtitleProfileSchema, { description: 'Gets or sets the subtitle profiles.' }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A MediaBrowser.Model.Dlna.DeviceProfile represents a set of metadata which determines which content a certain device is able to play.\n\n\nSpecifically, it defines the supported <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.ContainerProfiles">containers</see> and\n<see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.CodecProfiles">codecs</see> (video and/or audio, including codec profiles and levels)\nthe device is able to direct play (without transcoding or remuxing),\nas well as which <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.TranscodingProfiles">containers/codecs to transcode to</see> in case it isn\'t.',
  },
)

export const ClientCapabilitiesDtoSchema = t.Object(
  {
    PlayableMediaTypes: t.Optional(
      t.Array(MediaTypeSchema, { description: 'Gets or sets the list of playable media types.' }),
    ),
    SupportedCommands: t.Optional(
      t.Array(GeneralCommandTypeSchema, {
        description: 'Gets or sets the list of supported commands.',
      }),
    ),
    SupportsMediaControl: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether session supports media control.',
      }),
    ),
    SupportsPersistentIdentifier: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether session supports a persistent identifier.',
      }),
    ),
    DeviceProfile: t.Optional(t.Union([DeviceProfileSchema, t.Null()])),
    AppStoreUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the app store url.' }), t.Null()]),
    ),
    IconUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the icon url.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Client capabilities dto.' },
)

export const HardwareAccelerationTypeSchema = t.UnionEnum(
  ['none', 'amf', 'qsv', 'nvenc', 'v4l2m2m', 'vaapi', 'videotoolbox', 'rkmpp'],
  { description: 'Enum containing hardware acceleration types.', default: undefined },
)

export const TranscodeReasonSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const TranscodingInfoSchema = t.Object(
  {
    AudioCodec: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the thread count used for encoding.' }),
        t.Null(),
      ]),
    ),
    VideoCodec: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the thread count used for encoding.' }),
        t.Null(),
      ]),
    ),
    Container: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the thread count used for encoding.' }),
        t.Null(),
      ]),
    ),
    IsVideoDirect: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether the video is passed through.',
      }),
    ),
    IsAudioDirect: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether the audio is passed through.',
      }),
    ),
    Bitrate: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the bitrate.',
        }),
        t.Null(),
      ]),
    ),
    Framerate: t.Optional(
      t.Union([
        t.Number({ format: 'float', description: 'Gets or sets the framerate.' }),
        t.Null(),
      ]),
    ),
    CompletionPercentage: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Gets or sets the completion percentage.' }),
        t.Null(),
      ]),
    ),
    Width: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the video width.',
        }),
        t.Null(),
      ]),
    ),
    Height: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the video height.',
        }),
        t.Null(),
      ]),
    ),
    AudioChannels: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the audio channels.',
        }),
        t.Null(),
      ]),
    ),
    HardwareAccelerationType: t.Optional(t.Union([HardwareAccelerationTypeSchema, t.Null()])),
    TranscodeReasons: t.Optional(
      t.Array(TranscodeReasonSchema, { description: 'Gets or sets the transcode reasons.' }),
    ),
  },
  { additionalProperties: false, description: 'Class holding information on a running transcode.' },
)

export const QueueItemSchema = t.Object(
  {
    Id: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the item id.' })),
    PlaylistItemId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the playlist item id.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'An item in a play queue.' },
)

export const SessionInfoDtoSchema = t.Object(
  {
    PlayState: t.Optional(t.Union([PlayerStateInfoSchema, t.Null()])),
    AdditionalUsers: t.Optional(
      t.Union([
        t.Array(SessionUserInfoSchema, { description: 'Gets or sets the additional users.' }),
        t.Null(),
      ]),
    ),
    Capabilities: t.Optional(t.Union([ClientCapabilitiesDtoSchema, t.Null()])),
    RemoteEndPoint: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the remote end point.' }), t.Null()]),
    ),
    PlayableMediaTypes: t.Optional(
      t.Array(MediaTypeSchema, { description: 'Gets or sets the playable media types.' }),
    ),
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the id.' }), t.Null()])),
    UserId: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the user id.' })),
    UserName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the username.' }), t.Null()]),
    ),
    Client: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the type of the client.' }), t.Null()]),
    ),
    LastActivityDate: t.Optional(t.Date({ description: 'Gets or sets the last activity date.' })),
    LastPlaybackCheckIn: t.Optional(
      t.Date({ description: 'Gets or sets the last playback check in.' }),
    ),
    LastPausedDate: t.Optional(
      t.Union([t.Date({ description: 'Gets or sets the last paused date.' }), t.Null()]),
    ),
    DeviceName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the device.' }), t.Null()]),
    ),
    DeviceType: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the type of the device.' }), t.Null()]),
    ),
    NowPlayingItem: t.Optional(t.Union([BaseItemDtoSchema, t.Null()])),
    NowViewingItem: t.Optional(t.Union([BaseItemDtoSchema, t.Null()])),
    DeviceId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the device id.' }), t.Null()]),
    ),
    ApplicationVersion: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the application version.' }), t.Null()]),
    ),
    TranscodingInfo: t.Optional(t.Union([TranscodingInfoSchema, t.Null()])),
    IsActive: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether this session is active.' }),
    ),
    SupportsMediaControl: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether the session supports media control.',
      }),
    ),
    SupportsRemoteControl: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether the session supports remote control.',
      }),
    ),
    NowPlayingQueue: t.Optional(
      t.Union([
        t.Array(QueueItemSchema, { description: 'Gets or sets the now playing queue.' }),
        t.Null(),
      ]),
    ),
    HasCustomDeviceName: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether this session has a custom device name.',
      }),
    ),
    PlaylistItemId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the playlist item id.' }), t.Null()]),
    ),
    ServerId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the server id.' }), t.Null()]),
    ),
    UserPrimaryImageTag: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the user primary image tag.' }), t.Null()]),
    ),
    SupportedCommands: t.Optional(
      t.Array(GeneralCommandTypeSchema, { description: 'Gets or sets the supported commands.' }),
    ),
  },
  { additionalProperties: false, description: 'Session info DTO.' },
)

export const AuthenticationResultSchema = t.Object(
  {
    User: t.Optional(t.Union([UserDtoSchema, t.Null()])),
    SessionInfo: t.Optional(t.Union([SessionInfoDtoSchema, t.Null()])),
    AccessToken: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the access token.' }), t.Null()]),
    ),
    ServerId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the server id.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'A class representing an authentication result.' },
)

export const BackupOptionsDtoSchema = t.Object(
  {
    Metadata: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the archive contains the Metadata contents.',
      }),
    ),
    Trickplay: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the archive contains the Trickplay contents.',
      }),
    ),
    Subtitles: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the archive contains the Subtitle contents.',
      }),
    ),
    Database: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the archive contains the Database contents.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Defines the optional contents of the backup archive.',
  },
)

export const BackupManifestDtoSchema = t.Object(
  {
    ServerVersion: t.String({
      description: 'Gets or sets the jellyfin version this backup was created with.',
    }),
    BackupEngineVersion: t.String({
      description: 'Gets or sets the backup engine version this backup was created with.',
    }),
    DateCreated: t.Date({ description: 'Gets or sets the date this backup was created with.' }),
    Path: t.String({ description: 'Gets or sets the path to the backup on the system.' }),
    Options: BackupOptionsDtoSchema,
  },
  { additionalProperties: false, description: 'Manifest type for backups internal structure.' },
)

export const BackupRestoreRequestDtoSchema = t.Object(
  {
    ArchiveFileName: t.String({
      description:
        'Gets or Sets the name of the backup archive to restore from. Must be present in MediaBrowser.Common.Configuration.IApplicationPaths.BackupPath.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Defines properties used to start a restore process.',
  },
)

export const BaseItemDtoQueryResultSchema = t.Object(
  {
    Items: t.Optional(t.Array(BaseItemDtoSchema, { description: 'Gets or sets the items.' })),
    TotalRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the total number of records available.',
      }),
    ),
    StartIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the index of the first record in Items.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Query result container.' },
)

export const BasePluginConfigurationSchema = t.Object(
  {},
  { additionalProperties: false, description: 'Class BasePluginConfiguration.' },
)

export const BookInfoSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    OriginalTitle: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the original title.' }), t.Null()]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.Union([t.String(), t.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        t.Null(),
      ]),
    ),
    Year: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the year.',
        }),
        t.Null(),
      ]),
    ),
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    IsAutomated: t.Optional(t.Boolean()),
    SeriesName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the name of the series the book belongs to.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'The lookup info for books.' },
)

export const BookInfoRemoteSearchQuerySchema = t.Object(
  {
    SearchInfo: t.Optional(t.Union([BookInfoSchema, t.Null()])),
    ItemId: t.Optional(t.String({ format: 'uuid' })),
    SearchProviderName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the provider name to search within if set.' }),
        t.Null(),
      ]),
    ),
    IncludeDisabledProviders: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const BoxSetInfoSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    OriginalTitle: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the original title.' }), t.Null()]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.Union([t.String(), t.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        t.Null(),
      ]),
    ),
    Year: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the year.',
        }),
        t.Null(),
      ]),
    ),
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    IsAutomated: t.Optional(t.Boolean()),
  },
  { additionalProperties: false, description: 'The lookup info for box sets.' },
)

export const BoxSetInfoRemoteSearchQuerySchema = t.Object(
  {
    SearchInfo: t.Optional(t.Union([BoxSetInfoSchema, t.Null()])),
    ItemId: t.Optional(t.String({ format: 'uuid' })),
    SearchProviderName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the provider name to search within if set.' }),
        t.Null(),
      ]),
    ),
    IncludeDisabledProviders: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const BrandingOptionsDtoSchema = t.Object(
  {
    LoginDisclaimer: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the login disclaimer.' }), t.Null()]),
    ),
    CustomCss: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the custom CSS.' }), t.Null()]),
    ),
    SplashscreenEnabled: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether to enable the splashscreen.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The branding options DTO for API use.\nThis DTO excludes SplashscreenLocation to prevent it from being updated via API.',
  },
)

export const BufferRequestDtoSchema = t.Object(
  {
    When: t.Optional(
      t.Date({ description: 'Gets or sets when the request has been made by the client.' }),
    ),
    PositionTicks: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the position ticks.',
      }),
    ),
    IsPlaying: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether the client playback is unpaused.',
      }),
    ),
    PlaylistItemId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Gets or sets the playlist item identifier of the playing item.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class BufferRequestDto.' },
)

export const CastReceiverApplicationSchema = t.Object(
  {
    Id: t.String({ description: 'Gets or sets the cast receiver application id.' }),
    Name: t.String({ description: 'Gets or sets the cast receiver application name.' }),
  },
  { additionalProperties: false, description: 'The cast receiver application model.' },
)

export const ChannelMediaTypeSchema = t.UnionEnum(['Audio', 'Video', 'Photo'], {
  default: undefined,
})

export const ChannelMediaContentTypeSchema = t.UnionEnum(
  ['Clip', 'Podcast', 'Trailer', 'Movie', 'Episode', 'Song', 'MovieExtra', 'TvExtra'],
  { default: undefined },
)

export const ChannelItemSortFieldSchema = t.UnionEnum(
  [
    'Name',
    'CommunityRating',
    'PremiereDate',
    'DateCreated',
    'Runtime',
    'PlayCount',
    'CommunityPlayCount',
  ],
  { default: undefined },
)

export const ChannelFeaturesSchema = t.Object(
  {
    Name: t.Optional(t.String({ description: 'Gets or sets the name.' })),
    Id: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the identifier.' })),
    CanSearch: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance can search.',
      }),
    ),
    MediaTypes: t.Optional(
      t.Array(ChannelMediaTypeSchema, { description: 'Gets or sets the media types.' }),
    ),
    ContentTypes: t.Optional(
      t.Array(ChannelMediaContentTypeSchema, { description: 'Gets or sets the content types.' }),
    ),
    MaxPageSize: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Gets or sets the maximum number of records the channel allows retrieving at a time.',
        }),
        t.Null(),
      ]),
    ),
    AutoRefreshLevels: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the automatic refresh levels.',
        }),
        t.Null(),
      ]),
    ),
    DefaultSortFields: t.Optional(
      t.Array(ChannelItemSortFieldSchema, { description: 'Gets or sets the default sort orders.' }),
    ),
    SupportsSortOrderToggle: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether a sort ascending/descending toggle is supported.',
      }),
    ),
    SupportsLatestMedia: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether [supports latest media].',
      }),
    ),
    CanFilter: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance can filter.',
      }),
    ),
    SupportsContentDownloading: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether [supports content downloading].',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TunerChannelMappingSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String(), t.Null()])),
    ProviderChannelName: t.Optional(t.Union([t.String(), t.Null()])),
    ProviderChannelId: t.Optional(t.Union([t.String(), t.Null()])),
    Id: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const NameIdPairSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the identifier.' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const NameValuePairSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    Value: t.Optional(t.Union([t.String({ description: 'Gets or sets the value.' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const ChannelMappingOptionsDtoSchema = t.Object(
  {
    TunerChannels: t.Array(TunerChannelMappingSchema, {
      description: 'Gets or sets list of tuner channels.',
    }),
    ProviderChannels: t.Array(NameIdPairSchema, {
      description: 'Gets or sets list of provider channels.',
    }),
    Mappings: t.Optional(
      t.Array(NameValuePairSchema, { description: 'Gets or sets list of mappings.' }),
    ),
    ProviderName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets provider name.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Channel mapping options dto.' },
)

export const ClientLogDocumentResponseDtoSchema = t.Object(
  { FileName: t.Optional(t.String({ description: 'Gets the resulting filename.' })) },
  { additionalProperties: false, description: 'Client log document response dto.' },
)

export const CollectionCreationResultSchema = t.Object(
  { Id: t.Optional(t.String({ format: 'uuid' })) },
  { additionalProperties: false },
)

export const CollectionTypeOptionsSchema = t.UnionEnum(
  ['movies', 'tvshows', 'music', 'musicvideos', 'homevideos', 'boxsets', 'books', 'mixed'],
  { description: 'The collection type options.', default: undefined },
)

export const ConfigurationPageInfoSchema = t.Object(
  {
    Name: t.Optional(t.String({ description: 'Gets or sets the name.' })),
    EnableInMainMenu: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the configurations page is enabled in the main menu.',
      }),
    ),
    MenuSection: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the menu section.' }), t.Null()]),
    ),
    MenuIcon: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the menu icon.' }), t.Null()]),
    ),
    DisplayName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the display name.' }), t.Null()]),
    ),
    PluginId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Gets or sets the plugin id.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'The configuration page info.' },
)

export const CountryInfoSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    DisplayName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the display name.' }), t.Null()]),
    ),
    TwoLetterISORegionName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the name of the two letter ISO region.' }),
        t.Null(),
      ]),
    ),
    ThreeLetterISORegionName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the name of the three letter ISO region.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Class CountryInfo.' },
)

export const PlaylistUserPermissionsSchema = t.Object(
  {
    UserId: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the user id.' })),
    CanEdit: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether the user has edit permissions.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Class to hold data on user permissions for playlists.',
  },
)

export const CreatePlaylistDtoSchema = t.Object(
  {
    Name: t.String({ description: 'Gets or sets the name of the new playlist.' }),
    Ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Gets or sets item ids to add to the playlist.',
      }),
    ),
    UserId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Gets or sets the user id.' }), t.Null()]),
    ),
    MediaType: t.Optional(t.Union([MediaTypeSchema, t.Null()])),
    Users: t.Optional(
      t.Array(PlaylistUserPermissionsSchema, { description: 'Gets or sets the playlist users.' }),
    ),
    IsPublic: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether the playlist is public.' }),
    ),
  },
  { additionalProperties: false, description: 'Create new playlist dto.' },
)

export const CreateUserByNameSchema = t.Object(
  {
    Name: t.String({ minLength: 1, description: 'Gets or sets the username.' }),
    Password: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the password.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'The create user by name request body.' },
)

export const CultureDtoSchema = t.Object(
  {
    Name: t.Optional(t.String({ description: 'Gets the name.' })),
    DisplayName: t.Optional(t.String({ description: 'Gets the display name.' })),
    TwoLetterISOLanguageName: t.Optional(
      t.String({ description: 'Gets the name of the two letter ISO language.' }),
    ),
    ThreeLetterISOLanguageName: t.ReadonlyOptional(
      t.Union([
        t.String({
          description: 'Gets the name of the three letter ISO language.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    ThreeLetterISOLanguageNames: t.Optional(t.Array(t.String())),
  },
  { additionalProperties: false, description: 'Class CultureDto.' },
)

export const CustomDatabaseOptionSchema = t.Object(
  {
    Key: t.String({ description: 'Gets or sets the key of the value.' }),
    Value: t.String({ description: 'Gets or sets the value.' }),
  },
  {
    additionalProperties: false,
    description: 'The custom value option for custom database providers.',
  },
)

export const CustomDatabaseOptionsSchema = t.Object(
  {
    PluginName: t.String({
      description: 'Gets or sets the Plugin name to search for database providers.',
    }),
    PluginAssembly: t.String({
      description: 'Gets or sets the plugin assembly to search for providers.',
    }),
    ConnectionString: t.String({
      description: 'Gets or sets the connection string for the custom database provider.',
    }),
    Options: t.Optional(
      t.Array(CustomDatabaseOptionSchema, {
        description: 'Gets or sets the list of extra options for the custom provider.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Defines the options for a custom database connector.',
  },
)

export const DatabaseLockingBehaviorTypesSchema = t.UnionEnum(
  ['NoLock', 'Pessimistic', 'Optimistic'],
  {
    description: 'Defines all possible methods for locking database access for concurrent queries.',
    default: undefined,
  },
)

export const DatabaseConfigurationOptionsSchema = t.Object(
  {
    DatabaseType: t.String({
      description: 'Gets or Sets the type of database jellyfin should use.',
    }),
    CustomProviderOptions: t.Optional(t.Union([CustomDatabaseOptionsSchema, t.Null()])),
    LockingBehavior: t.Optional(DatabaseLockingBehaviorTypesSchema),
  },
  { additionalProperties: false, description: 'Options to configure jellyfins managed database.' },
)

export const DayPatternSchema = t.UnionEnum(['Daily', 'Weekdays', 'Weekends'], {
  description: 'The day pattern of a recurring timer.',
  default: undefined,
})

export const DefaultDirectoryBrowserInfoDtoSchema = t.Object(
  { Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])) },
  { additionalProperties: false, description: 'Default directory browser info.' },
)

export const DeinterlaceMethodSchema = t.UnionEnum(['yadif', 'bwdif'], {
  description: 'Enum containing deinterlace methods.',
  default: undefined,
})

export const DeviceInfoDtoSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    CustomName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the custom name.' }), t.Null()]),
    ),
    AccessToken: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the access token.' }), t.Null()]),
    ),
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the identifier.' }), t.Null()])),
    LastUserName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the last name of the user.' }), t.Null()]),
    ),
    AppName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the application.' }), t.Null()]),
    ),
    AppVersion: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the application version.' }), t.Null()]),
    ),
    LastUserId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Gets or sets the last user identifier.' }),
        t.Null(),
      ]),
    ),
    DateLastActivity: t.Optional(
      t.Union([t.Date({ description: 'Gets or sets the date last modified.' }), t.Null()]),
    ),
    Capabilities: t.Optional(ClientCapabilitiesDtoSchema),
    IconUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the icon URL.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'A DTO representing device information.' },
)

export const DeviceInfoDtoQueryResultSchema = t.Object(
  {
    Items: t.Optional(t.Array(DeviceInfoDtoSchema, { description: 'Gets or sets the items.' })),
    TotalRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the total number of records available.',
      }),
    ),
    StartIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the index of the first record in Items.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Query result container.' },
)

export const DeviceOptionsDtoSchema = t.Object(
  {
    Id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the id.',
      }),
    ),
    DeviceId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the device id.' }), t.Null()]),
    ),
    CustomName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the custom name.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'A dto representing custom options for a device.' },
)

export const ScrollDirectionSchema = t.UnionEnum(['Horizontal', 'Vertical'], {
  description: 'An enum representing the axis that should be scrolled.',
  default: undefined,
})

export const SortOrderSchema = t.UnionEnum(['Ascending', 'Descending'], {
  description: 'An enum representing the sorting order.',
  default: undefined,
})

export const DisplayPreferencesDtoSchema = t.Object(
  {
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the user id.' }), t.Null()])),
    ViewType: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the type of the view.' }), t.Null()]),
    ),
    SortBy: t.Optional(t.Union([t.String({ description: 'Gets or sets the sort by.' }), t.Null()])),
    IndexBy: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the index by.' }), t.Null()]),
    ),
    RememberIndexing: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether [remember indexing].' }),
    ),
    PrimaryImageHeight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the height of the primary image.',
      }),
    ),
    PrimaryImageWidth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the width of the primary image.',
      }),
    ),
    CustomPrefs: t.Optional(
      t.Record(t.String(), t.Union([t.String(), t.Null()]), {
        description: 'Gets or sets the custom prefs.',
      }),
    ),
    ScrollDirection: t.Optional(ScrollDirectionSchema),
    ShowBackdrop: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether to show backdrops on this item.',
      }),
    ),
    RememberSorting: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether [remember sorting].' }),
    ),
    SortOrder: t.Optional(SortOrderSchema),
    ShowSidebar: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether [show sidebar].' }),
    ),
    Client: t.Optional(t.Union([t.String({ description: 'Gets or sets the client.' }), t.Null()])),
  },
  {
    additionalProperties: false,
    description:
      'Defines the display preferences for any item that supports them (usually Folders).',
  },
)

export const DownMixStereoAlgorithmsSchema = t.UnionEnum(
  ['None', 'Dave750', 'NightmodeDialogue', 'Rfc7845', 'Ac4'],
  {
    description: 'An enum representing an algorithm to downmix surround sound to stereo.',
    default: undefined,
  },
)

export const EncoderPresetSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Enum containing encoder presets.', default: undefined },
)

export const TonemappingAlgorithmSchema = t.UnionEnum(
  ['none', 'clip', 'linear', 'gamma', 'reinhard', 'hable', 'mobius', 'bt2390'],
  { description: 'Enum containing tonemapping algorithms.', default: undefined },
)

export const TonemappingModeSchema = t.UnionEnum(['auto', 'max', 'rgb', 'lum', 'itp'], {
  description: 'Enum containing tonemapping modes.',
  default: undefined,
})

export const TonemappingRangeSchema = t.UnionEnum(['auto', 'tv', 'pc'], {
  description: 'Enum containing tonemapping ranges.',
  default: undefined,
})

export const HlsAudioSeekStrategySchema = t.UnionEnum(['TrimCopiedAudio', 'TranscodeAudio'], {
  description:
    'An enum representing the options to seek the input audio stream when\ntranscoding HLS segments.',
  default: undefined,
})

export const EncodingOptionsSchema = t.Object(
  {
    EncodingThreadCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the thread count used for encoding.',
      }),
    ),
    TranscodingTempPath: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the temporary transcoding path.' }),
        t.Null(),
      ]),
    ),
    FallbackFontPath: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the path to the fallback font.' }), t.Null()]),
    ),
    EnableFallbackFont: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether to use the fallback font.',
      }),
    ),
    EnableAudioVbr: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether audio VBR is enabled.' }),
    ),
    DownMixAudioBoost: t.Optional(
      t.Number({
        format: 'double',
        description: 'Gets or sets the audio boost applied when downmixing audio.',
      }),
    ),
    DownMixStereoAlgorithm: t.Optional(DownMixStereoAlgorithmsSchema),
    MaxMuxingQueueSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the maximum size of the muxing queue.',
      }),
    ),
    EnableThrottling: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether throttling is enabled.' }),
    ),
    ThrottleDelaySeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the delay after which throttling happens.',
      }),
    ),
    EnableSegmentDeletion: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether segment deletion is enabled.',
      }),
    ),
    SegmentKeepSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets seconds for which segments should be kept before being deleted.',
      }),
    ),
    HardwareAccelerationType: t.Optional(HardwareAccelerationTypeSchema),
    EncoderAppPath: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the FFmpeg path as set by the user via the UI.' }),
        t.Null(),
      ]),
    ),
    EncoderAppPathDisplay: t.Optional(
      t.Union([
        t.String({
          description:
            'Gets or sets the current FFmpeg path being used by the system and displayed on the transcode page.',
        }),
        t.Null(),
      ]),
    ),
    VaapiDevice: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the VA-API device.' }), t.Null()]),
    ),
    QsvDevice: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the QSV device.' }), t.Null()]),
    ),
    EnableTonemapping: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether tonemapping is enabled.' }),
    ),
    EnableVppTonemapping: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether VPP tonemapping is enabled.',
      }),
    ),
    EnableVideoToolboxTonemapping: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether videotoolbox tonemapping is enabled.',
      }),
    ),
    TonemappingAlgorithm: t.Optional(TonemappingAlgorithmSchema),
    TonemappingMode: t.Optional(TonemappingModeSchema),
    TonemappingRange: t.Optional(TonemappingRangeSchema),
    TonemappingDesat: t.Optional(
      t.Number({ format: 'double', description: 'Gets or sets the tone-mapping desaturation.' }),
    ),
    TonemappingPeak: t.Optional(
      t.Number({ format: 'double', description: 'Gets or sets the tone-mapping peak.' }),
    ),
    TonemappingParam: t.Optional(
      t.Number({ format: 'double', description: 'Gets or sets the tone-mapping parameters.' }),
    ),
    VppTonemappingBrightness: t.Optional(
      t.Number({ format: 'double', description: 'Gets or sets the VPP tone-mapping brightness.' }),
    ),
    VppTonemappingContrast: t.Optional(
      t.Number({ format: 'double', description: 'Gets or sets the VPP tone-mapping contrast.' }),
    ),
    H264Crf: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the H264 CRF.',
      }),
    ),
    H265Crf: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the H265 CRF.',
      }),
    ),
    EncoderPreset: t.Optional(EncoderPresetSchema),
    DeinterlaceDoubleRate: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the framerate is doubled when deinterlacing.',
      }),
    ),
    DeinterlaceMethod: t.Optional(DeinterlaceMethodSchema),
    EnableDecodingColorDepth10Hevc: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether 10bit HEVC decoding is enabled.',
      }),
    ),
    EnableDecodingColorDepth10Vp9: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether 10bit VP9 decoding is enabled.',
      }),
    ),
    EnableDecodingColorDepth10HevcRext: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether 8/10bit HEVC RExt decoding is enabled.',
      }),
    ),
    EnableDecodingColorDepth12HevcRext: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether 12bit HEVC RExt decoding is enabled.',
      }),
    ),
    EnableEnhancedNvdecDecoder: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether the enhanced NVDEC is enabled.',
      }),
    ),
    PreferSystemNativeHwDecoder: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the system native hardware decoder should be used.',
      }),
    ),
    EnableIntelLowPowerH264HwEncoder: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the Intel H264 low-power hardware encoder should be used.',
      }),
    ),
    EnableIntelLowPowerHevcHwEncoder: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the Intel HEVC low-power hardware encoder should be used.',
      }),
    ),
    EnableHardwareEncoding: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether hardware encoding is enabled.',
      }),
    ),
    AllowHevcEncoding: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether HEVC encoding is enabled.',
      }),
    ),
    AllowAv1Encoding: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether AV1 encoding is enabled.',
      }),
    ),
    EnableSubtitleExtraction: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether subtitle extraction is enabled.',
      }),
    ),
    SubtitleExtractionTimeoutMinutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the timeout for subtitle extraction in minutes.',
      }),
    ),
    HardwareDecodingCodecs: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Gets or sets the codecs hardware encoding is used for.',
        }),
        t.Null(),
      ]),
    ),
    AllowOnDemandMetadataBasedKeyframeExtractionForExtensions: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Gets or sets the file extensions on-demand metadata based keyframe extraction is enabled for.',
        }),
        t.Null(),
      ]),
    ),
    HlsAudioSeekStrategy: t.Optional(HlsAudioSeekStrategySchema),
  },
  { additionalProperties: false, description: 'Class EncodingOptions.' },
)

export const EndPointInfoSchema = t.Object(
  { IsLocal: t.Optional(t.Boolean()), IsInNetwork: t.Optional(t.Boolean()) },
  { additionalProperties: false },
)

export const ExternalIdMediaTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    description: 'The specific media type of an MediaBrowser.Model.Providers.ExternalIdInfo.',
    default: undefined,
  },
)

export const ExternalIdInfoSchema = t.Object(
  {
    Name: t.Optional(
      t.String({
        description:
          'Gets or sets the display name of the external id provider (IE: IMDB, MusicBrainz, etc).',
      }),
    ),
    Key: t.Optional(
      t.String({
        description:
          'Gets or sets the unique key for this id. This key should be unique across all providers.',
      }),
    ),
    Type: t.Optional(t.Union([ExternalIdMediaTypeSchema, t.Null()])),
  },
  {
    additionalProperties: false,
    description: 'Represents the external id information for serialization to the client.',
  },
)

export const FileSystemEntryTypeSchema = t.UnionEnum(
  ['File', 'Directory', 'NetworkComputer', 'NetworkShare'],
  { description: 'Enum FileSystemEntryType.', default: undefined },
)

export const FileSystemEntryInfoSchema = t.Object(
  {
    Name: t.Optional(t.String({ description: 'Gets the name.' })),
    Path: t.Optional(t.String({ description: 'Gets the path.' })),
    Type: t.Optional(FileSystemEntryTypeSchema),
  },
  { additionalProperties: false, description: 'Class FileSystemEntryInfo.' },
)

export const FolderStorageDtoSchema = t.Object(
  {
    Path: t.String({ description: 'Gets the path of the folder in question.' }),
    FreeSpace: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Gets the free space of the underlying storage device of the Jellyfin.Api.Models.SystemInfoDtos.FolderStorageDto.Path.',
      }),
    ),
    UsedSpace: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Gets the used space of the underlying storage device of the Jellyfin.Api.Models.SystemInfoDtos.FolderStorageDto.Path.',
      }),
    ),
    StorageType: t.Optional(
      t.Union([
        t.String({
          description:
            'Gets the kind of storage device of the Jellyfin.Api.Models.SystemInfoDtos.FolderStorageDto.Path.',
        }),
        t.Null(),
      ]),
    ),
    DeviceId: t.Optional(
      t.Union([t.String({ description: 'Gets the Device Identifier.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Contains information about a specific folder.' },
)

export const FontFileSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    Size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the size.',
      }),
    ),
    DateCreated: t.Optional(t.Date({ description: 'Gets or sets the date created.' })),
    DateModified: t.Optional(t.Date({ description: 'Gets or sets the date modified.' })),
  },
  { additionalProperties: false, description: 'Class FontFile.' },
)

export const ForceKeepAliveMessageSchema = t.Object(
  {
    Data: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the data.',
      }),
    ),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  {
    additionalProperties: false,
    description:
      'Force keep alive websocket messages. The data is the timeout in seconds after which the\nserver considers the connection lost; clients are expected to answer with a KeepAlive\nmessage and to keep sending one at least every half of that timeout.',
  },
)

export const ForgotPasswordActionSchema = t.UnionEnum(
  ['ContactAdmin', 'PinCode', 'InNetworkRequired'],
  { default: undefined },
)

export const ForgotPasswordDtoSchema = t.Object(
  {
    EnteredUsername: t.String({
      minLength: 1,
      description: 'Gets or sets the entered username to have its password reset.',
    }),
  },
  { additionalProperties: false, description: 'Forgot Password request body DTO.' },
)

export const ForgotPasswordPinDtoSchema = t.Object(
  {
    Pin: t.String({
      minLength: 1,
      description: 'Gets or sets the entered pin to have the password reset.',
    }),
  },
  { additionalProperties: false, description: 'Forgot Password Pin enter request body DTO.' },
)

export const ForgotPasswordResultSchema = t.Object(
  {
    Action: t.Optional(ForgotPasswordActionSchema),
    PinFile: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the pin file.' }), t.Null()]),
    ),
    PinExpirationDate: t.Optional(
      t.Union([t.Date({ description: 'Gets or sets the pin expiration date.' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const GeneralCommandSchema = t.Object(
  {
    Name: t.Optional(GeneralCommandTypeSchema),
    ControllingUserId: t.Optional(t.String({ format: 'uuid' })),
    Arguments: t.Optional(t.Record(t.String(), t.String())),
  },
  { additionalProperties: false },
)

export const GeneralCommandMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([GeneralCommandSchema, t.Null()])),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'General command websocket message.' },
)

export const ItemSortBySchema = t.UnionEnum(
  [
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
  ],
  { description: 'These represent sort orders.', default: undefined },
)

export const ItemFieldsSchema = t.UnionEnum(
  [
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
  ],
  {
    description: 'Used to control the data that gets attached to DtoBaseItems.',
    default: undefined,
  },
)

export const GetProgramsDtoSchema = t.Object(
  {
    ChannelIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description: 'Gets or sets the channels to return guide information for.',
        }),
        t.Null(),
      ]),
    ),
    UserId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Gets or sets optional. Filter by user id.' }),
        t.Null(),
      ]),
    ),
    MinStartDate: t.Optional(
      t.Union([t.Date({ description: 'Gets or sets the minimum premiere start date.' }), t.Null()]),
    ),
    HasAired: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets filter by programs that have completed airing, or not.',
        }),
        t.Null(),
      ]),
    ),
    IsAiring: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets filter by programs that are currently airing, or not.',
        }),
        t.Null(),
      ]),
    ),
    MaxStartDate: t.Optional(
      t.Union([t.Date({ description: 'Gets or sets the maximum premiere start date.' }), t.Null()]),
    ),
    MinEndDate: t.Optional(
      t.Union([t.Date({ description: 'Gets or sets the minimum premiere end date.' }), t.Null()]),
    ),
    MaxEndDate: t.Optional(
      t.Union([t.Date({ description: 'Gets or sets the maximum premiere end date.' }), t.Null()]),
    ),
    IsMovie: t.Optional(
      t.Union([t.Boolean({ description: 'Gets or sets filter for movies.' }), t.Null()]),
    ),
    IsSeries: t.Optional(
      t.Union([t.Boolean({ description: 'Gets or sets filter for series.' }), t.Null()]),
    ),
    IsNews: t.Optional(
      t.Union([t.Boolean({ description: 'Gets or sets filter for news.' }), t.Null()]),
    ),
    IsKids: t.Optional(
      t.Union([t.Boolean({ description: 'Gets or sets filter for kids.' }), t.Null()]),
    ),
    IsSports: t.Optional(
      t.Union([t.Boolean({ description: 'Gets or sets filter for sports.' }), t.Null()]),
    ),
    StartIndex: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Gets or sets the record index to start at. All items with a lower index will be dropped from the results.',
        }),
        t.Null(),
      ]),
    ),
    Limit: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the maximum number of records to return.',
        }),
        t.Null(),
      ]),
    ),
    SortBy: t.Optional(
      t.Union([
        t.Array(ItemSortBySchema, {
          description:
            'Gets or sets specify one or more sort orders, comma delimited. Options: Name, StartDate.',
        }),
        t.Null(),
      ]),
    ),
    SortOrder: t.Optional(
      t.Union([t.Array(SortOrderSchema, { description: 'Gets or sets sort order.' }), t.Null()]),
    ),
    Genres: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Gets or sets the genres to return guide information for.',
        }),
        t.Null(),
      ]),
    ),
    GenreIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description: 'Gets or sets the genre ids to return guide information for.',
        }),
        t.Null(),
      ]),
    ),
    EnableImages: t.Optional(
      t.Union([
        t.Boolean({ description: 'Gets or sets include image information in output.' }),
        t.Null(),
      ]),
    ),
    EnableTotalRecordCount: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether retrieve total record count.',
        default: true,
      }),
    ),
    ImageTypeLimit: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the max number of images to return, per image type.',
        }),
        t.Null(),
      ]),
    ),
    EnableImageTypes: t.Optional(
      t.Union([
        t.Array(ImageTypeSchema, {
          description: 'Gets or sets the image types to include in the output.',
        }),
        t.Null(),
      ]),
    ),
    EnableUserData: t.Optional(
      t.Union([t.Boolean({ description: 'Gets or sets include user data.' }), t.Null()]),
    ),
    SeriesTimerId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets filter by series timer id.' }), t.Null()]),
    ),
    LibrarySeriesId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Gets or sets filter by library series id.' }),
        t.Null(),
      ]),
    ),
    Fields: t.Optional(
      t.Union([
        t.Array(ItemFieldsSchema, {
          description:
            'Gets or sets specify additional fields of information to return in the output.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Get programs dto.' },
)

export const GroupStateTypeSchema = t.UnionEnum(['Idle', 'Waiting', 'Paused', 'Playing'], {
  description: 'Enum GroupState.',
  default: undefined,
})

export const GroupInfoDtoSchema = t.Object(
  {
    GroupId: t.Optional(t.String({ format: 'uuid', description: 'Gets the group identifier.' })),
    GroupName: t.Optional(t.String({ description: 'Gets the group name.' })),
    State: t.Optional(GroupStateTypeSchema),
    Participants: t.Optional(t.Array(t.String(), { description: 'Gets the participants.' })),
    LastUpdatedAt: t.Optional(
      t.Date({ description: 'Gets the date when this DTO has been created.' }),
    ),
  },
  { additionalProperties: false, description: 'Class GroupInfoDto.' },
)

export const GroupQueueModeSchema = t.UnionEnum(['Queue', 'QueueNext'], {
  description: 'Enum GroupQueueMode.',
  default: undefined,
})

export const GroupRepeatModeSchema = t.UnionEnum(['RepeatOne', 'RepeatAll', 'RepeatNone'], {
  description: 'Enum GroupRepeatMode.',
  default: undefined,
})

export const GroupShuffleModeSchema = t.UnionEnum(['Sorted', 'Shuffle'], {
  description: 'Enum GroupShuffleMode.',
  default: undefined,
})

export const PlaybackRequestTypeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Enum PlaybackRequestType.', default: undefined },
)

export const GroupStateUpdateSchema = t.Object(
  { State: t.Optional(GroupStateTypeSchema), Reason: t.Optional(PlaybackRequestTypeSchema) },
  { additionalProperties: false, description: 'Class GroupStateUpdate.' },
)

export const GroupUpdateTypeSchema = t.UnionEnum(
  [
    'UserJoined',
    'UserLeft',
    'GroupJoined',
    'GroupLeft',
    'StateUpdate',
    'PlayQueue',
    'NotInGroup',
    'GroupDoesNotExist',
    'LibraryAccessDenied',
  ],
  { description: 'Enum GroupUpdateType.', default: undefined },
)

export const SyncPlayGroupDoesNotExistUpdateSchema = t.Object(
  {
    GroupId: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Data: t.ReadonlyOptional(t.String({ description: 'Gets the update data.', readOnly: true })),
    Type: t.ReadonlyOptional(GroupUpdateTypeSchema),
  },
  { additionalProperties: false },
)

export const SyncPlayGroupJoinedUpdateSchema = t.Object(
  {
    GroupId: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Data: t.ReadonlyOptional(GroupInfoDtoSchema),
    Type: t.ReadonlyOptional(GroupUpdateTypeSchema),
  },
  { additionalProperties: false },
)

export const SyncPlayGroupLeftUpdateSchema = t.Object(
  {
    GroupId: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Data: t.ReadonlyOptional(t.String({ description: 'Gets the update data.', readOnly: true })),
    Type: t.ReadonlyOptional(GroupUpdateTypeSchema),
  },
  { additionalProperties: false },
)

export const SyncPlayLibraryAccessDeniedUpdateSchema = t.Object(
  {
    GroupId: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Data: t.ReadonlyOptional(t.String({ description: 'Gets the update data.', readOnly: true })),
    Type: t.ReadonlyOptional(GroupUpdateTypeSchema),
  },
  { additionalProperties: false },
)

export const SyncPlayNotInGroupUpdateSchema = t.Object(
  {
    GroupId: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Data: t.ReadonlyOptional(t.String({ description: 'Gets the update data.', readOnly: true })),
    Type: t.ReadonlyOptional(GroupUpdateTypeSchema),
  },
  { additionalProperties: false },
)

export const PlayQueueUpdateReasonSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Enum PlayQueueUpdateReason.', default: undefined },
)

export const SyncPlayQueueItemSchema = t.Object(
  {
    ItemId: t.Optional(t.String({ format: 'uuid', description: 'Gets the item identifier.' })),
    PlaylistItemId: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        description: 'Gets the playlist identifier of the item.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Class QueueItem.' },
)

export const PlayQueueUpdateSchema = t.Object(
  {
    Reason: t.Optional(PlayQueueUpdateReasonSchema),
    LastUpdate: t.Optional(
      t.Date({ description: 'Gets the UTC time of the last change to the playing queue.' }),
    ),
    Playlist: t.Optional(t.Array(SyncPlayQueueItemSchema, { description: 'Gets the playlist.' })),
    PlayingItemIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets the playing item index in the playlist.',
      }),
    ),
    StartPositionTicks: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets the start position ticks.',
      }),
    ),
    IsPlaying: t.Optional(
      t.Boolean({ description: 'Gets a value indicating whether the current item is playing.' }),
    ),
    ShuffleMode: t.Optional(GroupShuffleModeSchema),
    RepeatMode: t.Optional(GroupRepeatModeSchema),
  },
  { additionalProperties: false, description: 'Class PlayQueueUpdate.' },
)

export const SyncPlayPlayQueueUpdateSchema = t.Object(
  {
    GroupId: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Data: t.ReadonlyOptional(PlayQueueUpdateSchema),
    Type: t.ReadonlyOptional(GroupUpdateTypeSchema),
  },
  { additionalProperties: false },
)

export const SyncPlayStateUpdateSchema = t.Object(
  {
    GroupId: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Data: t.ReadonlyOptional(GroupStateUpdateSchema),
    Type: t.ReadonlyOptional(GroupUpdateTypeSchema),
  },
  { additionalProperties: false },
)

export const SyncPlayUserJoinedUpdateSchema = t.Object(
  {
    GroupId: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Data: t.ReadonlyOptional(t.String({ description: 'Gets the update data.', readOnly: true })),
    Type: t.ReadonlyOptional(GroupUpdateTypeSchema),
  },
  { additionalProperties: false },
)

export const SyncPlayUserLeftUpdateSchema = t.Object(
  {
    GroupId: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Data: t.ReadonlyOptional(t.String({ description: 'Gets the update data.', readOnly: true })),
    Type: t.ReadonlyOptional(GroupUpdateTypeSchema),
  },
  { additionalProperties: false },
)

export const GroupUpdateSchema = t.Union(
  [
    SyncPlayGroupDoesNotExistUpdateSchema,
    SyncPlayGroupJoinedUpdateSchema,
    SyncPlayGroupLeftUpdateSchema,
    SyncPlayLibraryAccessDeniedUpdateSchema,
    SyncPlayNotInGroupUpdateSchema,
    SyncPlayPlayQueueUpdateSchema,
    SyncPlayStateUpdateSchema,
    SyncPlayUserJoinedUpdateSchema,
    SyncPlayUserLeftUpdateSchema,
  ],
  { description: 'Represents the list of possible group update types' },
)

export const GuideInfoSchema = t.Object(
  {
    StartDate: t.Optional(t.Date({ description: 'Gets or sets the start date.' })),
    EndDate: t.Optional(t.Date({ description: 'Gets or sets the end date.' })),
  },
  { additionalProperties: false },
)

export const IPluginSchema = t.Object(
  {
    Name: t.ReadonlyOptional(
      t.Union([
        t.String({ description: 'Gets the name of the plugin.', readOnly: true }),
        t.Null(),
      ]),
    ),
    Description: t.ReadonlyOptional(
      t.Union([t.String({ description: 'Gets the Description.', readOnly: true }), t.Null()]),
    ),
    Id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Gets the unique id.', readOnly: true }),
    ),
    Version: t.ReadonlyOptional(
      t.Union([t.String({ description: 'Gets the plugin version.', readOnly: true }), t.Null()]),
    ),
    AssemblyFilePath: t.ReadonlyOptional(
      t.Union([
        t.String({ description: 'Gets the path to the assembly file.', readOnly: true }),
        t.Null(),
      ]),
    ),
    CanUninstall: t.ReadonlyOptional(
      t.Boolean({
        description: 'Gets a value indicating whether the plugin can be uninstalled.',
        readOnly: true,
      }),
    ),
    DataFolderPath: t.ReadonlyOptional(
      t.Union([
        t.String({
          description:
            'Gets the full path to the data folder, where the plugin can store any miscellaneous files needed.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Defines the MediaBrowser.Common.Plugins.IPlugin.' },
)

export const IgnoreWaitRequestDtoSchema = t.Object(
  {
    IgnoreWait: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether the client should be ignored.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class IgnoreWaitRequestDto.' },
)

export const ImageFormatSchema = t.UnionEnum(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp', 'Svg'], {
  description: 'Enum ImageOutputFormat.',
  default: undefined,
})

export const ImageInfoSchema = t.Object(
  {
    ImageType: t.Optional(ImageTypeSchema),
    ImageIndex: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the index of the image.',
        }),
        t.Null(),
      ]),
    ),
    ImageTag: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the image tag.' }), t.Null()]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    BlurHash: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the blurhash.' }), t.Null()]),
    ),
    Height: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the height.',
        }),
        t.Null(),
      ]),
    ),
    Width: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the width.',
        }),
        t.Null(),
      ]),
    ),
    Size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the size.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class ImageInfo.' },
)

export const ImageProviderInfoSchema = t.Object(
  {
    Name: t.Optional(t.String({ description: 'Gets the name.' })),
    SupportedImages: t.Optional(
      t.Array(ImageTypeSchema, { description: 'Gets the supported image types.' }),
    ),
  },
  { additionalProperties: false, description: 'Class ImageProviderInfo.' },
)

export const ImageResolutionSchema = t.UnionEnum(
  ['MatchSource', 'P144', 'P240', 'P360', 'P480', 'P720', 'P1080', 'P1440', 'P2160'],
  { description: 'Enum ImageResolution.', default: undefined },
)

export const ImageSavingConventionSchema = t.UnionEnum(['Legacy', 'Compatible'], {
  description: 'The convention used for naming saved images.',
  default: undefined,
})

export const InboundKeepAliveMessageSchema = t.Object(
  { MessageType: t.ReadonlyOptional(SessionMessageTypeSchema) },
  { additionalProperties: false, description: 'Keep alive websocket messages.' },
)

export const ScheduledTasksInfoStartMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([t.String({ description: 'Gets or sets the data.' }), t.Null()])),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  {
    additionalProperties: false,
    description:
      'Scheduled tasks info start message.\nData is the timing data encoded as "$initialDelay,$interval" in ms.',
  },
)

export const ScheduledTasksInfoStopMessageSchema = t.Object(
  { MessageType: t.ReadonlyOptional(SessionMessageTypeSchema) },
  { additionalProperties: false, description: 'Scheduled tasks info stop message.' },
)

export const SessionsStartMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([t.String({ description: 'Gets or sets the data.' }), t.Null()])),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  {
    additionalProperties: false,
    description:
      'Sessions start message.\nData is the timing data encoded as "$initialDelay,$interval" in ms.',
  },
)

export const SessionsStopMessageSchema = t.Object(
  { MessageType: t.ReadonlyOptional(SessionMessageTypeSchema) },
  { additionalProperties: false, description: 'Sessions stop message.' },
)

export const InboundWebSocketMessageSchema = t.Union(
  [
    ActivityLogEntryStartMessageSchema,
    ActivityLogEntryStopMessageSchema,
    InboundKeepAliveMessageSchema,
    ScheduledTasksInfoStartMessageSchema,
    ScheduledTasksInfoStopMessageSchema,
    SessionsStartMessageSchema,
    SessionsStopMessageSchema,
  ],
  { description: 'Represents the list of possible inbound websocket types' },
)

export const VersionInfoSchema = t.Object(
  {
    version: t.Optional(t.String({ description: 'Gets or sets the version.' })),
    VersionNumber: t.ReadonlyOptional(
      t.String({ description: 'Gets the version as a System.Version.', readOnly: true }),
    ),
    changelog: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the changelog for this version.' }),
        t.Null(),
      ]),
    ),
    targetAbi: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the ABI that this version was built against.' }),
        t.Null(),
      ]),
    ),
    sourceUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the source URL.' }), t.Null()]),
    ),
    checksum: t.Optional(
      t.Union([t.String({ description: 'Gets or sets a checksum for the binary.' }), t.Null()]),
    ),
    timestamp: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets a timestamp of when the binary was built.' }),
        t.Null(),
      ]),
    ),
    repositoryName: t.Optional(t.String({ description: 'Gets or sets the repository name.' })),
    repositoryUrl: t.Optional(t.String({ description: 'Gets or sets the repository url.' })),
  },
  {
    additionalProperties: false,
    description: 'Defines the MediaBrowser.Model.Updates.VersionInfo class.',
  },
)

export const PackageInfoSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Gets or sets the name.' })),
    description: t.Optional(
      t.String({
        description:
          'Gets or sets a long description of the plugin containing features or helpful explanations.',
      }),
    ),
    overview: t.Optional(
      t.String({ description: 'Gets or sets a short overview of what the plugin does.' }),
    ),
    owner: t.Optional(t.String({ description: 'Gets or sets the owner.' })),
    category: t.Optional(t.String({ description: 'Gets or sets the category.' })),
    guid: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Gets or sets the guid of the assembly associated with this plugin.\nThis is used to identify the proper item for automatic updates.',
      }),
    ),
    versions: t.Optional(t.Array(VersionInfoSchema, { description: 'Gets or sets the versions.' })),
    imageUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the image url for the package.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Class PackageInfo.' },
)

export const InstallationInfoSchema = t.Object(
  {
    Guid: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the Id.' })),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    Version: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the version.' }), t.Null()]),
    ),
    Changelog: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the changelog for this version.' }),
        t.Null(),
      ]),
    ),
    SourceUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the source URL.' }), t.Null()]),
    ),
    Checksum: t.Optional(
      t.Union([t.String({ description: 'Gets or sets a checksum for the binary.' }), t.Null()]),
    ),
    PackageInfo: t.Optional(t.Union([PackageInfoSchema, t.Null()])),
  },
  { additionalProperties: false, description: 'Class InstallationInfo.' },
)

export const ItemCountsSchema = t.Object(
  {
    MovieCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the movie count.',
      }),
    ),
    SeriesCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the series count.',
      }),
    ),
    EpisodeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the episode count.',
      }),
    ),
    ArtistCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the artist count.',
      }),
    ),
    ProgramCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the program count.',
      }),
    ),
    TrailerCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the trailer count.',
      }),
    ),
    SongCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the song count.',
      }),
    ),
    AlbumCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the album count.',
      }),
    ),
    MusicVideoCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the music video count.',
      }),
    ),
    BoxSetCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the box set count.',
      }),
    ),
    BookCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the book count.',
      }),
    ),
    ItemCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the item count.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class LibrarySummary.' },
)

export const ItemFilterSchema = t.UnionEnum(
  [
    'IsFolder',
    'IsNotFolder',
    'IsUnplayed',
    'IsPlayed',
    'IsFavorite',
    'IsResumable',
    'Likes',
    'Dislikes',
    'IsFavoriteOrLikes',
  ],
  { description: 'Enum ItemFilter.', default: undefined },
)

export const JoinGroupRequestDtoSchema = t.Object(
  {
    GroupId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the group identifier.' }),
    ),
  },
  { additionalProperties: false, description: 'Class JoinGroupRequestDto.' },
)

export const KeepUntilSchema = t.UnionEnum(
  ['UntilDeleted', 'UntilSpaceNeeded', 'UntilWatched', 'UntilDate'],
  { default: undefined },
)

export const LibraryUpdateInfoSchema = t.Object(
  {
    FoldersAddedTo: t.Optional(
      t.Array(t.String(), { description: 'Gets or sets the folders added to.' }),
    ),
    FoldersRemovedFrom: t.Optional(
      t.Array(t.String(), { description: 'Gets or sets the folders removed from.' }),
    ),
    ItemsAdded: t.Optional(t.Array(t.String(), { description: 'Gets or sets the items added.' })),
    ItemsRemoved: t.Optional(
      t.Array(t.String(), { description: 'Gets or sets the items removed.' }),
    ),
    ItemsUpdated: t.Optional(
      t.Array(t.String(), { description: 'Gets or sets the items updated.' }),
    ),
    CollectionFolders: t.Optional(t.Array(t.String())),
    IsEmpty: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  },
  { additionalProperties: false, description: 'Class LibraryUpdateInfo.' },
)

export const LibraryChangedMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([LibraryUpdateInfoSchema, t.Null()])),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Library changed message.' },
)

export const LibraryOptionInfoDtoSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets name.' }), t.Null()])),
    DefaultEnabled: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether default enabled.' }),
    ),
  },
  { additionalProperties: false, description: 'Library option info dto.' },
)

export const LibraryTypeOptionsDtoSchema = t.Object(
  {
    Type: t.Optional(t.Union([t.String({ description: 'Gets or sets the type.' }), t.Null()])),
    MetadataFetchers: t.Optional(
      t.Array(LibraryOptionInfoDtoSchema, { description: 'Gets or sets the metadata fetchers.' }),
    ),
    ImageFetchers: t.Optional(
      t.Array(LibraryOptionInfoDtoSchema, { description: 'Gets or sets the image fetchers.' }),
    ),
    SimilarItemProviders: t.Optional(
      t.Array(LibraryOptionInfoDtoSchema, {
        description: 'Gets or sets the similar item providers.',
      }),
    ),
    SupportedImageTypes: t.Optional(
      t.Array(ImageTypeSchema, { description: 'Gets or sets the supported image types.' }),
    ),
    DefaultImageOptions: t.Optional(
      t.Array(ImageOptionSchema, { description: 'Gets or sets the default image options.' }),
    ),
  },
  { additionalProperties: false, description: 'Library type options dto.' },
)

export const LibraryOptionsResultDtoSchema = t.Object(
  {
    MetadataSavers: t.Optional(
      t.Array(LibraryOptionInfoDtoSchema, { description: 'Gets or sets the metadata savers.' }),
    ),
    MetadataReaders: t.Optional(
      t.Array(LibraryOptionInfoDtoSchema, { description: 'Gets or sets the metadata readers.' }),
    ),
    SubtitleFetchers: t.Optional(
      t.Array(LibraryOptionInfoDtoSchema, { description: 'Gets or sets the subtitle fetchers.' }),
    ),
    LyricFetchers: t.Optional(
      t.Array(LibraryOptionInfoDtoSchema, {
        description: 'Gets or sets the list of lyric fetchers.',
      }),
    ),
    MediaSegmentProviders: t.Optional(
      t.Array(LibraryOptionInfoDtoSchema, {
        description: 'Gets or sets the list of MediaSegment Providers.',
      }),
    ),
    TypeOptions: t.Optional(
      t.Array(LibraryTypeOptionsDtoSchema, { description: 'Gets or sets the type options.' }),
    ),
  },
  { additionalProperties: false, description: 'Library options result dto.' },
)

export const LibraryStorageDtoSchema = t.Object(
  {
    Id: t.String({ format: 'uuid', description: 'Gets or sets the Library Id.' }),
    Name: t.String({ description: 'Gets or sets the name of the library.' }),
    Folders: t.Array(FolderStorageDtoSchema, {
      description: 'Gets or sets the storage informations about the folders used in a library.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Contains informations about a libraries storage informations.',
  },
)

export const ListingsProviderInfoSchema = t.Object(
  {
    Id: t.Optional(t.Union([t.String(), t.Null()])),
    Type: t.Optional(t.Union([t.String(), t.Null()])),
    Username: t.Optional(t.Union([t.String(), t.Null()])),
    Password: t.Optional(t.Union([t.String(), t.Null()])),
    ListingsId: t.Optional(t.Union([t.String(), t.Null()])),
    ZipCode: t.Optional(t.Union([t.String(), t.Null()])),
    Country: t.Optional(t.Union([t.String(), t.Null()])),
    Path: t.Optional(t.Union([t.String(), t.Null()])),
    EnabledTuners: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    EnableAllTuners: t.Optional(t.Boolean()),
    NewsCategories: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    SportsCategories: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    KidsCategories: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    MovieCategories: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    ChannelMappings: t.Optional(t.Union([t.Array(NameValuePairSchema), t.Null()])),
    MoviePrefix: t.Optional(t.Union([t.String(), t.Null()])),
    PreferredLanguage: t.Optional(t.Union([t.String(), t.Null()])),
    UserAgent: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LiveStreamResponseSchema = t.Object(
  { MediaSource: t.Optional(MediaSourceInfoSchema) },
  { additionalProperties: false },
)

export const LiveTvServiceStatusSchema = t.UnionEnum(['Ok', 'Unavailable'], {
  description: 'The status of a live TV service.',
  default: undefined,
})

export const LiveTvServiceInfoSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    HomePageUrl: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the home page URL.' }), t.Null()]),
    ),
    Status: t.Optional(LiveTvServiceStatusSchema),
    StatusMessage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the status message.' }), t.Null()]),
    ),
    Version: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the version.' }), t.Null()]),
    ),
    HasUpdateAvailable: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance has update available.',
      }),
    ),
    IsVisible: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is visible.',
      }),
    ),
    Tuners: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false, description: 'Class ServiceInfo.' },
)

export const LiveTvInfoSchema = t.Object(
  {
    Services: t.Optional(
      t.Array(LiveTvServiceInfoSchema, { description: 'Gets or sets the services.' }),
    ),
    IsEnabled: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is enabled.',
      }),
    ),
    EnabledUsers: t.Optional(
      t.Array(t.String(), { description: 'Gets or sets the enabled users.' }),
    ),
  },
  { additionalProperties: false },
)

export const TunerHostInfoSchema = t.Object(
  {
    Id: t.Optional(t.Union([t.String(), t.Null()])),
    Url: t.Optional(t.Union([t.String(), t.Null()])),
    Type: t.Optional(t.Union([t.String(), t.Null()])),
    DeviceId: t.Optional(t.Union([t.String(), t.Null()])),
    FriendlyName: t.Optional(t.Union([t.String(), t.Null()])),
    ImportFavoritesOnly: t.Optional(t.Boolean()),
    AllowHWTranscoding: t.Optional(t.Boolean()),
    AllowFmp4TranscodingContainer: t.Optional(t.Boolean()),
    AllowStreamSharing: t.Optional(t.Boolean()),
    FallbackMaxStreamingBitrate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    EnableStreamLooping: t.Optional(t.Boolean()),
    Source: t.Optional(t.Union([t.String(), t.Null()])),
    TunerCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    UserAgent: t.Optional(t.Union([t.String(), t.Null()])),
    IgnoreDts: t.Optional(t.Boolean()),
    ReadAtNativeFramerate: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const LiveTvOptionsSchema = t.Object(
  {
    GuideDays: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    RecordingPath: t.Optional(t.Union([t.String(), t.Null()])),
    MovieRecordingPath: t.Optional(t.Union([t.String(), t.Null()])),
    SeriesRecordingPath: t.Optional(t.Union([t.String(), t.Null()])),
    EnableRecordingSubfolders: t.Optional(t.Boolean()),
    EnableOriginalAudioWithEncodedRecordings: t.Optional(t.Boolean()),
    TunerHosts: t.Optional(t.Union([t.Array(TunerHostInfoSchema), t.Null()])),
    ListingProviders: t.Optional(t.Union([t.Array(ListingsProviderInfoSchema), t.Null()])),
    PrePaddingSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PostPaddingSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    MediaLocationsCreated: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    RecordingPostProcessor: t.Optional(t.Union([t.String(), t.Null()])),
    RecordingPostProcessorArguments: t.Optional(t.Union([t.String(), t.Null()])),
    SaveRecordingNFO: t.Optional(t.Boolean()),
    SaveRecordingImages: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const LocalizationOptionSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String(), t.Null()])),
    Value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LogFileSchema = t.Object(
  {
    DateCreated: t.Optional(t.Date({ description: 'Gets or sets the date created.' })),
    DateModified: t.Optional(t.Date({ description: 'Gets or sets the date modified.' })),
    Size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the size.',
      }),
    ),
    Name: t.String({ description: 'Gets or sets the name.' }),
  },
  { additionalProperties: false },
)

export const LyricMetadataSchema = t.Object(
  {
    Artist: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the song artist.' }), t.Null()]),
    ),
    Album: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the album this song is on.' }), t.Null()]),
    ),
    Title: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the title of the song.' }), t.Null()]),
    ),
    Author: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the author of the lyric data.' }), t.Null()]),
    ),
    Length: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Gets or sets the length of the song in ticks.',
        }),
        t.Null(),
      ]),
    ),
    By: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets who the LRC file was created by.' }),
        t.Null(),
      ]),
    ),
    Offset: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Gets or sets the lyric offset compared to audio in ticks.',
        }),
        t.Null(),
      ]),
    ),
    Creator: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the software used to create the LRC file.' }),
        t.Null(),
      ]),
    ),
    Version: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the version of the creator used.' }),
        t.Null(),
      ]),
    ),
    IsSynced: t.Optional(
      t.Union([
        t.Boolean({ description: 'Gets or sets a value indicating whether this lyric is synced.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'LyricMetadata model.' },
)

export const LyricLineCueSchema = t.Object(
  {
    Position: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets the start character index of the cue.',
      }),
    ),
    EndPosition: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets the end character index of the cue.',
      }),
    ),
    Start: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets the timestamp the lyric is synced to in ticks.',
      }),
    ),
    End: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Gets the end timestamp the lyric is synced to in ticks.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description:
      'LyricLineCue model, holds information about the timing of words within a LyricLine.',
  },
)

export const LyricLineSchema = t.Object(
  {
    Text: t.Optional(t.String({ description: 'Gets the text of this lyric line.' })),
    Start: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Gets the start time in ticks.',
        }),
        t.Null(),
      ]),
    ),
    Cues: t.Optional(
      t.Union([
        t.Array(LyricLineCueSchema, {
          description: "Gets the time-aligned cues for the song's lyrics.",
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Lyric model.' },
)

export const LyricDtoSchema = t.Object(
  {
    Metadata: t.Optional(LyricMetadataSchema),
    Lyrics: t.Optional(
      t.Array(LyricLineSchema, {
        description: 'Gets or sets a collection of individual lyric lines.',
      }),
    ),
  },
  { additionalProperties: false, description: 'LyricResponse model.' },
)

export const MediaPathDtoSchema = t.Object(
  {
    Name: t.String({ minLength: 1, description: 'Gets or sets the name of the library.' }),
    Path: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the path to add.' }), t.Null()]),
    ),
    PathInfo: t.Optional(t.Union([MediaPathInfoSchema, t.Null()])),
  },
  { additionalProperties: false, description: 'Media Path dto.' },
)

export const MediaSegmentTypeSchema = t.UnionEnum(
  ['Unknown', 'Commercial', 'Preview', 'Recap', 'Outro', 'Intro'],
  {
    description:
      'Defines the types of content an individual Jellyfin.Database.Implementations.Entities.MediaSegment represents.',
    default: undefined,
  },
)

export const MediaSegmentDtoSchema = t.Object(
  {
    Id: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the id of the media segment.' }),
    ),
    ItemId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the id of the associated item.' }),
    ),
    Type: t.Optional(MediaSegmentTypeSchema),
    StartTicks: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the start of the segment.',
      }),
    ),
    EndTicks: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the end of the segment.',
      }),
    ),
  },
  { additionalProperties: false, description: "Api model for MediaSegment's." },
)

export const MediaSegmentDtoQueryResultSchema = t.Object(
  {
    Items: t.Optional(t.Array(MediaSegmentDtoSchema, { description: 'Gets or sets the items.' })),
    TotalRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the total number of records available.',
      }),
    ),
    StartIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the index of the first record in Items.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Query result container.' },
)

export const MediaUpdateInfoPathDtoSchema = t.Object(
  {
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets media path.' }), t.Null()])),
    UpdateType: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets media update type.\nCreated, Modified, Deleted.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'The media update info path.' },
)

export const MediaUpdateInfoDtoSchema = t.Object(
  {
    Updates: t.Optional(
      t.Array(MediaUpdateInfoPathDtoSchema, { description: 'Gets or sets the list of updates.' }),
    ),
  },
  { additionalProperties: false, description: 'Media Update Info Dto.' },
)

export const MessageCommandSchema = t.Object(
  {
    Header: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the message header.' }), t.Null()]),
    ),
    Text: t.String({ minLength: 1, description: 'Gets or sets the message text.' }),
    TimeoutMs: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'Gets or sets the timeout in milliseconds after which the message should be dismissed.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'A command to display a message on a client.' },
)

export const MetadataConfigurationSchema = t.Object(
  { UseFileCreationTimeForDateAdded: t.Optional(t.Boolean()) },
  { additionalProperties: false },
)

export const ParentalRatingScoreSchema = t.Object(
  {
    score: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the score.',
      }),
    ),
    subScore: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the sub score.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'A class representing an parental rating score.' },
)

export const ParentalRatingSchema = t.Object(
  {
    Name: t.Optional(t.String({ description: 'Gets or sets the name.' })),
    Value: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the value.',
        }),
        t.Null(),
      ]),
    ),
    RatingScore: t.Optional(t.Union([ParentalRatingScoreSchema, t.Null()])),
  },
  { additionalProperties: false, description: 'Class ParentalRating.' },
)

export const MetadataEditorInfoSchema = t.Object(
  {
    ParentalRatingOptions: t.Optional(
      t.Array(ParentalRatingSchema, { description: 'Gets or sets the parental rating options.' }),
    ),
    Countries: t.Optional(
      t.Array(CountryInfoSchema, { description: 'Gets or sets the countries.' }),
    ),
    Cultures: t.Optional(t.Array(CultureDtoSchema, { description: 'Gets or sets the cultures.' })),
    ExternalIdInfos: t.Optional(
      t.Array(ExternalIdInfoSchema, { description: 'Gets or sets the external id infos.' }),
    ),
    ContentType: t.Optional(t.Union([CollectionTypeSchema, t.Null()])),
    ContentTypeOptions: t.Optional(
      t.Array(NameValuePairSchema, { description: 'Gets or sets the content type options.' }),
    ),
  },
  { additionalProperties: false, description: 'A class representing metadata editor information.' },
)

export const MetadataOptionsSchema = t.Object(
  {
    ItemType: t.Optional(t.Union([t.String(), t.Null()])),
    DisabledMetadataSavers: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    LocalMetadataReaderOrder: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    DisabledMetadataFetchers: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    MetadataFetcherOrder: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    DisabledImageFetchers: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    ImageFetcherOrder: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false, description: 'Class MetadataOptions.' },
)

export const MetadataRefreshModeSchema = t.UnionEnum(
  ['None', 'ValidationOnly', 'Default', 'FullRefresh'],
  { default: undefined },
)

export const MovePlaylistItemRequestDtoSchema = t.Object(
  {
    PlaylistItemId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Gets or sets the playlist identifier of the item.',
      }),
    ),
    NewIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the new position.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class MovePlaylistItemRequestDto.' },
)

export const MovieInfoSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    OriginalTitle: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the original title.' }), t.Null()]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.Union([t.String(), t.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        t.Null(),
      ]),
    ),
    Year: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the year.',
        }),
        t.Null(),
      ]),
    ),
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    IsAutomated: t.Optional(t.Boolean()),
  },
  { additionalProperties: false, description: 'The lookup info for movies.' },
)

export const MovieInfoRemoteSearchQuerySchema = t.Object(
  {
    SearchInfo: t.Optional(t.Union([MovieInfoSchema, t.Null()])),
    ItemId: t.Optional(t.String({ format: 'uuid' })),
    SearchProviderName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the provider name to search within if set.' }),
        t.Null(),
      ]),
    ),
    IncludeDisabledProviders: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const MusicVideoInfoSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    OriginalTitle: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the original title.' }), t.Null()]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.Union([t.String(), t.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        t.Null(),
      ]),
    ),
    Year: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the year.',
        }),
        t.Null(),
      ]),
    ),
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    IsAutomated: t.Optional(t.Boolean()),
    Artists: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const MusicVideoInfoRemoteSearchQuerySchema = t.Object(
  {
    SearchInfo: t.Optional(t.Union([MusicVideoInfoSchema, t.Null()])),
    ItemId: t.Optional(t.String({ format: 'uuid' })),
    SearchProviderName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the provider name to search within if set.' }),
        t.Null(),
      ]),
    ),
    IncludeDisabledProviders: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const NetworkConfigurationSchema = t.Object(
  {
    BaseUrl: t.Optional(
      t.String({
        description:
          'Gets or sets a value used to specify the URL prefix that your Jellyfin instance can be accessed at.',
      }),
    ),
    EnableHttps: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether to use HTTPS.' }),
    ),
    RequireHttps: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the server should force connections over HTTPS.',
      }),
    ),
    CertificatePath: t.Optional(
      t.String({
        description: 'Gets or sets the filesystem path of an X.509 certificate to use for SSL.',
      }),
    ),
    CertificatePassword: t.Optional(
      t.String({
        description:
          'Gets or sets the password required to access the X.509 certificate data in the file specified by MediaBrowser.Common.Net.NetworkConfiguration.CertificatePath.',
      }),
    ),
    InternalHttpPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the internal HTTP server port.',
      }),
    ),
    InternalHttpsPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the internal HTTPS server port.',
      }),
    ),
    PublicHttpPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the public HTTP port.',
      }),
    ),
    PublicHttpsPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the public HTTPS port.',
      }),
    ),
    AutoDiscovery: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether Autodiscovery is enabled.',
      }),
    ),
    EnableUPnP: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether to enable automatic port forwarding.',
        deprecated: true,
      }),
    ),
    EnableIPv4: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether IPv6 is enabled.' }),
    ),
    EnableIPv6: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether IPv6 is enabled.' }),
    ),
    EnableRemoteAccess: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether access from outside of the LAN is permitted.',
      }),
    ),
    LocalNetworkSubnets: t.Optional(
      t.Array(t.String(), {
        description: 'Gets or sets the subnets that are deemed to make up the LAN.',
      }),
    ),
    LocalNetworkAddresses: t.Optional(
      t.Array(t.String(), {
        description:
          'Gets or sets the interface addresses which Jellyfin will bind to. If empty, all interfaces will be used.',
      }),
    ),
    KnownProxies: t.Optional(
      t.Array(t.String(), { description: 'Gets or sets the known proxies.' }),
    ),
    IgnoreVirtualInterfaces: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether address names that match MediaBrowser.Common.Net.NetworkConfiguration.VirtualInterfaceNames should be ignored for the purposes of binding.',
      }),
    ),
    VirtualInterfaceNames: t.Optional(
      t.Array(t.String(), {
        description:
          'Gets or sets a value indicating the interface name prefixes that should be ignored. The list can be comma separated and values are case-insensitive. <seealso cref="P:MediaBrowser.Common.Net.NetworkConfiguration.IgnoreVirtualInterfaces" />.',
      }),
    ),
    EnablePublishedServerUriByRequest: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the published server uri is based on information in HTTP requests.',
      }),
    ),
    PublishedServerUriBySubnet: t.Optional(
      t.Array(t.String(), {
        description:
          'Gets or sets the PublishedServerUriBySubnet\nGets or sets PublishedServerUri to advertise for specific subnets.',
      }),
    ),
    RemoteIPFilter: t.Optional(
      t.Array(t.String(), {
        description:
          'Gets or sets the filter for remote IP connectivity. Used in conjunction with <seealso cref="P:MediaBrowser.Common.Net.NetworkConfiguration.IsRemoteIPFilterBlacklist" />.',
      }),
    ),
    IsRemoteIPFilterBlacklist: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether <seealso cref="P:MediaBrowser.Common.Net.NetworkConfiguration.RemoteIPFilter" /> contains a blacklist or a whitelist. Default is a whitelist.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Defines the MediaBrowser.Common.Net.NetworkConfiguration.',
  },
)

export const NewGroupRequestDtoSchema = t.Object(
  {
    GroupName: t.Optional(
      t.String({ minLength: 0, maxLength: 200, description: 'Gets or sets the group name.' }),
    ),
  },
  { additionalProperties: false, description: 'Class NewGroupRequestDto.' },
)

export const NextItemRequestDtoSchema = t.Object(
  {
    PlaylistItemId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the playing item identifier.' }),
    ),
  },
  { additionalProperties: false, description: 'Class NextItemRequestDto.' },
)

export const OpenLiveStreamDtoSchema = t.Object(
  {
    OpenToken: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the open token.' }), t.Null()]),
    ),
    UserId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Gets or sets the user id.' }), t.Null()]),
    ),
    PlaySessionId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the play session id.' }), t.Null()]),
    ),
    MaxStreamingBitrate: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the max streaming bitrate.',
        }),
        t.Null(),
      ]),
    ),
    StartTimeTicks: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Gets or sets the start time in ticks.',
        }),
        t.Null(),
      ]),
    ),
    AudioStreamIndex: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the audio stream index.',
        }),
        t.Null(),
      ]),
    ),
    SubtitleStreamIndex: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the subtitle stream index.',
        }),
        t.Null(),
      ]),
    ),
    MaxAudioChannels: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the max audio channels.',
        }),
        t.Null(),
      ]),
    ),
    ItemId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Gets or sets the item id.' }), t.Null()]),
    ),
    EnableDirectPlay: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether to enable direct play.',
        }),
        t.Null(),
      ]),
    ),
    EnableDirectStream: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether to enable direct stream.',
        }),
        t.Null(),
      ]),
    ),
    AlwaysBurnInSubtitleWhenTranscoding: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Gets or sets a value indicating whether always burn in subtitles when transcoding.',
        }),
        t.Null(),
      ]),
    ),
    DeviceProfile: t.Optional(t.Union([DeviceProfileSchema, t.Null()])),
    DirectPlayProtocols: t.Optional(
      t.Array(MediaProtocolSchema, { description: 'Gets or sets the device play protocols.' }),
    ),
  },
  { additionalProperties: false, description: 'Open live stream dto.' },
)

export const OutboundKeepAliveMessageSchema = t.Object(
  {
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Keep alive websocket messages.' },
)

export const PlayCommandSchema = t.UnionEnum(
  ['PlayNow', 'PlayNext', 'PlayLast', 'PlayInstantMix', 'PlayShuffle'],
  { description: 'Enum PlayCommand.', default: undefined },
)

export const PlayRequestSchema = t.Object(
  {
    ItemIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), { description: 'Gets or sets the item ids.' }),
        t.Null(),
      ]),
    ),
    StartPositionTicks: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'Gets or sets the start position ticks that the first item should be played at.',
        }),
        t.Null(),
      ]),
    ),
    PlayCommand: t.Optional(PlayCommandSchema),
    ControllingUserId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the controlling user identifier.' }),
    ),
    SubtitleStreamIndex: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    AudioStreamIndex: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    MediaSourceId: t.Optional(t.Union([t.String(), t.Null()])),
    StartIndex: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Class PlayRequest.' },
)

export const PlayMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([PlayRequestSchema, t.Null()])),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Play command websocket message.' },
)

export const PlaystateCommandSchema = t.UnionEnum(
  [
    'Stop',
    'Pause',
    'Unpause',
    'NextTrack',
    'PreviousTrack',
    'Seek',
    'Rewind',
    'FastForward',
    'PlayPause',
  ],
  { description: 'Enum PlaystateCommand.', default: undefined },
)

export const PlaystateRequestSchema = t.Object(
  {
    Command: t.Optional(PlaystateCommandSchema),
    SeekPositionTicks: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Gets or sets the seek position in ticks.',
        }),
        t.Null(),
      ]),
    ),
    ControllingUserId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the controlling user identifier.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'A request to change the playstate of a session.' },
)

export const PlaystateMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([PlaystateRequestSchema, t.Null()])),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Playstate message.' },
)

export const PluginInstallationCancelledMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([InstallationInfoSchema, t.Null()])),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Plugin installation cancelled message.' },
)

export const PluginInstallationCompletedMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([InstallationInfoSchema, t.Null()])),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Plugin installation completed message.' },
)

export const PluginInstallationFailedMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([InstallationInfoSchema, t.Null()])),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Plugin installation failed message.' },
)

export const PluginInstallingMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([InstallationInfoSchema, t.Null()])),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Package installing message.' },
)

export const PluginStatusSchema = t.UnionEnum(
  [
    'Active',
    'Restart',
    'Deleted',
    'Superseded',
    'Superceded',
    'Malfunctioned',
    'NotSupported',
    'Disabled',
  ],
  { description: 'Plugin load status.', default: undefined },
)

export const PluginInfoSchema = t.Object(
  {
    Name: t.Optional(t.String({ description: 'Gets or sets the name.' })),
    Version: t.Optional(t.String({ description: 'Gets or sets the version.' })),
    ConfigurationFileName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the name of the configuration file.' }),
        t.Null(),
      ]),
    ),
    Description: t.Optional(t.String({ description: 'Gets or sets the description.' })),
    Id: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the unique id.' })),
    CanUninstall: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether the plugin can be uninstalled.',
      }),
    ),
    HasImage: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this plugin has a valid image.',
      }),
    ),
    Status: t.Optional(PluginStatusSchema),
  },
  {
    additionalProperties: false,
    description:
      'This is a serializable stub class that is used by the api to provide information about installed plugins.',
  },
)

export const PluginUninstalledMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([PluginInfoSchema, t.Null()])),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Plugin uninstalled message.' },
)

export const RefreshProgressMessageSchema = t.Object(
  {
    Data: t.Optional(
      t.Union([
        t.Record(t.String(), t.Union([t.String(), t.Null()]), {
          description: 'Gets or sets the data.',
        }),
        t.Null(),
      ]),
    ),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Refresh progress message.' },
)

export const RestartRequiredMessageSchema = t.Object(
  {
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Restart required.' },
)

export const TaskCompletionStatusSchema = t.UnionEnum(
  ['Completed', 'Failed', 'Cancelled', 'Aborted'],
  { description: 'Enum TaskCompletionStatus.', default: undefined },
)

export const TaskResultSchema = t.Object(
  {
    StartTimeUtc: t.Optional(t.Date({ description: 'Gets or sets the start time UTC.' })),
    EndTimeUtc: t.Optional(t.Date({ description: 'Gets or sets the end time UTC.' })),
    Status: t.Optional(TaskCompletionStatusSchema),
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    Key: t.Optional(t.Union([t.String({ description: 'Gets or sets the key.' }), t.Null()])),
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the id.' }), t.Null()])),
    ErrorMessage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the error message.' }), t.Null()]),
    ),
    LongErrorMessage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the long error message.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Class TaskExecutionInfo.' },
)

export const ScheduledTaskEndedMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([TaskResultSchema, t.Null()])),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Scheduled task ended message.' },
)

export const TaskStateSchema = t.UnionEnum(['Idle', 'Cancelling', 'Running'], {
  description: 'Enum TaskState.',
  default: undefined,
})

export const TaskTriggerInfoTypeSchema = t.UnionEnum(
  ['DailyTrigger', 'WeeklyTrigger', 'IntervalTrigger', 'StartupTrigger'],
  { description: 'Enum TaskTriggerInfoType.', default: undefined },
)

export const TaskTriggerInfoSchema = t.Object(
  {
    Type: t.Optional(TaskTriggerInfoTypeSchema),
    TimeOfDayTicks: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Gets or sets the time of day.',
        }),
        t.Null(),
      ]),
    ),
    IntervalTicks: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Gets or sets the interval.',
        }),
        t.Null(),
      ]),
    ),
    DayOfWeek: t.Optional(t.Union([DayOfWeekSchema, t.Null()])),
    MaxRuntimeTicks: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Gets or sets the maximum runtime ticks.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Class TaskTriggerInfo.' },
)

export const TaskInfoSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    State: t.Optional(TaskStateSchema),
    CurrentProgressPercentage: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Gets or sets the progress.' }),
        t.Null(),
      ]),
    ),
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the id.' }), t.Null()])),
    LastExecutionResult: t.Optional(t.Union([TaskResultSchema, t.Null()])),
    Triggers: t.Optional(
      t.Union([
        t.Array(TaskTriggerInfoSchema, { description: 'Gets or sets the triggers.' }),
        t.Null(),
      ]),
    ),
    Description: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the description.' }), t.Null()]),
    ),
    Category: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the category.' }), t.Null()]),
    ),
    IsHidden: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is hidden.',
      }),
    ),
    Key: t.Optional(t.Union([t.String({ description: 'Gets or sets the key.' }), t.Null()])),
  },
  { additionalProperties: false, description: 'Class TaskInfo.' },
)

export const ScheduledTasksInfoMessageSchema = t.Object(
  {
    Data: t.Optional(
      t.Union([t.Array(TaskInfoSchema, { description: 'Gets or sets the data.' }), t.Null()]),
    ),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Scheduled tasks info message.' },
)

export const TimerEventInfoSchema = t.Object(
  {
    Id: t.Optional(t.String()),
    ProgramId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const SeriesTimerCancelledMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([TimerEventInfoSchema, t.Null()])),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Series timer cancelled message.' },
)

export const SeriesTimerCreatedMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([TimerEventInfoSchema, t.Null()])),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Series timer created message.' },
)

export const ServerRestartingMessageSchema = t.Object(
  {
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Server restarting down message.' },
)

export const ServerShuttingDownMessageSchema = t.Object(
  {
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Server shutting down message.' },
)

export const SessionsMessageSchema = t.Object(
  {
    Data: t.Optional(
      t.Union([t.Array(SessionInfoDtoSchema, { description: 'Gets or sets the data.' }), t.Null()]),
    ),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Sessions message.' },
)

export const SendCommandTypeSchema = t.UnionEnum(['Unpause', 'Pause', 'Stop', 'Seek'], {
  description: 'Enum SendCommandType.',
  default: undefined,
})

export const SendCommandSchema = t.Object(
  {
    GroupId: t.Optional(t.String({ format: 'uuid', description: 'Gets the group identifier.' })),
    PlaylistItemId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Gets the playlist identifier of the playing item.',
      }),
    ),
    When: t.Optional(
      t.Date({ description: 'Gets or sets the UTC time when to execute the command.' }),
    ),
    PositionTicks: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Gets the position ticks.',
        }),
        t.Null(),
      ]),
    ),
    Command: t.Optional(SendCommandTypeSchema),
    EmittedAt: t.Optional(
      t.Date({ description: 'Gets the UTC time when this command has been emitted.' }),
    ),
  },
  { additionalProperties: false, description: 'Class SendCommand.' },
)

export const SyncPlayCommandMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([SendCommandSchema, t.Null()])),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Sync play command.' },
)

export const TimerCancelledMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([TimerEventInfoSchema, t.Null()])),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Timer cancelled message.' },
)

export const TimerCreatedMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([TimerEventInfoSchema, t.Null()])),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Timer created message.' },
)

export const UserDataChangeInfoSchema = t.Object(
  {
    UserId: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the user id.' })),
    UserDataList: t.Array(UserItemDataDtoSchema, {
      description: 'Gets or sets the user data list.',
    }),
  },
  { additionalProperties: false, description: 'Class UserDataChangeInfo.' },
)

export const UserDataChangedMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([UserDataChangeInfoSchema, t.Null()])),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'User data changed message.' },
)

export const UserDeletedMessageSchema = t.Object(
  {
    Data: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the data.' })),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'User deleted message.' },
)

export const UserUpdatedMessageSchema = t.Object(
  {
    Data: t.Optional(t.Union([UserDtoSchema, t.Null()])),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'User updated message.' },
)

export const SyncPlayGroupUpdateMessageSchema = t.Object(
  {
    Data: t.Optional(GroupUpdateSchema),
    MessageId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: t.ReadonlyOptional(SessionMessageTypeSchema),
  },
  { additionalProperties: false, description: 'Untyped sync play command.' },
)

export const OutboundWebSocketMessageSchema = t.Union(
  [
    ActivityLogEntryMessageSchema,
    ForceKeepAliveMessageSchema,
    GeneralCommandMessageSchema,
    LibraryChangedMessageSchema,
    OutboundKeepAliveMessageSchema,
    PlayMessageSchema,
    PlaystateMessageSchema,
    PluginInstallationCancelledMessageSchema,
    PluginInstallationCompletedMessageSchema,
    PluginInstallationFailedMessageSchema,
    PluginInstallingMessageSchema,
    PluginUninstalledMessageSchema,
    RefreshProgressMessageSchema,
    RestartRequiredMessageSchema,
    ScheduledTaskEndedMessageSchema,
    ScheduledTasksInfoMessageSchema,
    SeriesTimerCancelledMessageSchema,
    SeriesTimerCreatedMessageSchema,
    ServerRestartingMessageSchema,
    ServerShuttingDownMessageSchema,
    SessionsMessageSchema,
    SyncPlayCommandMessageSchema,
    TimerCancelledMessageSchema,
    TimerCreatedMessageSchema,
    UserDataChangedMessageSchema,
    UserDeletedMessageSchema,
    UserUpdatedMessageSchema,
    SyncPlayGroupUpdateMessageSchema,
  ],
  { description: 'Represents the list of possible outbound websocket types' },
)

export const PathSubstitutionSchema = t.Object(
  {
    From: t.Optional(t.String({ description: 'Gets or sets the value to substitute.' })),
    To: t.Optional(t.String({ description: 'Gets or sets the value to substitution with.' })),
  },
  {
    additionalProperties: false,
    description: 'Defines the MediaBrowser.Model.Configuration.PathSubstitution.',
  },
)

export const PersonLookupInfoSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    OriginalTitle: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the original title.' }), t.Null()]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.Union([t.String(), t.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        t.Null(),
      ]),
    ),
    Year: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the year.',
        }),
        t.Null(),
      ]),
    ),
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    IsAutomated: t.Optional(t.Boolean()),
  },
  { additionalProperties: false, description: 'The lookup info for persons.' },
)

export const PersonLookupInfoRemoteSearchQuerySchema = t.Object(
  {
    SearchInfo: t.Optional(t.Union([PersonLookupInfoSchema, t.Null()])),
    ItemId: t.Optional(t.String({ format: 'uuid' })),
    SearchProviderName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the provider name to search within if set.' }),
        t.Null(),
      ]),
    ),
    IncludeDisabledProviders: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PinRedeemResultSchema = t.Object(
  {
    Success: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Users.PinRedeemResult is success.',
      }),
    ),
    UsersReset: t.Optional(t.Array(t.String(), { description: 'Gets or sets the users reset.' })),
  },
  { additionalProperties: false },
)

export const PingRequestDtoSchema = t.Object(
  {
    Ping: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the ping time.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class PingRequestDto.' },
)

export const PlayRequestDtoSchema = t.Object(
  {
    PlayingQueue: t.Optional(
      t.Array(t.String({ format: 'uuid' }), { description: 'Gets or sets the playing queue.' }),
    ),
    PlayingItemPosition: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the position of the playing item in the queue.',
      }),
    ),
    StartPositionTicks: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the start position ticks.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class PlayRequestDto.' },
)

export const PlaybackErrorCodeSchema = t.UnionEnum(
  ['NotAllowed', 'NoCompatibleStream', 'RateLimitExceeded'],
  { description: 'The playback error code.', default: undefined },
)

export const PlaybackInfoDtoSchema = t.Object(
  {
    UserId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Gets or sets the playback userId.' }),
        t.Null(),
      ]),
    ),
    MaxStreamingBitrate: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the max streaming bitrate.',
        }),
        t.Null(),
      ]),
    ),
    StartTimeTicks: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Gets or sets the start time in ticks.',
        }),
        t.Null(),
      ]),
    ),
    AudioStreamIndex: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the audio stream index.',
        }),
        t.Null(),
      ]),
    ),
    SubtitleStreamIndex: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the subtitle stream index.',
        }),
        t.Null(),
      ]),
    ),
    MaxAudioChannels: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the max audio channels.',
        }),
        t.Null(),
      ]),
    ),
    MediaSourceId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the media source id.' }), t.Null()]),
    ),
    LiveStreamId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the live stream id.' }), t.Null()]),
    ),
    DeviceProfile: t.Optional(t.Union([DeviceProfileSchema, t.Null()])),
    EnableDirectPlay: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether to enable direct play.',
        }),
        t.Null(),
      ]),
    ),
    EnableDirectStream: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether to enable direct stream.',
        }),
        t.Null(),
      ]),
    ),
    EnableTranscoding: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether to enable transcoding.',
        }),
        t.Null(),
      ]),
    ),
    AllowVideoStreamCopy: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether to enable video stream copy.',
        }),
        t.Null(),
      ]),
    ),
    AllowAudioStreamCopy: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether to allow audio stream copy.',
        }),
        t.Null(),
      ]),
    ),
    AutoOpenLiveStream: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether to auto open the live stream.',
        }),
        t.Null(),
      ]),
    ),
    AlwaysBurnInSubtitleWhenTranscoding: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Gets or sets a value indicating whether always burn in subtitles when transcoding.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Playback info dto.' },
)

export const PlaybackInfoResponseSchema = t.Object(
  {
    MediaSources: t.Optional(
      t.Array(MediaSourceInfoSchema, { description: 'Gets or sets the media sources.' }),
    ),
    PlaySessionId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the play session identifier.' }), t.Null()]),
    ),
    ErrorCode: t.Optional(t.Union([PlaybackErrorCodeSchema, t.Null()])),
  },
  { additionalProperties: false, description: 'Class PlaybackInfoResponse.' },
)

export const PlaybackProgressInfoSchema = t.Object(
  {
    CanSeek: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether this instance can seek.' }),
    ),
    Item: t.Optional(t.Union([BaseItemDtoSchema, t.Null()])),
    ItemId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the item identifier.' }),
    ),
    SessionId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the session id.' }), t.Null()]),
    ),
    MediaSourceId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the media version identifier.' }), t.Null()]),
    ),
    AudioStreamIndex: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the index of the audio stream.',
        }),
        t.Null(),
      ]),
    ),
    SubtitleStreamIndex: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the index of the subtitle stream.',
        }),
        t.Null(),
      ]),
    ),
    IsPaused: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is paused.',
      }),
    ),
    IsMuted: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether this instance is muted.' }),
    ),
    PositionTicks: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Gets or sets the position ticks.',
        }),
        t.Null(),
      ]),
    ),
    PlaybackStartTimeTicks: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    VolumeLevel: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the volume level.',
        }),
        t.Null(),
      ]),
    ),
    Brightness: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    AspectRatio: t.Optional(t.Union([t.String(), t.Null()])),
    PlayMethod: t.Optional(PlayMethodSchema),
    LiveStreamId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the live stream identifier.' }), t.Null()]),
    ),
    PlaySessionId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the play session identifier.' }), t.Null()]),
    ),
    RepeatMode: t.Optional(RepeatModeSchema),
    PlaybackOrder: t.Optional(PlaybackOrderSchema),
    NowPlayingQueue: t.Optional(t.Union([t.Array(QueueItemSchema), t.Null()])),
    PlaylistItemId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false, description: 'Class PlaybackProgressInfo.' },
)

export const PlaybackStartInfoSchema = t.Object(
  {
    CanSeek: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether this instance can seek.' }),
    ),
    Item: t.Optional(t.Union([BaseItemDtoSchema, t.Null()])),
    ItemId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the item identifier.' }),
    ),
    SessionId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the session id.' }), t.Null()]),
    ),
    MediaSourceId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the media version identifier.' }), t.Null()]),
    ),
    AudioStreamIndex: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the index of the audio stream.',
        }),
        t.Null(),
      ]),
    ),
    SubtitleStreamIndex: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the index of the subtitle stream.',
        }),
        t.Null(),
      ]),
    ),
    IsPaused: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is paused.',
      }),
    ),
    IsMuted: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether this instance is muted.' }),
    ),
    PositionTicks: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Gets or sets the position ticks.',
        }),
        t.Null(),
      ]),
    ),
    PlaybackStartTimeTicks: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    VolumeLevel: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the volume level.',
        }),
        t.Null(),
      ]),
    ),
    Brightness: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    AspectRatio: t.Optional(t.Union([t.String(), t.Null()])),
    PlayMethod: t.Optional(PlayMethodSchema),
    LiveStreamId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the live stream identifier.' }), t.Null()]),
    ),
    PlaySessionId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the play session identifier.' }), t.Null()]),
    ),
    RepeatMode: t.Optional(RepeatModeSchema),
    PlaybackOrder: t.Optional(PlaybackOrderSchema),
    NowPlayingQueue: t.Optional(t.Union([t.Array(QueueItemSchema), t.Null()])),
    PlaylistItemId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false, description: 'Class PlaybackStartInfo.' },
)

export const PlaybackStopInfoSchema = t.Object(
  {
    Item: t.Optional(t.Union([BaseItemDtoSchema, t.Null()])),
    ItemId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the item identifier.' }),
    ),
    SessionId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the session id.' }), t.Null()]),
    ),
    MediaSourceId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the media version identifier.' }), t.Null()]),
    ),
    PositionTicks: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Gets or sets the position ticks.',
        }),
        t.Null(),
      ]),
    ),
    LiveStreamId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the live stream identifier.' }), t.Null()]),
    ),
    PlaySessionId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the play session identifier.' }), t.Null()]),
    ),
    Failed: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Session.PlaybackStopInfo is failed.',
      }),
    ),
    NextMediaType: t.Optional(t.Union([t.String(), t.Null()])),
    PlaylistItemId: t.Optional(t.Union([t.String(), t.Null()])),
    NowPlayingQueue: t.Optional(t.Union([t.Array(QueueItemSchema), t.Null()])),
  },
  { additionalProperties: false, description: 'Class PlaybackStopInfo.' },
)

export const PlaylistCreationResultSchema = t.Object(
  { Id: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const PlaylistDtoSchema = t.Object(
  {
    OpenAccess: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether the playlist is publicly readable.',
      }),
    ),
    Shares: t.Array(PlaylistUserPermissionsSchema, {
      description: 'Gets or sets the share permissions.',
    }),
    ItemIds: t.Array(t.String({ format: 'uuid' }), { description: 'Gets or sets the item ids.' }),
  },
  { additionalProperties: false, description: 'DTO for playlists.' },
)

export const PreviousItemRequestDtoSchema = t.Object(
  {
    PlaylistItemId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the playing item identifier.' }),
    ),
  },
  { additionalProperties: false, description: 'Class PreviousItemRequestDto.' },
)

export const ProblemDetailsSchema = t.Object(
  {
    type: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    detail: t.Optional(t.Union([t.String(), t.Null()])),
    instance: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: t.Unknown() },
)

export const ProcessPriorityClassSchema = t.UnionEnum(
  ['Normal', 'Idle', 'High', 'RealTime', 'BelowNormal', 'AboveNormal'],
  { default: undefined },
)

export const PublicSystemInfoSchema = t.Object(
  {
    LocalAddress: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the local address.' }), t.Null()]),
    ),
    ServerName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the server.' }), t.Null()]),
    ),
    Version: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the server version.' }), t.Null()]),
    ),
    ProductName: t.Optional(
      t.Union([
        t.String({
          description: 'Gets or sets the product name. This is the AssemblyProduct name.',
        }),
        t.Null(),
      ]),
    ),
    OperatingSystem: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the operating system.', deprecated: true }),
        t.Null(),
      ]),
    ),
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the id.' }), t.Null()])),
    StartupWizardCompleted: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether the startup wizard is completed.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const QueryFiltersSchema = t.Object(
  {
    Genres: t.Optional(t.Union([t.Array(NameGuidPairSchema), t.Null()])),
    Tags: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    AudioLanguages: t.Optional(t.Union([t.Array(NameValuePairSchema), t.Null()])),
    SubtitleLanguages: t.Optional(t.Union([t.Array(NameValuePairSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const QueryFiltersLegacySchema = t.Object(
  {
    Genres: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    Tags: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    OfficialRatings: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    Years: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const QueueRequestDtoSchema = t.Object(
  {
    ItemIds: t.Optional(
      t.Array(t.String({ format: 'uuid' }), { description: 'Gets or sets the items to enqueue.' }),
    ),
    Mode: t.Optional(GroupQueueModeSchema),
  },
  { additionalProperties: false, description: 'Class QueueRequestDto.' },
)

export const QuickConnectDtoSchema = t.Object(
  { Secret: t.String({ minLength: 1, description: 'Gets or sets the quick connect secret.' }) },
  { additionalProperties: false, description: 'The quick connect request body.' },
)

export const QuickConnectResultSchema = t.Object(
  {
    Authenticated: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this request is authorized.',
      }),
    ),
    Secret: t.Optional(
      t.String({
        description:
          'Gets the secret value used to uniquely identify this request. Can be used to retrieve authentication information.',
      }),
    ),
    Code: t.Optional(
      t.String({
        description:
          'Gets the user facing code used so the user can quickly differentiate this request from others.',
      }),
    ),
    DeviceId: t.Optional(t.String({ description: 'Gets the requesting device id.' })),
    DeviceName: t.Optional(t.String({ description: 'Gets the requesting device name.' })),
    AppName: t.Optional(t.String({ description: 'Gets the requesting app name.' })),
    AppVersion: t.Optional(t.String({ description: 'Gets the requesting app version.' })),
    DateAdded: t.Optional(
      t.Date({ description: 'Gets or sets the DateTime that this request was created.' }),
    ),
  },
  { additionalProperties: false, description: 'Stores the state of an quick connect request.' },
)

export const RatingTypeSchema = t.UnionEnum(['Score', 'Likes'], {
  description: 'The type of a community rating.',
  default: undefined,
})

export const ReadyRequestDtoSchema = t.Object(
  {
    When: t.Optional(
      t.Date({ description: 'Gets or sets when the request has been made by the client.' }),
    ),
    PositionTicks: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the position ticks.',
      }),
    ),
    IsPlaying: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether the client playback is unpaused.',
      }),
    ),
    PlaylistItemId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Gets or sets the playlist item identifier of the playing item.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class ReadyRequest.' },
)

export const RecommendationTypeSchema = t.UnionEnum(
  [
    'SimilarToRecentlyPlayed',
    'SimilarToLikedItem',
    'HasDirectorFromRecentlyPlayed',
    'HasActorFromRecentlyPlayed',
    'HasLikedDirector',
    'HasLikedActor',
  ],
  { default: undefined },
)

export const RecommendationDtoSchema = t.Object(
  {
    Items: t.Optional(t.Union([t.Array(BaseItemDtoSchema), t.Null()])),
    RecommendationType: t.Optional(RecommendationTypeSchema),
    BaselineItemName: t.Optional(t.Union([t.String(), t.Null()])),
    CategoryId: t.Optional(t.String({ format: 'uuid' })),
  },
  { additionalProperties: false },
)

export const RecordingStatusSchema = t.UnionEnum(
  ['New', 'InProgress', 'Completed', 'Cancelled', 'ConflictedOk', 'ConflictedNotOk', 'Error'],
  { default: undefined },
)

export const RemoteImageInfoSchema = t.Object(
  {
    ProviderName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the provider.' }), t.Null()]),
    ),
    Url: t.Optional(t.Union([t.String({ description: 'Gets or sets the URL.' }), t.Null()])),
    ThumbnailUrl: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets a url used for previewing a smaller version.' }),
        t.Null(),
      ]),
    ),
    Height: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the height.',
        }),
        t.Null(),
      ]),
    ),
    Width: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the width.',
        }),
        t.Null(),
      ]),
    ),
    CommunityRating: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Gets or sets the community rating.' }),
        t.Null(),
      ]),
    ),
    VoteCount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the vote count.',
        }),
        t.Null(),
      ]),
    ),
    Language: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the language.' }), t.Null()]),
    ),
    Type: t.Optional(ImageTypeSchema),
    RatingType: t.Optional(RatingTypeSchema),
  },
  { additionalProperties: false, description: 'Class RemoteImageInfo.' },
)

export const RemoteImageResultSchema = t.Object(
  {
    Images: t.Optional(
      t.Union([
        t.Array(RemoteImageInfoSchema, { description: 'Gets or sets the images.' }),
        t.Null(),
      ]),
    ),
    TotalRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the total record count.',
      }),
    ),
    Providers: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Gets or sets the providers.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Class RemoteImageResult.' },
)

export const RemoteLyricInfoDtoSchema = t.Object(
  {
    Id: t.String({ description: 'Gets or sets the id for the lyric.' }),
    ProviderName: t.String({ description: 'Gets the provider name.' }),
    Lyrics: LyricDtoSchema,
  },
  { additionalProperties: false, description: 'The remote lyric info dto.' },
)

export const RemoteSearchResultSchema = t.Recursive((Self) =>
  t.Object(
    {
      Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
      ProviderIds: t.Optional(
        t.Record(t.String(), t.String(), { description: 'Gets or sets the provider ids.' }),
      ),
      ProductionYear: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Gets or sets the year.',
          }),
          t.Null(),
        ]),
      ),
      IndexNumber: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      IndexNumberEnd: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      ParentIndexNumber: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
      ImageUrl: t.Optional(t.Union([t.String(), t.Null()])),
      SearchProviderName: t.Optional(t.Union([t.String(), t.Null()])),
      Overview: t.Optional(t.Union([t.String(), t.Null()])),
      AlbumArtist: t.Optional(t.Union([Self, t.Null()])),
      Artists: t.Optional(t.Array(Self)),
    },
    { additionalProperties: false },
  ),
)

export const RemoteSubtitleInfoSchema = t.Object(
  {
    ThreeLetterISOLanguageName: t.Optional(t.Union([t.String(), t.Null()])),
    Id: t.Optional(t.Union([t.String(), t.Null()])),
    ProviderName: t.Optional(t.Union([t.String(), t.Null()])),
    Name: t.Optional(t.Union([t.String(), t.Null()])),
    Format: t.Optional(t.Union([t.String(), t.Null()])),
    Author: t.Optional(t.Union([t.String(), t.Null()])),
    Comment: t.Optional(t.Union([t.String(), t.Null()])),
    DateCreated: t.Optional(t.Union([t.Date(), t.Null()])),
    CommunityRating: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
    FrameRate: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
    DownloadCount: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    IsHashMatch: t.Optional(t.Union([t.Boolean(), t.Null()])),
    AiTranslated: t.Optional(t.Union([t.Boolean(), t.Null()])),
    MachineTranslated: t.Optional(t.Union([t.Boolean(), t.Null()])),
    Forced: t.Optional(t.Union([t.Boolean(), t.Null()])),
    HearingImpaired: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RemoveFromPlaylistRequestDtoSchema = t.Object(
  {
    PlaylistItemIds: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'Gets or sets the playlist identifiers of the items. Ignored when clearing the playlist.',
      }),
    ),
    ClearPlaylist: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the entire playlist should be cleared.',
      }),
    ),
    ClearPlayingItem: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the playing item should be removed as well. Used only when clearing the playlist.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class RemoveFromPlaylistRequestDto.' },
)

export const RepositoryInfoSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    Url: t.Optional(t.Union([t.String({ description: 'Gets or sets the URL.' }), t.Null()])),
    Enabled: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether the repository is enabled.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class RepositoryInfo.' },
)

export const SearchHintSchema = t.Object(
  {
    ItemId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the item id.', deprecated: true }),
    ),
    Id: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the item id.' })),
    Name: t.Optional(t.String({ description: 'Gets or sets the name.' })),
    MatchedTerm: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the matched term.' }), t.Null()]),
    ),
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the index number.',
        }),
        t.Null(),
      ]),
    ),
    ProductionYear: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the production year.',
        }),
        t.Null(),
      ]),
    ),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the parent index number.',
        }),
        t.Null(),
      ]),
    ),
    PrimaryImageTag: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the image tag.' }), t.Null()]),
    ),
    ThumbImageTag: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the thumb image tag.' }), t.Null()]),
    ),
    ThumbImageItemId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the thumb image item identifier.' }),
        t.Null(),
      ]),
    ),
    BackdropImageTag: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the backdrop image tag.' }), t.Null()]),
    ),
    BackdropImageItemId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the backdrop image item identifier.' }),
        t.Null(),
      ]),
    ),
    Type: t.Optional(BaseItemKindSchema),
    IsFolder: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether this instance is folder.',
        }),
        t.Null(),
      ]),
    ),
    RunTimeTicks: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Gets or sets the run time ticks.',
        }),
        t.Null(),
      ]),
    ),
    MediaType: t.Optional(MediaTypeSchema),
    StartDate: t.Optional(
      t.Union([t.Date({ description: 'Gets or sets the start date.' }), t.Null()]),
    ),
    EndDate: t.Optional(t.Union([t.Date({ description: 'Gets or sets the end date.' }), t.Null()])),
    Series: t.Optional(t.Union([t.String({ description: 'Gets or sets the series.' }), t.Null()])),
    Status: t.Optional(t.Union([t.String({ description: 'Gets or sets the status.' }), t.Null()])),
    Album: t.Optional(t.Union([t.String({ description: 'Gets or sets the album.' }), t.Null()])),
    AlbumId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Gets or sets the album id.' }), t.Null()]),
    ),
    AlbumArtist: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the album artist.' }), t.Null()]),
    ),
    Artists: t.Optional(t.Array(t.String(), { description: 'Gets or sets the artists.' })),
    SongCount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the song count.',
        }),
        t.Null(),
      ]),
    ),
    EpisodeCount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the episode count.',
        }),
        t.Null(),
      ]),
    ),
    ChannelId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Gets or sets the channel identifier.' }),
        t.Null(),
      ]),
    ),
    ChannelName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the channel.' }), t.Null()]),
    ),
    PrimaryImageAspectRatio: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Gets or sets the primary image aspect ratio.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Class SearchHintResult.' },
)

export const SearchHintResultSchema = t.Object(
  {
    SearchHints: t.Optional(t.Array(SearchHintSchema, { description: 'Gets the search hints.' })),
    TotalRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets the total record count.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class SearchHintResult.' },
)

export const SeekRequestDtoSchema = t.Object(
  {
    PositionTicks: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the position ticks.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class SeekRequestDto.' },
)

export const SeriesInfoSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    OriginalTitle: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the original title.' }), t.Null()]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.Union([t.String(), t.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        t.Null(),
      ]),
    ),
    Year: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the year.',
        }),
        t.Null(),
      ]),
    ),
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    IsAutomated: t.Optional(t.Boolean()),
  },
  { additionalProperties: false, description: 'The lookup info for series.' },
)

export const SeriesInfoRemoteSearchQuerySchema = t.Object(
  {
    SearchInfo: t.Optional(t.Union([SeriesInfoSchema, t.Null()])),
    ItemId: t.Optional(t.String({ format: 'uuid' })),
    SearchProviderName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the provider name to search within if set.' }),
        t.Null(),
      ]),
    ),
    IncludeDisabledProviders: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SeriesStatusSchema = t.UnionEnum(['Continuing', 'Ended', 'Unreleased'], {
  description: 'The status of a series.',
  default: undefined,
})

export const SeriesTimerInfoDtoSchema = t.Object(
  {
    Id: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the Id of the recording.' }), t.Null()]),
    ),
    Type: t.Optional(t.Union([t.String(), t.Null()])),
    ServerId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the server identifier.' }), t.Null()]),
    ),
    ExternalId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the external identifier.' }), t.Null()]),
    ),
    ChannelId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the channel id of the recording.' }),
    ),
    ExternalChannelId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the external channel identifier.' }),
        t.Null(),
      ]),
    ),
    ChannelName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the channel name of the recording.' }),
        t.Null(),
      ]),
    ),
    ChannelPrimaryImageTag: t.Optional(t.Union([t.String(), t.Null()])),
    ProgramId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the program identifier.' }), t.Null()]),
    ),
    ExternalProgramId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the external program identifier.' }),
        t.Null(),
      ]),
    ),
    Name: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the recording.' }), t.Null()]),
    ),
    Overview: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the description of the recording.' }),
        t.Null(),
      ]),
    ),
    StartDate: t.Optional(
      t.Date({ description: 'Gets or sets the start date of the recording, in UTC.' }),
    ),
    EndDate: t.Optional(
      t.Date({ description: 'Gets or sets the end date of the recording, in UTC.' }),
    ),
    ServiceName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the service.' }), t.Null()]),
    ),
    Priority: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the priority.',
      }),
    ),
    PrePaddingSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the pre padding seconds.',
      }),
    ),
    PostPaddingSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the post padding seconds.',
      }),
    ),
    IsPrePaddingRequired: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether this instance is pre padding required.',
      }),
    ),
    ParentBackdropItemId: t.Optional(
      t.Union([
        t.String({
          description:
            'Gets or sets the Id of the Parent that has a backdrop if the item does not have one.',
        }),
        t.Null(),
      ]),
    ),
    ParentBackdropImageTags: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Gets or sets the parent backdrop image tags.' }),
        t.Null(),
      ]),
    ),
    IsPostPaddingRequired: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether this instance is post padding required.',
      }),
    ),
    KeepUntil: t.Optional(KeepUntilSchema),
    RecordAnyTime: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether [record any time].' }),
    ),
    SkipEpisodesInLibrary: t.Optional(t.Boolean()),
    RecordAnyChannel: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether [record any channel].' }),
    ),
    KeepUpTo: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    RecordNewOnly: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether [record new only].' }),
    ),
    Days: t.Optional(
      t.Union([t.Array(DayOfWeekSchema, { description: 'Gets or sets the days.' }), t.Null()]),
    ),
    DayPattern: t.Optional(t.Union([DayPatternSchema, t.Null()])),
    ImageTags: t.Optional(
      t.Union([
        t.Record(t.String(), t.Union([t.String(), t.Null()]), {
          description: 'Gets or sets the image tags.',
        }),
        t.Null(),
      ]),
    ),
    ParentThumbItemId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the parent thumb item id.' }), t.Null()]),
    ),
    ParentThumbImageTag: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the parent thumb image tag.' }), t.Null()]),
    ),
    ParentPrimaryImageItemId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Gets or sets the parent primary image item identifier.',
        }),
        t.Null(),
      ]),
    ),
    ParentPrimaryImageTag: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the parent primary image tag.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Class SeriesTimerInfoDto.' },
)

export const SeriesTimerInfoDtoQueryResultSchema = t.Object(
  {
    Items: t.Optional(
      t.Array(SeriesTimerInfoDtoSchema, { description: 'Gets or sets the items.' }),
    ),
    TotalRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the total number of records available.',
      }),
    ),
    StartIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the index of the first record in Items.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Query result container.' },
)

export const TrickplayScanBehaviorSchema = t.UnionEnum(['Blocking', 'NonBlocking'], {
  description: 'Enum TrickplayScanBehavior.',
  default: undefined,
})

export const TrickplayOptionsSchema = t.Object(
  {
    EnableHwAcceleration: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether or not to use HW acceleration.',
      }),
    ),
    EnableHwEncoding: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether or not to use HW accelerated MJPEG encoding.',
      }),
    ),
    EnableKeyFrameOnlyExtraction: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether to only extract key frames.\nSignificantly faster, but is not compatible with all decoders and/or video files.',
      }),
    ),
    ScanBehavior: t.Optional(TrickplayScanBehaviorSchema),
    ProcessPriority: t.Optional(ProcessPriorityClassSchema),
    Interval: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the interval, in ms, between each new trickplay image.',
      }),
    ),
    WidthResolutions: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Gets or sets the target width resolutions, in px, to generates preview images for.',
      }),
    ),
    TileWidth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets number of tile images to allow in X dimension.',
      }),
    ),
    TileHeight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets number of tile images to allow in Y dimension.',
      }),
    ),
    Qscale: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the ffmpeg output quality level.',
      }),
    ),
    JpegQuality: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the jpeg quality to use for image tiles.',
      }),
    ),
    ProcessThreads: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the number of threads to be used by ffmpeg.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class TrickplayOptions.' },
)

export const ServerConfigurationSchema = t.Object(
  {
    LogFileRetentionDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the number of days we should retain log files.',
      }),
    ),
    IsStartupWizardCompleted: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is first run.',
      }),
    ),
    CachePath: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the cache path.' }), t.Null()]),
    ),
    PreviousVersion: t.Optional(
      t.Union([
        t.String({
          description: 'Gets or sets the last known version that was ran using the configuration.',
        }),
        t.Null(),
      ]),
    ),
    PreviousVersionStr: t.Optional(
      t.Union([
        t.String({
          description:
            "Gets or sets the stringified PreviousVersion to be stored/loaded,\nbecause System.Version itself isn't xml-serializable.",
        }),
        t.Null(),
      ]),
    ),
    EnableMetrics: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether to enable prometheus metrics exporting.',
      }),
    ),
    EnableNormalizedItemByNameIds: t.Optional(t.Boolean()),
    IsPortAuthorized: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance is port authorized.',
      }),
    ),
    QuickConnectAvailable: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether quick connect is available for use on this server.',
      }),
    ),
    EnableCaseSensitiveItemIds: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether [enable case-sensitive item ids].',
      }),
    ),
    DisableLiveTvChannelUserDataName: t.Optional(t.Boolean()),
    MetadataPath: t.Optional(t.String({ description: 'Gets or sets the metadata path.' })),
    PreferredMetadataLanguage: t.Optional(
      t.String({ description: 'Gets or sets the preferred metadata language.' }),
    ),
    MetadataCountryCode: t.Optional(
      t.String({ description: 'Gets or sets the metadata country code.' }),
    ),
    SortReplaceCharacters: t.Optional(
      t.Array(t.String(), {
        description:
          "Gets or sets characters to be replaced with a ' ' in strings to create a sort name.",
      }),
    ),
    SortRemoveCharacters: t.Optional(
      t.Array(t.String(), {
        description: 'Gets or sets characters to be removed from strings to create a sort name.',
      }),
    ),
    SortRemoveWords: t.Optional(
      t.Array(t.String(), {
        description: 'Gets or sets words to be removed from strings to create a sort name.',
      }),
    ),
    MinResumePct: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Gets or sets the minimum percentage of an item that must be played in order for playstate to be updated.',
      }),
    ),
    MaxResumePct: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Gets or sets the maximum percentage of an item that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
      }),
    ),
    MinResumeDurationSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Gets or sets the minimum duration that an item must have in order to be eligible for playstate updates..',
      }),
    ),
    MinAudiobookResume: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Gets or sets the minimum minutes of a book that must be played in order for playstate to be updated.',
      }),
    ),
    MaxAudiobookResume: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Gets or sets the remaining minutes of a book that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
      }),
    ),
    InactiveSessionThreshold: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Gets or sets the threshold in minutes after a inactive session gets closed automatically.\nIf set to 0 the check for inactive sessions gets disabled.',
      }),
    ),
    LibraryMonitorDelay: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Gets or sets the delay in seconds that we will wait after a file system change to try and discover what has been added/removed\nSome delay is necessary with some items because their creation is not atomic.  It involves the creation of several\ndifferent directories and files.',
      }),
    ),
    LibraryUpdateDuration: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Gets or sets the duration in seconds that we will wait after a library updated event before executing the library changed notification.',
      }),
    ),
    CacheSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the maximum amount of items to cache.',
      }),
    ),
    ImageSavingConvention: t.Optional(ImageSavingConventionSchema),
    MetadataOptions: t.Optional(t.Array(MetadataOptionsSchema)),
    SkipDeserializationForBasicTypes: t.Optional(t.Boolean()),
    ServerName: t.Optional(t.String()),
    UICulture: t.Optional(t.String()),
    SaveMetadataHidden: t.Optional(t.Boolean()),
    ContentTypes: t.Optional(t.Array(NameValuePairSchema)),
    RemoteClientBitrateLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    EnableFolderView: t.Optional(t.Boolean()),
    EnableGroupingMoviesIntoCollections: t.Optional(t.Boolean()),
    EnableGroupingShowsIntoCollections: t.Optional(t.Boolean()),
    DisplaySpecialsWithinSeasons: t.Optional(t.Boolean()),
    CodecsUsed: t.Optional(t.Array(t.String())),
    PluginRepositories: t.Optional(t.Array(RepositoryInfoSchema)),
    EnableExternalContentInSuggestions: t.Optional(t.Boolean()),
    ImageExtractionTimeoutMs: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PathSubstitutions: t.Optional(t.Array(PathSubstitutionSchema)),
    EnableSlowResponseWarning: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether slow server responses should be logged as a warning.',
      }),
    ),
    SlowResponseThresholdMs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Gets or sets the threshold for the slow response time warning in ms.',
      }),
    ),
    CorsHosts: t.Optional(t.Array(t.String(), { description: 'Gets or sets the cors hosts.' })),
    ActivityLogRetentionDays: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the number of days we should retain activity logs.',
        }),
        t.Null(),
      ]),
    ),
    LibraryScanFanoutConcurrency: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the how the library scan fans out.',
      }),
    ),
    LibraryMetadataRefreshConcurrency: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the how many metadata refreshes can run concurrently.',
      }),
    ),
    AllowClientLogUpload: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether clients should be allowed to upload logs.',
      }),
    ),
    DummyChapterDuration: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Gets or sets the dummy chapter duration in seconds, use 0 (zero) or less to disable generation altogether.',
      }),
    ),
    ChapterImageResolution: t.Optional(ImageResolutionSchema),
    ParallelImageEncodingLimit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the limit for parallel image encoding.',
      }),
    ),
    CastReceiverApplications: t.Optional(
      t.Array(CastReceiverApplicationSchema, {
        description: 'Gets or sets the list of cast receiver applications.',
      }),
    ),
    TrickplayOptions: t.Optional(TrickplayOptionsSchema),
    EnableLegacyAuthorization: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether old authorization methods are allowed.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Represents the server configuration.' },
)

export const ServerDiscoveryInfoSchema = t.Object(
  {
    Address: t.Optional(t.String({ description: 'Gets the address.' })),
    Id: t.Optional(t.String({ description: 'Gets the server identifier.' })),
    Name: t.Optional(t.String({ description: 'Gets the name.' })),
    EndpointAddress: t.Optional(
      t.Union([t.String({ description: 'Gets the endpoint address.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'The server discovery info model.' },
)

export const SetChannelMappingDtoSchema = t.Object(
  {
    ProviderId: t.String({ minLength: 1, description: 'Gets or sets the provider id.' }),
    TunerChannelId: t.String({ minLength: 1, description: 'Gets or sets the tuner channel id.' }),
    ProviderChannelId: t.String({
      minLength: 1,
      description: 'Gets or sets the provider channel id.',
    }),
  },
  { additionalProperties: false, description: 'Set channel mapping dto.' },
)

export const SetPlaylistItemRequestDtoSchema = t.Object(
  {
    PlaylistItemId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Gets or sets the playlist identifier of the playing item.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Class SetPlaylistItemRequestDto.' },
)

export const SetRepeatModeRequestDtoSchema = t.Object(
  { Mode: t.Optional(GroupRepeatModeSchema) },
  { additionalProperties: false, description: 'Class SetRepeatModeRequestDto.' },
)

export const SetShuffleModeRequestDtoSchema = t.Object(
  { Mode: t.Optional(GroupShuffleModeSchema) },
  { additionalProperties: false, description: 'Class SetShuffleModeRequestDto.' },
)

export const SpecialViewOptionDtoSchema = t.Object(
  {
    Name: t.Optional(
      t.Union([t.String({ description: 'Gets or sets view option name.' }), t.Null()]),
    ),
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets view option id.' }), t.Null()])),
  },
  { additionalProperties: false, description: 'Special view option dto.' },
)

export const StartupConfigurationDtoSchema = t.Object(
  {
    ServerName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the server name.' }), t.Null()]),
    ),
    UICulture: t.Optional(
      t.Union([t.String({ description: 'Gets or sets UI language culture.' }), t.Null()]),
    ),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    PreferredMetadataLanguage: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the preferred language for the metadata.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'The startup configuration DTO.' },
)

export const StartupRemoteAccessDtoSchema = t.Object(
  {
    EnableRemoteAccess: t.Boolean({
      description: 'Gets or sets a value indicating whether enable remote access.',
    }),
  },
  { additionalProperties: false, description: 'Startup remote access dto.' },
)

export const StartupUserDtoSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the username.' }), t.Null()])),
    Password: t.Optional(
      t.Union([t.String({ description: "Gets or sets the user's password." }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'The startup user DTO.' },
)

export const SystemInfoSchema = t.Object(
  {
    LocalAddress: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the local address.' }), t.Null()]),
    ),
    ServerName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the server.' }), t.Null()]),
    ),
    Version: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the server version.' }), t.Null()]),
    ),
    ProductName: t.Optional(
      t.Union([
        t.String({
          description: 'Gets or sets the product name. This is the AssemblyProduct name.',
        }),
        t.Null(),
      ]),
    ),
    OperatingSystem: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the operating system.', deprecated: true }),
        t.Null(),
      ]),
    ),
    Id: t.Optional(t.Union([t.String({ description: 'Gets or sets the id.' }), t.Null()])),
    StartupWizardCompleted: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether the startup wizard is completed.',
        }),
        t.Null(),
      ]),
    ),
    OperatingSystemDisplayName: t.Optional(
      t.Union([
        t.String({
          description: 'Gets or sets the display name of the operating system.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    PackageName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the package name.' }), t.Null()]),
    ),
    HasPendingRestart: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance has pending restart.',
      }),
    ),
    IsShuttingDown: t.Optional(t.Boolean()),
    SupportsLibraryMonitor: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether [supports library monitor].',
      }),
    ),
    WebSocketPortNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the web socket port number.',
      }),
    ),
    CompletedInstallations: t.Optional(
      t.Union([
        t.Array(InstallationInfoSchema, {
          description: 'Gets or sets the completed installations.',
        }),
        t.Null(),
      ]),
    ),
    CanSelfRestart: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance can self restart.',
        default: true,
        deprecated: true,
      }),
    ),
    CanLaunchWebBrowser: t.Optional(t.Boolean({ default: false, deprecated: true })),
    ProgramDataPath: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the program data path.', deprecated: true }),
        t.Null(),
      ]),
    ),
    WebPath: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the web UI resources path.', deprecated: true }),
        t.Null(),
      ]),
    ),
    ItemsByNamePath: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the items by name path.', deprecated: true }),
        t.Null(),
      ]),
    ),
    CachePath: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the cache path.', deprecated: true }),
        t.Null(),
      ]),
    ),
    LogPath: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the log path.', deprecated: true }),
        t.Null(),
      ]),
    ),
    InternalMetadataPath: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the internal metadata path.', deprecated: true }),
        t.Null(),
      ]),
    ),
    TranscodingTempPath: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the transcode path.', deprecated: true }),
        t.Null(),
      ]),
    ),
    CastReceiverApplications: t.Optional(
      t.Union([
        t.Array(CastReceiverApplicationSchema, {
          description: 'Gets or sets the list of cast receiver applications.',
        }),
        t.Null(),
      ]),
    ),
    HasUpdateAvailable: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether this instance has update available.',
        default: false,
        deprecated: true,
      }),
    ),
    EncoderLocation: t.Optional(
      t.Union([t.String({ default: 'System', deprecated: true }), t.Null()]),
    ),
    SystemArchitecture: t.Optional(
      t.Union([t.String({ default: 'X64', deprecated: true }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Class SystemInfo.' },
)

export const SystemStorageDtoSchema = t.Object(
  {
    ProgramDataFolder: FolderStorageDtoSchema,
    WebFolder: FolderStorageDtoSchema,
    ImageCacheFolder: FolderStorageDtoSchema,
    CacheFolder: FolderStorageDtoSchema,
    LogFolder: FolderStorageDtoSchema,
    InternalMetadataFolder: FolderStorageDtoSchema,
    TranscodingTempFolder: FolderStorageDtoSchema,
    Libraries: t.Array(LibraryStorageDtoSchema, {
      description: 'Gets or sets the storage informations of all libraries.',
    }),
  },
  { additionalProperties: false, description: 'Contains informations about the systems storage.' },
)

export const TimerInfoDtoSchema = t.Object(
  {
    Id: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the Id of the recording.' }), t.Null()]),
    ),
    Type: t.Optional(t.Union([t.String(), t.Null()])),
    ServerId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the server identifier.' }), t.Null()]),
    ),
    ExternalId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the external identifier.' }), t.Null()]),
    ),
    ChannelId: t.Optional(
      t.String({ format: 'uuid', description: 'Gets or sets the channel id of the recording.' }),
    ),
    ExternalChannelId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the external channel identifier.' }),
        t.Null(),
      ]),
    ),
    ChannelName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the channel name of the recording.' }),
        t.Null(),
      ]),
    ),
    ChannelPrimaryImageTag: t.Optional(t.Union([t.String(), t.Null()])),
    ProgramId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the program identifier.' }), t.Null()]),
    ),
    ExternalProgramId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the external program identifier.' }),
        t.Null(),
      ]),
    ),
    Name: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the recording.' }), t.Null()]),
    ),
    Overview: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the description of the recording.' }),
        t.Null(),
      ]),
    ),
    StartDate: t.Optional(
      t.Date({ description: 'Gets or sets the start date of the recording, in UTC.' }),
    ),
    EndDate: t.Optional(
      t.Date({ description: 'Gets or sets the end date of the recording, in UTC.' }),
    ),
    ServiceName: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the service.' }), t.Null()]),
    ),
    Priority: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the priority.',
      }),
    ),
    PrePaddingSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the pre padding seconds.',
      }),
    ),
    PostPaddingSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the post padding seconds.',
      }),
    ),
    IsPrePaddingRequired: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether this instance is pre padding required.',
      }),
    ),
    ParentBackdropItemId: t.Optional(
      t.Union([
        t.String({
          description:
            'Gets or sets the Id of the Parent that has a backdrop if the item does not have one.',
        }),
        t.Null(),
      ]),
    ),
    ParentBackdropImageTags: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Gets or sets the parent backdrop image tags.' }),
        t.Null(),
      ]),
    ),
    IsPostPaddingRequired: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether this instance is post padding required.',
      }),
    ),
    KeepUntil: t.Optional(KeepUntilSchema),
    Status: t.Optional(RecordingStatusSchema),
    SeriesTimerId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the series timer identifier.' }), t.Null()]),
    ),
    ExternalSeriesTimerId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the external series timer identifier.' }),
        t.Null(),
      ]),
    ),
    RunTimeTicks: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Gets or sets the run time ticks.',
        }),
        t.Null(),
      ]),
    ),
    ProgramInfo: t.Optional(t.Union([BaseItemDtoSchema, t.Null()])),
  },
  { additionalProperties: false },
)

export const TimerInfoDtoQueryResultSchema = t.Object(
  {
    Items: t.Optional(t.Array(TimerInfoDtoSchema, { description: 'Gets or sets the items.' })),
    TotalRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the total number of records available.',
      }),
    ),
    StartIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the index of the first record in Items.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Query result container.' },
)

export const TrailerInfoSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    OriginalTitle: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the original title.' }), t.Null()]),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    MetadataLanguage: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata language.' }), t.Null()]),
    ),
    MetadataCountryCode: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the metadata country code.' }), t.Null()]),
    ),
    ProviderIds: t.Optional(
      t.Union([
        t.Record(t.String(), t.Union([t.String(), t.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        t.Null(),
      ]),
    ),
    Year: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the year.',
        }),
        t.Null(),
      ]),
    ),
    IndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    ParentIndexNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    PremiereDate: t.Optional(t.Union([t.Date(), t.Null()])),
    IsAutomated: t.Optional(t.Boolean()),
  },
  { additionalProperties: false, description: 'The lookup info for trailers.' },
)

export const TrailerInfoRemoteSearchQuerySchema = t.Object(
  {
    SearchInfo: t.Optional(t.Union([TrailerInfoSchema, t.Null()])),
    ItemId: t.Optional(t.String({ format: 'uuid' })),
    SearchProviderName: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the provider name to search within if set.' }),
        t.Null(),
      ]),
    ),
    IncludeDisabledProviders: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateLibraryOptionsDtoSchema = t.Object(
  {
    Id: t.Optional(t.String({ format: 'uuid', description: 'Gets or sets the library item id.' })),
    LibraryOptions: t.Optional(t.Union([LibraryOptionsSchema, t.Null()])),
  },
  { additionalProperties: false, description: 'Update library options dto.' },
)

export const UpdateMediaPathRequestDtoSchema = t.Object(
  {
    Name: t.String({ minLength: 1, description: 'Gets or sets the library name.' }),
    PathInfo: MediaPathInfoSchema,
  },
  { additionalProperties: false, description: 'Update library options dto.' },
)

export const UpdatePlaylistDtoSchema = t.Object(
  {
    Name: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the name of the new playlist.' }), t.Null()]),
    ),
    Ids: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description: 'Gets or sets item ids of the playlist.',
        }),
        t.Null(),
      ]),
    ),
    Users: t.Optional(
      t.Union([
        t.Array(PlaylistUserPermissionsSchema, { description: 'Gets or sets the playlist users.' }),
        t.Null(),
      ]),
    ),
    IsPublic: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether the playlist is public.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Update existing playlist dto. Fields set to `null` will not be updated and keep their current values.',
  },
)

export const UpdatePlaylistUserDtoSchema = t.Object(
  {
    CanEdit: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether the user can edit the playlist.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Update existing playlist user dto. Fields set to `null` will not be updated and keep their current values.',
  },
)

export const UpdateUserItemDataDtoSchema = t.Object(
  {
    Rating: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'Gets or sets the rating.' }), t.Null()]),
    ),
    PlayedPercentage: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Gets or sets the played percentage.' }),
        t.Null(),
      ]),
    ),
    UnplayedItemCount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the unplayed item count.',
        }),
        t.Null(),
      ]),
    ),
    PlaybackPositionTicks: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Gets or sets the playback position ticks.',
        }),
        t.Null(),
      ]),
    ),
    PlayCount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the play count.',
        }),
        t.Null(),
      ]),
    ),
    IsFavorite: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Gets or sets a value indicating whether this instance is favorite.',
        }),
        t.Null(),
      ]),
    ),
    Likes: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UpdateUserItemDataDto is likes.',
        }),
        t.Null(),
      ]),
    ),
    LastPlayedDate: t.Optional(
      t.Union([t.Date({ description: 'Gets or sets the last played date.' }), t.Null()]),
    ),
    Played: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is played.',
        }),
        t.Null(),
      ]),
    ),
    Key: t.Optional(t.Union([t.String({ description: 'Gets or sets the key.' }), t.Null()])),
    ItemId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the item identifier.' }), t.Null()]),
    ),
  },
  {
    additionalProperties: false,
    description: 'This is used by the api to get information about a item user data.',
  },
)

export const UpdateUserPasswordSchema = t.Object(
  {
    CurrentPassword: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the current sha1-hashed password.' }),
        t.Null(),
      ]),
    ),
    CurrentPw: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the current plain text password.' }),
        t.Null(),
      ]),
    ),
    NewPw: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the new plain text password.' }), t.Null()]),
    ),
    ResetPassword: t.Optional(
      t.Boolean({ description: 'Gets or sets a value indicating whether to reset the password.' }),
    ),
  },
  { additionalProperties: false, description: 'The update user password request body.' },
)

export const UploadSubtitleDtoSchema = t.Object(
  {
    Language: t.String({ minLength: 1, description: 'Gets or sets the subtitle language.' }),
    Format: t.String({ minLength: 1, description: 'Gets or sets the subtitle format.' }),
    IsForced: t.Boolean({
      description: 'Gets or sets a value indicating whether the subtitle is forced.',
    }),
    IsHearingImpaired: t.Boolean({
      description: 'Gets or sets a value indicating whether the subtitle is for hearing impaired.',
    }),
    Data: t.String({ minLength: 1, description: 'Gets or sets the subtitle data.' }),
  },
  { additionalProperties: false, description: 'Upload subtitles dto.' },
)

export const UtcTimeResponseSchema = t.Object(
  {
    RequestReceptionTime: t.Optional(
      t.Date({ description: 'Gets the UTC time when request has been received.' }),
    ),
    ResponseTransmissionTime: t.Optional(
      t.Date({ description: 'Gets the UTC time when response has been sent.' }),
    ),
  },
  { additionalProperties: false, description: 'Class UtcTimeResponse.' },
)

export const ValidatePathDtoSchema = t.Object(
  {
    ValidateWritable: t.Optional(
      t.Boolean({
        description: 'Gets or sets a value indicating whether validate if path is writable.',
      }),
    ),
    Path: t.Optional(t.Union([t.String({ description: 'Gets or sets the path.' }), t.Null()])),
    IsFile: t.Optional(
      t.Union([t.Boolean({ description: 'Gets or sets is path file.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Validate path object.' },
)

export const VirtualFolderInfoSchema = t.Object(
  {
    Name: t.Optional(t.Union([t.String({ description: 'Gets or sets the name.' }), t.Null()])),
    Locations: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Gets or sets the locations.' }), t.Null()]),
    ),
    CollectionType: t.Optional(t.Union([CollectionTypeOptionsSchema, t.Null()])),
    LibraryOptions: t.Optional(t.Union([LibraryOptionsSchema, t.Null()])),
    ItemId: t.Optional(
      t.Union([t.String({ description: 'Gets or sets the item identifier.' }), t.Null()]),
    ),
    PrimaryImageItemId: t.Optional(
      t.Union([
        t.String({ description: 'Gets or sets the primary image item identifier.' }),
        t.Null(),
      ]),
    ),
    RefreshProgress: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    RefreshStatus: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    additionalProperties: false,
    description: "Used to hold information about a user's list of configured virtual folders.",
  },
)

export const WebSocketMessageSchema = t.Union(
  [InboundWebSocketMessageSchema, OutboundWebSocketMessageSchema],
  { description: 'Represents the possible websocket types' },
)

export const XbmcMetadataOptionsSchema = t.Object(
  {
    UserId: t.Optional(t.Union([t.String(), t.Null()])),
    ReleaseDateFormat: t.Optional(t.String()),
    SaveImagePathsInNfo: t.Optional(t.Boolean()),
    EnablePathSubstitution: t.Optional(t.Boolean()),
    EnableExtraThumbsDuplication: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)
