import { Type, type Static } from 'typebox'

export const DynamicDayOfWeekSchema = Type.Union(
  [
    Type.Literal('Sunday'),
    Type.Literal('Monday'),
    Type.Literal('Tuesday'),
    Type.Literal('Wednesday'),
    Type.Literal('Thursday'),
    Type.Literal('Friday'),
    Type.Literal('Saturday'),
    Type.Literal('Everyday'),
    Type.Literal('Weekday'),
    Type.Literal('Weekend'),
  ],
  {
    ref: 'DynamicDayOfWeek',
    description: 'An enum that represents a day of the week, weekdays, weekends, or all days.',
  },
)

export type DynamicDayOfWeek = Static<typeof DynamicDayOfWeekSchema>

export const AccessScheduleSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Integer({ description: 'Gets the id of this instance.', readOnly: true }),
    ),
    UserId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the id of the associated user.' }),
    ),
    DayOfWeek: Type.Optional(DynamicDayOfWeekSchema),
    StartHour: Type.Optional(Type.Number({ description: 'Gets or sets the start hour.' })),
    EndHour: Type.Optional(Type.Number({ description: 'Gets or sets the end hour.' })),
  },
  {
    ref: 'AccessSchedule',
    additionalProperties: false,
    description: "An entity representing a user's access schedule.",
  },
)

export type AccessSchedule = Static<typeof AccessScheduleSchema>

export const LogLevelSchema = Type.Union(
  [
    Type.Literal('Trace'),
    Type.Literal('Debug'),
    Type.Literal('Information'),
    Type.Literal('Warning'),
    Type.Literal('Error'),
    Type.Literal('Critical'),
    Type.Literal('None'),
  ],
  { ref: 'LogLevel' },
)

export type LogLevel = Static<typeof LogLevelSchema>

export const ActivityLogEntrySchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Gets or sets the identifier.' })),
    Name: Type.Optional(Type.String({ description: 'Gets or sets the name.' })),
    Overview: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the overview.' }), Type.Null()]),
    ),
    ShortOverview: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the short overview.' }), Type.Null()]),
    ),
    Type: Type.Optional(Type.String({ description: 'Gets or sets the type.' })),
    ItemId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the item identifier.' }), Type.Null()]),
    ),
    Date: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the date.' }),
    ),
    UserId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the user identifier.' }),
    ),
    UserPrimaryImageTag: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the user primary image tag.', deprecated: true }),
        Type.Null(),
      ]),
    ),
    Severity: Type.Optional(LogLevelSchema),
  },
  { ref: 'ActivityLogEntry', additionalProperties: false, description: 'An activity log entry.' },
)

export type ActivityLogEntry = Static<typeof ActivityLogEntrySchema>

export const SessionMessageTypeSchema = Type.Union(
  [
    Type.Literal('ForceKeepAlive'),
    Type.Literal('GeneralCommand'),
    Type.Literal('UserDataChanged'),
    Type.Literal('Sessions'),
    Type.Literal('Play'),
    Type.Literal('SyncPlayCommand'),
    Type.Literal('SyncPlayGroupUpdate'),
    Type.Literal('Playstate'),
    Type.Literal('RestartRequired'),
    Type.Literal('ServerShuttingDown'),
    Type.Literal('ServerRestarting'),
    Type.Literal('LibraryChanged'),
    Type.Literal('UserDeleted'),
    Type.Literal('UserUpdated'),
    Type.Literal('SeriesTimerCreated'),
    Type.Literal('TimerCreated'),
    Type.Literal('SeriesTimerCancelled'),
    Type.Literal('TimerCancelled'),
    Type.Literal('RefreshProgress'),
    Type.Literal('ScheduledTaskEnded'),
    Type.Literal('PackageInstallationCancelled'),
    Type.Literal('PackageInstallationFailed'),
    Type.Literal('PackageInstallationCompleted'),
    Type.Literal('PackageInstalling'),
    Type.Literal('PackageUninstalled'),
    Type.Literal('ActivityLogEntry'),
    Type.Literal('ScheduledTasksInfo'),
    Type.Literal('ActivityLogEntryStart'),
    Type.Literal('ActivityLogEntryStop'),
    Type.Literal('SessionsStart'),
    Type.Literal('SessionsStop'),
    Type.Literal('ScheduledTasksInfoStart'),
    Type.Literal('ScheduledTasksInfoStop'),
    Type.Literal('KeepAlive'),
  ],
  {
    ref: 'SessionMessageType',
    description: 'The different kinds of messages that are used in the WebSocket api.',
  },
)

export type SessionMessageType = Static<typeof SessionMessageTypeSchema>

export const ActivityLogEntryMessageSchema = Type.Object(
  {
    Data: Type.Optional(
      Type.Union([
        Type.Array(ActivityLogEntrySchema, { description: 'Gets or sets the data.' }),
        Type.Null(),
      ]),
    ),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'ActivityLogEntry',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ActivityLogEntryMessage',
    additionalProperties: false,
    description: 'Activity log created message.',
  },
)

export type ActivityLogEntryMessage = Static<typeof ActivityLogEntryMessageSchema>

export const ActivityLogEntryQueryResultSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Array(ActivityLogEntrySchema, { description: 'Gets or sets the items.' }),
    ),
    TotalRecordCount: Type.Optional(
      Type.Integer({ description: 'Gets or sets the total number of records available.' }),
    ),
    StartIndex: Type.Optional(
      Type.Integer({ description: 'Gets or sets the index of the first record in Items.' }),
    ),
  },
  {
    ref: 'ActivityLogEntryQueryResult',
    additionalProperties: false,
    description: 'Query result container.',
  },
)

export type ActivityLogEntryQueryResult = Static<typeof ActivityLogEntryQueryResultSchema>

export const ActivityLogEntryStartMessageSchema = Type.Object(
  {
    Data: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the data.' }), Type.Null()]),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'ActivityLogEntryStart',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ActivityLogEntryStartMessage',
    additionalProperties: false,
    description:
      'Activity log entry start message.\nData is the timing data encoded as "$initialDelay,$interval" in ms.',
  },
)

export type ActivityLogEntryStartMessage = Static<typeof ActivityLogEntryStartMessageSchema>

export const ActivityLogEntryStopMessageSchema = Type.Object(
  {
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'ActivityLogEntryStop',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ActivityLogEntryStopMessage',
    additionalProperties: false,
    description: 'Activity log entry stop message.',
  },
)

export type ActivityLogEntryStopMessage = Static<typeof ActivityLogEntryStopMessageSchema>

export const ActivityLogSortBySchema = Type.Union(
  [
    Type.Literal('Name'),
    Type.Literal('Overiew'),
    Type.Literal('ShortOverview'),
    Type.Literal('Type'),
    Type.Literal('DateCreated'),
    Type.Literal('Username'),
    Type.Literal('LogSeverity'),
  ],
  { ref: 'ActivityLogSortBy', description: 'Activity log sorting options.' },
)

export type ActivityLogSortBy = Static<typeof ActivityLogSortBySchema>

export const MediaPathInfoSchema = Type.Object(
  { Path: Type.Optional(Type.String()) },
  { ref: 'MediaPathInfo', additionalProperties: false },
)

export type MediaPathInfo = Static<typeof MediaPathInfoSchema>

export const EmbeddedSubtitleOptionsSchema = Type.Union(
  [
    Type.Literal('AllowAll'),
    Type.Literal('AllowText'),
    Type.Literal('AllowImage'),
    Type.Literal('AllowNone'),
  ],
  {
    ref: 'EmbeddedSubtitleOptions',
    description: 'An enum representing the options to disable embedded subs.',
  },
)

export type EmbeddedSubtitleOptions = Static<typeof EmbeddedSubtitleOptionsSchema>

export const ImageTypeSchema = Type.Union(
  [
    Type.Literal('Primary'),
    Type.Literal('Art'),
    Type.Literal('Backdrop'),
    Type.Literal('Banner'),
    Type.Literal('Logo'),
    Type.Literal('Thumb'),
    Type.Literal('Disc'),
    Type.Literal('Box'),
    Type.Literal('Screenshot'),
    Type.Literal('Menu'),
    Type.Literal('Chapter'),
    Type.Literal('BoxRear'),
    Type.Literal('Profile'),
  ],
  { ref: 'ImageType', description: 'Enum ImageType.' },
)

export type ImageType = Static<typeof ImageTypeSchema>

export const ImageOptionSchema = Type.Object(
  {
    Type: Type.Optional(ImageTypeSchema),
    Limit: Type.Optional(Type.Integer({ description: 'Gets or sets the limit.' })),
    MinWidth: Type.Optional(Type.Integer({ description: 'Gets or sets the minimum width.' })),
  },
  { ref: 'ImageOption', additionalProperties: false },
)

export type ImageOption = Static<typeof ImageOptionSchema>

export const TypeOptionsSchema = Type.Object(
  {
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    MetadataFetchers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    MetadataFetcherOrder: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    ImageFetchers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    ImageFetcherOrder: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    ImageOptions: Type.Optional(Type.Union([Type.Array(ImageOptionSchema), Type.Null()])),
    SimilarItemProviders: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    SimilarItemProviderOrder: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'TypeOptions', additionalProperties: false },
)

export type TypeOptions = Static<typeof TypeOptionsSchema>

export const LibraryOptionsSchema = Type.Object(
  {
    Enabled: Type.Optional(Type.Boolean()),
    EnablePhotos: Type.Optional(Type.Boolean()),
    EnableRealtimeMonitor: Type.Optional(Type.Boolean()),
    EnableLUFSScan: Type.Optional(Type.Boolean()),
    EnableChapterImageExtraction: Type.Optional(Type.Boolean()),
    ExtractChapterImagesDuringLibraryScan: Type.Optional(Type.Boolean()),
    EnableTrickplayImageExtraction: Type.Optional(Type.Boolean()),
    ExtractTrickplayImagesDuringLibraryScan: Type.Optional(Type.Boolean()),
    PathInfos: Type.Optional(Type.Array(MediaPathInfoSchema)),
    SaveLocalMetadata: Type.Optional(Type.Boolean()),
    EnableInternetProviders: Type.Optional(Type.Boolean({ deprecated: true })),
    EnableAutomaticSeriesGrouping: Type.Optional(Type.Boolean()),
    EnableEmbeddedTitles: Type.Optional(Type.Boolean()),
    EnableEmbeddedExtrasTitles: Type.Optional(Type.Boolean()),
    EnableEmbeddedEpisodeInfos: Type.Optional(Type.Boolean()),
    AutomaticRefreshIntervalDays: Type.Optional(Type.Integer()),
    PreferredMetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the preferred metadata language.' }),
        Type.Null(),
      ]),
    ),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    SeasonZeroDisplayName: Type.Optional(Type.String()),
    MetadataSavers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    DisabledLocalMetadataReaders: Type.Optional(Type.Array(Type.String())),
    LocalMetadataReaderOrder: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    DisabledSubtitleFetchers: Type.Optional(Type.Array(Type.String())),
    SubtitleFetcherOrder: Type.Optional(Type.Array(Type.String())),
    DisabledMediaSegmentProviders: Type.Optional(Type.Array(Type.String())),
    MediaSegmentProviderOrder: Type.Optional(Type.Array(Type.String())),
    SkipSubtitlesIfEmbeddedSubtitlesPresent: Type.Optional(Type.Boolean()),
    SkipSubtitlesIfAudioTrackMatches: Type.Optional(Type.Boolean()),
    SubtitleDownloadLanguages: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    RequirePerfectSubtitleMatch: Type.Optional(Type.Boolean()),
    SaveSubtitlesWithMedia: Type.Optional(Type.Boolean()),
    SaveLyricsWithMedia: Type.Optional(Type.Boolean({ default: false })),
    SaveTrickplayWithMedia: Type.Optional(Type.Boolean({ default: false })),
    DisabledLyricFetchers: Type.Optional(Type.Array(Type.String())),
    LyricFetcherOrder: Type.Optional(Type.Array(Type.String())),
    PreferNonstandardArtistsTag: Type.Optional(Type.Boolean({ default: false })),
    UseCustomTagDelimiters: Type.Optional(Type.Boolean({ default: false })),
    CustomTagDelimiters: Type.Optional(Type.Array(Type.String())),
    DelimiterWhitelist: Type.Optional(Type.Array(Type.String())),
    AutomaticallyAddToCollection: Type.Optional(Type.Boolean()),
    AllowEmbeddedSubtitles: Type.Optional(EmbeddedSubtitleOptionsSchema),
    TypeOptions: Type.Optional(Type.Array(TypeOptionsSchema)),
  },
  { ref: 'LibraryOptions', additionalProperties: false },
)

export type LibraryOptions = Static<typeof LibraryOptionsSchema>

export const AddVirtualFolderDtoSchema = Type.Object(
  { LibraryOptions: Type.Optional(Type.Union([LibraryOptionsSchema, Type.Null()])) },
  {
    ref: 'AddVirtualFolderDto',
    additionalProperties: false,
    description: 'Add virtual folder dto.',
  },
)

export type AddVirtualFolderDto = Static<typeof AddVirtualFolderDtoSchema>

export const SongInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    OriginalTitle: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the original title.' }), Type.Null()]),
    ),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
    AlbumArtists: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    Album: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Artists: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'SongInfo', additionalProperties: false },
)

export type SongInfo = Static<typeof SongInfoSchema>

export const AlbumInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    OriginalTitle: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the original title.' }), Type.Null()]),
    ),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
    AlbumArtists: Type.Optional(
      Type.Array(Type.String(), { description: 'Gets or sets the album artist.' }),
    ),
    ArtistProviderIds: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Gets or sets the artist provider ids.',
      }),
    ),
    SongInfos: Type.Optional(Type.Array(SongInfoSchema)),
  },
  { ref: 'AlbumInfo', additionalProperties: false },
)

export type AlbumInfo = Static<typeof AlbumInfoSchema>

export const AlbumInfoRemoteSearchQuerySchema = Type.Object(
  {
    SearchInfo: Type.Optional(Type.Union([AlbumInfoSchema, Type.Null()])),
    ItemId: Type.Optional(Type.String({ format: 'uuid' })),
    SearchProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the provider name to search within if set.' }),
        Type.Null(),
      ]),
    ),
    IncludeDisabledProviders: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  },
  { ref: 'AlbumInfoRemoteSearchQuery', additionalProperties: false },
)

export type AlbumInfoRemoteSearchQuery = Static<typeof AlbumInfoRemoteSearchQuerySchema>

export const ExtraTypeSchema = Type.Union(
  [
    Type.Literal('Unknown'),
    Type.Literal('Clip'),
    Type.Literal('Trailer'),
    Type.Literal('BehindTheScenes'),
    Type.Literal('DeletedScene'),
    Type.Literal('Interview'),
    Type.Literal('Scene'),
    Type.Literal('Sample'),
    Type.Literal('ThemeSong'),
    Type.Literal('ThemeVideo'),
    Type.Literal('Featurette'),
    Type.Literal('Short'),
  ],
  { ref: 'ExtraType' },
)

export type ExtraType = Static<typeof ExtraTypeSchema>

export const Video3DFormatSchema = Type.Union(
  [
    Type.Literal('HalfSideBySide'),
    Type.Literal('FullSideBySide'),
    Type.Literal('FullTopAndBottom'),
    Type.Literal('HalfTopAndBottom'),
    Type.Literal('MVC'),
  ],
  { ref: 'Video3DFormat' },
)

export type Video3DFormat = Static<typeof Video3DFormatSchema>

export const ExternalUrlSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    Url: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the type of the item.' }), Type.Null()]),
    ),
  },
  { ref: 'ExternalUrl', additionalProperties: false },
)

export type ExternalUrl = Static<typeof ExternalUrlSchema>

export const MediaProtocolSchema = Type.Union(
  [
    Type.Literal('File'),
    Type.Literal('Http'),
    Type.Literal('Rtmp'),
    Type.Literal('Rtsp'),
    Type.Literal('Udp'),
    Type.Literal('Rtp'),
    Type.Literal('Ftp'),
  ],
  { ref: 'MediaProtocol' },
)

export type MediaProtocol = Static<typeof MediaProtocolSchema>

export const MediaSourceTypeSchema = Type.Union(
  [Type.Literal('Default'), Type.Literal('Grouping'), Type.Literal('Placeholder')],
  { ref: 'MediaSourceType', description: 'The type of a media source.' },
)

export type MediaSourceType = Static<typeof MediaSourceTypeSchema>

export const VideoTypeSchema = Type.Union(
  [Type.Literal('VideoFile'), Type.Literal('Iso'), Type.Literal('Dvd'), Type.Literal('BluRay')],
  { ref: 'VideoType', description: 'Enum VideoType.' },
)

export type VideoType = Static<typeof VideoTypeSchema>

export const IsoTypeSchema = Type.Union([Type.Literal('Dvd'), Type.Literal('BluRay')], {
  ref: 'IsoType',
  description: 'Enum IsoType.',
})

export type IsoType = Static<typeof IsoTypeSchema>

export const VideoRangeSchema = Type.Union(
  [Type.Literal('Unknown'), Type.Literal('SDR'), Type.Literal('HDR')],
  { ref: 'VideoRange', description: 'An enum representing video ranges.' },
)

export type VideoRange = Static<typeof VideoRangeSchema>

export const VideoRangeTypeSchema = Type.Union(
  [
    Type.Literal('Unknown'),
    Type.Literal('SDR'),
    Type.Literal('HDR10'),
    Type.Literal('HLG'),
    Type.Literal('DOVI'),
    Type.Literal('DOVIWithHDR10'),
    Type.Literal('DOVIWithHLG'),
    Type.Literal('DOVIWithSDR'),
    Type.Literal('DOVIWithEL'),
    Type.Literal('DOVIWithHDR10Plus'),
    Type.Literal('DOVIWithELHDR10Plus'),
    Type.Literal('DOVIInvalid'),
    Type.Literal('HDR10Plus'),
  ],
  { ref: 'VideoRangeType', description: 'An enum representing types of video ranges.' },
)

export type VideoRangeType = Static<typeof VideoRangeTypeSchema>

export const AudioSpatialFormatSchema = Type.Union(
  [Type.Literal('None'), Type.Literal('DolbyAtmos'), Type.Literal('DTSX')],
  { ref: 'AudioSpatialFormat', description: 'An enum representing formats of spatial audio.' },
)

export type AudioSpatialFormat = Static<typeof AudioSpatialFormatSchema>

export const MediaStreamTypeSchema = Type.Union(
  [
    Type.Literal('Audio'),
    Type.Literal('Video'),
    Type.Literal('Subtitle'),
    Type.Literal('EmbeddedImage'),
    Type.Literal('Data'),
    Type.Literal('Lyric'),
  ],
  { ref: 'MediaStreamType', description: 'Enum MediaStreamType.' },
)

export type MediaStreamType = Static<typeof MediaStreamTypeSchema>

export const SubtitleDeliveryMethodSchema = Type.Union(
  [
    Type.Literal('Encode'),
    Type.Literal('Embed'),
    Type.Literal('External'),
    Type.Literal('Hls'),
    Type.Literal('Drop'),
  ],
  {
    ref: 'SubtitleDeliveryMethod',
    description: 'Delivery method to use during playback of a specific subtitle format.',
  },
)

export type SubtitleDeliveryMethod = Static<typeof SubtitleDeliveryMethodSchema>

export const MediaStreamSchema = Type.Object(
  {
    Codec: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the codec.' }), Type.Null()]),
    ),
    CodecTag: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the codec tag.' }), Type.Null()]),
    ),
    Language: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the language.' }), Type.Null()]),
    ),
    ColorRange: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the color range.' }), Type.Null()]),
    ),
    ColorSpace: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the color space.' }), Type.Null()]),
    ),
    ColorTransfer: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the color transfer.' }), Type.Null()]),
    ),
    ColorPrimaries: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the color primaries.' }), Type.Null()]),
    ),
    DvVersionMajor: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the Dolby Vision version major.' }),
        Type.Null(),
      ]),
    ),
    DvVersionMinor: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the Dolby Vision version minor.' }),
        Type.Null(),
      ]),
    ),
    DvProfile: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the Dolby Vision profile.' }),
        Type.Null(),
      ]),
    ),
    DvLevel: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the Dolby Vision level.' }),
        Type.Null(),
      ]),
    ),
    RpuPresentFlag: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the Dolby Vision rpu present flag.' }),
        Type.Null(),
      ]),
    ),
    ElPresentFlag: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the Dolby Vision el present flag.' }),
        Type.Null(),
      ]),
    ),
    BlPresentFlag: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the Dolby Vision bl present flag.' }),
        Type.Null(),
      ]),
    ),
    DvBlSignalCompatibilityId: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the Dolby Vision bl signal compatibility id.' }),
        Type.Null(),
      ]),
    ),
    Rotation: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the Rotation in degrees.' }),
        Type.Null(),
      ]),
    ),
    Comment: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the comment.' }), Type.Null()]),
    ),
    TimeBase: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the time base.' }), Type.Null()]),
    ),
    CodecTimeBase: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the codec time base.' }), Type.Null()]),
    ),
    Title: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the title.' }), Type.Null()]),
    ),
    Hdr10PlusPresentFlag: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    VideoRange: Type.Optional(
      Type.Intersect([VideoRangeSchema], {
        default: 'Unknown',
        description: 'An enum representing video ranges.',
        readOnly: true,
      }),
    ),
    VideoRangeType: Type.Optional(
      Type.Intersect([VideoRangeTypeSchema], {
        default: 'Unknown',
        description: 'An enum representing types of video ranges.',
        readOnly: true,
      }),
    ),
    VideoDoViTitle: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets the video dovi title.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    AudioSpatialFormat: Type.Optional(
      Type.Intersect([AudioSpatialFormatSchema], {
        default: 'None',
        description: 'An enum representing formats of spatial audio.',
        readOnly: true,
      }),
    ),
    LocalizedUndefined: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    LocalizedDefault: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    LocalizedForced: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    LocalizedExternal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    LocalizedHearingImpaired: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    LocalizedLanguage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    LocalizedOriginal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DisplayTitle: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    NalLengthSize: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    IsInterlaced: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is interlaced.',
      }),
    ),
    IsAVC: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    ChannelLayout: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the channel layout.' }), Type.Null()]),
    ),
    BitRate: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the bit rate.' }), Type.Null()]),
    ),
    BitDepth: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the bit depth.' }), Type.Null()]),
    ),
    RefFrames: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the reference frames.' }),
        Type.Null(),
      ]),
    ),
    PacketLength: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the length of the packet.' }),
        Type.Null(),
      ]),
    ),
    Channels: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the channels.' }), Type.Null()]),
    ),
    SampleRate: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the sample rate.' }), Type.Null()]),
    ),
    IsDefault: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is default.',
      }),
    ),
    IsForced: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is forced.',
      }),
    ),
    IsHearingImpaired: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether this instance is for the hearing impaired.',
      }),
    ),
    IsOriginal: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is original.',
      }),
    ),
    Height: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the height.' }), Type.Null()]),
    ),
    Width: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the width.' }), Type.Null()]),
    ),
    AverageFrameRate: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Gets or sets the average frame rate.' }),
        Type.Null(),
      ]),
    ),
    RealFrameRate: Type.Optional(
      Type.Union([Type.Number({ description: 'Gets or sets the real frame rate.' }), Type.Null()]),
    ),
    ReferenceFrameRate: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Gets the framerate used as reference.\nPrefer AverageFrameRate, if that is null or an unrealistic value\nthen fallback to RealFrameRate.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    Profile: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the profile.' }), Type.Null()]),
    ),
    Type: Type.Optional(MediaStreamTypeSchema),
    AspectRatio: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the aspect ratio.' }), Type.Null()]),
    ),
    Index: Type.Optional(Type.Integer({ description: 'Gets or sets the index.' })),
    Score: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the score.' }), Type.Null()]),
    ),
    IsExternal: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is external.',
      }),
    ),
    DeliveryMethod: Type.Optional(Type.Union([SubtitleDeliveryMethodSchema, Type.Null()])),
    DeliveryUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the delivery URL.' }), Type.Null()]),
    ),
    IsExternalUrl: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether this instance is external URL.',
        }),
        Type.Null(),
      ]),
    ),
    IsTextSubtitleStream: Type.Optional(Type.Boolean({ readOnly: true })),
    SupportsExternalStream: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether [supports external stream].',
      }),
    ),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the filename.' }), Type.Null()]),
    ),
    PixelFormat: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the pixel format.' }), Type.Null()]),
    ),
    Level: Type.Optional(
      Type.Union([Type.Number({ description: 'Gets or sets the level.' }), Type.Null()]),
    ),
    IsAnamorphic: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Gets or sets whether this instance is anamorphic.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'MediaStream', additionalProperties: false, description: 'Class MediaStream.' },
)

export type MediaStream = Static<typeof MediaStreamSchema>

export const MediaAttachmentSchema = Type.Object(
  {
    Codec: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the codec.' }), Type.Null()]),
    ),
    CodecTag: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the codec tag.' }), Type.Null()]),
    ),
    Comment: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the comment.' }), Type.Null()]),
    ),
    Index: Type.Optional(Type.Integer({ description: 'Gets or sets the index.' })),
    FileName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the filename.' }), Type.Null()]),
    ),
    MimeType: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the MIME type.' }), Type.Null()]),
    ),
    DeliveryUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the delivery URL.' }), Type.Null()]),
    ),
  },
  { ref: 'MediaAttachment', additionalProperties: false, description: 'Class MediaAttachment.' },
)

export type MediaAttachment = Static<typeof MediaAttachmentSchema>

export const TransportStreamTimestampSchema = Type.Union(
  [Type.Literal('None'), Type.Literal('Zero'), Type.Literal('Valid')],
  {
    ref: 'TransportStreamTimestamp',
    description: 'The type of timestamps used in a transport stream.',
  },
)

export type TransportStreamTimestamp = Static<typeof TransportStreamTimestampSchema>

export const MediaStreamProtocolSchema = Type.Union([Type.Literal('http'), Type.Literal('hls')], {
  ref: 'MediaStreamProtocol',
  description: 'Media streaming protocol.\nLowercase for backwards compatibility.',
})

export type MediaStreamProtocol = Static<typeof MediaStreamProtocolSchema>

export const MediaSourceInfoSchema = Type.Object(
  {
    Protocol: Type.Optional(MediaProtocolSchema),
    Id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    EncoderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    EncoderProtocol: Type.Optional(Type.Union([MediaProtocolSchema, Type.Null()])),
    Type: Type.Optional(MediaSourceTypeSchema),
    Container: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Size: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    IsRemote: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the media is remote.\nDifferentiate internet url vs local network.',
      }),
    ),
    ETag: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RunTimeTicks: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ReadAtNativeFramerate: Type.Optional(Type.Boolean()),
    IgnoreDts: Type.Optional(Type.Boolean()),
    IgnoreIndex: Type.Optional(Type.Boolean()),
    GenPtsInput: Type.Optional(Type.Boolean()),
    SupportsTranscoding: Type.Optional(Type.Boolean()),
    SupportsDirectStream: Type.Optional(Type.Boolean()),
    SupportsDirectPlay: Type.Optional(Type.Boolean()),
    IsInfiniteStream: Type.Optional(Type.Boolean()),
    UseMostCompatibleTranscodingProfile: Type.Optional(Type.Boolean({ default: false })),
    RequiresOpening: Type.Optional(Type.Boolean()),
    OpenToken: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RequiresClosing: Type.Optional(Type.Boolean()),
    LiveStreamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    BufferMs: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    RequiresLooping: Type.Optional(Type.Boolean()),
    SupportsProbing: Type.Optional(Type.Boolean()),
    VideoType: Type.Optional(Type.Union([VideoTypeSchema, Type.Null()])),
    IsoType: Type.Optional(Type.Union([IsoTypeSchema, Type.Null()])),
    Video3DFormat: Type.Optional(Type.Union([Video3DFormatSchema, Type.Null()])),
    MediaStreams: Type.Optional(Type.Union([Type.Array(MediaStreamSchema), Type.Null()])),
    MediaAttachments: Type.Optional(Type.Union([Type.Array(MediaAttachmentSchema), Type.Null()])),
    Formats: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    Bitrate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FallbackMaxStreamingBitrate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Timestamp: Type.Optional(Type.Union([TransportStreamTimestampSchema, Type.Null()])),
    RequiredHttpHeaders: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
        Type.Null(),
      ]),
    ),
    TranscodingUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TranscodingSubProtocol: Type.Optional(MediaStreamProtocolSchema),
    TranscodingContainer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AnalyzeDurationMs: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DefaultAudioStreamIndex: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DefaultSubtitleStreamIndex: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HasSegments: Type.Optional(Type.Boolean()),
  },
  { ref: 'MediaSourceInfo', additionalProperties: false },
)

export type MediaSourceInfo = Static<typeof MediaSourceInfoSchema>

export const PlayAccessSchema = Type.Union([Type.Literal('Full'), Type.Literal('None')], {
  ref: 'PlayAccess',
  description: 'The play access of an item.',
})

export type PlayAccess = Static<typeof PlayAccessSchema>

export const MediaUrlSchema = Type.Object(
  {
    Url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MediaUrl', additionalProperties: false },
)

export type MediaUrl = Static<typeof MediaUrlSchema>

export const BaseItemKindSchema = Type.Union(
  [
    Type.Literal('AggregateFolder'),
    Type.Literal('Audio'),
    Type.Literal('AudioBook'),
    Type.Literal('BasePluginFolder'),
    Type.Literal('Book'),
    Type.Literal('BoxSet'),
    Type.Literal('Channel'),
    Type.Literal('ChannelFolderItem'),
    Type.Literal('CollectionFolder'),
    Type.Literal('Episode'),
    Type.Literal('Folder'),
    Type.Literal('Genre'),
    Type.Literal('ManualPlaylistsFolder'),
    Type.Literal('Movie'),
    Type.Literal('LiveTvChannel'),
    Type.Literal('LiveTvProgram'),
    Type.Literal('MusicAlbum'),
    Type.Literal('MusicArtist'),
    Type.Literal('MusicGenre'),
    Type.Literal('MusicVideo'),
    Type.Literal('Person'),
    Type.Literal('Photo'),
    Type.Literal('PhotoAlbum'),
    Type.Literal('Playlist'),
    Type.Literal('PlaylistsFolder'),
    Type.Literal('Program'),
    Type.Literal('Recording'),
    Type.Literal('Season'),
    Type.Literal('Series'),
    Type.Literal('Studio'),
    Type.Literal('Trailer'),
    Type.Literal('TvChannel'),
    Type.Literal('TvProgram'),
    Type.Literal('UserRootFolder'),
    Type.Literal('UserView'),
    Type.Literal('Video'),
    Type.Literal('Year'),
  ],
  { ref: 'BaseItemKind', description: 'The base item kind.' },
)

export type BaseItemKind = Static<typeof BaseItemKindSchema>

export const PersonKindSchema = Type.Union(
  [
    Type.Literal('Unknown'),
    Type.Literal('Actor'),
    Type.Literal('Director'),
    Type.Literal('Composer'),
    Type.Literal('Writer'),
    Type.Literal('GuestStar'),
    Type.Literal('Producer'),
    Type.Literal('Conductor'),
    Type.Literal('Lyricist'),
    Type.Literal('Arranger'),
    Type.Literal('Engineer'),
    Type.Literal('Mixer'),
    Type.Literal('Remixer'),
    Type.Literal('Creator'),
    Type.Literal('Artist'),
    Type.Literal('AlbumArtist'),
    Type.Literal('Author'),
    Type.Literal('Illustrator'),
    Type.Literal('Penciller'),
    Type.Literal('Inker'),
    Type.Literal('Colorist'),
    Type.Literal('Letterer'),
    Type.Literal('CoverArtist'),
    Type.Literal('Editor'),
    Type.Literal('Translator'),
    Type.Literal('Narrator'),
  ],
  { ref: 'PersonKind', description: 'The person kind.' },
)

export type PersonKind = Static<typeof PersonKindSchema>

export const BaseItemPersonSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    Id: Type.Optional(Type.String({ format: 'uuid', description: 'Gets or sets the identifier.' })),
    Role: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the role.' }), Type.Null()]),
    ),
    Type: Type.Optional(
      Type.Intersect([PersonKindSchema], { default: 'Unknown', description: 'The person kind.' }),
    ),
    PrimaryImageTag: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the primary image tag.' }),
        Type.Null(),
      ]),
    ),
    ImageBlurHashes: Type.Optional(
      Type.Union([
        Type.Object(
          {
            Primary: Type.Optional(
              Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
            ),
            Art: Type.Optional(
              Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
            ),
            Backdrop: Type.Optional(
              Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
            ),
            Banner: Type.Optional(
              Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
            ),
            Logo: Type.Optional(
              Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
            ),
            Thumb: Type.Optional(
              Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
            ),
            Disc: Type.Optional(
              Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
            ),
            Box: Type.Optional(
              Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
            ),
            Screenshot: Type.Optional(
              Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
            ),
            Menu: Type.Optional(
              Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
            ),
            Chapter: Type.Optional(
              Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
            ),
            BoxRear: Type.Optional(
              Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
            ),
            Profile: Type.Optional(
              Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
            ),
          },
          { additionalProperties: false, description: 'Gets or sets the primary image blurhash.' },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'BaseItemPerson',
    additionalProperties: false,
    description: 'This is used by the api to get information about a Person within a BaseItem.',
  },
)

export type BaseItemPerson = Static<typeof BaseItemPersonSchema>

export const NameGuidPairSchema = Type.Object(
  {
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Id: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'NameGuidPair', additionalProperties: false },
)

export type NameGuidPair = Static<typeof NameGuidPairSchema>

export const UserItemDataDtoSchema = Type.Object(
  {
    Rating: Type.Optional(
      Type.Union([Type.Number({ description: 'Gets or sets the rating.' }), Type.Null()]),
    ),
    PlayedPercentage: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Gets or sets the played percentage.' }),
        Type.Null(),
      ]),
    ),
    UnplayedItemCount: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the unplayed item count.' }),
        Type.Null(),
      ]),
    ),
    PlaybackPositionTicks: Type.Optional(
      Type.Integer({ description: 'Gets or sets the playback position ticks.' }),
    ),
    PlayCount: Type.Optional(Type.Integer({ description: 'Gets or sets the play count.' })),
    IsFavorite: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is favorite.',
      }),
    ),
    Likes: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is likes.',
        }),
        Type.Null(),
      ]),
    ),
    LastPlayedDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Gets or sets the last played date.' }),
        Type.Null(),
      ]),
    ),
    Played: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is played.',
      }),
    ),
    Key: Type.String({ description: 'Gets or sets the key.' }),
    ItemId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the item identifier.' }),
    ),
  },
  { ref: 'UserItemDataDto', additionalProperties: false, description: 'Class UserItemDataDto.' },
)

export type UserItemDataDto = Static<typeof UserItemDataDtoSchema>

export const DayOfWeekSchema = Type.Union(
  [
    Type.Literal('Sunday'),
    Type.Literal('Monday'),
    Type.Literal('Tuesday'),
    Type.Literal('Wednesday'),
    Type.Literal('Thursday'),
    Type.Literal('Friday'),
    Type.Literal('Saturday'),
  ],
  { ref: 'DayOfWeek' },
)

export type DayOfWeek = Static<typeof DayOfWeekSchema>

export const CollectionTypeSchema = Type.Union(
  [
    Type.Literal('unknown'),
    Type.Literal('movies'),
    Type.Literal('tvshows'),
    Type.Literal('music'),
    Type.Literal('musicvideos'),
    Type.Literal('trailers'),
    Type.Literal('homevideos'),
    Type.Literal('boxsets'),
    Type.Literal('books'),
    Type.Literal('photos'),
    Type.Literal('livetv'),
    Type.Literal('playlists'),
    Type.Literal('folders'),
  ],
  { ref: 'CollectionType', description: 'Collection type.' },
)

export type CollectionType = Static<typeof CollectionTypeSchema>

export const ChapterInfoSchema = Type.Object(
  {
    StartPositionTicks: Type.Optional(
      Type.Integer({ description: 'Gets or sets the start position ticks.' }),
    ),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    ImagePath: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the image path.' }), Type.Null()]),
    ),
    ImageDateModified: Type.Optional(Type.String({ format: 'date-time' })),
    ImageTag: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ChapterInfo', additionalProperties: false, description: 'Class ChapterInfo.' },
)

export type ChapterInfo = Static<typeof ChapterInfoSchema>

export const TrickplayInfoDtoSchema = Type.Object(
  {
    Width: Type.Optional(
      Type.Integer({ description: 'Gets the width of an individual thumbnail.' }),
    ),
    Height: Type.Optional(
      Type.Integer({ description: 'Gets the height of an individual thumbnail.' }),
    ),
    TileWidth: Type.Optional(
      Type.Integer({ description: 'Gets the amount of thumbnails per row.' }),
    ),
    TileHeight: Type.Optional(
      Type.Integer({ description: 'Gets the amount of thumbnails per column.' }),
    ),
    ThumbnailCount: Type.Optional(
      Type.Integer({ description: 'Gets the total amount of non-black thumbnails.' }),
    ),
    Interval: Type.Optional(
      Type.Integer({
        description: 'Gets the interval in milliseconds between each trickplay thumbnail.',
      }),
    ),
    Bandwidth: Type.Optional(
      Type.Integer({ description: 'Gets the peak bandwidth usage in bits per second.' }),
    ),
  },
  { ref: 'TrickplayInfoDto', additionalProperties: false, description: 'The trickplay api model.' },
)

export type TrickplayInfoDto = Static<typeof TrickplayInfoDtoSchema>

export const LocationTypeSchema = Type.Union(
  [
    Type.Literal('FileSystem'),
    Type.Literal('Remote'),
    Type.Literal('Virtual'),
    Type.Literal('Offline'),
  ],
  { ref: 'LocationType', description: 'Enum LocationType.' },
)

export type LocationType = Static<typeof LocationTypeSchema>

export const MediaTypeSchema = Type.Union(
  [
    Type.Literal('Unknown'),
    Type.Literal('Video'),
    Type.Literal('Audio'),
    Type.Literal('Photo'),
    Type.Literal('Book'),
  ],
  { ref: 'MediaType', description: 'Media types.' },
)

export type MediaType = Static<typeof MediaTypeSchema>

export const MetadataFieldSchema = Type.Union(
  [
    Type.Literal('Cast'),
    Type.Literal('Genres'),
    Type.Literal('ProductionLocations'),
    Type.Literal('Studios'),
    Type.Literal('Tags'),
    Type.Literal('Name'),
    Type.Literal('Overview'),
    Type.Literal('Runtime'),
    Type.Literal('OfficialRating'),
  ],
  { ref: 'MetadataField', description: 'Enum MetadataFields.' },
)

export type MetadataField = Static<typeof MetadataFieldSchema>

export const ImageOrientationSchema = Type.Union(
  [
    Type.Literal('TopLeft'),
    Type.Literal('TopRight'),
    Type.Literal('BottomRight'),
    Type.Literal('BottomLeft'),
    Type.Literal('LeftTop'),
    Type.Literal('RightTop'),
    Type.Literal('RightBottom'),
    Type.Literal('LeftBottom'),
  ],
  { ref: 'ImageOrientation' },
)

export type ImageOrientation = Static<typeof ImageOrientationSchema>

export const ChannelTypeSchema = Type.Union([Type.Literal('TV'), Type.Literal('Radio')], {
  ref: 'ChannelType',
  description: 'Enum ChannelType.',
})

export type ChannelType = Static<typeof ChannelTypeSchema>

export const ProgramAudioSchema = Type.Union(
  [
    Type.Literal('Mono'),
    Type.Literal('Stereo'),
    Type.Literal('Dolby'),
    Type.Literal('DolbyDigital'),
    Type.Literal('Thx'),
    Type.Literal('Atmos'),
  ],
  { ref: 'ProgramAudio' },
)

export type ProgramAudio = Static<typeof ProgramAudioSchema>

export const BaseItemDtoSchema = Type.Cyclic(
  {
    BaseItemDtoSchema: Type.Object(
      {
        Name: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
        ),
        OriginalTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        ServerId: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the server identifier.' }),
            Type.Null(),
          ]),
        ),
        Id: Type.Optional(Type.String({ format: 'uuid', description: 'Gets or sets the id.' })),
        Etag: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the etag.' }), Type.Null()]),
        ),
        SourceType: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the type of the source.' }),
            Type.Null(),
          ]),
        ),
        PlaylistItemId: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the playlist item identifier.' }),
            Type.Null(),
          ]),
        ),
        DateCreated: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', description: 'Gets or sets the date created.' }),
            Type.Null(),
          ]),
        ),
        DateLastMediaAdded: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        ExtraType: Type.Optional(Type.Union([ExtraTypeSchema, Type.Null()])),
        AirsBeforeSeasonNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        AirsAfterSeasonNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        AirsBeforeEpisodeNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        CanDelete: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
        CanDownload: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
        HasLyrics: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
        HasSubtitles: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
        PreferredMetadataLanguage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        PreferredMetadataCountryCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        Container: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        SortName: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the name of the sort.' }),
            Type.Null(),
          ]),
        ),
        ForcedSortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        Video3DFormat: Type.Optional(Type.Union([Video3DFormatSchema, Type.Null()])),
        PremiereDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', description: 'Gets or sets the premiere date.' }),
            Type.Null(),
          ]),
        ),
        ExternalUrls: Type.Optional(
          Type.Union([
            Type.Array(ExternalUrlSchema, { description: 'Gets or sets the external urls.' }),
            Type.Null(),
          ]),
        ),
        MediaSources: Type.Optional(
          Type.Union([
            Type.Array(MediaSourceInfoSchema, { description: 'Gets or sets the media versions.' }),
            Type.Null(),
          ]),
        ),
        CriticRating: Type.Optional(
          Type.Union([
            Type.Number({ description: 'Gets or sets the critic rating.' }),
            Type.Null(),
          ]),
        ),
        ProductionLocations: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        Path: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
        ),
        EnableMediaSourceDisplay: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
        OfficialRating: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the official rating.' }),
            Type.Null(),
          ]),
        ),
        CustomRating: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the custom rating.' }),
            Type.Null(),
          ]),
        ),
        ChannelId: Type.Optional(
          Type.Union([
            Type.String({ format: 'uuid', description: 'Gets or sets the channel identifier.' }),
            Type.Null(),
          ]),
        ),
        ChannelName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        Overview: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the overview.' }), Type.Null()]),
        ),
        Taglines: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'Gets or sets the taglines.' }),
            Type.Null(),
          ]),
        ),
        Genres: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'Gets or sets the genres.' }),
            Type.Null(),
          ]),
        ),
        CommunityRating: Type.Optional(
          Type.Union([
            Type.Number({ description: 'Gets or sets the community rating.' }),
            Type.Null(),
          ]),
        ),
        CumulativeRunTimeTicks: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the cumulative run time ticks.' }),
            Type.Null(),
          ]),
        ),
        RunTimeTicks: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the run time ticks.' }),
            Type.Null(),
          ]),
        ),
        PlayAccess: Type.Optional(Type.Union([PlayAccessSchema, Type.Null()])),
        AspectRatio: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the aspect ratio.' }), Type.Null()]),
        ),
        ProductionYear: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the production year.' }),
            Type.Null(),
          ]),
        ),
        IsPlaceHolder: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether this instance is place holder.',
            }),
            Type.Null(),
          ]),
        ),
        Number: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the number.' }), Type.Null()]),
        ),
        ChannelNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        IndexNumber: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the index number.' }),
            Type.Null(),
          ]),
        ),
        IndexNumberEnd: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the index number end.' }),
            Type.Null(),
          ]),
        ),
        ParentIndexNumber: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the parent index number.' }),
            Type.Null(),
          ]),
        ),
        RemoteTrailers: Type.Optional(
          Type.Union([
            Type.Array(MediaUrlSchema, { description: 'Gets or sets the trailer urls.' }),
            Type.Null(),
          ]),
        ),
        ProviderIds: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
              description: 'Gets or sets the provider ids.',
            }),
            Type.Null(),
          ]),
        ),
        IsHD: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether this instance is HD.',
            }),
            Type.Null(),
          ]),
        ),
        IsFolder: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether this instance is folder.',
            }),
            Type.Null(),
          ]),
        ),
        ParentId: Type.Optional(
          Type.Union([
            Type.String({ format: 'uuid', description: 'Gets or sets the parent id.' }),
            Type.Null(),
          ]),
        ),
        Type: Type.Optional(BaseItemKindSchema),
        People: Type.Optional(
          Type.Union([
            Type.Array(BaseItemPersonSchema, { description: 'Gets or sets the people.' }),
            Type.Null(),
          ]),
        ),
        Studios: Type.Optional(
          Type.Union([
            Type.Array(NameGuidPairSchema, { description: 'Gets or sets the studios.' }),
            Type.Null(),
          ]),
        ),
        GenreItems: Type.Optional(Type.Union([Type.Array(NameGuidPairSchema), Type.Null()])),
        ParentLogoItemId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description:
                'Gets or sets whether the item has a logo, this will hold the Id of the Parent that has one.',
            }),
            Type.Null(),
          ]),
        ),
        ParentBackdropItemId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description:
                'Gets or sets whether the item has any backdrops, this will hold the Id of the Parent that has one.',
            }),
            Type.Null(),
          ]),
        ),
        ParentBackdropImageTags: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description: 'Gets or sets the parent backdrop image tags.',
            }),
            Type.Null(),
          ]),
        ),
        LocalTrailerCount: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the local trailer count.' }),
            Type.Null(),
          ]),
        ),
        UserData: Type.Optional(Type.Union([UserItemDataDtoSchema, Type.Null()])),
        RecursiveItemCount: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the recursive item count.' }),
            Type.Null(),
          ]),
        ),
        ChildCount: Type.Optional(
          Type.Union([Type.Integer({ description: 'Gets or sets the child count.' }), Type.Null()]),
        ),
        SeriesName: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the name of the series.' }),
            Type.Null(),
          ]),
        ),
        SeriesId: Type.Optional(
          Type.Union([
            Type.String({ format: 'uuid', description: 'Gets or sets the series id.' }),
            Type.Null(),
          ]),
        ),
        SeasonId: Type.Optional(
          Type.Union([
            Type.String({ format: 'uuid', description: 'Gets or sets the season identifier.' }),
            Type.Null(),
          ]),
        ),
        SpecialFeatureCount: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the special feature count.' }),
            Type.Null(),
          ]),
        ),
        DisplayPreferencesId: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the display preferences id.' }),
            Type.Null(),
          ]),
        ),
        Status: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the status.' }), Type.Null()]),
        ),
        AirTime: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the air time.' }), Type.Null()]),
        ),
        AirDays: Type.Optional(
          Type.Union([
            Type.Array(DayOfWeekSchema, { description: 'Gets or sets the air days.' }),
            Type.Null(),
          ]),
        ),
        Tags: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'Gets or sets the tags.' }),
            Type.Null(),
          ]),
        ),
        PrimaryImageAspectRatio: Type.Optional(
          Type.Union([
            Type.Number({
              description: 'Gets or sets the primary image aspect ratio, after image enhancements.',
            }),
            Type.Null(),
          ]),
        ),
        Artists: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'Gets or sets the artists.' }),
            Type.Null(),
          ]),
        ),
        ArtistItems: Type.Optional(
          Type.Union([
            Type.Array(NameGuidPairSchema, { description: 'Gets or sets the artist items.' }),
            Type.Null(),
          ]),
        ),
        Album: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the album.' }), Type.Null()]),
        ),
        CollectionType: Type.Optional(Type.Union([CollectionTypeSchema, Type.Null()])),
        DisplayOrder: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the display order.' }),
            Type.Null(),
          ]),
        ),
        AlbumId: Type.Optional(
          Type.Union([
            Type.String({ format: 'uuid', description: 'Gets or sets the album id.' }),
            Type.Null(),
          ]),
        ),
        AlbumPrimaryImageTag: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the album image tag.' }),
            Type.Null(),
          ]),
        ),
        SeriesPrimaryImageTag: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the series primary image tag.' }),
            Type.Null(),
          ]),
        ),
        AlbumArtist: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the album artist.' }), Type.Null()]),
        ),
        AlbumArtists: Type.Optional(
          Type.Union([
            Type.Array(NameGuidPairSchema, { description: 'Gets or sets the album artists.' }),
            Type.Null(),
          ]),
        ),
        SeasonName: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the name of the season.' }),
            Type.Null(),
          ]),
        ),
        MediaStreams: Type.Optional(
          Type.Union([
            Type.Array(MediaStreamSchema, { description: 'Gets or sets the media streams.' }),
            Type.Null(),
          ]),
        ),
        VideoType: Type.Optional(Type.Union([VideoTypeSchema, Type.Null()])),
        PartCount: Type.Optional(
          Type.Union([Type.Integer({ description: 'Gets or sets the part count.' }), Type.Null()]),
        ),
        MediaSourceCount: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        ImageTags: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
              description: 'Gets or sets the image tags.',
            }),
            Type.Null(),
          ]),
        ),
        BackdropImageTags: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'Gets or sets the backdrop image tags.' }),
            Type.Null(),
          ]),
        ),
        ScreenshotImageTags: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'Gets or sets the screenshot image tags.' }),
            Type.Null(),
          ]),
        ),
        ParentLogoImageTag: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the parent logo image tag.' }),
            Type.Null(),
          ]),
        ),
        ParentArtItemId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description:
                'Gets or sets whether the item has fan art, this will hold the Id of the Parent that has one.',
            }),
            Type.Null(),
          ]),
        ),
        ParentArtImageTag: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the parent art image tag.' }),
            Type.Null(),
          ]),
        ),
        SeriesThumbImageTag: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the series thumb image tag.' }),
            Type.Null(),
          ]),
        ),
        ImageBlurHashes: Type.Optional(
          Type.Union([
            Type.Object(
              {
                Primary: Type.Optional(
                  Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
                ),
                Art: Type.Optional(
                  Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
                ),
                Backdrop: Type.Optional(
                  Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
                ),
                Banner: Type.Optional(
                  Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
                ),
                Logo: Type.Optional(
                  Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
                ),
                Thumb: Type.Optional(
                  Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
                ),
                Disc: Type.Optional(
                  Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
                ),
                Box: Type.Optional(
                  Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
                ),
                Screenshot: Type.Optional(
                  Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
                ),
                Menu: Type.Optional(
                  Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
                ),
                Chapter: Type.Optional(
                  Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
                ),
                BoxRear: Type.Optional(
                  Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
                ),
                Profile: Type.Optional(
                  Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'Gets or sets the blurhashes for the image tags.\nMaps image type to dictionary mapping image tag to blurhash value.',
              },
            ),
            Type.Null(),
          ]),
        ),
        SeriesStudio: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the series studio.' }),
            Type.Null(),
          ]),
        ),
        ParentThumbItemId: Type.Optional(
          Type.Union([
            Type.String({ format: 'uuid', description: 'Gets or sets the parent thumb item id.' }),
            Type.Null(),
          ]),
        ),
        ParentThumbImageTag: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the parent thumb image tag.' }),
            Type.Null(),
          ]),
        ),
        ParentPrimaryImageItemId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description: 'Gets or sets the parent primary image item identifier.',
            }),
            Type.Null(),
          ]),
        ),
        ParentPrimaryImageTag: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the parent primary image tag.' }),
            Type.Null(),
          ]),
        ),
        Chapters: Type.Optional(
          Type.Union([
            Type.Array(ChapterInfoSchema, { description: 'Gets or sets the chapters.' }),
            Type.Null(),
          ]),
        ),
        Trickplay: Type.Optional(
          Type.Union([
            Type.Record(
              Type.String(),
              Type.Union([Type.Record(Type.String(), TrickplayInfoDtoSchema), Type.Null()]),
              { description: 'Gets or sets the trickplay manifest.' },
            ),
            Type.Null(),
          ]),
        ),
        LocationType: Type.Optional(Type.Union([LocationTypeSchema, Type.Null()])),
        IsoType: Type.Optional(Type.Union([IsoTypeSchema, Type.Null()])),
        MediaType: Type.Optional(
          Type.Intersect([MediaTypeSchema], { default: 'Unknown', description: 'Media types.' }),
        ),
        EndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', description: 'Gets or sets the end date.' }),
            Type.Null(),
          ]),
        ),
        LockedFields: Type.Optional(
          Type.Union([
            Type.Array(MetadataFieldSchema, { description: 'Gets or sets the locked fields.' }),
            Type.Null(),
          ]),
        ),
        TrailerCount: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the trailer count.' }),
            Type.Null(),
          ]),
        ),
        MovieCount: Type.Optional(
          Type.Union([Type.Integer({ description: 'Gets or sets the movie count.' }), Type.Null()]),
        ),
        SeriesCount: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the series count.' }),
            Type.Null(),
          ]),
        ),
        ProgramCount: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        EpisodeCount: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the episode count.' }),
            Type.Null(),
          ]),
        ),
        SongCount: Type.Optional(
          Type.Union([Type.Integer({ description: 'Gets or sets the song count.' }), Type.Null()]),
        ),
        AlbumCount: Type.Optional(
          Type.Union([Type.Integer({ description: 'Gets or sets the album count.' }), Type.Null()]),
        ),
        ArtistCount: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        MusicVideoCount: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Gets or sets the music video count.' }),
            Type.Null(),
          ]),
        ),
        LockData: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether [enable internet providers].',
            }),
            Type.Null(),
          ]),
        ),
        Width: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        Height: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        CameraMake: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        CameraModel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        Software: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        ExposureTime: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        FocalLength: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        ImageOrientation: Type.Optional(Type.Union([ImageOrientationSchema, Type.Null()])),
        Aperture: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        ShutterSpeed: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        Latitude: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        Longitude: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        Altitude: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        IsoSpeedRating: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        SeriesTimerId: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the series timer identifier.' }),
            Type.Null(),
          ]),
        ),
        ProgramId: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the program identifier.' }),
            Type.Null(),
          ]),
        ),
        ChannelPrimaryImageTag: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the channel primary image tag.' }),
            Type.Null(),
          ]),
        ),
        StartDate: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'Gets or sets the start date of the recording, in UTC.',
            }),
            Type.Null(),
          ]),
        ),
        CompletionPercentage: Type.Optional(
          Type.Union([
            Type.Number({ description: 'Gets or sets the completion percentage.' }),
            Type.Null(),
          ]),
        ),
        IsRepeat: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether this instance is repeat.',
            }),
            Type.Null(),
          ]),
        ),
        EpisodeTitle: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the episode title.' }),
            Type.Null(),
          ]),
        ),
        ChannelType: Type.Optional(Type.Union([ChannelTypeSchema, Type.Null()])),
        Audio: Type.Optional(Type.Union([ProgramAudioSchema, Type.Null()])),
        IsMovie: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether this instance is movie.',
            }),
            Type.Null(),
          ]),
        ),
        IsSports: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether this instance is sports.',
            }),
            Type.Null(),
          ]),
        ),
        IsSeries: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether this instance is series.',
            }),
            Type.Null(),
          ]),
        ),
        IsLive: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether this instance is live.',
            }),
            Type.Null(),
          ]),
        ),
        IsNews: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether this instance is news.',
            }),
            Type.Null(),
          ]),
        ),
        IsKids: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether this instance is kids.',
            }),
            Type.Null(),
          ]),
        ),
        IsPremiere: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Gets or sets a value indicating whether this instance is premiere.',
            }),
            Type.Null(),
          ]),
        ),
        TimerId: Type.Optional(
          Type.Union([
            Type.String({ description: 'Gets or sets the timer identifier.' }),
            Type.Null(),
          ]),
        ),
        NormalizationGain: Type.Optional(
          Type.Union([
            Type.Number({ description: 'Gets or sets the gain required for audio normalization.' }),
            Type.Null(),
          ]),
        ),
        AlbumNormalizationGain: Type.Optional(
          Type.Union([
            Type.Number({
              description:
                'Gets or sets the gain required for audio normalization. This field is inherited from music album normalization gain.',
            }),
            Type.Null(),
          ]),
        ),
        CurrentProgram: Type.Optional(Type.Union([Type.Ref('BaseItemDtoSchema'), Type.Null()])),
        OriginalLanguage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      {
        additionalProperties: false,
        description:
          'This is strictly used as a data transfer object from the api layer.\nThis holds information about a BaseItem in a format that is convenient for the client.',
      },
    ),
  },
  'BaseItemDtoSchema',
  { ref: 'BaseItemDto' },
)

export type BaseItemDto = Static<typeof BaseItemDtoSchema>

export const ThemeMediaResultSchema = Type.Object(
  {
    Items: Type.Optional(Type.Array(BaseItemDtoSchema, { description: 'Gets or sets the items.' })),
    TotalRecordCount: Type.Optional(
      Type.Integer({ description: 'Gets or sets the total number of records available.' }),
    ),
    StartIndex: Type.Optional(
      Type.Integer({ description: 'Gets or sets the index of the first record in Items.' }),
    ),
    OwnerId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the owner id.' }),
    ),
  },
  { ref: 'ThemeMediaResult', additionalProperties: false, description: 'Class ThemeMediaResult.' },
)

export type ThemeMediaResult = Static<typeof ThemeMediaResultSchema>

export const AllThemeMediaResultSchema = Type.Object(
  {
    ThemeVideosResult: Type.Optional(Type.Union([ThemeMediaResultSchema, Type.Null()])),
    ThemeSongsResult: Type.Optional(Type.Union([ThemeMediaResultSchema, Type.Null()])),
    SoundtrackSongsResult: Type.Optional(Type.Union([ThemeMediaResultSchema, Type.Null()])),
  },
  { ref: 'AllThemeMediaResult', additionalProperties: false },
)

export type AllThemeMediaResult = Static<typeof AllThemeMediaResultSchema>

export const ArtistInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    OriginalTitle: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the original title.' }), Type.Null()]),
    ),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
    SongInfos: Type.Optional(Type.Array(SongInfoSchema)),
  },
  { ref: 'ArtistInfo', additionalProperties: false },
)

export type ArtistInfo = Static<typeof ArtistInfoSchema>

export const ArtistInfoRemoteSearchQuerySchema = Type.Object(
  {
    SearchInfo: Type.Optional(Type.Union([ArtistInfoSchema, Type.Null()])),
    ItemId: Type.Optional(Type.String({ format: 'uuid' })),
    SearchProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the provider name to search within if set.' }),
        Type.Null(),
      ]),
    ),
    IncludeDisabledProviders: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  },
  { ref: 'ArtistInfoRemoteSearchQuery', additionalProperties: false },
)

export type ArtistInfoRemoteSearchQuery = Static<typeof ArtistInfoRemoteSearchQuerySchema>

export const AuthenticateUserByNameSchema = Type.Object(
  {
    Username: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the username.' }), Type.Null()]),
    ),
    Pw: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the plain text password.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'AuthenticateUserByName',
    additionalProperties: false,
    description: 'The authenticate user by name request body.',
  },
)

export type AuthenticateUserByName = Static<typeof AuthenticateUserByNameSchema>

export const AuthenticationInfoSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Gets or sets the identifier.' })),
    AccessToken: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the access token.' }), Type.Null()]),
    ),
    DeviceId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the device identifier.' }),
        Type.Null(),
      ]),
    ),
    AppName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the application.' }),
        Type.Null(),
      ]),
    ),
    AppVersion: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the application version.' }),
        Type.Null(),
      ]),
    ),
    DeviceName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the device.' }),
        Type.Null(),
      ]),
    ),
    UserId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the user identifier.' }),
    ),
    IsActive: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is active.',
      }),
    ),
    DateCreated: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the date created.' }),
    ),
    DateRevoked: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Gets or sets the date revoked.' }),
        Type.Null(),
      ]),
    ),
    DateLastActivity: Type.Optional(Type.String({ format: 'date-time' })),
    UserName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AuthenticationInfo', additionalProperties: false },
)

export type AuthenticationInfo = Static<typeof AuthenticationInfoSchema>

export const AuthenticationInfoQueryResultSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Array(AuthenticationInfoSchema, { description: 'Gets or sets the items.' }),
    ),
    TotalRecordCount: Type.Optional(
      Type.Integer({ description: 'Gets or sets the total number of records available.' }),
    ),
    StartIndex: Type.Optional(
      Type.Integer({ description: 'Gets or sets the index of the first record in Items.' }),
    ),
  },
  {
    ref: 'AuthenticationInfoQueryResult',
    additionalProperties: false,
    description: 'Query result container.',
  },
)

export type AuthenticationInfoQueryResult = Static<typeof AuthenticationInfoQueryResultSchema>

export const SubtitlePlaybackModeSchema = Type.Union(
  [
    Type.Literal('Default'),
    Type.Literal('Always'),
    Type.Literal('OnlyForced'),
    Type.Literal('None'),
    Type.Literal('Smart'),
  ],
  { ref: 'SubtitlePlaybackMode', description: 'An enum representing a subtitle playback mode.' },
)

export type SubtitlePlaybackMode = Static<typeof SubtitlePlaybackModeSchema>

export const UserConfigurationSchema = Type.Object(
  {
    AudioLanguagePreference: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the audio language preference.' }),
        Type.Null(),
      ]),
    ),
    PlayDefaultAudioTrack: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether [play default audio track].',
      }),
    ),
    SubtitleLanguagePreference: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the subtitle language preference.' }),
        Type.Null(),
      ]),
    ),
    DisplayMissingEpisodes: Type.Optional(Type.Boolean()),
    GroupedFolders: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    SubtitleMode: Type.Optional(SubtitlePlaybackModeSchema),
    DisplayCollectionsView: Type.Optional(Type.Boolean()),
    EnableLocalPassword: Type.Optional(Type.Boolean()),
    OrderedViews: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    LatestItemsExcludes: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    MyMediaExcludes: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    HidePlayedInLatest: Type.Optional(Type.Boolean()),
    RememberAudioSelections: Type.Optional(Type.Boolean()),
    RememberSubtitleSelections: Type.Optional(Type.Boolean()),
    EnableNextEpisodeAutoPlay: Type.Optional(Type.Boolean()),
    CastReceiverId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the id of the selected cast receiver.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UserConfiguration',
    additionalProperties: false,
    description: 'Class UserConfiguration.',
  },
)

export type UserConfiguration = Static<typeof UserConfigurationSchema>

export const UnratedItemSchema = Type.Union(
  [
    Type.Literal('Movie'),
    Type.Literal('Trailer'),
    Type.Literal('Series'),
    Type.Literal('Music'),
    Type.Literal('Book'),
    Type.Literal('LiveTvChannel'),
    Type.Literal('LiveTvProgram'),
    Type.Literal('ChannelContent'),
    Type.Literal('Other'),
  ],
  { ref: 'UnratedItem', description: 'An enum representing an unrated item.' },
)

export type UnratedItem = Static<typeof UnratedItemSchema>

export const SyncPlayUserAccessTypeSchema = Type.Union(
  [Type.Literal('CreateAndJoinGroups'), Type.Literal('JoinGroups'), Type.Literal('None')],
  { ref: 'SyncPlayUserAccessType', description: 'Enum SyncPlayUserAccessType.' },
)

export type SyncPlayUserAccessType = Static<typeof SyncPlayUserAccessTypeSchema>

export const UserPolicySchema = Type.Object(
  {
    IsAdministrator: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is administrator.',
      }),
    ),
    IsHidden: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is hidden.',
      }),
    ),
    EnableCollectionManagement: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether this instance can manage collections.',
        default: false,
      }),
    ),
    EnableSubtitleManagement: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance can manage subtitles.',
        default: false,
      }),
    ),
    EnableLyricManagement: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this user can manage lyrics.',
        default: false,
      }),
    ),
    IsDisabled: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is disabled.',
      }),
    ),
    MaxParentalRating: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the max parental rating.' }),
        Type.Null(),
      ]),
    ),
    MaxParentalSubRating: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    BlockedTags: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    AllowedTags: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    EnableUserPreferenceAccess: Type.Optional(Type.Boolean()),
    AccessSchedules: Type.Optional(Type.Union([Type.Array(AccessScheduleSchema), Type.Null()])),
    BlockUnratedItems: Type.Optional(Type.Union([Type.Array(UnratedItemSchema), Type.Null()])),
    EnableRemoteControlOfOtherUsers: Type.Optional(Type.Boolean()),
    EnableSharedDeviceControl: Type.Optional(Type.Boolean()),
    EnableRemoteAccess: Type.Optional(Type.Boolean()),
    EnableLiveTvManagement: Type.Optional(Type.Boolean()),
    EnableLiveTvAccess: Type.Optional(Type.Boolean()),
    EnableMediaPlayback: Type.Optional(Type.Boolean()),
    EnableAudioPlaybackTranscoding: Type.Optional(Type.Boolean()),
    EnableVideoPlaybackTranscoding: Type.Optional(Type.Boolean()),
    EnablePlaybackRemuxing: Type.Optional(Type.Boolean()),
    ForceRemoteSourceTranscoding: Type.Optional(Type.Boolean()),
    EnableContentDeletion: Type.Optional(Type.Boolean()),
    EnableContentDeletionFromFolders: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()]),
    ),
    EnableContentDownloading: Type.Optional(Type.Boolean()),
    EnableSyncTranscoding: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether [enable synchronize].',
      }),
    ),
    EnableMediaConversion: Type.Optional(Type.Boolean()),
    EnabledDevices: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    EnableAllDevices: Type.Optional(Type.Boolean()),
    EnabledChannels: Type.Optional(
      Type.Union([Type.Array(Type.String({ format: 'uuid' })), Type.Null()]),
    ),
    EnableAllChannels: Type.Optional(Type.Boolean()),
    EnabledFolders: Type.Optional(
      Type.Union([Type.Array(Type.String({ format: 'uuid' })), Type.Null()]),
    ),
    EnableAllFolders: Type.Optional(Type.Boolean()),
    InvalidLoginAttemptCount: Type.Optional(Type.Integer()),
    LoginAttemptsBeforeLockout: Type.Optional(Type.Integer()),
    MaxActiveSessions: Type.Optional(Type.Integer()),
    EnablePublicSharing: Type.Optional(Type.Boolean()),
    BlockedMediaFolders: Type.Optional(
      Type.Union([Type.Array(Type.String({ format: 'uuid' })), Type.Null()]),
    ),
    BlockedChannels: Type.Optional(
      Type.Union([Type.Array(Type.String({ format: 'uuid' })), Type.Null()]),
    ),
    RemoteClientBitrateLimit: Type.Optional(Type.Integer()),
    AuthenticationProviderId: Type.String({ minLength: 1 }),
    PasswordResetProviderId: Type.String({ minLength: 1 }),
    SyncPlayAccess: Type.Optional(SyncPlayUserAccessTypeSchema),
  },
  { ref: 'UserPolicy', additionalProperties: false },
)

export type UserPolicy = Static<typeof UserPolicySchema>

export const UserDtoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    ServerId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the server identifier.' }),
        Type.Null(),
      ]),
    ),
    ServerName: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Gets or sets the name of the server.\nThis is not used by the server and is for client-side usage only.',
        }),
        Type.Null(),
      ]),
    ),
    Id: Type.Optional(Type.String({ format: 'uuid', description: 'Gets or sets the id.' })),
    PrimaryImageTag: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the primary image tag.' }),
        Type.Null(),
      ]),
    ),
    HasPassword: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether this instance has password.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    HasConfiguredPassword: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Gets or sets a value indicating whether this instance has configured password.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    HasConfiguredEasyPassword: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Gets or sets a value indicating whether this instance has configured easy password.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    EnableAutoLogin: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Gets or sets whether async login is enabled or not.' }),
        Type.Null(),
      ]),
    ),
    LastLoginDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Gets or sets the last login date.' }),
        Type.Null(),
      ]),
    ),
    LastActivityDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Gets or sets the last activity date.' }),
        Type.Null(),
      ]),
    ),
    Configuration: Type.Optional(Type.Union([UserConfigurationSchema, Type.Null()])),
    Policy: Type.Optional(Type.Union([UserPolicySchema, Type.Null()])),
    PrimaryImageAspectRatio: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Gets or sets the primary image aspect ratio.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UserDto', additionalProperties: false, description: 'Class UserDto.' },
)

export type UserDto = Static<typeof UserDtoSchema>

export const PlayMethodSchema = Type.Union(
  [Type.Literal('Transcode'), Type.Literal('DirectStream'), Type.Literal('DirectPlay')],
  { ref: 'PlayMethod', description: 'The play method.' },
)

export type PlayMethod = Static<typeof PlayMethodSchema>

export const RepeatModeSchema = Type.Union(
  [Type.Literal('RepeatNone'), Type.Literal('RepeatAll'), Type.Literal('RepeatOne')],
  { ref: 'RepeatMode', description: 'The repeat mode of a play queue.' },
)

export type RepeatMode = Static<typeof RepeatModeSchema>

export const PlaybackOrderSchema = Type.Union([Type.Literal('Default'), Type.Literal('Shuffle')], {
  ref: 'PlaybackOrder',
  description: 'Enum PlaybackOrder.',
})

export type PlaybackOrder = Static<typeof PlaybackOrderSchema>

export const PlayerStateInfoSchema = Type.Object(
  {
    PositionTicks: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the now playing position ticks.' }),
        Type.Null(),
      ]),
    ),
    CanSeek: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance can seek.',
      }),
    ),
    IsPaused: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is paused.',
      }),
    ),
    IsMuted: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is muted.',
      }),
    ),
    VolumeLevel: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the volume level.' }), Type.Null()]),
    ),
    AudioStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the index of the now playing audio stream.' }),
        Type.Null(),
      ]),
    ),
    SubtitleStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the index of the now playing subtitle stream.' }),
        Type.Null(),
      ]),
    ),
    MediaSourceId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the now playing media version identifier.' }),
        Type.Null(),
      ]),
    ),
    PlayMethod: Type.Optional(Type.Union([PlayMethodSchema, Type.Null()])),
    RepeatMode: Type.Optional(RepeatModeSchema),
    PlaybackOrder: Type.Optional(PlaybackOrderSchema),
    LiveStreamId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the now playing live stream identifier.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PlayerStateInfo', additionalProperties: false },
)

export type PlayerStateInfo = Static<typeof PlayerStateInfoSchema>

export const SessionUserInfoSchema = Type.Object(
  {
    UserId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the user identifier.' }),
    ),
    UserName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name of the user.' }), Type.Null()]),
    ),
  },
  { ref: 'SessionUserInfo', additionalProperties: false, description: 'Class SessionUserInfo.' },
)

export type SessionUserInfo = Static<typeof SessionUserInfoSchema>

export const GeneralCommandTypeSchema = Type.Union(
  [
    Type.Literal('MoveUp'),
    Type.Literal('MoveDown'),
    Type.Literal('MoveLeft'),
    Type.Literal('MoveRight'),
    Type.Literal('PageUp'),
    Type.Literal('PageDown'),
    Type.Literal('PreviousLetter'),
    Type.Literal('NextLetter'),
    Type.Literal('ToggleOsd'),
    Type.Literal('ToggleContextMenu'),
    Type.Literal('Select'),
    Type.Literal('Back'),
    Type.Literal('TakeScreenshot'),
    Type.Literal('SendKey'),
    Type.Literal('SendString'),
    Type.Literal('GoHome'),
    Type.Literal('GoToSettings'),
    Type.Literal('VolumeUp'),
    Type.Literal('VolumeDown'),
    Type.Literal('Mute'),
    Type.Literal('Unmute'),
    Type.Literal('ToggleMute'),
    Type.Literal('SetVolume'),
    Type.Literal('SetAudioStreamIndex'),
    Type.Literal('SetSubtitleStreamIndex'),
    Type.Literal('ToggleFullscreen'),
    Type.Literal('DisplayContent'),
    Type.Literal('GoToSearch'),
    Type.Literal('DisplayMessage'),
    Type.Literal('SetRepeatMode'),
    Type.Literal('ChannelUp'),
    Type.Literal('ChannelDown'),
    Type.Literal('Guide'),
    Type.Literal('ToggleStats'),
    Type.Literal('PlayMediaSource'),
    Type.Literal('PlayTrailers'),
    Type.Literal('SetShuffleQueue'),
    Type.Literal('PlayState'),
    Type.Literal('PlayNext'),
    Type.Literal('ToggleOsdMenu'),
    Type.Literal('Play'),
    Type.Literal('SetMaxStreamingBitrate'),
    Type.Literal('SetPlaybackOrder'),
  ],
  {
    ref: 'GeneralCommandType',
    description: 'This exists simply to identify a set of known commands.',
  },
)

export type GeneralCommandType = Static<typeof GeneralCommandTypeSchema>

export const DlnaProfileTypeSchema = Type.Union(
  [
    Type.Literal('Audio'),
    Type.Literal('Video'),
    Type.Literal('Photo'),
    Type.Literal('Subtitle'),
    Type.Literal('Lyric'),
  ],
  { ref: 'DlnaProfileType' },
)

export type DlnaProfileType = Static<typeof DlnaProfileTypeSchema>

export const DirectPlayProfileSchema = Type.Object(
  {
    Container: Type.Optional(Type.String({ description: 'Gets or sets the container.' })),
    AudioCodec: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the audio codec.' }), Type.Null()]),
    ),
    VideoCodec: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the video codec.' }), Type.Null()]),
    ),
    Type: Type.Optional(DlnaProfileTypeSchema),
  },
  {
    ref: 'DirectPlayProfile',
    additionalProperties: false,
    description: 'Defines the MediaBrowser.Model.Dlna.DirectPlayProfile.',
  },
)

export type DirectPlayProfile = Static<typeof DirectPlayProfileSchema>

export const TranscodeSeekInfoSchema = Type.Union([Type.Literal('Auto'), Type.Literal('Bytes')], {
  ref: 'TranscodeSeekInfo',
  description: 'The transcode seek info.',
})

export type TranscodeSeekInfo = Static<typeof TranscodeSeekInfoSchema>

export const EncodingContextSchema = Type.Union(
  [Type.Literal('Streaming'), Type.Literal('Static')],
  { ref: 'EncodingContext', description: 'The encoding context.' },
)

export type EncodingContext = Static<typeof EncodingContextSchema>

export const ProfileConditionTypeSchema = Type.Union(
  [
    Type.Literal('Equals'),
    Type.Literal('NotEquals'),
    Type.Literal('LessThanEqual'),
    Type.Literal('GreaterThanEqual'),
    Type.Literal('EqualsAny'),
  ],
  { ref: 'ProfileConditionType' },
)

export type ProfileConditionType = Static<typeof ProfileConditionTypeSchema>

export const ProfileConditionValueSchema = Type.Union(
  [
    Type.Literal('AudioChannels'),
    Type.Literal('AudioBitrate'),
    Type.Literal('AudioProfile'),
    Type.Literal('Width'),
    Type.Literal('Height'),
    Type.Literal('Has64BitOffsets'),
    Type.Literal('PacketLength'),
    Type.Literal('VideoBitDepth'),
    Type.Literal('VideoBitrate'),
    Type.Literal('VideoFramerate'),
    Type.Literal('VideoLevel'),
    Type.Literal('VideoProfile'),
    Type.Literal('VideoTimestamp'),
    Type.Literal('IsAnamorphic'),
    Type.Literal('RefFrames'),
    Type.Literal('NumAudioStreams'),
    Type.Literal('NumVideoStreams'),
    Type.Literal('IsSecondaryAudio'),
    Type.Literal('VideoCodecTag'),
    Type.Literal('IsAvc'),
    Type.Literal('IsInterlaced'),
    Type.Literal('AudioSampleRate'),
    Type.Literal('AudioBitDepth'),
    Type.Literal('VideoRangeType'),
    Type.Literal('NumStreams'),
    Type.Literal('VideoRotation'),
  ],
  { ref: 'ProfileConditionValue' },
)

export type ProfileConditionValue = Static<typeof ProfileConditionValueSchema>

export const ProfileConditionSchema = Type.Object(
  {
    Condition: Type.Optional(ProfileConditionTypeSchema),
    Property: Type.Optional(ProfileConditionValueSchema),
    Value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    IsRequired: Type.Optional(Type.Boolean()),
  },
  { ref: 'ProfileCondition', additionalProperties: false },
)

export type ProfileCondition = Static<typeof ProfileConditionSchema>

export const TranscodingProfileSchema = Type.Object(
  {
    Container: Type.Optional(Type.String({ description: 'Gets or sets the container.' })),
    Type: Type.Optional(DlnaProfileTypeSchema),
    VideoCodec: Type.Optional(Type.String({ description: 'Gets or sets the video codec.' })),
    AudioCodec: Type.Optional(Type.String({ description: 'Gets or sets the audio codec.' })),
    Protocol: Type.Optional(MediaStreamProtocolSchema),
    EstimateContentLength: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the content length should be estimated.',
        default: false,
      }),
    ),
    EnableMpegtsM2TsMode: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether M2TS mode is enabled.',
        default: false,
      }),
    ),
    TranscodeSeekInfo: Type.Optional(
      Type.Intersect([TranscodeSeekInfoSchema], {
        default: 'Auto',
        description: 'Gets or sets the transcoding seek info mode.',
      }),
    ),
    CopyTimestamps: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether timestamps should be copied.',
        default: false,
      }),
    ),
    Context: Type.Optional(
      Type.Intersect([EncodingContextSchema], {
        default: 'Streaming',
        description: 'Gets or sets the encoding context.',
      }),
    ),
    EnableSubtitlesInManifest: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether subtitles are allowed in the manifest.',
        default: false,
      }),
    ),
    MaxAudioChannels: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the maximum audio channels.' }),
        Type.Null(),
      ]),
    ),
    MinSegments: Type.Optional(
      Type.Integer({ description: 'Gets or sets the minimum amount of segments.', default: 0 }),
    ),
    SegmentLength: Type.Optional(
      Type.Integer({ description: 'Gets or sets the segment length.', default: 0 }),
    ),
    BreakOnNonKeyFrames: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Gets or sets a value indicating whether breaking the video stream on non-keyframes is supported.',
          deprecated: true,
          default: false,
        }),
        Type.Null(),
      ]),
    ),
    Conditions: Type.Optional(
      Type.Array(ProfileConditionSchema, { description: 'Gets or sets the profile conditions.' }),
    ),
    EnableAudioVbrEncoding: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether variable bitrate encoding is supported.',
        default: true,
      }),
    ),
  },
  {
    ref: 'TranscodingProfile',
    additionalProperties: false,
    description:
      'A class for transcoding profile information.\nNote for client developers: Conditions defined in MediaBrowser.Model.Dlna.CodecProfile has higher priority and can override values defined here.',
  },
)

export type TranscodingProfile = Static<typeof TranscodingProfileSchema>

export const ContainerProfileSchema = Type.Object(
  {
    Type: Type.Optional(DlnaProfileTypeSchema),
    Conditions: Type.Optional(
      Type.Array(ProfileConditionSchema, {
        description:
          'Gets or sets the list of MediaBrowser.Model.Dlna.ProfileCondition which this container will be applied to.',
      }),
    ),
    Container: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Gets or sets the container(s) which this container must meet.',
        }),
        Type.Null(),
      ]),
    ),
    SubContainer: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Gets or sets the sub container(s) which this container must meet.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ContainerProfile',
    additionalProperties: false,
    description: 'Defines the MediaBrowser.Model.Dlna.ContainerProfile.',
  },
)

export type ContainerProfile = Static<typeof ContainerProfileSchema>

export const CodecTypeSchema = Type.Union(
  [Type.Literal('Video'), Type.Literal('VideoAudio'), Type.Literal('Audio')],
  { ref: 'CodecType', description: 'The codec type of a codec profile.' },
)

export type CodecType = Static<typeof CodecTypeSchema>

export const CodecProfileSchema = Type.Object(
  {
    Type: Type.Optional(CodecTypeSchema),
    Conditions: Type.Optional(
      Type.Array(ProfileConditionSchema, {
        description:
          'Gets or sets the list of MediaBrowser.Model.Dlna.ProfileCondition which this profile must meet.',
      }),
    ),
    ApplyConditions: Type.Optional(
      Type.Array(ProfileConditionSchema, {
        description:
          'Gets or sets the list of MediaBrowser.Model.Dlna.ProfileCondition to apply if this profile is met.',
      }),
    ),
    Codec: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the codec(s) that this profile applies to.' }),
        Type.Null(),
      ]),
    ),
    Container: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Gets or sets the container(s) which this profile will be applied to.',
        }),
        Type.Null(),
      ]),
    ),
    SubContainer: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Gets or sets the sub-container(s) which this profile will be applied to.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CodecProfile',
    additionalProperties: false,
    description: 'Defines the MediaBrowser.Model.Dlna.CodecProfile.',
  },
)

export type CodecProfile = Static<typeof CodecProfileSchema>

export const SubtitleProfileSchema = Type.Object(
  {
    Format: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the format.' }), Type.Null()]),
    ),
    Method: Type.Optional(SubtitleDeliveryMethodSchema),
    DidlMode: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the DIDL mode.' }), Type.Null()]),
    ),
    Language: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the language.' }), Type.Null()]),
    ),
    Container: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the container.' }), Type.Null()]),
    ),
  },
  {
    ref: 'SubtitleProfile',
    additionalProperties: false,
    description: 'A class for subtitle profile information.',
  },
)

export type SubtitleProfile = Static<typeof SubtitleProfileSchema>

export const DeviceProfileSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Gets or sets the name of this device profile. User profiles must have a unique name.',
        }),
        Type.Null(),
      ]),
    ),
    Id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Gets or sets the unique internal identifier.',
        }),
        Type.Null(),
      ]),
    ),
    MaxStreamingBitrate: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Gets or sets the maximum allowed bitrate for all streamed content.',
        }),
        Type.Null(),
      ]),
    ),
    MaxStaticBitrate: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Gets or sets the maximum allowed bitrate for statically streamed content (= direct played files).',
        }),
        Type.Null(),
      ]),
    ),
    MusicStreamingTranscodingBitrate: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Gets or sets the maximum allowed bitrate for transcoded music streams.',
        }),
        Type.Null(),
      ]),
    ),
    MaxStaticMusicBitrate: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Gets or sets the maximum allowed bitrate for statically streamed (= direct played) music files.',
        }),
        Type.Null(),
      ]),
    ),
    DirectPlayProfiles: Type.Optional(
      Type.Array(DirectPlayProfileSchema, {
        description: 'Gets or sets the direct play profiles.',
      }),
    ),
    TranscodingProfiles: Type.Optional(
      Type.Array(TranscodingProfileSchema, {
        description: 'Gets or sets the transcoding profiles.',
      }),
    ),
    ContainerProfiles: Type.Optional(
      Type.Array(ContainerProfileSchema, {
        description:
          'Gets or sets the container profiles. Failing to meet these optional conditions causes transcoding to occur.',
      }),
    ),
    CodecProfiles: Type.Optional(
      Type.Array(CodecProfileSchema, { description: 'Gets or sets the codec profiles.' }),
    ),
    SubtitleProfiles: Type.Optional(
      Type.Array(SubtitleProfileSchema, { description: 'Gets or sets the subtitle profiles.' }),
    ),
  },
  {
    ref: 'DeviceProfile',
    additionalProperties: false,
    description:
      'A MediaBrowser.Model.Dlna.DeviceProfile represents a set of metadata which determines which content a certain device is able to play.\n\n\nSpecifically, it defines the supported <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.ContainerProfiles">containers</see> and\n<see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.CodecProfiles">codecs</see> (video and/or audio, including codec profiles and levels)\nthe device is able to direct play (without transcoding or remuxing),\nas well as which <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.TranscodingProfiles">containers/codecs to transcode to</see> in case it isn\'t.',
  },
)

export type DeviceProfile = Static<typeof DeviceProfileSchema>

export const ClientCapabilitiesDtoSchema = Type.Object(
  {
    PlayableMediaTypes: Type.Optional(
      Type.Array(MediaTypeSchema, {
        description: 'Gets or sets the list of playable media types.',
      }),
    ),
    SupportedCommands: Type.Optional(
      Type.Array(GeneralCommandTypeSchema, {
        description: 'Gets or sets the list of supported commands.',
      }),
    ),
    SupportsMediaControl: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether session supports media control.',
      }),
    ),
    SupportsPersistentIdentifier: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether session supports a persistent identifier.',
      }),
    ),
    DeviceProfile: Type.Optional(Type.Union([DeviceProfileSchema, Type.Null()])),
    AppStoreUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the app store url.' }), Type.Null()]),
    ),
    IconUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the icon url.' }), Type.Null()]),
    ),
  },
  {
    ref: 'ClientCapabilitiesDto',
    additionalProperties: false,
    description: 'Client capabilities dto.',
  },
)

export type ClientCapabilitiesDto = Static<typeof ClientCapabilitiesDtoSchema>

export const HardwareAccelerationTypeSchema = Type.Union(
  [
    Type.Literal('none'),
    Type.Literal('amf'),
    Type.Literal('qsv'),
    Type.Literal('nvenc'),
    Type.Literal('v4l2m2m'),
    Type.Literal('vaapi'),
    Type.Literal('videotoolbox'),
    Type.Literal('rkmpp'),
  ],
  { ref: 'HardwareAccelerationType', description: 'Enum containing hardware acceleration types.' },
)

export type HardwareAccelerationType = Static<typeof HardwareAccelerationTypeSchema>

export const TranscodeReasonSchema = Type.Union(
  [
    Type.Literal('ContainerNotSupported'),
    Type.Literal('VideoCodecNotSupported'),
    Type.Literal('AudioCodecNotSupported'),
    Type.Literal('SubtitleCodecNotSupported'),
    Type.Literal('AudioIsExternal'),
    Type.Literal('SecondaryAudioNotSupported'),
    Type.Literal('VideoProfileNotSupported'),
    Type.Literal('VideoLevelNotSupported'),
    Type.Literal('VideoResolutionNotSupported'),
    Type.Literal('VideoBitDepthNotSupported'),
    Type.Literal('VideoFramerateNotSupported'),
    Type.Literal('RefFramesNotSupported'),
    Type.Literal('AnamorphicVideoNotSupported'),
    Type.Literal('InterlacedVideoNotSupported'),
    Type.Literal('AudioChannelsNotSupported'),
    Type.Literal('AudioProfileNotSupported'),
    Type.Literal('AudioSampleRateNotSupported'),
    Type.Literal('AudioBitDepthNotSupported'),
    Type.Literal('ContainerBitrateExceedsLimit'),
    Type.Literal('VideoBitrateNotSupported'),
    Type.Literal('AudioBitrateNotSupported'),
    Type.Literal('UnknownVideoStreamInfo'),
    Type.Literal('UnknownAudioStreamInfo'),
    Type.Literal('DirectPlayError'),
    Type.Literal('VideoRangeTypeNotSupported'),
    Type.Literal('VideoCodecTagNotSupported'),
    Type.Literal('StreamCountExceedsLimit'),
    Type.Literal('VideoRotationNotSupported'),
  ],
  { ref: 'TranscodeReason' },
)

export type TranscodeReason = Static<typeof TranscodeReasonSchema>

export const TranscodingInfoSchema = Type.Object(
  {
    AudioCodec: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the thread count used for encoding.' }),
        Type.Null(),
      ]),
    ),
    VideoCodec: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the thread count used for encoding.' }),
        Type.Null(),
      ]),
    ),
    Container: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the thread count used for encoding.' }),
        Type.Null(),
      ]),
    ),
    IsVideoDirect: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether the video is passed through.',
      }),
    ),
    IsAudioDirect: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether the audio is passed through.',
      }),
    ),
    Bitrate: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the bitrate.' }), Type.Null()]),
    ),
    Framerate: Type.Optional(
      Type.Union([Type.Number({ description: 'Gets or sets the framerate.' }), Type.Null()]),
    ),
    CompletionPercentage: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Gets or sets the completion percentage.' }),
        Type.Null(),
      ]),
    ),
    Width: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the video width.' }), Type.Null()]),
    ),
    Height: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the video height.' }), Type.Null()]),
    ),
    AudioChannels: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the audio channels.' }), Type.Null()]),
    ),
    HardwareAccelerationType: Type.Optional(
      Type.Union([HardwareAccelerationTypeSchema, Type.Null()]),
    ),
    TranscodeReasons: Type.Optional(
      Type.Array(TranscodeReasonSchema, { description: 'Gets or sets the transcode reasons.' }),
    ),
  },
  {
    ref: 'TranscodingInfo',
    additionalProperties: false,
    description: 'Class holding information on a running transcode.',
  },
)

export type TranscodingInfo = Static<typeof TranscodingInfoSchema>

export const QueueItemSchema = Type.Object(
  {
    Id: Type.Optional(Type.String({ format: 'uuid', description: 'Gets or sets the item id.' })),
    PlaylistItemId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the playlist item id.' }), Type.Null()]),
    ),
  },
  { ref: 'QueueItem', additionalProperties: false, description: 'An item in a play queue.' },
)

export type QueueItem = Static<typeof QueueItemSchema>

export const SessionInfoDtoSchema = Type.Object(
  {
    PlayState: Type.Optional(Type.Union([PlayerStateInfoSchema, Type.Null()])),
    AdditionalUsers: Type.Optional(
      Type.Union([
        Type.Array(SessionUserInfoSchema, { description: 'Gets or sets the additional users.' }),
        Type.Null(),
      ]),
    ),
    Capabilities: Type.Optional(Type.Union([ClientCapabilitiesDtoSchema, Type.Null()])),
    RemoteEndPoint: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the remote end point.' }), Type.Null()]),
    ),
    PlayableMediaTypes: Type.Optional(
      Type.Array(MediaTypeSchema, { description: 'Gets or sets the playable media types.' }),
    ),
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the id.' }), Type.Null()]),
    ),
    UserId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the user id.' }),
    ),
    UserName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the username.' }), Type.Null()]),
    ),
    Client: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the type of the client.' }),
        Type.Null(),
      ]),
    ),
    LastActivityDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the last activity date.' }),
    ),
    LastPlaybackCheckIn: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the last playback check in.' }),
    ),
    LastPausedDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Gets or sets the last paused date.' }),
        Type.Null(),
      ]),
    ),
    DeviceName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the device.' }),
        Type.Null(),
      ]),
    ),
    DeviceType: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the type of the device.' }),
        Type.Null(),
      ]),
    ),
    NowPlayingItem: Type.Optional(Type.Union([BaseItemDtoSchema, Type.Null()])),
    NowViewingItem: Type.Optional(Type.Union([BaseItemDtoSchema, Type.Null()])),
    DeviceId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the device id.' }), Type.Null()]),
    ),
    ApplicationVersion: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the application version.' }),
        Type.Null(),
      ]),
    ),
    TranscodingInfo: Type.Optional(Type.Union([TranscodingInfoSchema, Type.Null()])),
    IsActive: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this session is active.',
      }),
    ),
    SupportsMediaControl: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether the session supports media control.',
      }),
    ),
    SupportsRemoteControl: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether the session supports remote control.',
      }),
    ),
    NowPlayingQueue: Type.Optional(
      Type.Union([
        Type.Array(QueueItemSchema, { description: 'Gets or sets the now playing queue.' }),
        Type.Null(),
      ]),
    ),
    HasCustomDeviceName: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether this session has a custom device name.',
      }),
    ),
    PlaylistItemId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the playlist item id.' }), Type.Null()]),
    ),
    ServerId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the server id.' }), Type.Null()]),
    ),
    UserPrimaryImageTag: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the user primary image tag.' }),
        Type.Null(),
      ]),
    ),
    SupportedCommands: Type.Optional(
      Type.Array(GeneralCommandTypeSchema, { description: 'Gets or sets the supported commands.' }),
    ),
  },
  { ref: 'SessionInfoDto', additionalProperties: false, description: 'Session info DTO.' },
)

export type SessionInfoDto = Static<typeof SessionInfoDtoSchema>

export const AuthenticationResultSchema = Type.Object(
  {
    User: Type.Optional(Type.Union([UserDtoSchema, Type.Null()])),
    SessionInfo: Type.Optional(Type.Union([SessionInfoDtoSchema, Type.Null()])),
    AccessToken: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the access token.' }), Type.Null()]),
    ),
    ServerId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the server id.' }), Type.Null()]),
    ),
  },
  {
    ref: 'AuthenticationResult',
    additionalProperties: false,
    description: 'A class representing an authentication result.',
  },
)

export type AuthenticationResult = Static<typeof AuthenticationResultSchema>

export const BackupOptionsDtoSchema = Type.Object(
  {
    Metadata: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the archive contains the Metadata contents.',
      }),
    ),
    Trickplay: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the archive contains the Trickplay contents.',
      }),
    ),
    Subtitles: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the archive contains the Subtitle contents.',
      }),
    ),
    Database: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the archive contains the Database contents.',
      }),
    ),
  },
  {
    ref: 'BackupOptionsDto',
    additionalProperties: false,
    description: 'Defines the optional contents of the backup archive.',
  },
)

export type BackupOptionsDto = Static<typeof BackupOptionsDtoSchema>

export const BackupManifestDtoSchema = Type.Object(
  {
    ServerVersion: Type.String({
      description: 'Gets or sets the jellyfin version this backup was created with.',
    }),
    BackupEngineVersion: Type.String({
      description: 'Gets or sets the backup engine version this backup was created with.',
    }),
    DateCreated: Type.String({
      format: 'date-time',
      description: 'Gets or sets the date this backup was created with.',
    }),
    Path: Type.String({ description: 'Gets or sets the path to the backup on the system.' }),
    Options: BackupOptionsDtoSchema,
  },
  {
    ref: 'BackupManifestDto',
    additionalProperties: false,
    description: 'Manifest type for backups internal structure.',
  },
)

export type BackupManifestDto = Static<typeof BackupManifestDtoSchema>

export const BackupRestoreRequestDtoSchema = Type.Object(
  {
    ArchiveFileName: Type.String({
      description:
        'Gets or Sets the name of the backup archive to restore from. Must be present in MediaBrowser.Common.Configuration.IApplicationPaths.BackupPath.',
    }),
  },
  {
    ref: 'BackupRestoreRequestDto',
    additionalProperties: false,
    description: 'Defines properties used to start a restore process.',
  },
)

export type BackupRestoreRequestDto = Static<typeof BackupRestoreRequestDtoSchema>

export const BaseItemDtoQueryResultSchema = Type.Object(
  {
    Items: Type.Optional(Type.Array(BaseItemDtoSchema, { description: 'Gets or sets the items.' })),
    TotalRecordCount: Type.Optional(
      Type.Integer({ description: 'Gets or sets the total number of records available.' }),
    ),
    StartIndex: Type.Optional(
      Type.Integer({ description: 'Gets or sets the index of the first record in Items.' }),
    ),
  },
  {
    ref: 'BaseItemDtoQueryResult',
    additionalProperties: false,
    description: 'Query result container.',
  },
)

export type BaseItemDtoQueryResult = Static<typeof BaseItemDtoQueryResultSchema>

export const BasePluginConfigurationSchema = Type.Object(
  {},
  {
    ref: 'BasePluginConfiguration',
    additionalProperties: false,
    description: 'Class BasePluginConfiguration.',
  },
)

export type BasePluginConfiguration = Static<typeof BasePluginConfigurationSchema>

export const BookInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    OriginalTitle: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the original title.' }), Type.Null()]),
    ),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
    SeriesName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the series the book belongs to.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'BookInfo', additionalProperties: false, description: 'The lookup info for books.' },
)

export type BookInfo = Static<typeof BookInfoSchema>

export const BookInfoRemoteSearchQuerySchema = Type.Object(
  {
    SearchInfo: Type.Optional(Type.Union([BookInfoSchema, Type.Null()])),
    ItemId: Type.Optional(Type.String({ format: 'uuid' })),
    SearchProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the provider name to search within if set.' }),
        Type.Null(),
      ]),
    ),
    IncludeDisabledProviders: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  },
  { ref: 'BookInfoRemoteSearchQuery', additionalProperties: false },
)

export type BookInfoRemoteSearchQuery = Static<typeof BookInfoRemoteSearchQuerySchema>

export const BoxSetInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    OriginalTitle: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the original title.' }), Type.Null()]),
    ),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
  },
  { ref: 'BoxSetInfo', additionalProperties: false, description: 'The lookup info for box sets.' },
)

export type BoxSetInfo = Static<typeof BoxSetInfoSchema>

export const BoxSetInfoRemoteSearchQuerySchema = Type.Object(
  {
    SearchInfo: Type.Optional(Type.Union([BoxSetInfoSchema, Type.Null()])),
    ItemId: Type.Optional(Type.String({ format: 'uuid' })),
    SearchProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the provider name to search within if set.' }),
        Type.Null(),
      ]),
    ),
    IncludeDisabledProviders: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  },
  { ref: 'BoxSetInfoRemoteSearchQuery', additionalProperties: false },
)

export type BoxSetInfoRemoteSearchQuery = Static<typeof BoxSetInfoRemoteSearchQuerySchema>

export const BrandingOptionsDtoSchema = Type.Object(
  {
    LoginDisclaimer: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the login disclaimer.' }), Type.Null()]),
    ),
    CustomCss: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the custom CSS.' }), Type.Null()]),
    ),
    SplashscreenEnabled: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether to enable the splashscreen.',
      }),
    ),
  },
  {
    ref: 'BrandingOptionsDto',
    additionalProperties: false,
    description:
      'The branding options DTO for API use.\nThis DTO excludes SplashscreenLocation to prevent it from being updated via API.',
  },
)

export type BrandingOptionsDto = Static<typeof BrandingOptionsDtoSchema>

export const BufferRequestDtoSchema = Type.Object(
  {
    When: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets or sets when the request has been made by the client.',
      }),
    ),
    PositionTicks: Type.Optional(Type.Integer({ description: 'Gets or sets the position ticks.' })),
    IsPlaying: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether the client playback is unpaused.',
      }),
    ),
    PlaylistItemId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Gets or sets the playlist item identifier of the playing item.',
      }),
    ),
  },
  { ref: 'BufferRequestDto', additionalProperties: false, description: 'Class BufferRequestDto.' },
)

export type BufferRequestDto = Static<typeof BufferRequestDtoSchema>

export const CastReceiverApplicationSchema = Type.Object(
  {
    Id: Type.String({ description: 'Gets or sets the cast receiver application id.' }),
    Name: Type.String({ description: 'Gets or sets the cast receiver application name.' }),
  },
  {
    ref: 'CastReceiverApplication',
    additionalProperties: false,
    description: 'The cast receiver application model.',
  },
)

export type CastReceiverApplication = Static<typeof CastReceiverApplicationSchema>

export const ChannelMediaTypeSchema = Type.Union(
  [Type.Literal('Audio'), Type.Literal('Video'), Type.Literal('Photo')],
  { ref: 'ChannelMediaType' },
)

export type ChannelMediaType = Static<typeof ChannelMediaTypeSchema>

export const ChannelMediaContentTypeSchema = Type.Union(
  [
    Type.Literal('Clip'),
    Type.Literal('Podcast'),
    Type.Literal('Trailer'),
    Type.Literal('Movie'),
    Type.Literal('Episode'),
    Type.Literal('Song'),
    Type.Literal('MovieExtra'),
    Type.Literal('TvExtra'),
  ],
  { ref: 'ChannelMediaContentType' },
)

export type ChannelMediaContentType = Static<typeof ChannelMediaContentTypeSchema>

export const ChannelItemSortFieldSchema = Type.Union(
  [
    Type.Literal('Name'),
    Type.Literal('CommunityRating'),
    Type.Literal('PremiereDate'),
    Type.Literal('DateCreated'),
    Type.Literal('Runtime'),
    Type.Literal('PlayCount'),
    Type.Literal('CommunityPlayCount'),
  ],
  { ref: 'ChannelItemSortField' },
)

export type ChannelItemSortField = Static<typeof ChannelItemSortFieldSchema>

export const ChannelFeaturesSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ description: 'Gets or sets the name.' })),
    Id: Type.Optional(Type.String({ format: 'uuid', description: 'Gets or sets the identifier.' })),
    CanSearch: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance can search.',
      }),
    ),
    MediaTypes: Type.Optional(
      Type.Array(ChannelMediaTypeSchema, { description: 'Gets or sets the media types.' }),
    ),
    ContentTypes: Type.Optional(
      Type.Array(ChannelMediaContentTypeSchema, { description: 'Gets or sets the content types.' }),
    ),
    MaxPageSize: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Gets or sets the maximum number of records the channel allows retrieving at a time.',
        }),
        Type.Null(),
      ]),
    ),
    AutoRefreshLevels: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the automatic refresh levels.' }),
        Type.Null(),
      ]),
    ),
    DefaultSortFields: Type.Optional(
      Type.Array(ChannelItemSortFieldSchema, {
        description: 'Gets or sets the default sort orders.',
      }),
    ),
    SupportsSortOrderToggle: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether a sort ascending/descending toggle is supported.',
      }),
    ),
    SupportsLatestMedia: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether [supports latest media].',
      }),
    ),
    CanFilter: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance can filter.',
      }),
    ),
    SupportsContentDownloading: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether [supports content downloading].',
      }),
    ),
  },
  { ref: 'ChannelFeatures', additionalProperties: false },
)

export type ChannelFeatures = Static<typeof ChannelFeaturesSchema>

export const TunerChannelMappingSchema = Type.Object(
  {
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ProviderChannelName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ProviderChannelId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TunerChannelMapping', additionalProperties: false },
)

export type TunerChannelMapping = Static<typeof TunerChannelMappingSchema>

export const NameIdPairSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the identifier.' }), Type.Null()]),
    ),
  },
  { ref: 'NameIdPair', additionalProperties: false },
)

export type NameIdPair = Static<typeof NameIdPairSchema>

export const NameValuePairSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    Value: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the value.' }), Type.Null()]),
    ),
  },
  { ref: 'NameValuePair', additionalProperties: false },
)

export type NameValuePair = Static<typeof NameValuePairSchema>

export const ChannelMappingOptionsDtoSchema = Type.Object(
  {
    TunerChannels: Type.Array(TunerChannelMappingSchema, {
      description: 'Gets or sets list of tuner channels.',
    }),
    ProviderChannels: Type.Array(NameIdPairSchema, {
      description: 'Gets or sets list of provider channels.',
    }),
    Mappings: Type.Optional(
      Type.Array(NameValuePairSchema, { description: 'Gets or sets list of mappings.' }),
    ),
    ProviderName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets provider name.' }), Type.Null()]),
    ),
  },
  {
    ref: 'ChannelMappingOptionsDto',
    additionalProperties: false,
    description: 'Channel mapping options dto.',
  },
)

export type ChannelMappingOptionsDto = Static<typeof ChannelMappingOptionsDtoSchema>

export const ClientLogDocumentResponseDtoSchema = Type.Object(
  { FileName: Type.Optional(Type.String({ description: 'Gets the resulting filename.' })) },
  {
    ref: 'ClientLogDocumentResponseDto',
    additionalProperties: false,
    description: 'Client log document response dto.',
  },
)

export type ClientLogDocumentResponseDto = Static<typeof ClientLogDocumentResponseDtoSchema>

export const CollectionCreationResultSchema = Type.Object(
  { Id: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'CollectionCreationResult', additionalProperties: false },
)

export type CollectionCreationResult = Static<typeof CollectionCreationResultSchema>

export const CollectionTypeOptionsSchema = Type.Union(
  [
    Type.Literal('movies'),
    Type.Literal('tvshows'),
    Type.Literal('music'),
    Type.Literal('musicvideos'),
    Type.Literal('homevideos'),
    Type.Literal('boxsets'),
    Type.Literal('books'),
    Type.Literal('mixed'),
  ],
  { ref: 'CollectionTypeOptions', description: 'The collection type options.' },
)

export type CollectionTypeOptions = Static<typeof CollectionTypeOptionsSchema>

export const ConfigurationPageInfoSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ description: 'Gets or sets the name.' })),
    EnableInMainMenu: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the configurations page is enabled in the main menu.',
      }),
    ),
    MenuSection: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the menu section.' }), Type.Null()]),
    ),
    MenuIcon: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the menu icon.' }), Type.Null()]),
    ),
    DisplayName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the display name.' }), Type.Null()]),
    ),
    PluginId: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Gets or sets the plugin id.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ConfigurationPageInfo',
    additionalProperties: false,
    description: 'The configuration page info.',
  },
)

export type ConfigurationPageInfo = Static<typeof ConfigurationPageInfoSchema>

export const CountryInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    DisplayName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the display name.' }), Type.Null()]),
    ),
    TwoLetterISORegionName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the two letter ISO region.' }),
        Type.Null(),
      ]),
    ),
    ThreeLetterISORegionName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the three letter ISO region.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CountryInfo', additionalProperties: false, description: 'Class CountryInfo.' },
)

export type CountryInfo = Static<typeof CountryInfoSchema>

export const PlaylistUserPermissionsSchema = Type.Object(
  {
    UserId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the user id.' }),
    ),
    CanEdit: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether the user has edit permissions.',
      }),
    ),
  },
  {
    ref: 'PlaylistUserPermissions',
    additionalProperties: false,
    description: 'Class to hold data on user permissions for playlists.',
  },
)

export type PlaylistUserPermissions = Static<typeof PlaylistUserPermissionsSchema>

export const CreatePlaylistDtoSchema = Type.Object(
  {
    Name: Type.String({ description: 'Gets or sets the name of the new playlist.' }),
    Ids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Gets or sets item ids to add to the playlist.',
      }),
    ),
    UserId: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Gets or sets the user id.' }),
        Type.Null(),
      ]),
    ),
    MediaType: Type.Optional(Type.Union([MediaTypeSchema, Type.Null()])),
    Users: Type.Optional(
      Type.Array(PlaylistUserPermissionsSchema, {
        description: 'Gets or sets the playlist users.',
      }),
    ),
    IsPublic: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether the playlist is public.',
      }),
    ),
  },
  {
    ref: 'CreatePlaylistDto',
    additionalProperties: false,
    description: 'Create new playlist dto.',
  },
)

export type CreatePlaylistDto = Static<typeof CreatePlaylistDtoSchema>

export const CreateUserByNameSchema = Type.Object(
  {
    Name: Type.String({ minLength: 1, description: 'Gets or sets the username.' }),
    Password: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the password.' }), Type.Null()]),
    ),
  },
  {
    ref: 'CreateUserByName',
    additionalProperties: false,
    description: 'The create user by name request body.',
  },
)

export type CreateUserByName = Static<typeof CreateUserByNameSchema>

export const CultureDtoSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ description: 'Gets the name.' })),
    DisplayName: Type.Optional(Type.String({ description: 'Gets the display name.' })),
    TwoLetterISOLanguageName: Type.Optional(
      Type.String({ description: 'Gets the name of the two letter ISO language.' }),
    ),
    ThreeLetterISOLanguageName: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Gets the name of the three letter ISO language.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    ThreeLetterISOLanguageNames: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'CultureDto', additionalProperties: false, description: 'Class CultureDto.' },
)

export type CultureDto = Static<typeof CultureDtoSchema>

export const CustomDatabaseOptionSchema = Type.Object(
  {
    Key: Type.String({ description: 'Gets or sets the key of the value.' }),
    Value: Type.String({ description: 'Gets or sets the value.' }),
  },
  {
    ref: 'CustomDatabaseOption',
    additionalProperties: false,
    description: 'The custom value option for custom database providers.',
  },
)

export type CustomDatabaseOption = Static<typeof CustomDatabaseOptionSchema>

export const CustomDatabaseOptionsSchema = Type.Object(
  {
    PluginName: Type.String({
      description: 'Gets or sets the Plugin name to search for database providers.',
    }),
    PluginAssembly: Type.String({
      description: 'Gets or sets the plugin assembly to search for providers.',
    }),
    ConnectionString: Type.String({
      description: 'Gets or sets the connection string for the custom database provider.',
    }),
    Options: Type.Optional(
      Type.Array(CustomDatabaseOptionSchema, {
        description: 'Gets or sets the list of extra options for the custom provider.',
      }),
    ),
  },
  {
    ref: 'CustomDatabaseOptions',
    additionalProperties: false,
    description: 'Defines the options for a custom database connector.',
  },
)

export type CustomDatabaseOptions = Static<typeof CustomDatabaseOptionsSchema>

export const DatabaseLockingBehaviorTypesSchema = Type.Union(
  [Type.Literal('NoLock'), Type.Literal('Pessimistic'), Type.Literal('Optimistic')],
  {
    ref: 'DatabaseLockingBehaviorTypes',
    description: 'Defines all possible methods for locking database access for concurrent queries.',
  },
)

export type DatabaseLockingBehaviorTypes = Static<typeof DatabaseLockingBehaviorTypesSchema>

export const DatabaseConfigurationOptionsSchema = Type.Object(
  {
    DatabaseType: Type.String({
      description: 'Gets or Sets the type of database jellyfin should use.',
    }),
    CustomProviderOptions: Type.Optional(Type.Union([CustomDatabaseOptionsSchema, Type.Null()])),
    LockingBehavior: Type.Optional(DatabaseLockingBehaviorTypesSchema),
  },
  {
    ref: 'DatabaseConfigurationOptions',
    additionalProperties: false,
    description: 'Options to configure jellyfins managed database.',
  },
)

export type DatabaseConfigurationOptions = Static<typeof DatabaseConfigurationOptionsSchema>

export const DayPatternSchema = Type.Union(
  [Type.Literal('Daily'), Type.Literal('Weekdays'), Type.Literal('Weekends')],
  { ref: 'DayPattern', description: 'The day pattern of a recurring timer.' },
)

export type DayPattern = Static<typeof DayPatternSchema>

export const DefaultDirectoryBrowserInfoDtoSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
  },
  {
    ref: 'DefaultDirectoryBrowserInfoDto',
    additionalProperties: false,
    description: 'Default directory browser info.',
  },
)

export type DefaultDirectoryBrowserInfoDto = Static<typeof DefaultDirectoryBrowserInfoDtoSchema>

export const DeinterlaceMethodSchema = Type.Union([Type.Literal('yadif'), Type.Literal('bwdif')], {
  ref: 'DeinterlaceMethod',
  description: 'Enum containing deinterlace methods.',
})

export type DeinterlaceMethod = Static<typeof DeinterlaceMethodSchema>

export const DeviceInfoDtoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    CustomName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the custom name.' }), Type.Null()]),
    ),
    AccessToken: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the access token.' }), Type.Null()]),
    ),
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the identifier.' }), Type.Null()]),
    ),
    LastUserName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the last name of the user.' }),
        Type.Null(),
      ]),
    ),
    AppName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the application.' }),
        Type.Null(),
      ]),
    ),
    AppVersion: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the application version.' }),
        Type.Null(),
      ]),
    ),
    LastUserId: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Gets or sets the last user identifier.' }),
        Type.Null(),
      ]),
    ),
    DateLastActivity: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Gets or sets the date last modified.' }),
        Type.Null(),
      ]),
    ),
    Capabilities: Type.Optional(ClientCapabilitiesDtoSchema),
    IconUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the icon URL.' }), Type.Null()]),
    ),
  },
  {
    ref: 'DeviceInfoDto',
    additionalProperties: false,
    description: 'A DTO representing device information.',
  },
)

export type DeviceInfoDto = Static<typeof DeviceInfoDtoSchema>

export const DeviceInfoDtoQueryResultSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Array(DeviceInfoDtoSchema, { description: 'Gets or sets the items.' }),
    ),
    TotalRecordCount: Type.Optional(
      Type.Integer({ description: 'Gets or sets the total number of records available.' }),
    ),
    StartIndex: Type.Optional(
      Type.Integer({ description: 'Gets or sets the index of the first record in Items.' }),
    ),
  },
  {
    ref: 'DeviceInfoDtoQueryResult',
    additionalProperties: false,
    description: 'Query result container.',
  },
)

export type DeviceInfoDtoQueryResult = Static<typeof DeviceInfoDtoQueryResultSchema>

export const DeviceOptionsDtoSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Gets or sets the id.' })),
    DeviceId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the device id.' }), Type.Null()]),
    ),
    CustomName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the custom name.' }), Type.Null()]),
    ),
  },
  {
    ref: 'DeviceOptionsDto',
    additionalProperties: false,
    description: 'A dto representing custom options for a device.',
  },
)

export type DeviceOptionsDto = Static<typeof DeviceOptionsDtoSchema>

export const ScrollDirectionSchema = Type.Union(
  [Type.Literal('Horizontal'), Type.Literal('Vertical')],
  { ref: 'ScrollDirection', description: 'An enum representing the axis that should be scrolled.' },
)

export type ScrollDirection = Static<typeof ScrollDirectionSchema>

export const SortOrderSchema = Type.Union([Type.Literal('Ascending'), Type.Literal('Descending')], {
  ref: 'SortOrder',
  description: 'An enum representing the sorting order.',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const DisplayPreferencesDtoSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the user id.' }), Type.Null()]),
    ),
    ViewType: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the type of the view.' }), Type.Null()]),
    ),
    SortBy: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the sort by.' }), Type.Null()]),
    ),
    IndexBy: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the index by.' }), Type.Null()]),
    ),
    RememberIndexing: Type.Optional(
      Type.Boolean({ description: 'Gets or sets a value indicating whether [remember indexing].' }),
    ),
    PrimaryImageHeight: Type.Optional(
      Type.Integer({ description: 'Gets or sets the height of the primary image.' }),
    ),
    PrimaryImageWidth: Type.Optional(
      Type.Integer({ description: 'Gets or sets the width of the primary image.' }),
    ),
    CustomPrefs: Type.Optional(
      Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
        description: 'Gets or sets the custom prefs.',
      }),
    ),
    ScrollDirection: Type.Optional(ScrollDirectionSchema),
    ShowBackdrop: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether to show backdrops on this item.',
      }),
    ),
    RememberSorting: Type.Optional(
      Type.Boolean({ description: 'Gets or sets a value indicating whether [remember sorting].' }),
    ),
    SortOrder: Type.Optional(SortOrderSchema),
    ShowSidebar: Type.Optional(
      Type.Boolean({ description: 'Gets or sets a value indicating whether [show sidebar].' }),
    ),
    Client: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the client.' }), Type.Null()]),
    ),
  },
  {
    ref: 'DisplayPreferencesDto',
    additionalProperties: false,
    description:
      'Defines the display preferences for any item that supports them (usually Folders).',
  },
)

export type DisplayPreferencesDto = Static<typeof DisplayPreferencesDtoSchema>

export const DownMixStereoAlgorithmsSchema = Type.Union(
  [
    Type.Literal('None'),
    Type.Literal('Dave750'),
    Type.Literal('NightmodeDialogue'),
    Type.Literal('Rfc7845'),
    Type.Literal('Ac4'),
  ],
  {
    ref: 'DownMixStereoAlgorithms',
    description: 'An enum representing an algorithm to downmix surround sound to stereo.',
  },
)

export type DownMixStereoAlgorithms = Static<typeof DownMixStereoAlgorithmsSchema>

export const EncoderPresetSchema = Type.Union(
  [
    Type.Literal('auto'),
    Type.Literal('placebo'),
    Type.Literal('veryslow'),
    Type.Literal('slower'),
    Type.Literal('slow'),
    Type.Literal('medium'),
    Type.Literal('fast'),
    Type.Literal('faster'),
    Type.Literal('veryfast'),
    Type.Literal('superfast'),
    Type.Literal('ultrafast'),
  ],
  { ref: 'EncoderPreset', description: 'Enum containing encoder presets.' },
)

export type EncoderPreset = Static<typeof EncoderPresetSchema>

export const TonemappingAlgorithmSchema = Type.Union(
  [
    Type.Literal('none'),
    Type.Literal('clip'),
    Type.Literal('linear'),
    Type.Literal('gamma'),
    Type.Literal('reinhard'),
    Type.Literal('hable'),
    Type.Literal('mobius'),
    Type.Literal('bt2390'),
  ],
  { ref: 'TonemappingAlgorithm', description: 'Enum containing tonemapping algorithms.' },
)

export type TonemappingAlgorithm = Static<typeof TonemappingAlgorithmSchema>

export const TonemappingModeSchema = Type.Union(
  [
    Type.Literal('auto'),
    Type.Literal('max'),
    Type.Literal('rgb'),
    Type.Literal('lum'),
    Type.Literal('itp'),
  ],
  { ref: 'TonemappingMode', description: 'Enum containing tonemapping modes.' },
)

export type TonemappingMode = Static<typeof TonemappingModeSchema>

export const TonemappingRangeSchema = Type.Union(
  [Type.Literal('auto'), Type.Literal('tv'), Type.Literal('pc')],
  { ref: 'TonemappingRange', description: 'Enum containing tonemapping ranges.' },
)

export type TonemappingRange = Static<typeof TonemappingRangeSchema>

export const HlsAudioSeekStrategySchema = Type.Union(
  [Type.Literal('TrimCopiedAudio'), Type.Literal('TranscodeAudio')],
  {
    ref: 'HlsAudioSeekStrategy',
    description:
      'An enum representing the options to seek the input audio stream when\ntranscoding HLS segments.',
  },
)

export type HlsAudioSeekStrategy = Static<typeof HlsAudioSeekStrategySchema>

export const EncodingOptionsSchema = Type.Object(
  {
    EncodingThreadCount: Type.Optional(
      Type.Integer({ description: 'Gets or sets the thread count used for encoding.' }),
    ),
    TranscodingTempPath: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the temporary transcoding path.' }),
        Type.Null(),
      ]),
    ),
    FallbackFontPath: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the path to the fallback font.' }),
        Type.Null(),
      ]),
    ),
    EnableFallbackFont: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether to use the fallback font.',
      }),
    ),
    EnableAudioVbr: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether audio VBR is enabled.',
      }),
    ),
    DownMixAudioBoost: Type.Optional(
      Type.Number({ description: 'Gets or sets the audio boost applied when downmixing audio.' }),
    ),
    DownMixStereoAlgorithm: Type.Optional(DownMixStereoAlgorithmsSchema),
    MaxMuxingQueueSize: Type.Optional(
      Type.Integer({ description: 'Gets or sets the maximum size of the muxing queue.' }),
    ),
    EnableThrottling: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether throttling is enabled.',
      }),
    ),
    ThrottleDelaySeconds: Type.Optional(
      Type.Integer({ description: 'Gets or sets the delay after which throttling happens.' }),
    ),
    EnableSegmentDeletion: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether segment deletion is enabled.',
      }),
    ),
    SegmentKeepSeconds: Type.Optional(
      Type.Integer({
        description: 'Gets or sets seconds for which segments should be kept before being deleted.',
      }),
    ),
    HardwareAccelerationType: Type.Optional(HardwareAccelerationTypeSchema),
    EncoderAppPath: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the FFmpeg path as set by the user via the UI.' }),
        Type.Null(),
      ]),
    ),
    EncoderAppPathDisplay: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Gets or sets the current FFmpeg path being used by the system and displayed on the transcode page.',
        }),
        Type.Null(),
      ]),
    ),
    VaapiDevice: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the VA-API device.' }), Type.Null()]),
    ),
    QsvDevice: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the QSV device.' }), Type.Null()]),
    ),
    EnableTonemapping: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether tonemapping is enabled.',
      }),
    ),
    EnableVppTonemapping: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether VPP tonemapping is enabled.',
      }),
    ),
    EnableVideoToolboxTonemapping: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether videotoolbox tonemapping is enabled.',
      }),
    ),
    TonemappingAlgorithm: Type.Optional(TonemappingAlgorithmSchema),
    TonemappingMode: Type.Optional(TonemappingModeSchema),
    TonemappingRange: Type.Optional(TonemappingRangeSchema),
    TonemappingDesat: Type.Optional(
      Type.Number({ description: 'Gets or sets the tone-mapping desaturation.' }),
    ),
    TonemappingPeak: Type.Optional(
      Type.Number({ description: 'Gets or sets the tone-mapping peak.' }),
    ),
    TonemappingParam: Type.Optional(
      Type.Number({ description: 'Gets or sets the tone-mapping parameters.' }),
    ),
    VppTonemappingBrightness: Type.Optional(
      Type.Number({ description: 'Gets or sets the VPP tone-mapping brightness.' }),
    ),
    VppTonemappingContrast: Type.Optional(
      Type.Number({ description: 'Gets or sets the VPP tone-mapping contrast.' }),
    ),
    H264Crf: Type.Optional(Type.Integer({ description: 'Gets or sets the H264 CRF.' })),
    H265Crf: Type.Optional(Type.Integer({ description: 'Gets or sets the H265 CRF.' })),
    EncoderPreset: Type.Optional(EncoderPresetSchema),
    DeinterlaceDoubleRate: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the framerate is doubled when deinterlacing.',
      }),
    ),
    DeinterlaceMethod: Type.Optional(DeinterlaceMethodSchema),
    EnableDecodingColorDepth10Hevc: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether 10bit HEVC decoding is enabled.',
      }),
    ),
    EnableDecodingColorDepth10Vp9: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether 10bit VP9 decoding is enabled.',
      }),
    ),
    EnableDecodingColorDepth10HevcRext: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether 8/10bit HEVC RExt decoding is enabled.',
      }),
    ),
    EnableDecodingColorDepth12HevcRext: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether 12bit HEVC RExt decoding is enabled.',
      }),
    ),
    EnableEnhancedNvdecDecoder: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether the enhanced NVDEC is enabled.',
      }),
    ),
    PreferSystemNativeHwDecoder: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the system native hardware decoder should be used.',
      }),
    ),
    EnableIntelLowPowerH264HwEncoder: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the Intel H264 low-power hardware encoder should be used.',
      }),
    ),
    EnableIntelLowPowerHevcHwEncoder: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the Intel HEVC low-power hardware encoder should be used.',
      }),
    ),
    EnableHardwareEncoding: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether hardware encoding is enabled.',
      }),
    ),
    AllowHevcEncoding: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether HEVC encoding is enabled.',
      }),
    ),
    AllowAv1Encoding: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether AV1 encoding is enabled.',
      }),
    ),
    EnableSubtitleExtraction: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether subtitle extraction is enabled.',
      }),
    ),
    SubtitleExtractionTimeoutMinutes: Type.Optional(
      Type.Integer({ description: 'Gets or sets the timeout for subtitle extraction in minutes.' }),
    ),
    HardwareDecodingCodecs: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Gets or sets the codecs hardware encoding is used for.',
        }),
        Type.Null(),
      ]),
    ),
    AllowOnDemandMetadataBasedKeyframeExtractionForExtensions: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Gets or sets the file extensions on-demand metadata based keyframe extraction is enabled for.',
        }),
        Type.Null(),
      ]),
    ),
    HlsAudioSeekStrategy: Type.Optional(
      Type.Intersect([HlsAudioSeekStrategySchema], {
        default: 'TrimCopiedAudio',
        description: 'Gets or sets the method used for audio seeking in HLS.',
      }),
    ),
  },
  { ref: 'EncodingOptions', additionalProperties: false, description: 'Class EncodingOptions.' },
)

export type EncodingOptions = Static<typeof EncodingOptionsSchema>

export const EndPointInfoSchema = Type.Object(
  { IsLocal: Type.Optional(Type.Boolean()), IsInNetwork: Type.Optional(Type.Boolean()) },
  { ref: 'EndPointInfo', additionalProperties: false },
)

export type EndPointInfo = Static<typeof EndPointInfoSchema>

export const ExternalIdMediaTypeSchema = Type.Union(
  [
    Type.Literal('Album'),
    Type.Literal('AlbumArtist'),
    Type.Literal('Artist'),
    Type.Literal('BoxSet'),
    Type.Literal('Episode'),
    Type.Literal('Movie'),
    Type.Literal('OtherArtist'),
    Type.Literal('Person'),
    Type.Literal('ReleaseGroup'),
    Type.Literal('Season'),
    Type.Literal('Series'),
    Type.Literal('Track'),
    Type.Literal('Book'),
    Type.Literal('Recording'),
  ],
  {
    ref: 'ExternalIdMediaType',
    description: 'The specific media type of an MediaBrowser.Model.Providers.ExternalIdInfo.',
  },
)

export type ExternalIdMediaType = Static<typeof ExternalIdMediaTypeSchema>

export const ExternalIdInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.String({
        description:
          'Gets or sets the display name of the external id provider (IE: IMDB, MusicBrainz, etc).',
      }),
    ),
    Key: Type.Optional(
      Type.String({
        description:
          'Gets or sets the unique key for this id. This key should be unique across all providers.',
      }),
    ),
    Type: Type.Optional(Type.Union([ExternalIdMediaTypeSchema, Type.Null()])),
  },
  {
    ref: 'ExternalIdInfo',
    additionalProperties: false,
    description: 'Represents the external id information for serialization to the client.',
  },
)

export type ExternalIdInfo = Static<typeof ExternalIdInfoSchema>

export const FileSystemEntryTypeSchema = Type.Union(
  [
    Type.Literal('File'),
    Type.Literal('Directory'),
    Type.Literal('NetworkComputer'),
    Type.Literal('NetworkShare'),
  ],
  { ref: 'FileSystemEntryType', description: 'Enum FileSystemEntryType.' },
)

export type FileSystemEntryType = Static<typeof FileSystemEntryTypeSchema>

export const FileSystemEntryInfoSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ description: 'Gets the name.' })),
    Path: Type.Optional(Type.String({ description: 'Gets the path.' })),
    Type: Type.Optional(FileSystemEntryTypeSchema),
  },
  {
    ref: 'FileSystemEntryInfo',
    additionalProperties: false,
    description: 'Class FileSystemEntryInfo.',
  },
)

export type FileSystemEntryInfo = Static<typeof FileSystemEntryInfoSchema>

export const FolderStorageDtoSchema = Type.Object(
  {
    Path: Type.String({ description: 'Gets the path of the folder in question.' }),
    FreeSpace: Type.Optional(
      Type.Integer({
        description:
          'Gets the free space of the underlying storage device of the Jellyfin.Api.Models.SystemInfoDtos.FolderStorageDto.Path.',
      }),
    ),
    UsedSpace: Type.Optional(
      Type.Integer({
        description:
          'Gets the used space of the underlying storage device of the Jellyfin.Api.Models.SystemInfoDtos.FolderStorageDto.Path.',
      }),
    ),
    StorageType: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Gets the kind of storage device of the Jellyfin.Api.Models.SystemInfoDtos.FolderStorageDto.Path.',
        }),
        Type.Null(),
      ]),
    ),
    DeviceId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets the Device Identifier.' }), Type.Null()]),
    ),
  },
  {
    ref: 'FolderStorageDto',
    additionalProperties: false,
    description: 'Contains information about a specific folder.',
  },
)

export type FolderStorageDto = Static<typeof FolderStorageDtoSchema>

export const FontFileSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    Size: Type.Optional(Type.Integer({ description: 'Gets or sets the size.' })),
    DateCreated: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the date created.' }),
    ),
    DateModified: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the date modified.' }),
    ),
  },
  { ref: 'FontFile', additionalProperties: false, description: 'Class FontFile.' },
)

export type FontFile = Static<typeof FontFileSchema>

export const ForceKeepAliveMessageSchema = Type.Object(
  {
    Data: Type.Optional(Type.Integer({ description: 'Gets or sets the data.' })),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'ForceKeepAlive',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ForceKeepAliveMessage',
    additionalProperties: false,
    description:
      'Force keep alive websocket messages. The data is the timeout in seconds after which the\nserver considers the connection lost; clients are expected to answer with a KeepAlive\nmessage and to keep sending one at least every half of that timeout.',
  },
)

export type ForceKeepAliveMessage = Static<typeof ForceKeepAliveMessageSchema>

export const ForgotPasswordActionSchema = Type.Union(
  [Type.Literal('ContactAdmin'), Type.Literal('PinCode'), Type.Literal('InNetworkRequired')],
  { ref: 'ForgotPasswordAction' },
)

export type ForgotPasswordAction = Static<typeof ForgotPasswordActionSchema>

export const ForgotPasswordDtoSchema = Type.Object(
  {
    EnteredUsername: Type.String({
      minLength: 1,
      description: 'Gets or sets the entered username to have its password reset.',
    }),
  },
  {
    ref: 'ForgotPasswordDto',
    additionalProperties: false,
    description: 'Forgot Password request body DTO.',
  },
)

export type ForgotPasswordDto = Static<typeof ForgotPasswordDtoSchema>

export const ForgotPasswordPinDtoSchema = Type.Object(
  {
    Pin: Type.String({
      minLength: 1,
      description: 'Gets or sets the entered pin to have the password reset.',
    }),
  },
  {
    ref: 'ForgotPasswordPinDto',
    additionalProperties: false,
    description: 'Forgot Password Pin enter request body DTO.',
  },
)

export type ForgotPasswordPinDto = Static<typeof ForgotPasswordPinDtoSchema>

export const ForgotPasswordResultSchema = Type.Object(
  {
    Action: Type.Optional(ForgotPasswordActionSchema),
    PinFile: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the pin file.' }), Type.Null()]),
    ),
    PinExpirationDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Gets or sets the pin expiration date.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ForgotPasswordResult', additionalProperties: false },
)

export type ForgotPasswordResult = Static<typeof ForgotPasswordResultSchema>

export const GeneralCommandSchema = Type.Object(
  {
    Name: Type.Optional(GeneralCommandTypeSchema),
    ControllingUserId: Type.Optional(Type.String({ format: 'uuid' })),
    Arguments: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'GeneralCommand', additionalProperties: false },
)

export type GeneralCommand = Static<typeof GeneralCommandSchema>

export const GeneralCommandMessageSchema = Type.Object(
  {
    Data: Type.Optional(Type.Union([GeneralCommandSchema, Type.Null()])),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'GeneralCommand',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GeneralCommandMessage',
    additionalProperties: false,
    description: 'General command websocket message.',
  },
)

export type GeneralCommandMessage = Static<typeof GeneralCommandMessageSchema>

export const ItemSortBySchema = Type.Union(
  [
    Type.Literal('Default'),
    Type.Literal('AiredEpisodeOrder'),
    Type.Literal('Album'),
    Type.Literal('AlbumArtist'),
    Type.Literal('Artist'),
    Type.Literal('DateCreated'),
    Type.Literal('OfficialRating'),
    Type.Literal('DatePlayed'),
    Type.Literal('PremiereDate'),
    Type.Literal('StartDate'),
    Type.Literal('SortName'),
    Type.Literal('Name'),
    Type.Literal('Random'),
    Type.Literal('Runtime'),
    Type.Literal('CommunityRating'),
    Type.Literal('ProductionYear'),
    Type.Literal('PlayCount'),
    Type.Literal('CriticRating'),
    Type.Literal('IsFolder'),
    Type.Literal('IsUnplayed'),
    Type.Literal('IsPlayed'),
    Type.Literal('SeriesSortName'),
    Type.Literal('VideoBitRate'),
    Type.Literal('AirTime'),
    Type.Literal('Studio'),
    Type.Literal('IsFavoriteOrLiked'),
    Type.Literal('DateLastContentAdded'),
    Type.Literal('SeriesDatePlayed'),
    Type.Literal('ParentIndexNumber'),
    Type.Literal('IndexNumber'),
  ],
  { ref: 'ItemSortBy', description: 'These represent sort orders.' },
)

export type ItemSortBy = Static<typeof ItemSortBySchema>

export const ItemFieldsSchema = Type.Union(
  [
    Type.Literal('AirTime'),
    Type.Literal('CanDelete'),
    Type.Literal('CanDownload'),
    Type.Literal('ChannelInfo'),
    Type.Literal('Chapters'),
    Type.Literal('Trickplay'),
    Type.Literal('ChildCount'),
    Type.Literal('CumulativeRunTimeTicks'),
    Type.Literal('CustomRating'),
    Type.Literal('DateCreated'),
    Type.Literal('DateLastMediaAdded'),
    Type.Literal('DisplayPreferencesId'),
    Type.Literal('Etag'),
    Type.Literal('ExternalUrls'),
    Type.Literal('Genres'),
    Type.Literal('ItemCounts'),
    Type.Literal('MediaSourceCount'),
    Type.Literal('MediaSources'),
    Type.Literal('OriginalTitle'),
    Type.Literal('Overview'),
    Type.Literal('ParentId'),
    Type.Literal('Path'),
    Type.Literal('People'),
    Type.Literal('PlayAccess'),
    Type.Literal('ProductionLocations'),
    Type.Literal('ProviderIds'),
    Type.Literal('PrimaryImageAspectRatio'),
    Type.Literal('RecursiveItemCount'),
    Type.Literal('Settings'),
    Type.Literal('SeriesStudio'),
    Type.Literal('SortName'),
    Type.Literal('SpecialEpisodeNumbers'),
    Type.Literal('Studios'),
    Type.Literal('Taglines'),
    Type.Literal('Tags'),
    Type.Literal('RemoteTrailers'),
    Type.Literal('MediaStreams'),
    Type.Literal('SeasonUserData'),
    Type.Literal('DateLastRefreshed'),
    Type.Literal('DateLastSaved'),
    Type.Literal('RefreshState'),
    Type.Literal('ChannelImage'),
    Type.Literal('EnableMediaSourceDisplay'),
    Type.Literal('Width'),
    Type.Literal('Height'),
    Type.Literal('ExtraIds'),
    Type.Literal('LocalTrailerCount'),
    Type.Literal('IsHD'),
    Type.Literal('SpecialFeatureCount'),
  ],
  {
    ref: 'ItemFields',
    description: 'Used to control the data that gets attached to DtoBaseItems.',
  },
)

export type ItemFields = Static<typeof ItemFieldsSchema>

export const GetProgramsDtoSchema = Type.Object(
  {
    ChannelIds: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ format: 'uuid' }), {
          description: 'Gets or sets the channels to return guide information for.',
        }),
        Type.Null(),
      ]),
    ),
    UserId: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Gets or sets optional. Filter by user id.' }),
        Type.Null(),
      ]),
    ),
    MinStartDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Gets or sets the minimum premiere start date.',
        }),
        Type.Null(),
      ]),
    ),
    HasAired: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets filter by programs that have completed airing, or not.',
        }),
        Type.Null(),
      ]),
    ),
    IsAiring: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets filter by programs that are currently airing, or not.',
        }),
        Type.Null(),
      ]),
    ),
    MaxStartDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Gets or sets the maximum premiere start date.',
        }),
        Type.Null(),
      ]),
    ),
    MinEndDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Gets or sets the minimum premiere end date.',
        }),
        Type.Null(),
      ]),
    ),
    MaxEndDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Gets or sets the maximum premiere end date.',
        }),
        Type.Null(),
      ]),
    ),
    IsMovie: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Gets or sets filter for movies.' }), Type.Null()]),
    ),
    IsSeries: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Gets or sets filter for series.' }), Type.Null()]),
    ),
    IsNews: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Gets or sets filter for news.' }), Type.Null()]),
    ),
    IsKids: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Gets or sets filter for kids.' }), Type.Null()]),
    ),
    IsSports: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Gets or sets filter for sports.' }), Type.Null()]),
    ),
    StartIndex: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Gets or sets the record index to start at. All items with a lower index will be dropped from the results.',
        }),
        Type.Null(),
      ]),
    ),
    Limit: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the maximum number of records to return.' }),
        Type.Null(),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Union([
        Type.Array(ItemSortBySchema, {
          description:
            'Gets or sets specify one or more sort orders, comma delimited. Options: Name, StartDate.',
        }),
        Type.Null(),
      ]),
    ),
    SortOrder: Type.Optional(
      Type.Union([
        Type.Array(SortOrderSchema, { description: 'Gets or sets sort order.' }),
        Type.Null(),
      ]),
    ),
    Genres: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Gets or sets the genres to return guide information for.',
        }),
        Type.Null(),
      ]),
    ),
    GenreIds: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ format: 'uuid' }), {
          description: 'Gets or sets the genre ids to return guide information for.',
        }),
        Type.Null(),
      ]),
    ),
    EnableImages: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Gets or sets include image information in output.' }),
        Type.Null(),
      ]),
    ),
    EnableTotalRecordCount: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether retrieve total record count.',
        default: true,
      }),
    ),
    ImageTypeLimit: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Gets or sets the max number of images to return, per image type.',
        }),
        Type.Null(),
      ]),
    ),
    EnableImageTypes: Type.Optional(
      Type.Union([
        Type.Array(ImageTypeSchema, {
          description: 'Gets or sets the image types to include in the output.',
        }),
        Type.Null(),
      ]),
    ),
    EnableUserData: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Gets or sets include user data.' }), Type.Null()]),
    ),
    SeriesTimerId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets filter by series timer id.' }),
        Type.Null(),
      ]),
    ),
    LibrarySeriesId: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Gets or sets filter by library series id.' }),
        Type.Null(),
      ]),
    ),
    Fields: Type.Optional(
      Type.Union([
        Type.Array(ItemFieldsSchema, {
          description:
            'Gets or sets specify additional fields of information to return in the output.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'GetProgramsDto', additionalProperties: false, description: 'Get programs dto.' },
)

export type GetProgramsDto = Static<typeof GetProgramsDtoSchema>

export const GroupStateTypeSchema = Type.Union(
  [Type.Literal('Idle'), Type.Literal('Waiting'), Type.Literal('Paused'), Type.Literal('Playing')],
  { ref: 'GroupStateType', description: 'Enum GroupState.' },
)

export type GroupStateType = Static<typeof GroupStateTypeSchema>

export const GroupInfoDtoSchema = Type.Object(
  {
    GroupId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the group identifier.' }),
    ),
    GroupName: Type.Optional(Type.String({ description: 'Gets the group name.' })),
    State: Type.Optional(GroupStateTypeSchema),
    Participants: Type.Optional(
      Type.Array(Type.String(), { description: 'Gets the participants.' }),
    ),
    LastUpdatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets the date when this DTO has been created.',
      }),
    ),
  },
  { ref: 'GroupInfoDto', additionalProperties: false, description: 'Class GroupInfoDto.' },
)

export type GroupInfoDto = Static<typeof GroupInfoDtoSchema>

export const GroupQueueModeSchema = Type.Union([Type.Literal('Queue'), Type.Literal('QueueNext')], {
  ref: 'GroupQueueMode',
  description: 'Enum GroupQueueMode.',
})

export type GroupQueueMode = Static<typeof GroupQueueModeSchema>

export const GroupRepeatModeSchema = Type.Union(
  [Type.Literal('RepeatOne'), Type.Literal('RepeatAll'), Type.Literal('RepeatNone')],
  { ref: 'GroupRepeatMode', description: 'Enum GroupRepeatMode.' },
)

export type GroupRepeatMode = Static<typeof GroupRepeatModeSchema>

export const GroupShuffleModeSchema = Type.Union(
  [Type.Literal('Sorted'), Type.Literal('Shuffle')],
  { ref: 'GroupShuffleMode', description: 'Enum GroupShuffleMode.' },
)

export type GroupShuffleMode = Static<typeof GroupShuffleModeSchema>

export const PlaybackRequestTypeSchema = Type.Union(
  [
    Type.Literal('Play'),
    Type.Literal('SetPlaylistItem'),
    Type.Literal('RemoveFromPlaylist'),
    Type.Literal('MovePlaylistItem'),
    Type.Literal('Queue'),
    Type.Literal('Unpause'),
    Type.Literal('Pause'),
    Type.Literal('Stop'),
    Type.Literal('Seek'),
    Type.Literal('Buffer'),
    Type.Literal('Ready'),
    Type.Literal('NextItem'),
    Type.Literal('PreviousItem'),
    Type.Literal('SetRepeatMode'),
    Type.Literal('SetShuffleMode'),
    Type.Literal('Ping'),
    Type.Literal('IgnoreWait'),
  ],
  { ref: 'PlaybackRequestType', description: 'Enum PlaybackRequestType.' },
)

export type PlaybackRequestType = Static<typeof PlaybackRequestTypeSchema>

export const GroupStateUpdateSchema = Type.Object(
  { State: Type.Optional(GroupStateTypeSchema), Reason: Type.Optional(PlaybackRequestTypeSchema) },
  { ref: 'GroupStateUpdate', additionalProperties: false, description: 'Class GroupStateUpdate.' },
)

export type GroupStateUpdate = Static<typeof GroupStateUpdateSchema>

export const GroupUpdateTypeSchema = Type.Union(
  [
    Type.Literal('UserJoined'),
    Type.Literal('UserLeft'),
    Type.Literal('GroupJoined'),
    Type.Literal('GroupLeft'),
    Type.Literal('StateUpdate'),
    Type.Literal('PlayQueue'),
    Type.Literal('NotInGroup'),
    Type.Literal('GroupDoesNotExist'),
    Type.Literal('LibraryAccessDenied'),
  ],
  { ref: 'GroupUpdateType', description: 'Enum GroupUpdateType.' },
)

export type GroupUpdateType = Static<typeof GroupUpdateTypeSchema>

export const SyncPlayGroupDoesNotExistUpdateSchema = Type.Object(
  {
    GroupId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Data: Type.Optional(Type.String({ description: 'Gets the update data.', readOnly: true })),
    Type: Type.Optional(
      Type.Intersect([GroupUpdateTypeSchema], {
        default: 'GroupDoesNotExist',
        description: 'Enum GroupUpdateType.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SyncPlayGroupDoesNotExistUpdate', additionalProperties: false },
)

export type SyncPlayGroupDoesNotExistUpdate = Static<typeof SyncPlayGroupDoesNotExistUpdateSchema>

export const SyncPlayGroupJoinedUpdateSchema = Type.Object(
  {
    GroupId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Data: Type.Optional(GroupInfoDtoSchema),
    Type: Type.Optional(
      Type.Intersect([GroupUpdateTypeSchema], {
        default: 'GroupJoined',
        description: 'Enum GroupUpdateType.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SyncPlayGroupJoinedUpdate', additionalProperties: false },
)

export type SyncPlayGroupJoinedUpdate = Static<typeof SyncPlayGroupJoinedUpdateSchema>

export const SyncPlayGroupLeftUpdateSchema = Type.Object(
  {
    GroupId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Data: Type.Optional(Type.String({ description: 'Gets the update data.', readOnly: true })),
    Type: Type.Optional(
      Type.Intersect([GroupUpdateTypeSchema], {
        default: 'GroupLeft',
        description: 'Enum GroupUpdateType.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SyncPlayGroupLeftUpdate', additionalProperties: false },
)

export type SyncPlayGroupLeftUpdate = Static<typeof SyncPlayGroupLeftUpdateSchema>

export const SyncPlayLibraryAccessDeniedUpdateSchema = Type.Object(
  {
    GroupId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Data: Type.Optional(Type.String({ description: 'Gets the update data.', readOnly: true })),
    Type: Type.Optional(
      Type.Intersect([GroupUpdateTypeSchema], {
        default: 'LibraryAccessDenied',
        description: 'Enum GroupUpdateType.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SyncPlayLibraryAccessDeniedUpdate', additionalProperties: false },
)

export type SyncPlayLibraryAccessDeniedUpdate = Static<
  typeof SyncPlayLibraryAccessDeniedUpdateSchema
>

export const SyncPlayNotInGroupUpdateSchema = Type.Object(
  {
    GroupId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Data: Type.Optional(Type.String({ description: 'Gets the update data.', readOnly: true })),
    Type: Type.Optional(
      Type.Intersect([GroupUpdateTypeSchema], {
        default: 'NotInGroup',
        description: 'Enum GroupUpdateType.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SyncPlayNotInGroupUpdate', additionalProperties: false },
)

export type SyncPlayNotInGroupUpdate = Static<typeof SyncPlayNotInGroupUpdateSchema>

export const PlayQueueUpdateReasonSchema = Type.Union(
  [
    Type.Literal('NewPlaylist'),
    Type.Literal('SetCurrentItem'),
    Type.Literal('RemoveItems'),
    Type.Literal('MoveItem'),
    Type.Literal('Queue'),
    Type.Literal('QueueNext'),
    Type.Literal('NextItem'),
    Type.Literal('PreviousItem'),
    Type.Literal('RepeatMode'),
    Type.Literal('ShuffleMode'),
  ],
  { ref: 'PlayQueueUpdateReason', description: 'Enum PlayQueueUpdateReason.' },
)

export type PlayQueueUpdateReason = Static<typeof PlayQueueUpdateReasonSchema>

export const SyncPlayQueueItemSchema = Type.Object(
  {
    ItemId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the item identifier.' }),
    ),
    PlaylistItemId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Gets the playlist identifier of the item.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SyncPlayQueueItem', additionalProperties: false, description: 'Class QueueItem.' },
)

export type SyncPlayQueueItem = Static<typeof SyncPlayQueueItemSchema>

export const PlayQueueUpdateSchema = Type.Object(
  {
    Reason: Type.Optional(PlayQueueUpdateReasonSchema),
    LastUpdate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets the UTC time of the last change to the playing queue.',
      }),
    ),
    Playlist: Type.Optional(
      Type.Array(SyncPlayQueueItemSchema, { description: 'Gets the playlist.' }),
    ),
    PlayingItemIndex: Type.Optional(
      Type.Integer({ description: 'Gets the playing item index in the playlist.' }),
    ),
    StartPositionTicks: Type.Optional(
      Type.Integer({ description: 'Gets the start position ticks.' }),
    ),
    IsPlaying: Type.Optional(
      Type.Boolean({ description: 'Gets a value indicating whether the current item is playing.' }),
    ),
    ShuffleMode: Type.Optional(GroupShuffleModeSchema),
    RepeatMode: Type.Optional(GroupRepeatModeSchema),
  },
  { ref: 'PlayQueueUpdate', additionalProperties: false, description: 'Class PlayQueueUpdate.' },
)

export type PlayQueueUpdate = Static<typeof PlayQueueUpdateSchema>

export const SyncPlayPlayQueueUpdateSchema = Type.Object(
  {
    GroupId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Data: Type.Optional(PlayQueueUpdateSchema),
    Type: Type.Optional(
      Type.Intersect([GroupUpdateTypeSchema], {
        default: 'PlayQueue',
        description: 'Enum GroupUpdateType.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SyncPlayPlayQueueUpdate', additionalProperties: false },
)

export type SyncPlayPlayQueueUpdate = Static<typeof SyncPlayPlayQueueUpdateSchema>

export const SyncPlayStateUpdateSchema = Type.Object(
  {
    GroupId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Data: Type.Optional(GroupStateUpdateSchema),
    Type: Type.Optional(
      Type.Intersect([GroupUpdateTypeSchema], {
        default: 'StateUpdate',
        description: 'Enum GroupUpdateType.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SyncPlayStateUpdate', additionalProperties: false },
)

export type SyncPlayStateUpdate = Static<typeof SyncPlayStateUpdateSchema>

export const SyncPlayUserJoinedUpdateSchema = Type.Object(
  {
    GroupId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Data: Type.Optional(Type.String({ description: 'Gets the update data.', readOnly: true })),
    Type: Type.Optional(
      Type.Intersect([GroupUpdateTypeSchema], {
        default: 'UserJoined',
        description: 'Enum GroupUpdateType.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SyncPlayUserJoinedUpdate', additionalProperties: false },
)

export type SyncPlayUserJoinedUpdate = Static<typeof SyncPlayUserJoinedUpdateSchema>

export const SyncPlayUserLeftUpdateSchema = Type.Object(
  {
    GroupId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the group identifier.', readOnly: true }),
    ),
    Data: Type.Optional(Type.String({ description: 'Gets the update data.', readOnly: true })),
    Type: Type.Optional(
      Type.Intersect([GroupUpdateTypeSchema], {
        default: 'UserLeft',
        description: 'Enum GroupUpdateType.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SyncPlayUserLeftUpdate', additionalProperties: false },
)

export type SyncPlayUserLeftUpdate = Static<typeof SyncPlayUserLeftUpdateSchema>

export const GroupUpdateSchema = Type.Union(
  [
    Type.Intersect([
      SyncPlayGroupDoesNotExistUpdateSchema,
      Type.Object({ Type: Type.Literal('GroupDoesNotExist') }),
    ]),
    Type.Intersect([
      SyncPlayGroupJoinedUpdateSchema,
      Type.Object({ Type: Type.Literal('GroupJoined') }),
    ]),
    Type.Intersect([
      SyncPlayGroupLeftUpdateSchema,
      Type.Object({ Type: Type.Literal('GroupLeft') }),
    ]),
    Type.Intersect([
      SyncPlayLibraryAccessDeniedUpdateSchema,
      Type.Object({ Type: Type.Literal('LibraryAccessDenied') }),
    ]),
    Type.Intersect([
      SyncPlayNotInGroupUpdateSchema,
      Type.Object({ Type: Type.Literal('NotInGroup') }),
    ]),
    Type.Intersect([
      SyncPlayPlayQueueUpdateSchema,
      Type.Object({ Type: Type.Literal('PlayQueue') }),
    ]),
    Type.Intersect([SyncPlayStateUpdateSchema, Type.Object({ Type: Type.Literal('StateUpdate') })]),
    Type.Intersect([
      SyncPlayUserJoinedUpdateSchema,
      Type.Object({ Type: Type.Literal('UserJoined') }),
    ]),
    Type.Intersect([SyncPlayUserLeftUpdateSchema, Type.Object({ Type: Type.Literal('UserLeft') })]),
  ],
  { ref: 'GroupUpdate', description: 'Represents the list of possible group update types' },
)

export type GroupUpdate = Static<typeof GroupUpdateSchema>

export const GuideInfoSchema = Type.Object(
  {
    StartDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the start date.' }),
    ),
    EndDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the end date.' }),
    ),
  },
  { ref: 'GuideInfo', additionalProperties: false },
)

export type GuideInfo = Static<typeof GuideInfoSchema>

export const IPluginSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets the name of the plugin.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    Description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets the Description.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    Id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the unique id.', readOnly: true }),
    ),
    Version: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets the plugin version.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    AssemblyFilePath: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets the path to the assembly file.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    CanUninstall: Type.Optional(
      Type.Boolean({
        description: 'Gets a value indicating whether the plugin can be uninstalled.',
        readOnly: true,
      }),
    ),
    DataFolderPath: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Gets the full path to the data folder, where the plugin can store any miscellaneous files needed.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'IPlugin',
    additionalProperties: false,
    description: 'Defines the MediaBrowser.Common.Plugins.IPlugin.',
  },
)

export type IPlugin = Static<typeof IPluginSchema>

export const IgnoreWaitRequestDtoSchema = Type.Object(
  {
    IgnoreWait: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether the client should be ignored.',
      }),
    ),
  },
  {
    ref: 'IgnoreWaitRequestDto',
    additionalProperties: false,
    description: 'Class IgnoreWaitRequestDto.',
  },
)

export type IgnoreWaitRequestDto = Static<typeof IgnoreWaitRequestDtoSchema>

export const ImageFormatSchema = Type.Union(
  [
    Type.Literal('Bmp'),
    Type.Literal('Gif'),
    Type.Literal('Jpg'),
    Type.Literal('Png'),
    Type.Literal('Webp'),
    Type.Literal('Svg'),
  ],
  { ref: 'ImageFormat', description: 'Enum ImageOutputFormat.' },
)

export type ImageFormat = Static<typeof ImageFormatSchema>

export const ImageInfoSchema = Type.Object(
  {
    ImageType: Type.Optional(ImageTypeSchema),
    ImageIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the index of the image.' }),
        Type.Null(),
      ]),
    ),
    ImageTag: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the image tag.' }), Type.Null()]),
    ),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    BlurHash: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the blurhash.' }), Type.Null()]),
    ),
    Height: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the height.' }), Type.Null()]),
    ),
    Width: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the width.' }), Type.Null()]),
    ),
    Size: Type.Optional(Type.Integer({ description: 'Gets or sets the size.' })),
  },
  { ref: 'ImageInfo', additionalProperties: false, description: 'Class ImageInfo.' },
)

export type ImageInfo = Static<typeof ImageInfoSchema>

export const ImageProviderInfoSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ description: 'Gets the name.' })),
    SupportedImages: Type.Optional(
      Type.Array(ImageTypeSchema, { description: 'Gets the supported image types.' }),
    ),
  },
  {
    ref: 'ImageProviderInfo',
    additionalProperties: false,
    description: 'Class ImageProviderInfo.',
  },
)

export type ImageProviderInfo = Static<typeof ImageProviderInfoSchema>

export const ImageResolutionSchema = Type.Union(
  [
    Type.Literal('MatchSource'),
    Type.Literal('P144'),
    Type.Literal('P240'),
    Type.Literal('P360'),
    Type.Literal('P480'),
    Type.Literal('P720'),
    Type.Literal('P1080'),
    Type.Literal('P1440'),
    Type.Literal('P2160'),
  ],
  { ref: 'ImageResolution', description: 'Enum ImageResolution.' },
)

export type ImageResolution = Static<typeof ImageResolutionSchema>

export const ImageSavingConventionSchema = Type.Union(
  [Type.Literal('Legacy'), Type.Literal('Compatible')],
  { ref: 'ImageSavingConvention', description: 'The convention used for naming saved images.' },
)

export type ImageSavingConvention = Static<typeof ImageSavingConventionSchema>

export const InboundKeepAliveMessageSchema = Type.Object(
  {
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'KeepAlive',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'InboundKeepAliveMessage',
    additionalProperties: false,
    description: 'Keep alive websocket messages.',
  },
)

export type InboundKeepAliveMessage = Static<typeof InboundKeepAliveMessageSchema>

export const ScheduledTasksInfoStartMessageSchema = Type.Object(
  {
    Data: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the data.' }), Type.Null()]),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'ScheduledTasksInfoStart',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ScheduledTasksInfoStartMessage',
    additionalProperties: false,
    description:
      'Scheduled tasks info start message.\nData is the timing data encoded as "$initialDelay,$interval" in ms.',
  },
)

export type ScheduledTasksInfoStartMessage = Static<typeof ScheduledTasksInfoStartMessageSchema>

export const ScheduledTasksInfoStopMessageSchema = Type.Object(
  {
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'ScheduledTasksInfoStop',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ScheduledTasksInfoStopMessage',
    additionalProperties: false,
    description: 'Scheduled tasks info stop message.',
  },
)

export type ScheduledTasksInfoStopMessage = Static<typeof ScheduledTasksInfoStopMessageSchema>

export const SessionsStartMessageSchema = Type.Object(
  {
    Data: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the data.' }), Type.Null()]),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'SessionsStart',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'SessionsStartMessage',
    additionalProperties: false,
    description:
      'Sessions start message.\nData is the timing data encoded as "$initialDelay,$interval" in ms.',
  },
)

export type SessionsStartMessage = Static<typeof SessionsStartMessageSchema>

export const SessionsStopMessageSchema = Type.Object(
  {
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'SessionsStop',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'SessionsStopMessage',
    additionalProperties: false,
    description: 'Sessions stop message.',
  },
)

export type SessionsStopMessage = Static<typeof SessionsStopMessageSchema>

export const InboundWebSocketMessageSchema = Type.Union(
  [
    Type.Intersect([
      ActivityLogEntryStartMessageSchema,
      Type.Object({ MessageType: Type.Literal('ActivityLogEntryStart') }),
    ]),
    Type.Intersect([
      ActivityLogEntryStopMessageSchema,
      Type.Object({ MessageType: Type.Literal('ActivityLogEntryStop') }),
    ]),
    Type.Intersect([
      InboundKeepAliveMessageSchema,
      Type.Object({ MessageType: Type.Literal('KeepAlive') }),
    ]),
    Type.Intersect([
      ScheduledTasksInfoStartMessageSchema,
      Type.Object({ MessageType: Type.Literal('ScheduledTasksInfoStart') }),
    ]),
    Type.Intersect([
      ScheduledTasksInfoStopMessageSchema,
      Type.Object({ MessageType: Type.Literal('ScheduledTasksInfoStop') }),
    ]),
    Type.Intersect([
      SessionsStartMessageSchema,
      Type.Object({ MessageType: Type.Literal('SessionsStart') }),
    ]),
    Type.Intersect([
      SessionsStopMessageSchema,
      Type.Object({ MessageType: Type.Literal('SessionsStop') }),
    ]),
  ],
  {
    ref: 'InboundWebSocketMessage',
    description: 'Represents the list of possible inbound websocket types',
  },
)

export type InboundWebSocketMessage = Static<typeof InboundWebSocketMessageSchema>

export const VersionInfoSchema = Type.Object(
  {
    version: Type.Optional(Type.String({ description: 'Gets or sets the version.' })),
    VersionNumber: Type.Optional(
      Type.String({ description: 'Gets the version as a System.Version.', readOnly: true }),
    ),
    changelog: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the changelog for this version.' }),
        Type.Null(),
      ]),
    ),
    targetAbi: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the ABI that this version was built against.' }),
        Type.Null(),
      ]),
    ),
    sourceUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the source URL.' }), Type.Null()]),
    ),
    checksum: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets a checksum for the binary.' }),
        Type.Null(),
      ]),
    ),
    timestamp: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets a timestamp of when the binary was built.' }),
        Type.Null(),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.String({ description: 'Gets or sets the repository name.' }),
    ),
    repositoryUrl: Type.Optional(Type.String({ description: 'Gets or sets the repository url.' })),
  },
  {
    ref: 'VersionInfo',
    additionalProperties: false,
    description: 'Defines the MediaBrowser.Model.Updates.VersionInfo class.',
  },
)

export type VersionInfo = Static<typeof VersionInfoSchema>

export const PackageInfoSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Gets or sets the name.' })),
    description: Type.Optional(
      Type.String({
        description:
          'Gets or sets a long description of the plugin containing features or helpful explanations.',
      }),
    ),
    overview: Type.Optional(
      Type.String({ description: 'Gets or sets a short overview of what the plugin does.' }),
    ),
    owner: Type.Optional(Type.String({ description: 'Gets or sets the owner.' })),
    category: Type.Optional(Type.String({ description: 'Gets or sets the category.' })),
    guid: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Gets or sets the guid of the assembly associated with this plugin.\nThis is used to identify the proper item for automatic updates.',
      }),
    ),
    versions: Type.Optional(
      Type.Array(VersionInfoSchema, { description: 'Gets or sets the versions.' }),
    ),
    imageUrl: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the image url for the package.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PackageInfo', additionalProperties: false, description: 'Class PackageInfo.' },
)

export type PackageInfo = Static<typeof PackageInfoSchema>

export const InstallationInfoSchema = Type.Object(
  {
    Guid: Type.Optional(Type.String({ format: 'uuid', description: 'Gets or sets the Id.' })),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    Version: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the version.' }), Type.Null()]),
    ),
    Changelog: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the changelog for this version.' }),
        Type.Null(),
      ]),
    ),
    SourceUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the source URL.' }), Type.Null()]),
    ),
    Checksum: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets a checksum for the binary.' }),
        Type.Null(),
      ]),
    ),
    PackageInfo: Type.Optional(Type.Union([PackageInfoSchema, Type.Null()])),
  },
  { ref: 'InstallationInfo', additionalProperties: false, description: 'Class InstallationInfo.' },
)

export type InstallationInfo = Static<typeof InstallationInfoSchema>

export const ItemCountsSchema = Type.Object(
  {
    MovieCount: Type.Optional(Type.Integer({ description: 'Gets or sets the movie count.' })),
    SeriesCount: Type.Optional(Type.Integer({ description: 'Gets or sets the series count.' })),
    EpisodeCount: Type.Optional(Type.Integer({ description: 'Gets or sets the episode count.' })),
    ArtistCount: Type.Optional(Type.Integer({ description: 'Gets or sets the artist count.' })),
    ProgramCount: Type.Optional(Type.Integer({ description: 'Gets or sets the program count.' })),
    TrailerCount: Type.Optional(Type.Integer({ description: 'Gets or sets the trailer count.' })),
    SongCount: Type.Optional(Type.Integer({ description: 'Gets or sets the song count.' })),
    AlbumCount: Type.Optional(Type.Integer({ description: 'Gets or sets the album count.' })),
    MusicVideoCount: Type.Optional(
      Type.Integer({ description: 'Gets or sets the music video count.' }),
    ),
    BoxSetCount: Type.Optional(Type.Integer({ description: 'Gets or sets the box set count.' })),
    BookCount: Type.Optional(Type.Integer({ description: 'Gets or sets the book count.' })),
    ItemCount: Type.Optional(Type.Integer({ description: 'Gets or sets the item count.' })),
  },
  { ref: 'ItemCounts', additionalProperties: false, description: 'Class LibrarySummary.' },
)

export type ItemCounts = Static<typeof ItemCountsSchema>

export const ItemFilterSchema = Type.Union(
  [
    Type.Literal('IsFolder'),
    Type.Literal('IsNotFolder'),
    Type.Literal('IsUnplayed'),
    Type.Literal('IsPlayed'),
    Type.Literal('IsFavorite'),
    Type.Literal('IsResumable'),
    Type.Literal('Likes'),
    Type.Literal('Dislikes'),
    Type.Literal('IsFavoriteOrLikes'),
  ],
  { ref: 'ItemFilter', description: 'Enum ItemFilter.' },
)

export type ItemFilter = Static<typeof ItemFilterSchema>

export const JoinGroupRequestDtoSchema = Type.Object(
  {
    GroupId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the group identifier.' }),
    ),
  },
  {
    ref: 'JoinGroupRequestDto',
    additionalProperties: false,
    description: 'Class JoinGroupRequestDto.',
  },
)

export type JoinGroupRequestDto = Static<typeof JoinGroupRequestDtoSchema>

export const KeepUntilSchema = Type.Union(
  [
    Type.Literal('UntilDeleted'),
    Type.Literal('UntilSpaceNeeded'),
    Type.Literal('UntilWatched'),
    Type.Literal('UntilDate'),
  ],
  { ref: 'KeepUntil' },
)

export type KeepUntil = Static<typeof KeepUntilSchema>

export const LibraryUpdateInfoSchema = Type.Object(
  {
    FoldersAddedTo: Type.Optional(
      Type.Array(Type.String(), { description: 'Gets or sets the folders added to.' }),
    ),
    FoldersRemovedFrom: Type.Optional(
      Type.Array(Type.String(), { description: 'Gets or sets the folders removed from.' }),
    ),
    ItemsAdded: Type.Optional(
      Type.Array(Type.String(), { description: 'Gets or sets the items added.' }),
    ),
    ItemsRemoved: Type.Optional(
      Type.Array(Type.String(), { description: 'Gets or sets the items removed.' }),
    ),
    ItemsUpdated: Type.Optional(
      Type.Array(Type.String(), { description: 'Gets or sets the items updated.' }),
    ),
    CollectionFolders: Type.Optional(Type.Array(Type.String())),
    IsEmpty: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  {
    ref: 'LibraryUpdateInfo',
    additionalProperties: false,
    description: 'Class LibraryUpdateInfo.',
  },
)

export type LibraryUpdateInfo = Static<typeof LibraryUpdateInfoSchema>

export const LibraryChangedMessageSchema = Type.Object(
  {
    Data: Type.Optional(Type.Union([LibraryUpdateInfoSchema, Type.Null()])),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'LibraryChanged',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'LibraryChangedMessage',
    additionalProperties: false,
    description: 'Library changed message.',
  },
)

export type LibraryChangedMessage = Static<typeof LibraryChangedMessageSchema>

export const LibraryOptionInfoDtoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets name.' }), Type.Null()]),
    ),
    DefaultEnabled: Type.Optional(
      Type.Boolean({ description: 'Gets or sets a value indicating whether default enabled.' }),
    ),
  },
  {
    ref: 'LibraryOptionInfoDto',
    additionalProperties: false,
    description: 'Library option info dto.',
  },
)

export type LibraryOptionInfoDto = Static<typeof LibraryOptionInfoDtoSchema>

export const LibraryTypeOptionsDtoSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the type.' }), Type.Null()]),
    ),
    MetadataFetchers: Type.Optional(
      Type.Array(LibraryOptionInfoDtoSchema, {
        description: 'Gets or sets the metadata fetchers.',
      }),
    ),
    ImageFetchers: Type.Optional(
      Type.Array(LibraryOptionInfoDtoSchema, { description: 'Gets or sets the image fetchers.' }),
    ),
    SimilarItemProviders: Type.Optional(
      Type.Array(LibraryOptionInfoDtoSchema, {
        description: 'Gets or sets the similar item providers.',
      }),
    ),
    SupportedImageTypes: Type.Optional(
      Type.Array(ImageTypeSchema, { description: 'Gets or sets the supported image types.' }),
    ),
    DefaultImageOptions: Type.Optional(
      Type.Array(ImageOptionSchema, { description: 'Gets or sets the default image options.' }),
    ),
  },
  {
    ref: 'LibraryTypeOptionsDto',
    additionalProperties: false,
    description: 'Library type options dto.',
  },
)

export type LibraryTypeOptionsDto = Static<typeof LibraryTypeOptionsDtoSchema>

export const LibraryOptionsResultDtoSchema = Type.Object(
  {
    MetadataSavers: Type.Optional(
      Type.Array(LibraryOptionInfoDtoSchema, { description: 'Gets or sets the metadata savers.' }),
    ),
    MetadataReaders: Type.Optional(
      Type.Array(LibraryOptionInfoDtoSchema, { description: 'Gets or sets the metadata readers.' }),
    ),
    SubtitleFetchers: Type.Optional(
      Type.Array(LibraryOptionInfoDtoSchema, {
        description: 'Gets or sets the subtitle fetchers.',
      }),
    ),
    LyricFetchers: Type.Optional(
      Type.Array(LibraryOptionInfoDtoSchema, {
        description: 'Gets or sets the list of lyric fetchers.',
      }),
    ),
    MediaSegmentProviders: Type.Optional(
      Type.Array(LibraryOptionInfoDtoSchema, {
        description: 'Gets or sets the list of MediaSegment Providers.',
      }),
    ),
    TypeOptions: Type.Optional(
      Type.Array(LibraryTypeOptionsDtoSchema, { description: 'Gets or sets the type options.' }),
    ),
  },
  {
    ref: 'LibraryOptionsResultDto',
    additionalProperties: false,
    description: 'Library options result dto.',
  },
)

export type LibraryOptionsResultDto = Static<typeof LibraryOptionsResultDtoSchema>

export const LibraryStorageDtoSchema = Type.Object(
  {
    Id: Type.String({ format: 'uuid', description: 'Gets or sets the Library Id.' }),
    Name: Type.String({ description: 'Gets or sets the name of the library.' }),
    Folders: Type.Array(FolderStorageDtoSchema, {
      description: 'Gets or sets the storage informations about the folders used in a library.',
    }),
  },
  {
    ref: 'LibraryStorageDto',
    additionalProperties: false,
    description: 'Contains informations about a libraries storage informations.',
  },
)

export type LibraryStorageDto = Static<typeof LibraryStorageDtoSchema>

export const ListingsProviderInfoSchema = Type.Object(
  {
    Id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Password: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ListingsId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ZipCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    EnabledTuners: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    EnableAllTuners: Type.Optional(Type.Boolean()),
    NewsCategories: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    SportsCategories: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    KidsCategories: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    MovieCategories: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    ChannelMappings: Type.Optional(Type.Union([Type.Array(NameValuePairSchema), Type.Null()])),
    MoviePrefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PreferredLanguage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UserAgent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ListingsProviderInfo', additionalProperties: false },
)

export type ListingsProviderInfo = Static<typeof ListingsProviderInfoSchema>

export const LiveStreamResponseSchema = Type.Object(
  { MediaSource: Type.Optional(MediaSourceInfoSchema) },
  { ref: 'LiveStreamResponse', additionalProperties: false },
)

export type LiveStreamResponse = Static<typeof LiveStreamResponseSchema>

export const LiveTvServiceStatusSchema = Type.Union(
  [Type.Literal('Ok'), Type.Literal('Unavailable')],
  { ref: 'LiveTvServiceStatus', description: 'The status of a live TV service.' },
)

export type LiveTvServiceStatus = Static<typeof LiveTvServiceStatusSchema>

export const LiveTvServiceInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    HomePageUrl: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the home page URL.' }), Type.Null()]),
    ),
    Status: Type.Optional(LiveTvServiceStatusSchema),
    StatusMessage: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the status message.' }), Type.Null()]),
    ),
    Version: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the version.' }), Type.Null()]),
    ),
    HasUpdateAvailable: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance has update available.',
      }),
    ),
    IsVisible: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is visible.',
      }),
    ),
    Tuners: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'LiveTvServiceInfo', additionalProperties: false, description: 'Class ServiceInfo.' },
)

export type LiveTvServiceInfo = Static<typeof LiveTvServiceInfoSchema>

export const LiveTvInfoSchema = Type.Object(
  {
    Services: Type.Optional(
      Type.Array(LiveTvServiceInfoSchema, { description: 'Gets or sets the services.' }),
    ),
    IsEnabled: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is enabled.',
      }),
    ),
    EnabledUsers: Type.Optional(
      Type.Array(Type.String(), { description: 'Gets or sets the enabled users.' }),
    ),
  },
  { ref: 'LiveTvInfo', additionalProperties: false },
)

export type LiveTvInfo = Static<typeof LiveTvInfoSchema>

export const TunerHostInfoSchema = Type.Object(
  {
    Id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DeviceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    FriendlyName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ImportFavoritesOnly: Type.Optional(Type.Boolean()),
    AllowHWTranscoding: Type.Optional(Type.Boolean()),
    AllowFmp4TranscodingContainer: Type.Optional(Type.Boolean()),
    AllowStreamSharing: Type.Optional(Type.Boolean()),
    FallbackMaxStreamingBitrate: Type.Optional(Type.Integer()),
    EnableStreamLooping: Type.Optional(Type.Boolean()),
    Source: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TunerCount: Type.Optional(Type.Integer()),
    UserAgent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    IgnoreDts: Type.Optional(Type.Boolean()),
    ReadAtNativeFramerate: Type.Optional(Type.Boolean()),
  },
  { ref: 'TunerHostInfo', additionalProperties: false },
)

export type TunerHostInfo = Static<typeof TunerHostInfoSchema>

export const LiveTvOptionsSchema = Type.Object(
  {
    GuideDays: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    RecordingPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    MovieRecordingPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SeriesRecordingPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    EnableRecordingSubfolders: Type.Optional(Type.Boolean()),
    EnableOriginalAudioWithEncodedRecordings: Type.Optional(Type.Boolean()),
    TunerHosts: Type.Optional(Type.Union([Type.Array(TunerHostInfoSchema), Type.Null()])),
    ListingProviders: Type.Optional(
      Type.Union([Type.Array(ListingsProviderInfoSchema), Type.Null()]),
    ),
    PrePaddingSeconds: Type.Optional(Type.Integer()),
    PostPaddingSeconds: Type.Optional(Type.Integer()),
    MediaLocationsCreated: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    RecordingPostProcessor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RecordingPostProcessorArguments: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SaveRecordingNFO: Type.Optional(Type.Boolean()),
    SaveRecordingImages: Type.Optional(Type.Boolean()),
  },
  { ref: 'LiveTvOptions', additionalProperties: false },
)

export type LiveTvOptions = Static<typeof LiveTvOptionsSchema>

export const LocalizationOptionSchema = Type.Object(
  {
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LocalizationOption', additionalProperties: false },
)

export type LocalizationOption = Static<typeof LocalizationOptionSchema>

export const LogFileSchema = Type.Object(
  {
    DateCreated: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the date created.' }),
    ),
    DateModified: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the date modified.' }),
    ),
    Size: Type.Optional(Type.Integer({ description: 'Gets or sets the size.' })),
    Name: Type.String({ description: 'Gets or sets the name.' }),
  },
  { ref: 'LogFile', additionalProperties: false },
)

export type LogFile = Static<typeof LogFileSchema>

export const LyricMetadataSchema = Type.Object(
  {
    Artist: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the song artist.' }), Type.Null()]),
    ),
    Album: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the album this song is on.' }),
        Type.Null(),
      ]),
    ),
    Title: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the title of the song.' }),
        Type.Null(),
      ]),
    ),
    Author: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the author of the lyric data.' }),
        Type.Null(),
      ]),
    ),
    Length: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the length of the song in ticks.' }),
        Type.Null(),
      ]),
    ),
    By: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets who the LRC file was created by.' }),
        Type.Null(),
      ]),
    ),
    Offset: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the lyric offset compared to audio in ticks.' }),
        Type.Null(),
      ]),
    ),
    Creator: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the software used to create the LRC file.' }),
        Type.Null(),
      ]),
    ),
    Version: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the version of the creator used.' }),
        Type.Null(),
      ]),
    ),
    IsSynced: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether this lyric is synced.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'LyricMetadata', additionalProperties: false, description: 'LyricMetadata model.' },
)

export type LyricMetadata = Static<typeof LyricMetadataSchema>

export const LyricLineCueSchema = Type.Object(
  {
    Position: Type.Optional(
      Type.Integer({ description: 'Gets the start character index of the cue.' }),
    ),
    EndPosition: Type.Optional(
      Type.Integer({ description: 'Gets the end character index of the cue.' }),
    ),
    Start: Type.Optional(
      Type.Integer({ description: 'Gets the timestamp the lyric is synced to in ticks.' }),
    ),
    End: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets the end timestamp the lyric is synced to in ticks.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'LyricLineCue',
    additionalProperties: false,
    description:
      'LyricLineCue model, holds information about the timing of words within a LyricLine.',
  },
)

export type LyricLineCue = Static<typeof LyricLineCueSchema>

export const LyricLineSchema = Type.Object(
  {
    Text: Type.Optional(Type.String({ description: 'Gets the text of this lyric line.' })),
    Start: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets the start time in ticks.' }), Type.Null()]),
    ),
    Cues: Type.Optional(
      Type.Union([
        Type.Array(LyricLineCueSchema, {
          description: "Gets the time-aligned cues for the song's lyrics.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'LyricLine', additionalProperties: false, description: 'Lyric model.' },
)

export type LyricLine = Static<typeof LyricLineSchema>

export const LyricDtoSchema = Type.Object(
  {
    Metadata: Type.Optional(LyricMetadataSchema),
    Lyrics: Type.Optional(
      Type.Array(LyricLineSchema, {
        description: 'Gets or sets a collection of individual lyric lines.',
      }),
    ),
  },
  { ref: 'LyricDto', additionalProperties: false, description: 'LyricResponse model.' },
)

export type LyricDto = Static<typeof LyricDtoSchema>

export const MediaPathDtoSchema = Type.Object(
  {
    Name: Type.String({ minLength: 1, description: 'Gets or sets the name of the library.' }),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path to add.' }), Type.Null()]),
    ),
    PathInfo: Type.Optional(Type.Union([MediaPathInfoSchema, Type.Null()])),
  },
  { ref: 'MediaPathDto', additionalProperties: false, description: 'Media Path dto.' },
)

export type MediaPathDto = Static<typeof MediaPathDtoSchema>

export const MediaSegmentTypeSchema = Type.Union(
  [
    Type.Literal('Unknown'),
    Type.Literal('Commercial'),
    Type.Literal('Preview'),
    Type.Literal('Recap'),
    Type.Literal('Outro'),
    Type.Literal('Intro'),
  ],
  {
    ref: 'MediaSegmentType',
    description:
      'Defines the types of content an individual Jellyfin.Database.Implementations.Entities.MediaSegment represents.',
  },
)

export type MediaSegmentType = Static<typeof MediaSegmentTypeSchema>

export const MediaSegmentDtoSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the id of the media segment.' }),
    ),
    ItemId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the id of the associated item.' }),
    ),
    Type: Type.Optional(
      Type.Intersect([MediaSegmentTypeSchema], {
        default: 'Unknown',
        description: 'Gets or sets the type of content this segment defines.',
      }),
    ),
    StartTicks: Type.Optional(
      Type.Integer({ description: 'Gets or sets the start of the segment.' }),
    ),
    EndTicks: Type.Optional(Type.Integer({ description: 'Gets or sets the end of the segment.' })),
  },
  {
    ref: 'MediaSegmentDto',
    additionalProperties: false,
    description: "Api model for MediaSegment's.",
  },
)

export type MediaSegmentDto = Static<typeof MediaSegmentDtoSchema>

export const MediaSegmentDtoQueryResultSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Array(MediaSegmentDtoSchema, { description: 'Gets or sets the items.' }),
    ),
    TotalRecordCount: Type.Optional(
      Type.Integer({ description: 'Gets or sets the total number of records available.' }),
    ),
    StartIndex: Type.Optional(
      Type.Integer({ description: 'Gets or sets the index of the first record in Items.' }),
    ),
  },
  {
    ref: 'MediaSegmentDtoQueryResult',
    additionalProperties: false,
    description: 'Query result container.',
  },
)

export type MediaSegmentDtoQueryResult = Static<typeof MediaSegmentDtoQueryResultSchema>

export const MediaUpdateInfoPathDtoSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets media path.' }), Type.Null()]),
    ),
    UpdateType: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Gets or sets media update type.\nCreated, Modified, Deleted.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'MediaUpdateInfoPathDto',
    additionalProperties: false,
    description: 'The media update info path.',
  },
)

export type MediaUpdateInfoPathDto = Static<typeof MediaUpdateInfoPathDtoSchema>

export const MediaUpdateInfoDtoSchema = Type.Object(
  {
    Updates: Type.Optional(
      Type.Array(MediaUpdateInfoPathDtoSchema, {
        description: 'Gets or sets the list of updates.',
      }),
    ),
  },
  { ref: 'MediaUpdateInfoDto', additionalProperties: false, description: 'Media Update Info Dto.' },
)

export type MediaUpdateInfoDto = Static<typeof MediaUpdateInfoDtoSchema>

export const MessageCommandSchema = Type.Object(
  {
    Header: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the message header.' }), Type.Null()]),
    ),
    Text: Type.String({ minLength: 1, description: 'Gets or sets the message text.' }),
    TimeoutMs: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Gets or sets the timeout in milliseconds after which the message should be dismissed.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'MessageCommand',
    additionalProperties: false,
    description: 'A command to display a message on a client.',
  },
)

export type MessageCommand = Static<typeof MessageCommandSchema>

export const MetadataConfigurationSchema = Type.Object(
  { UseFileCreationTimeForDateAdded: Type.Optional(Type.Boolean()) },
  { ref: 'MetadataConfiguration', additionalProperties: false },
)

export type MetadataConfiguration = Static<typeof MetadataConfigurationSchema>

export const ParentalRatingScoreSchema = Type.Object(
  {
    score: Type.Optional(Type.Integer({ description: 'Gets or sets the score.' })),
    subScore: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the sub score.' }), Type.Null()]),
    ),
  },
  {
    ref: 'ParentalRatingScore',
    additionalProperties: false,
    description: 'A class representing an parental rating score.',
  },
)

export type ParentalRatingScore = Static<typeof ParentalRatingScoreSchema>

export const ParentalRatingSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ description: 'Gets or sets the name.' })),
    Value: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the value.' }), Type.Null()]),
    ),
    RatingScore: Type.Optional(Type.Union([ParentalRatingScoreSchema, Type.Null()])),
  },
  { ref: 'ParentalRating', additionalProperties: false, description: 'Class ParentalRating.' },
)

export type ParentalRating = Static<typeof ParentalRatingSchema>

export const MetadataEditorInfoSchema = Type.Object(
  {
    ParentalRatingOptions: Type.Optional(
      Type.Array(ParentalRatingSchema, {
        description: 'Gets or sets the parental rating options.',
      }),
    ),
    Countries: Type.Optional(
      Type.Array(CountryInfoSchema, { description: 'Gets or sets the countries.' }),
    ),
    Cultures: Type.Optional(
      Type.Array(CultureDtoSchema, { description: 'Gets or sets the cultures.' }),
    ),
    ExternalIdInfos: Type.Optional(
      Type.Array(ExternalIdInfoSchema, { description: 'Gets or sets the external id infos.' }),
    ),
    ContentType: Type.Optional(Type.Union([CollectionTypeSchema, Type.Null()])),
    ContentTypeOptions: Type.Optional(
      Type.Array(NameValuePairSchema, { description: 'Gets or sets the content type options.' }),
    ),
  },
  {
    ref: 'MetadataEditorInfo',
    additionalProperties: false,
    description: 'A class representing metadata editor information.',
  },
)

export type MetadataEditorInfo = Static<typeof MetadataEditorInfoSchema>

export const MetadataOptionsSchema = Type.Object(
  {
    ItemType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DisabledMetadataSavers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    LocalMetadataReaderOrder: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    DisabledMetadataFetchers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    MetadataFetcherOrder: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    DisabledImageFetchers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    ImageFetcherOrder: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'MetadataOptions', additionalProperties: false, description: 'Class MetadataOptions.' },
)

export type MetadataOptions = Static<typeof MetadataOptionsSchema>

export const MetadataRefreshModeSchema = Type.Union(
  [
    Type.Literal('None'),
    Type.Literal('ValidationOnly'),
    Type.Literal('Default'),
    Type.Literal('FullRefresh'),
  ],
  { ref: 'MetadataRefreshMode' },
)

export type MetadataRefreshMode = Static<typeof MetadataRefreshModeSchema>

export const MovePlaylistItemRequestDtoSchema = Type.Object(
  {
    PlaylistItemId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Gets or sets the playlist identifier of the item.',
      }),
    ),
    NewIndex: Type.Optional(Type.Integer({ description: 'Gets or sets the new position.' })),
  },
  {
    ref: 'MovePlaylistItemRequestDto',
    additionalProperties: false,
    description: 'Class MovePlaylistItemRequestDto.',
  },
)

export type MovePlaylistItemRequestDto = Static<typeof MovePlaylistItemRequestDtoSchema>

export const MovieInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    OriginalTitle: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the original title.' }), Type.Null()]),
    ),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
  },
  { ref: 'MovieInfo', additionalProperties: false, description: 'The lookup info for movies.' },
)

export type MovieInfo = Static<typeof MovieInfoSchema>

export const MovieInfoRemoteSearchQuerySchema = Type.Object(
  {
    SearchInfo: Type.Optional(Type.Union([MovieInfoSchema, Type.Null()])),
    ItemId: Type.Optional(Type.String({ format: 'uuid' })),
    SearchProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the provider name to search within if set.' }),
        Type.Null(),
      ]),
    ),
    IncludeDisabledProviders: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  },
  { ref: 'MovieInfoRemoteSearchQuery', additionalProperties: false },
)

export type MovieInfoRemoteSearchQuery = Static<typeof MovieInfoRemoteSearchQuerySchema>

export const MusicVideoInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    OriginalTitle: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the original title.' }), Type.Null()]),
    ),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
    Artists: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'MusicVideoInfo', additionalProperties: false },
)

export type MusicVideoInfo = Static<typeof MusicVideoInfoSchema>

export const MusicVideoInfoRemoteSearchQuerySchema = Type.Object(
  {
    SearchInfo: Type.Optional(Type.Union([MusicVideoInfoSchema, Type.Null()])),
    ItemId: Type.Optional(Type.String({ format: 'uuid' })),
    SearchProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the provider name to search within if set.' }),
        Type.Null(),
      ]),
    ),
    IncludeDisabledProviders: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  },
  { ref: 'MusicVideoInfoRemoteSearchQuery', additionalProperties: false },
)

export type MusicVideoInfoRemoteSearchQuery = Static<typeof MusicVideoInfoRemoteSearchQuerySchema>

export const NetworkConfigurationSchema = Type.Object(
  {
    BaseUrl: Type.Optional(
      Type.String({
        description:
          'Gets or sets a value used to specify the URL prefix that your Jellyfin instance can be accessed at.',
      }),
    ),
    EnableHttps: Type.Optional(
      Type.Boolean({ description: 'Gets or sets a value indicating whether to use HTTPS.' }),
    ),
    RequireHttps: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the server should force connections over HTTPS.',
      }),
    ),
    CertificatePath: Type.Optional(
      Type.String({
        description: 'Gets or sets the filesystem path of an X.509 certificate to use for SSL.',
      }),
    ),
    CertificatePassword: Type.Optional(
      Type.String({
        description:
          'Gets or sets the password required to access the X.509 certificate data in the file specified by MediaBrowser.Common.Net.NetworkConfiguration.CertificatePath.',
      }),
    ),
    InternalHttpPort: Type.Optional(
      Type.Integer({ description: 'Gets or sets the internal HTTP server port.' }),
    ),
    InternalHttpsPort: Type.Optional(
      Type.Integer({ description: 'Gets or sets the internal HTTPS server port.' }),
    ),
    PublicHttpPort: Type.Optional(
      Type.Integer({ description: 'Gets or sets the public HTTP port.' }),
    ),
    PublicHttpsPort: Type.Optional(
      Type.Integer({ description: 'Gets or sets the public HTTPS port.' }),
    ),
    AutoDiscovery: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether Autodiscovery is enabled.',
      }),
    ),
    EnableUPnP: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether to enable automatic port forwarding.',
        deprecated: true,
      }),
    ),
    EnableIPv4: Type.Optional(
      Type.Boolean({ description: 'Gets or sets a value indicating whether IPv6 is enabled.' }),
    ),
    EnableIPv6: Type.Optional(
      Type.Boolean({ description: 'Gets or sets a value indicating whether IPv6 is enabled.' }),
    ),
    EnableRemoteAccess: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether access from outside of the LAN is permitted.',
      }),
    ),
    LocalNetworkSubnets: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Gets or sets the subnets that are deemed to make up the LAN.',
      }),
    ),
    LocalNetworkAddresses: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Gets or sets the interface addresses which Jellyfin will bind to. If empty, all interfaces will be used.',
      }),
    ),
    KnownProxies: Type.Optional(
      Type.Array(Type.String(), { description: 'Gets or sets the known proxies.' }),
    ),
    IgnoreVirtualInterfaces: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether address names that match MediaBrowser.Common.Net.NetworkConfiguration.VirtualInterfaceNames should be ignored for the purposes of binding.',
      }),
    ),
    VirtualInterfaceNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Gets or sets a value indicating the interface name prefixes that should be ignored. The list can be comma separated and values are case-insensitive. <seealso cref="P:MediaBrowser.Common.Net.NetworkConfiguration.IgnoreVirtualInterfaces" />.',
      }),
    ),
    EnablePublishedServerUriByRequest: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the published server uri is based on information in HTTP requests.',
      }),
    ),
    PublishedServerUriBySubnet: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Gets or sets the PublishedServerUriBySubnet\nGets or sets PublishedServerUri to advertise for specific subnets.',
      }),
    ),
    RemoteIPFilter: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Gets or sets the filter for remote IP connectivity. Used in conjunction with <seealso cref="P:MediaBrowser.Common.Net.NetworkConfiguration.IsRemoteIPFilterBlacklist" />.',
      }),
    ),
    IsRemoteIPFilterBlacklist: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether <seealso cref="P:MediaBrowser.Common.Net.NetworkConfiguration.RemoteIPFilter" /> contains a blacklist or a whitelist. Default is a whitelist.',
      }),
    ),
  },
  {
    ref: 'NetworkConfiguration',
    additionalProperties: false,
    description: 'Defines the MediaBrowser.Common.Net.NetworkConfiguration.',
  },
)

export type NetworkConfiguration = Static<typeof NetworkConfigurationSchema>

export const NewGroupRequestDtoSchema = Type.Object(
  {
    GroupName: Type.Optional(
      Type.String({ minLength: 0, maxLength: 200, description: 'Gets or sets the group name.' }),
    ),
  },
  {
    ref: 'NewGroupRequestDto',
    additionalProperties: false,
    description: 'Class NewGroupRequestDto.',
  },
)

export type NewGroupRequestDto = Static<typeof NewGroupRequestDtoSchema>

export const NextItemRequestDtoSchema = Type.Object(
  {
    PlaylistItemId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the playing item identifier.' }),
    ),
  },
  {
    ref: 'NextItemRequestDto',
    additionalProperties: false,
    description: 'Class NextItemRequestDto.',
  },
)

export type NextItemRequestDto = Static<typeof NextItemRequestDtoSchema>

export const OpenLiveStreamDtoSchema = Type.Object(
  {
    OpenToken: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the open token.' }), Type.Null()]),
    ),
    UserId: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Gets or sets the user id.' }),
        Type.Null(),
      ]),
    ),
    PlaySessionId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the play session id.' }), Type.Null()]),
    ),
    MaxStreamingBitrate: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the max streaming bitrate.' }),
        Type.Null(),
      ]),
    ),
    StartTimeTicks: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the start time in ticks.' }),
        Type.Null(),
      ]),
    ),
    AudioStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the audio stream index.' }),
        Type.Null(),
      ]),
    ),
    SubtitleStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the subtitle stream index.' }),
        Type.Null(),
      ]),
    ),
    MaxAudioChannels: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the max audio channels.' }),
        Type.Null(),
      ]),
    ),
    ItemId: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Gets or sets the item id.' }),
        Type.Null(),
      ]),
    ),
    EnableDirectPlay: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether to enable direct play.',
        }),
        Type.Null(),
      ]),
    ),
    EnableDirectStream: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether to enable direct stream.',
        }),
        Type.Null(),
      ]),
    ),
    AlwaysBurnInSubtitleWhenTranscoding: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Gets or sets a value indicating whether always burn in subtitles when transcoding.',
        }),
        Type.Null(),
      ]),
    ),
    DeviceProfile: Type.Optional(Type.Union([DeviceProfileSchema, Type.Null()])),
    DirectPlayProtocols: Type.Optional(
      Type.Array(MediaProtocolSchema, { description: 'Gets or sets the device play protocols.' }),
    ),
  },
  { ref: 'OpenLiveStreamDto', additionalProperties: false, description: 'Open live stream dto.' },
)

export type OpenLiveStreamDto = Static<typeof OpenLiveStreamDtoSchema>

export const OutboundKeepAliveMessageSchema = Type.Object(
  {
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'KeepAlive',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'OutboundKeepAliveMessage',
    additionalProperties: false,
    description: 'Keep alive websocket messages.',
  },
)

export type OutboundKeepAliveMessage = Static<typeof OutboundKeepAliveMessageSchema>

export const PlayCommandSchema = Type.Union(
  [
    Type.Literal('PlayNow'),
    Type.Literal('PlayNext'),
    Type.Literal('PlayLast'),
    Type.Literal('PlayInstantMix'),
    Type.Literal('PlayShuffle'),
  ],
  { ref: 'PlayCommand', description: 'Enum PlayCommand.' },
)

export type PlayCommand = Static<typeof PlayCommandSchema>

export const PlayRequestSchema = Type.Object(
  {
    ItemIds: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ format: 'uuid' }), { description: 'Gets or sets the item ids.' }),
        Type.Null(),
      ]),
    ),
    StartPositionTicks: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Gets or sets the start position ticks that the first item should be played at.',
        }),
        Type.Null(),
      ]),
    ),
    PlayCommand: Type.Optional(PlayCommandSchema),
    ControllingUserId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the controlling user identifier.' }),
    ),
    SubtitleStreamIndex: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AudioStreamIndex: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    MediaSourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    StartIndex: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'PlayRequest', additionalProperties: false, description: 'Class PlayRequest.' },
)

export type PlayRequest = Static<typeof PlayRequestSchema>

export const PlayMessageSchema = Type.Object(
  {
    Data: Type.Optional(Type.Union([PlayRequestSchema, Type.Null()])),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'Play',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PlayMessage',
    additionalProperties: false,
    description: 'Play command websocket message.',
  },
)

export type PlayMessage = Static<typeof PlayMessageSchema>

export const PlaystateCommandSchema = Type.Union(
  [
    Type.Literal('Stop'),
    Type.Literal('Pause'),
    Type.Literal('Unpause'),
    Type.Literal('NextTrack'),
    Type.Literal('PreviousTrack'),
    Type.Literal('Seek'),
    Type.Literal('Rewind'),
    Type.Literal('FastForward'),
    Type.Literal('PlayPause'),
  ],
  { ref: 'PlaystateCommand', description: 'Enum PlaystateCommand.' },
)

export type PlaystateCommand = Static<typeof PlaystateCommandSchema>

export const PlaystateRequestSchema = Type.Object(
  {
    Command: Type.Optional(PlaystateCommandSchema),
    SeekPositionTicks: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the seek position in ticks.' }),
        Type.Null(),
      ]),
    ),
    ControllingUserId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the controlling user identifier.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PlaystateRequest',
    additionalProperties: false,
    description: 'A request to change the playstate of a session.',
  },
)

export type PlaystateRequest = Static<typeof PlaystateRequestSchema>

export const PlaystateMessageSchema = Type.Object(
  {
    Data: Type.Optional(Type.Union([PlaystateRequestSchema, Type.Null()])),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'Playstate',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'PlaystateMessage', additionalProperties: false, description: 'Playstate message.' },
)

export type PlaystateMessage = Static<typeof PlaystateMessageSchema>

export const PluginInstallationCancelledMessageSchema = Type.Object(
  {
    Data: Type.Optional(Type.Union([InstallationInfoSchema, Type.Null()])),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'PackageInstallationCancelled',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PluginInstallationCancelledMessage',
    additionalProperties: false,
    description: 'Plugin installation cancelled message.',
  },
)

export type PluginInstallationCancelledMessage = Static<
  typeof PluginInstallationCancelledMessageSchema
>

export const PluginInstallationCompletedMessageSchema = Type.Object(
  {
    Data: Type.Optional(Type.Union([InstallationInfoSchema, Type.Null()])),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'PackageInstallationCompleted',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PluginInstallationCompletedMessage',
    additionalProperties: false,
    description: 'Plugin installation completed message.',
  },
)

export type PluginInstallationCompletedMessage = Static<
  typeof PluginInstallationCompletedMessageSchema
>

export const PluginInstallationFailedMessageSchema = Type.Object(
  {
    Data: Type.Optional(Type.Union([InstallationInfoSchema, Type.Null()])),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'PackageInstallationFailed',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PluginInstallationFailedMessage',
    additionalProperties: false,
    description: 'Plugin installation failed message.',
  },
)

export type PluginInstallationFailedMessage = Static<typeof PluginInstallationFailedMessageSchema>

export const PluginInstallingMessageSchema = Type.Object(
  {
    Data: Type.Optional(Type.Union([InstallationInfoSchema, Type.Null()])),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'PackageInstalling',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PluginInstallingMessage',
    additionalProperties: false,
    description: 'Package installing message.',
  },
)

export type PluginInstallingMessage = Static<typeof PluginInstallingMessageSchema>

export const PluginStatusSchema = Type.Union(
  [
    Type.Literal('Active'),
    Type.Literal('Restart'),
    Type.Literal('Deleted'),
    Type.Literal('Superseded'),
    Type.Literal('Superceded'),
    Type.Literal('Malfunctioned'),
    Type.Literal('NotSupported'),
    Type.Literal('Disabled'),
  ],
  { ref: 'PluginStatus', description: 'Plugin load status.' },
)

export type PluginStatus = Static<typeof PluginStatusSchema>

export const PluginInfoSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ description: 'Gets or sets the name.' })),
    Version: Type.Optional(Type.String({ description: 'Gets or sets the version.' })),
    ConfigurationFileName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the configuration file.' }),
        Type.Null(),
      ]),
    ),
    Description: Type.Optional(Type.String({ description: 'Gets or sets the description.' })),
    Id: Type.Optional(Type.String({ format: 'uuid', description: 'Gets or sets the unique id.' })),
    CanUninstall: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether the plugin can be uninstalled.',
      }),
    ),
    HasImage: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this plugin has a valid image.',
      }),
    ),
    Status: Type.Optional(PluginStatusSchema),
  },
  {
    ref: 'PluginInfo',
    additionalProperties: false,
    description:
      'This is a serializable stub class that is used by the api to provide information about installed plugins.',
  },
)

export type PluginInfo = Static<typeof PluginInfoSchema>

export const PluginUninstalledMessageSchema = Type.Object(
  {
    Data: Type.Optional(Type.Union([PluginInfoSchema, Type.Null()])),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'PackageUninstalled',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PluginUninstalledMessage',
    additionalProperties: false,
    description: 'Plugin uninstalled message.',
  },
)

export type PluginUninstalledMessage = Static<typeof PluginUninstalledMessageSchema>

export const RefreshProgressMessageSchema = Type.Object(
  {
    Data: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
          description: 'Gets or sets the data.',
        }),
        Type.Null(),
      ]),
    ),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'RefreshProgress',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'RefreshProgressMessage',
    additionalProperties: false,
    description: 'Refresh progress message.',
  },
)

export type RefreshProgressMessage = Static<typeof RefreshProgressMessageSchema>

export const RestartRequiredMessageSchema = Type.Object(
  {
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'RestartRequired',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'RestartRequiredMessage', additionalProperties: false, description: 'Restart required.' },
)

export type RestartRequiredMessage = Static<typeof RestartRequiredMessageSchema>

export const TaskCompletionStatusSchema = Type.Union(
  [
    Type.Literal('Completed'),
    Type.Literal('Failed'),
    Type.Literal('Cancelled'),
    Type.Literal('Aborted'),
  ],
  { ref: 'TaskCompletionStatus', description: 'Enum TaskCompletionStatus.' },
)

export type TaskCompletionStatus = Static<typeof TaskCompletionStatusSchema>

export const TaskResultSchema = Type.Object(
  {
    StartTimeUtc: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the start time UTC.' }),
    ),
    EndTimeUtc: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the end time UTC.' }),
    ),
    Status: Type.Optional(TaskCompletionStatusSchema),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    Key: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the key.' }), Type.Null()]),
    ),
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the id.' }), Type.Null()]),
    ),
    ErrorMessage: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the error message.' }), Type.Null()]),
    ),
    LongErrorMessage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the long error message.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TaskResult', additionalProperties: false, description: 'Class TaskExecutionInfo.' },
)

export type TaskResult = Static<typeof TaskResultSchema>

export const ScheduledTaskEndedMessageSchema = Type.Object(
  {
    Data: Type.Optional(Type.Union([TaskResultSchema, Type.Null()])),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'ScheduledTaskEnded',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ScheduledTaskEndedMessage',
    additionalProperties: false,
    description: 'Scheduled task ended message.',
  },
)

export type ScheduledTaskEndedMessage = Static<typeof ScheduledTaskEndedMessageSchema>

export const TaskStateSchema = Type.Union(
  [Type.Literal('Idle'), Type.Literal('Cancelling'), Type.Literal('Running')],
  { ref: 'TaskState', description: 'Enum TaskState.' },
)

export type TaskState = Static<typeof TaskStateSchema>

export const TaskTriggerInfoTypeSchema = Type.Union(
  [
    Type.Literal('DailyTrigger'),
    Type.Literal('WeeklyTrigger'),
    Type.Literal('IntervalTrigger'),
    Type.Literal('StartupTrigger'),
  ],
  { ref: 'TaskTriggerInfoType', description: 'Enum TaskTriggerInfoType.' },
)

export type TaskTriggerInfoType = Static<typeof TaskTriggerInfoTypeSchema>

export const TaskTriggerInfoSchema = Type.Object(
  {
    Type: Type.Optional(TaskTriggerInfoTypeSchema),
    TimeOfDayTicks: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the time of day.' }), Type.Null()]),
    ),
    IntervalTicks: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the interval.' }), Type.Null()]),
    ),
    DayOfWeek: Type.Optional(Type.Union([DayOfWeekSchema, Type.Null()])),
    MaxRuntimeTicks: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the maximum runtime ticks.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TaskTriggerInfo', additionalProperties: false, description: 'Class TaskTriggerInfo.' },
)

export type TaskTriggerInfo = Static<typeof TaskTriggerInfoSchema>

export const TaskInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    State: Type.Optional(TaskStateSchema),
    CurrentProgressPercentage: Type.Optional(
      Type.Union([Type.Number({ description: 'Gets or sets the progress.' }), Type.Null()]),
    ),
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the id.' }), Type.Null()]),
    ),
    LastExecutionResult: Type.Optional(Type.Union([TaskResultSchema, Type.Null()])),
    Triggers: Type.Optional(
      Type.Union([
        Type.Array(TaskTriggerInfoSchema, { description: 'Gets or sets the triggers.' }),
        Type.Null(),
      ]),
    ),
    Description: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the description.' }), Type.Null()]),
    ),
    Category: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the category.' }), Type.Null()]),
    ),
    IsHidden: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is hidden.',
      }),
    ),
    Key: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the key.' }), Type.Null()]),
    ),
  },
  { ref: 'TaskInfo', additionalProperties: false, description: 'Class TaskInfo.' },
)

export type TaskInfo = Static<typeof TaskInfoSchema>

export const ScheduledTasksInfoMessageSchema = Type.Object(
  {
    Data: Type.Optional(
      Type.Union([
        Type.Array(TaskInfoSchema, { description: 'Gets or sets the data.' }),
        Type.Null(),
      ]),
    ),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'ScheduledTasksInfo',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ScheduledTasksInfoMessage',
    additionalProperties: false,
    description: 'Scheduled tasks info message.',
  },
)

export type ScheduledTasksInfoMessage = Static<typeof ScheduledTasksInfoMessageSchema>

export const TimerEventInfoSchema = Type.Object(
  {
    Id: Type.Optional(Type.String()),
    ProgramId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'TimerEventInfo', additionalProperties: false },
)

export type TimerEventInfo = Static<typeof TimerEventInfoSchema>

export const SeriesTimerCancelledMessageSchema = Type.Object(
  {
    Data: Type.Optional(Type.Union([TimerEventInfoSchema, Type.Null()])),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'SeriesTimerCancelled',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'SeriesTimerCancelledMessage',
    additionalProperties: false,
    description: 'Series timer cancelled message.',
  },
)

export type SeriesTimerCancelledMessage = Static<typeof SeriesTimerCancelledMessageSchema>

export const SeriesTimerCreatedMessageSchema = Type.Object(
  {
    Data: Type.Optional(Type.Union([TimerEventInfoSchema, Type.Null()])),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'SeriesTimerCreated',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'SeriesTimerCreatedMessage',
    additionalProperties: false,
    description: 'Series timer created message.',
  },
)

export type SeriesTimerCreatedMessage = Static<typeof SeriesTimerCreatedMessageSchema>

export const ServerRestartingMessageSchema = Type.Object(
  {
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'ServerRestarting',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ServerRestartingMessage',
    additionalProperties: false,
    description: 'Server restarting down message.',
  },
)

export type ServerRestartingMessage = Static<typeof ServerRestartingMessageSchema>

export const ServerShuttingDownMessageSchema = Type.Object(
  {
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'ServerShuttingDown',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ServerShuttingDownMessage',
    additionalProperties: false,
    description: 'Server shutting down message.',
  },
)

export type ServerShuttingDownMessage = Static<typeof ServerShuttingDownMessageSchema>

export const SessionsMessageSchema = Type.Object(
  {
    Data: Type.Optional(
      Type.Union([
        Type.Array(SessionInfoDtoSchema, { description: 'Gets or sets the data.' }),
        Type.Null(),
      ]),
    ),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'Sessions',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SessionsMessage', additionalProperties: false, description: 'Sessions message.' },
)

export type SessionsMessage = Static<typeof SessionsMessageSchema>

export const SendCommandTypeSchema = Type.Union(
  [Type.Literal('Unpause'), Type.Literal('Pause'), Type.Literal('Stop'), Type.Literal('Seek')],
  { ref: 'SendCommandType', description: 'Enum SendCommandType.' },
)

export type SendCommandType = Static<typeof SendCommandTypeSchema>

export const SendCommandSchema = Type.Object(
  {
    GroupId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets the group identifier.' }),
    ),
    PlaylistItemId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Gets the playlist identifier of the playing item.',
      }),
    ),
    When: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets or sets the UTC time when to execute the command.',
      }),
    ),
    PositionTicks: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets the position ticks.' }), Type.Null()]),
    ),
    Command: Type.Optional(SendCommandTypeSchema),
    EmittedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets the UTC time when this command has been emitted.',
      }),
    ),
  },
  { ref: 'SendCommand', additionalProperties: false, description: 'Class SendCommand.' },
)

export type SendCommand = Static<typeof SendCommandSchema>

export const SyncPlayCommandMessageSchema = Type.Object(
  {
    Data: Type.Optional(Type.Union([SendCommandSchema, Type.Null()])),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'SyncPlayCommand',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SyncPlayCommandMessage', additionalProperties: false, description: 'Sync play command.' },
)

export type SyncPlayCommandMessage = Static<typeof SyncPlayCommandMessageSchema>

export const TimerCancelledMessageSchema = Type.Object(
  {
    Data: Type.Optional(Type.Union([TimerEventInfoSchema, Type.Null()])),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'TimerCancelled',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'TimerCancelledMessage',
    additionalProperties: false,
    description: 'Timer cancelled message.',
  },
)

export type TimerCancelledMessage = Static<typeof TimerCancelledMessageSchema>

export const TimerCreatedMessageSchema = Type.Object(
  {
    Data: Type.Optional(Type.Union([TimerEventInfoSchema, Type.Null()])),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'TimerCreated',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'TimerCreatedMessage',
    additionalProperties: false,
    description: 'Timer created message.',
  },
)

export type TimerCreatedMessage = Static<typeof TimerCreatedMessageSchema>

export const UserDataChangeInfoSchema = Type.Object(
  {
    UserId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the user id.' }),
    ),
    UserDataList: Type.Array(UserItemDataDtoSchema, {
      description: 'Gets or sets the user data list.',
    }),
  },
  {
    ref: 'UserDataChangeInfo',
    additionalProperties: false,
    description: 'Class UserDataChangeInfo.',
  },
)

export type UserDataChangeInfo = Static<typeof UserDataChangeInfoSchema>

export const UserDataChangedMessageSchema = Type.Object(
  {
    Data: Type.Optional(Type.Union([UserDataChangeInfoSchema, Type.Null()])),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'UserDataChanged',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'UserDataChangedMessage',
    additionalProperties: false,
    description: 'User data changed message.',
  },
)

export type UserDataChangedMessage = Static<typeof UserDataChangedMessageSchema>

export const UserDeletedMessageSchema = Type.Object(
  {
    Data: Type.Optional(Type.String({ format: 'uuid', description: 'Gets or sets the data.' })),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'UserDeleted',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'UserDeletedMessage', additionalProperties: false, description: 'User deleted message.' },
)

export type UserDeletedMessage = Static<typeof UserDeletedMessageSchema>

export const UserUpdatedMessageSchema = Type.Object(
  {
    Data: Type.Optional(Type.Union([UserDtoSchema, Type.Null()])),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'UserUpdated',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'UserUpdatedMessage', additionalProperties: false, description: 'User updated message.' },
)

export type UserUpdatedMessage = Static<typeof UserUpdatedMessageSchema>

export const SyncPlayGroupUpdateMessageSchema = Type.Object(
  {
    Data: Type.Optional(GroupUpdateSchema),
    MessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the message id.' }),
    ),
    MessageType: Type.Optional(
      Type.Intersect([SessionMessageTypeSchema], {
        default: 'SyncPlayGroupUpdate',
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'SyncPlayGroupUpdateMessage',
    additionalProperties: false,
    description: 'Untyped sync play command.',
  },
)

export type SyncPlayGroupUpdateMessage = Static<typeof SyncPlayGroupUpdateMessageSchema>

export const OutboundWebSocketMessageSchema = Type.Union(
  [
    Type.Intersect([
      ActivityLogEntryMessageSchema,
      Type.Object({ MessageType: Type.Literal('ActivityLogEntry') }),
    ]),
    Type.Intersect([
      ForceKeepAliveMessageSchema,
      Type.Object({ MessageType: Type.Literal('ForceKeepAlive') }),
    ]),
    Type.Intersect([
      GeneralCommandMessageSchema,
      Type.Object({ MessageType: Type.Literal('GeneralCommand') }),
    ]),
    Type.Intersect([
      LibraryChangedMessageSchema,
      Type.Object({ MessageType: Type.Literal('LibraryChanged') }),
    ]),
    Type.Intersect([
      OutboundKeepAliveMessageSchema,
      Type.Object({ MessageType: Type.Literal('KeepAlive') }),
    ]),
    Type.Intersect([PlayMessageSchema, Type.Object({ MessageType: Type.Literal('Play') })]),
    Type.Intersect([
      PlaystateMessageSchema,
      Type.Object({ MessageType: Type.Literal('Playstate') }),
    ]),
    Type.Intersect([
      PluginInstallationCancelledMessageSchema,
      Type.Object({ MessageType: Type.Literal('PackageInstallationCancelled') }),
    ]),
    Type.Intersect([
      PluginInstallationCompletedMessageSchema,
      Type.Object({ MessageType: Type.Literal('PackageInstallationCompleted') }),
    ]),
    Type.Intersect([
      PluginInstallationFailedMessageSchema,
      Type.Object({ MessageType: Type.Literal('PackageInstallationFailed') }),
    ]),
    Type.Intersect([
      PluginInstallingMessageSchema,
      Type.Object({ MessageType: Type.Literal('PackageInstalling') }),
    ]),
    Type.Intersect([
      PluginUninstalledMessageSchema,
      Type.Object({ MessageType: Type.Literal('PackageUninstalled') }),
    ]),
    Type.Intersect([
      RefreshProgressMessageSchema,
      Type.Object({ MessageType: Type.Literal('RefreshProgress') }),
    ]),
    Type.Intersect([
      RestartRequiredMessageSchema,
      Type.Object({ MessageType: Type.Literal('RestartRequired') }),
    ]),
    Type.Intersect([
      ScheduledTaskEndedMessageSchema,
      Type.Object({ MessageType: Type.Literal('ScheduledTaskEnded') }),
    ]),
    Type.Intersect([
      ScheduledTasksInfoMessageSchema,
      Type.Object({ MessageType: Type.Literal('ScheduledTasksInfo') }),
    ]),
    Type.Intersect([
      SeriesTimerCancelledMessageSchema,
      Type.Object({ MessageType: Type.Literal('SeriesTimerCancelled') }),
    ]),
    Type.Intersect([
      SeriesTimerCreatedMessageSchema,
      Type.Object({ MessageType: Type.Literal('SeriesTimerCreated') }),
    ]),
    Type.Intersect([
      ServerRestartingMessageSchema,
      Type.Object({ MessageType: Type.Literal('ServerRestarting') }),
    ]),
    Type.Intersect([
      ServerShuttingDownMessageSchema,
      Type.Object({ MessageType: Type.Literal('ServerShuttingDown') }),
    ]),
    Type.Intersect([SessionsMessageSchema, Type.Object({ MessageType: Type.Literal('Sessions') })]),
    Type.Intersect([
      SyncPlayCommandMessageSchema,
      Type.Object({ MessageType: Type.Literal('SyncPlayCommand') }),
    ]),
    Type.Intersect([
      TimerCancelledMessageSchema,
      Type.Object({ MessageType: Type.Literal('TimerCancelled') }),
    ]),
    Type.Intersect([
      TimerCreatedMessageSchema,
      Type.Object({ MessageType: Type.Literal('TimerCreated') }),
    ]),
    Type.Intersect([
      UserDataChangedMessageSchema,
      Type.Object({ MessageType: Type.Literal('UserDataChanged') }),
    ]),
    Type.Intersect([
      UserDeletedMessageSchema,
      Type.Object({ MessageType: Type.Literal('UserDeleted') }),
    ]),
    Type.Intersect([
      UserUpdatedMessageSchema,
      Type.Object({ MessageType: Type.Literal('UserUpdated') }),
    ]),
    Type.Intersect([
      SyncPlayGroupUpdateMessageSchema,
      Type.Object({ MessageType: Type.Literal('SyncPlayGroupUpdate') }),
    ]),
  ],
  {
    ref: 'OutboundWebSocketMessage',
    description: 'Represents the list of possible outbound websocket types',
  },
)

export type OutboundWebSocketMessage = Static<typeof OutboundWebSocketMessageSchema>

export const PathSubstitutionSchema = Type.Object(
  {
    From: Type.Optional(Type.String({ description: 'Gets or sets the value to substitute.' })),
    To: Type.Optional(Type.String({ description: 'Gets or sets the value to substitution with.' })),
  },
  {
    ref: 'PathSubstitution',
    additionalProperties: false,
    description: 'Defines the MediaBrowser.Model.Configuration.PathSubstitution.',
  },
)

export type PathSubstitution = Static<typeof PathSubstitutionSchema>

export const PersonLookupInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    OriginalTitle: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the original title.' }), Type.Null()]),
    ),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'PersonLookupInfo',
    additionalProperties: false,
    description: 'The lookup info for persons.',
  },
)

export type PersonLookupInfo = Static<typeof PersonLookupInfoSchema>

export const PersonLookupInfoRemoteSearchQuerySchema = Type.Object(
  {
    SearchInfo: Type.Optional(Type.Union([PersonLookupInfoSchema, Type.Null()])),
    ItemId: Type.Optional(Type.String({ format: 'uuid' })),
    SearchProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the provider name to search within if set.' }),
        Type.Null(),
      ]),
    ),
    IncludeDisabledProviders: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  },
  { ref: 'PersonLookupInfoRemoteSearchQuery', additionalProperties: false },
)

export type PersonLookupInfoRemoteSearchQuery = Static<
  typeof PersonLookupInfoRemoteSearchQuerySchema
>

export const PinRedeemResultSchema = Type.Object(
  {
    Success: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Users.PinRedeemResult is success.',
      }),
    ),
    UsersReset: Type.Optional(
      Type.Array(Type.String(), { description: 'Gets or sets the users reset.' }),
    ),
  },
  { ref: 'PinRedeemResult', additionalProperties: false },
)

export type PinRedeemResult = Static<typeof PinRedeemResultSchema>

export const PingRequestDtoSchema = Type.Object(
  { Ping: Type.Optional(Type.Integer({ description: 'Gets or sets the ping time.' })) },
  { ref: 'PingRequestDto', additionalProperties: false, description: 'Class PingRequestDto.' },
)

export type PingRequestDto = Static<typeof PingRequestDtoSchema>

export const PlayRequestDtoSchema = Type.Object(
  {
    PlayingQueue: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Gets or sets the playing queue.',
      }),
    ),
    PlayingItemPosition: Type.Optional(
      Type.Integer({ description: 'Gets or sets the position of the playing item in the queue.' }),
    ),
    StartPositionTicks: Type.Optional(
      Type.Integer({ description: 'Gets or sets the start position ticks.' }),
    ),
  },
  { ref: 'PlayRequestDto', additionalProperties: false, description: 'Class PlayRequestDto.' },
)

export type PlayRequestDto = Static<typeof PlayRequestDtoSchema>

export const PlaybackErrorCodeSchema = Type.Union(
  [
    Type.Literal('NotAllowed'),
    Type.Literal('NoCompatibleStream'),
    Type.Literal('RateLimitExceeded'),
  ],
  { ref: 'PlaybackErrorCode', description: 'The playback error code.' },
)

export type PlaybackErrorCode = Static<typeof PlaybackErrorCodeSchema>

export const PlaybackInfoDtoSchema = Type.Object(
  {
    UserId: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Gets or sets the playback userId.' }),
        Type.Null(),
      ]),
    ),
    MaxStreamingBitrate: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the max streaming bitrate.' }),
        Type.Null(),
      ]),
    ),
    StartTimeTicks: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the start time in ticks.' }),
        Type.Null(),
      ]),
    ),
    AudioStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the audio stream index.' }),
        Type.Null(),
      ]),
    ),
    SubtitleStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the subtitle stream index.' }),
        Type.Null(),
      ]),
    ),
    MaxAudioChannels: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the max audio channels.' }),
        Type.Null(),
      ]),
    ),
    MediaSourceId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the media source id.' }), Type.Null()]),
    ),
    LiveStreamId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the live stream id.' }), Type.Null()]),
    ),
    DeviceProfile: Type.Optional(Type.Union([DeviceProfileSchema, Type.Null()])),
    EnableDirectPlay: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether to enable direct play.',
        }),
        Type.Null(),
      ]),
    ),
    EnableDirectStream: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether to enable direct stream.',
        }),
        Type.Null(),
      ]),
    ),
    EnableTranscoding: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether to enable transcoding.',
        }),
        Type.Null(),
      ]),
    ),
    AllowVideoStreamCopy: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether to enable video stream copy.',
        }),
        Type.Null(),
      ]),
    ),
    AllowAudioStreamCopy: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether to allow audio stream copy.',
        }),
        Type.Null(),
      ]),
    ),
    AutoOpenLiveStream: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether to auto open the live stream.',
        }),
        Type.Null(),
      ]),
    ),
    AlwaysBurnInSubtitleWhenTranscoding: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Gets or sets a value indicating whether always burn in subtitles when transcoding.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PlaybackInfoDto', additionalProperties: false, description: 'Playback info dto.' },
)

export type PlaybackInfoDto = Static<typeof PlaybackInfoDtoSchema>

export const PlaybackInfoResponseSchema = Type.Object(
  {
    MediaSources: Type.Optional(
      Type.Array(MediaSourceInfoSchema, { description: 'Gets or sets the media sources.' }),
    ),
    PlaySessionId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the play session identifier.' }),
        Type.Null(),
      ]),
    ),
    ErrorCode: Type.Optional(Type.Union([PlaybackErrorCodeSchema, Type.Null()])),
  },
  {
    ref: 'PlaybackInfoResponse',
    additionalProperties: false,
    description: 'Class PlaybackInfoResponse.',
  },
)

export type PlaybackInfoResponse = Static<typeof PlaybackInfoResponseSchema>

export const PlaybackProgressInfoSchema = Type.Object(
  {
    CanSeek: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance can seek.',
      }),
    ),
    Item: Type.Optional(Type.Union([BaseItemDtoSchema, Type.Null()])),
    ItemId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the item identifier.' }),
    ),
    SessionId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the session id.' }), Type.Null()]),
    ),
    MediaSourceId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the media version identifier.' }),
        Type.Null(),
      ]),
    ),
    AudioStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the index of the audio stream.' }),
        Type.Null(),
      ]),
    ),
    SubtitleStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the index of the subtitle stream.' }),
        Type.Null(),
      ]),
    ),
    IsPaused: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is paused.',
      }),
    ),
    IsMuted: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is muted.',
      }),
    ),
    PositionTicks: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the position ticks.' }), Type.Null()]),
    ),
    PlaybackStartTimeTicks: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    VolumeLevel: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the volume level.' }), Type.Null()]),
    ),
    Brightness: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AspectRatio: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayMethod: Type.Optional(PlayMethodSchema),
    LiveStreamId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the live stream identifier.' }),
        Type.Null(),
      ]),
    ),
    PlaySessionId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the play session identifier.' }),
        Type.Null(),
      ]),
    ),
    RepeatMode: Type.Optional(RepeatModeSchema),
    PlaybackOrder: Type.Optional(PlaybackOrderSchema),
    NowPlayingQueue: Type.Optional(Type.Union([Type.Array(QueueItemSchema), Type.Null()])),
    PlaylistItemId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'PlaybackProgressInfo',
    additionalProperties: false,
    description: 'Class PlaybackProgressInfo.',
  },
)

export type PlaybackProgressInfo = Static<typeof PlaybackProgressInfoSchema>

export const PlaybackStartInfoSchema = Type.Object(
  {
    CanSeek: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance can seek.',
      }),
    ),
    Item: Type.Optional(Type.Union([BaseItemDtoSchema, Type.Null()])),
    ItemId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the item identifier.' }),
    ),
    SessionId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the session id.' }), Type.Null()]),
    ),
    MediaSourceId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the media version identifier.' }),
        Type.Null(),
      ]),
    ),
    AudioStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the index of the audio stream.' }),
        Type.Null(),
      ]),
    ),
    SubtitleStreamIndex: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the index of the subtitle stream.' }),
        Type.Null(),
      ]),
    ),
    IsPaused: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is paused.',
      }),
    ),
    IsMuted: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is muted.',
      }),
    ),
    PositionTicks: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the position ticks.' }), Type.Null()]),
    ),
    PlaybackStartTimeTicks: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    VolumeLevel: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the volume level.' }), Type.Null()]),
    ),
    Brightness: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AspectRatio: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayMethod: Type.Optional(PlayMethodSchema),
    LiveStreamId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the live stream identifier.' }),
        Type.Null(),
      ]),
    ),
    PlaySessionId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the play session identifier.' }),
        Type.Null(),
      ]),
    ),
    RepeatMode: Type.Optional(RepeatModeSchema),
    PlaybackOrder: Type.Optional(PlaybackOrderSchema),
    NowPlayingQueue: Type.Optional(Type.Union([Type.Array(QueueItemSchema), Type.Null()])),
    PlaylistItemId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'PlaybackStartInfo',
    additionalProperties: false,
    description: 'Class PlaybackStartInfo.',
  },
)

export type PlaybackStartInfo = Static<typeof PlaybackStartInfoSchema>

export const PlaybackStopInfoSchema = Type.Object(
  {
    Item: Type.Optional(Type.Union([BaseItemDtoSchema, Type.Null()])),
    ItemId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the item identifier.' }),
    ),
    SessionId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the session id.' }), Type.Null()]),
    ),
    MediaSourceId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the media version identifier.' }),
        Type.Null(),
      ]),
    ),
    PositionTicks: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the position ticks.' }), Type.Null()]),
    ),
    LiveStreamId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the live stream identifier.' }),
        Type.Null(),
      ]),
    ),
    PlaySessionId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the play session identifier.' }),
        Type.Null(),
      ]),
    ),
    Failed: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Session.PlaybackStopInfo is failed.',
      }),
    ),
    NextMediaType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlaylistItemId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    NowPlayingQueue: Type.Optional(Type.Union([Type.Array(QueueItemSchema), Type.Null()])),
  },
  { ref: 'PlaybackStopInfo', additionalProperties: false, description: 'Class PlaybackStopInfo.' },
)

export type PlaybackStopInfo = Static<typeof PlaybackStopInfoSchema>

export const PlaylistCreationResultSchema = Type.Object(
  { Id: Type.Optional(Type.String()) },
  { ref: 'PlaylistCreationResult', additionalProperties: false },
)

export type PlaylistCreationResult = Static<typeof PlaylistCreationResultSchema>

export const PlaylistDtoSchema = Type.Object(
  {
    OpenAccess: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether the playlist is publicly readable.',
      }),
    ),
    Shares: Type.Array(PlaylistUserPermissionsSchema, {
      description: 'Gets or sets the share permissions.',
    }),
    ItemIds: Type.Array(Type.String({ format: 'uuid' }), {
      description: 'Gets or sets the item ids.',
    }),
  },
  { ref: 'PlaylistDto', additionalProperties: false, description: 'DTO for playlists.' },
)

export type PlaylistDto = Static<typeof PlaylistDtoSchema>

export const PreviousItemRequestDtoSchema = Type.Object(
  {
    PlaylistItemId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the playing item identifier.' }),
    ),
  },
  {
    ref: 'PreviousItemRequestDto',
    additionalProperties: false,
    description: 'Class PreviousItemRequestDto.',
  },
)

export type PreviousItemRequestDto = Static<typeof PreviousItemRequestDtoSchema>

export const ProblemDetailsSchema = Type.Object(
  {
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    detail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    instance: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ProblemDetails', additionalProperties: Type.Any() },
)

export type ProblemDetails = Static<typeof ProblemDetailsSchema>

export const ProcessPriorityClassSchema = Type.Union(
  [
    Type.Literal('Normal'),
    Type.Literal('Idle'),
    Type.Literal('High'),
    Type.Literal('RealTime'),
    Type.Literal('BelowNormal'),
    Type.Literal('AboveNormal'),
  ],
  { ref: 'ProcessPriorityClass' },
)

export type ProcessPriorityClass = Static<typeof ProcessPriorityClassSchema>

export const PublicSystemInfoSchema = Type.Object(
  {
    LocalAddress: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the local address.' }), Type.Null()]),
    ),
    ServerName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the server.' }),
        Type.Null(),
      ]),
    ),
    Version: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the server version.' }), Type.Null()]),
    ),
    ProductName: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Gets or sets the product name. This is the AssemblyProduct name.',
        }),
        Type.Null(),
      ]),
    ),
    OperatingSystem: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the operating system.', deprecated: true }),
        Type.Null(),
      ]),
    ),
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the id.' }), Type.Null()]),
    ),
    StartupWizardCompleted: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether the startup wizard is completed.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PublicSystemInfo', additionalProperties: false },
)

export type PublicSystemInfo = Static<typeof PublicSystemInfoSchema>

export const QueryFiltersSchema = Type.Object(
  {
    Genres: Type.Optional(Type.Union([Type.Array(NameGuidPairSchema), Type.Null()])),
    Tags: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    AudioLanguages: Type.Optional(Type.Union([Type.Array(NameValuePairSchema), Type.Null()])),
    SubtitleLanguages: Type.Optional(Type.Union([Type.Array(NameValuePairSchema), Type.Null()])),
  },
  { ref: 'QueryFilters', additionalProperties: false },
)

export type QueryFilters = Static<typeof QueryFiltersSchema>

export const QueryFiltersLegacySchema = Type.Object(
  {
    Genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    Tags: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    OfficialRatings: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    Years: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
  },
  { ref: 'QueryFiltersLegacy', additionalProperties: false },
)

export type QueryFiltersLegacy = Static<typeof QueryFiltersLegacySchema>

export const QueueRequestDtoSchema = Type.Object(
  {
    ItemIds: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Gets or sets the items to enqueue.',
      }),
    ),
    Mode: Type.Optional(GroupQueueModeSchema),
  },
  { ref: 'QueueRequestDto', additionalProperties: false, description: 'Class QueueRequestDto.' },
)

export type QueueRequestDto = Static<typeof QueueRequestDtoSchema>

export const QuickConnectDtoSchema = Type.Object(
  { Secret: Type.String({ minLength: 1, description: 'Gets or sets the quick connect secret.' }) },
  {
    ref: 'QuickConnectDto',
    additionalProperties: false,
    description: 'The quick connect request body.',
  },
)

export type QuickConnectDto = Static<typeof QuickConnectDtoSchema>

export const QuickConnectResultSchema = Type.Object(
  {
    Authenticated: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this request is authorized.',
      }),
    ),
    Secret: Type.Optional(
      Type.String({
        description:
          'Gets the secret value used to uniquely identify this request. Can be used to retrieve authentication information.',
      }),
    ),
    Code: Type.Optional(
      Type.String({
        description:
          'Gets the user facing code used so the user can quickly differentiate this request from others.',
      }),
    ),
    DeviceId: Type.Optional(Type.String({ description: 'Gets the requesting device id.' })),
    DeviceName: Type.Optional(Type.String({ description: 'Gets the requesting device name.' })),
    AppName: Type.Optional(Type.String({ description: 'Gets the requesting app name.' })),
    AppVersion: Type.Optional(Type.String({ description: 'Gets the requesting app version.' })),
    DateAdded: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets or sets the DateTime that this request was created.',
      }),
    ),
  },
  {
    ref: 'QuickConnectResult',
    additionalProperties: false,
    description: 'Stores the state of an quick connect request.',
  },
)

export type QuickConnectResult = Static<typeof QuickConnectResultSchema>

export const RatingTypeSchema = Type.Union([Type.Literal('Score'), Type.Literal('Likes')], {
  ref: 'RatingType',
  description: 'The type of a community rating.',
})

export type RatingType = Static<typeof RatingTypeSchema>

export const ReadyRequestDtoSchema = Type.Object(
  {
    When: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets or sets when the request has been made by the client.',
      }),
    ),
    PositionTicks: Type.Optional(Type.Integer({ description: 'Gets or sets the position ticks.' })),
    IsPlaying: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether the client playback is unpaused.',
      }),
    ),
    PlaylistItemId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Gets or sets the playlist item identifier of the playing item.',
      }),
    ),
  },
  { ref: 'ReadyRequestDto', additionalProperties: false, description: 'Class ReadyRequest.' },
)

export type ReadyRequestDto = Static<typeof ReadyRequestDtoSchema>

export const RecommendationTypeSchema = Type.Union(
  [
    Type.Literal('SimilarToRecentlyPlayed'),
    Type.Literal('SimilarToLikedItem'),
    Type.Literal('HasDirectorFromRecentlyPlayed'),
    Type.Literal('HasActorFromRecentlyPlayed'),
    Type.Literal('HasLikedDirector'),
    Type.Literal('HasLikedActor'),
  ],
  { ref: 'RecommendationType' },
)

export type RecommendationType = Static<typeof RecommendationTypeSchema>

export const RecommendationDtoSchema = Type.Object(
  {
    Items: Type.Optional(Type.Union([Type.Array(BaseItemDtoSchema), Type.Null()])),
    RecommendationType: Type.Optional(RecommendationTypeSchema),
    BaselineItemName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CategoryId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'RecommendationDto', additionalProperties: false },
)

export type RecommendationDto = Static<typeof RecommendationDtoSchema>

export const RecordingStatusSchema = Type.Union(
  [
    Type.Literal('New'),
    Type.Literal('InProgress'),
    Type.Literal('Completed'),
    Type.Literal('Cancelled'),
    Type.Literal('ConflictedOk'),
    Type.Literal('ConflictedNotOk'),
    Type.Literal('Error'),
  ],
  { ref: 'RecordingStatus' },
)

export type RecordingStatus = Static<typeof RecordingStatusSchema>

export const RemoteImageInfoSchema = Type.Object(
  {
    ProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the provider.' }),
        Type.Null(),
      ]),
    ),
    Url: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the URL.' }), Type.Null()]),
    ),
    ThumbnailUrl: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets a url used for previewing a smaller version.' }),
        Type.Null(),
      ]),
    ),
    Height: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the height.' }), Type.Null()]),
    ),
    Width: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the width.' }), Type.Null()]),
    ),
    CommunityRating: Type.Optional(
      Type.Union([Type.Number({ description: 'Gets or sets the community rating.' }), Type.Null()]),
    ),
    VoteCount: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the vote count.' }), Type.Null()]),
    ),
    Language: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the language.' }), Type.Null()]),
    ),
    Type: Type.Optional(ImageTypeSchema),
    RatingType: Type.Optional(RatingTypeSchema),
  },
  { ref: 'RemoteImageInfo', additionalProperties: false, description: 'Class RemoteImageInfo.' },
)

export type RemoteImageInfo = Static<typeof RemoteImageInfoSchema>

export const RemoteImageResultSchema = Type.Object(
  {
    Images: Type.Optional(
      Type.Union([
        Type.Array(RemoteImageInfoSchema, { description: 'Gets or sets the images.' }),
        Type.Null(),
      ]),
    ),
    TotalRecordCount: Type.Optional(
      Type.Integer({ description: 'Gets or sets the total record count.' }),
    ),
    Providers: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets or sets the providers.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'RemoteImageResult',
    additionalProperties: false,
    description: 'Class RemoteImageResult.',
  },
)

export type RemoteImageResult = Static<typeof RemoteImageResultSchema>

export const RemoteLyricInfoDtoSchema = Type.Object(
  {
    Id: Type.String({ description: 'Gets or sets the id for the lyric.' }),
    ProviderName: Type.String({ description: 'Gets the provider name.' }),
    Lyrics: LyricDtoSchema,
  },
  {
    ref: 'RemoteLyricInfoDto',
    additionalProperties: false,
    description: 'The remote lyric info dto.',
  },
)

export type RemoteLyricInfoDto = Static<typeof RemoteLyricInfoDtoSchema>

export const RemoteSearchResultSchema = Type.Cyclic(
  {
    RemoteSearchResultSchema: Type.Object(
      {
        Name: Type.Optional(
          Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
        ),
        ProviderIds: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description: 'Gets or sets the provider ids.',
          }),
        ),
        ProductionYear: Type.Optional(
          Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
        ),
        IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        IndexNumberEnd: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        PremiereDate: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        ImageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        SearchProviderName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        Overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        AlbumArtist: Type.Optional(Type.Union([Type.Ref('RemoteSearchResultSchema'), Type.Null()])),
        Artists: Type.Optional(Type.Array(Type.Ref('RemoteSearchResultSchema'))),
      },
      { additionalProperties: false },
    ),
  },
  'RemoteSearchResultSchema',
  { ref: 'RemoteSearchResult' },
)

export type RemoteSearchResult = Static<typeof RemoteSearchResultSchema>

export const RemoteSubtitleInfoSchema = Type.Object(
  {
    ThreeLetterISOLanguageName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ProviderName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Author: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Comment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DateCreated: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    CommunityRating: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FrameRate: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DownloadCount: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsHashMatch: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    AiTranslated: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    MachineTranslated: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    Forced: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    HearingImpaired: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'RemoteSubtitleInfo', additionalProperties: false },
)

export type RemoteSubtitleInfo = Static<typeof RemoteSubtitleInfoSchema>

export const RemoveFromPlaylistRequestDtoSchema = Type.Object(
  {
    PlaylistItemIds: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'Gets or sets the playlist identifiers of the items. Ignored when clearing the playlist.',
      }),
    ),
    ClearPlaylist: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the entire playlist should be cleared.',
      }),
    ),
    ClearPlayingItem: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the playing item should be removed as well. Used only when clearing the playlist.',
      }),
    ),
  },
  {
    ref: 'RemoveFromPlaylistRequestDto',
    additionalProperties: false,
    description: 'Class RemoveFromPlaylistRequestDto.',
  },
)

export type RemoveFromPlaylistRequestDto = Static<typeof RemoveFromPlaylistRequestDtoSchema>

export const RepositoryInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    Url: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the URL.' }), Type.Null()]),
    ),
    Enabled: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether the repository is enabled.',
      }),
    ),
  },
  { ref: 'RepositoryInfo', additionalProperties: false, description: 'Class RepositoryInfo.' },
)

export type RepositoryInfo = Static<typeof RepositoryInfoSchema>

export const SearchHintSchema = Type.Object(
  {
    ItemId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the item id.', deprecated: true }),
    ),
    Id: Type.Optional(Type.String({ format: 'uuid', description: 'Gets or sets the item id.' })),
    Name: Type.Optional(Type.String({ description: 'Gets or sets the name.' })),
    MatchedTerm: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the matched term.' }), Type.Null()]),
    ),
    IndexNumber: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the index number.' }), Type.Null()]),
    ),
    ProductionYear: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the production year.' }), Type.Null()]),
    ),
    ParentIndexNumber: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the parent index number.' }),
        Type.Null(),
      ]),
    ),
    PrimaryImageTag: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the image tag.' }), Type.Null()]),
    ),
    ThumbImageTag: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the thumb image tag.' }), Type.Null()]),
    ),
    ThumbImageItemId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the thumb image item identifier.' }),
        Type.Null(),
      ]),
    ),
    BackdropImageTag: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the backdrop image tag.' }),
        Type.Null(),
      ]),
    ),
    BackdropImageItemId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the backdrop image item identifier.' }),
        Type.Null(),
      ]),
    ),
    Type: Type.Optional(BaseItemKindSchema),
    IsFolder: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether this instance is folder.',
        }),
        Type.Null(),
      ]),
    ),
    RunTimeTicks: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the run time ticks.' }), Type.Null()]),
    ),
    MediaType: Type.Optional(
      Type.Intersect([MediaTypeSchema], { default: 'Unknown', description: 'Media types.' }),
    ),
    StartDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Gets or sets the start date.' }),
        Type.Null(),
      ]),
    ),
    EndDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Gets or sets the end date.' }),
        Type.Null(),
      ]),
    ),
    Series: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the series.' }), Type.Null()]),
    ),
    Status: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the status.' }), Type.Null()]),
    ),
    Album: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the album.' }), Type.Null()]),
    ),
    AlbumId: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Gets or sets the album id.' }),
        Type.Null(),
      ]),
    ),
    AlbumArtist: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the album artist.' }), Type.Null()]),
    ),
    Artists: Type.Optional(Type.Array(Type.String(), { description: 'Gets or sets the artists.' })),
    SongCount: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the song count.' }), Type.Null()]),
    ),
    EpisodeCount: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the episode count.' }), Type.Null()]),
    ),
    ChannelId: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Gets or sets the channel identifier.' }),
        Type.Null(),
      ]),
    ),
    ChannelName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the channel.' }),
        Type.Null(),
      ]),
    ),
    PrimaryImageAspectRatio: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Gets or sets the primary image aspect ratio.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SearchHint', additionalProperties: false, description: 'Class SearchHintResult.' },
)

export type SearchHint = Static<typeof SearchHintSchema>

export const SearchHintResultSchema = Type.Object(
  {
    SearchHints: Type.Optional(
      Type.Array(SearchHintSchema, { description: 'Gets the search hints.' }),
    ),
    TotalRecordCount: Type.Optional(Type.Integer({ description: 'Gets the total record count.' })),
  },
  { ref: 'SearchHintResult', additionalProperties: false, description: 'Class SearchHintResult.' },
)

export type SearchHintResult = Static<typeof SearchHintResultSchema>

export const SeekRequestDtoSchema = Type.Object(
  {
    PositionTicks: Type.Optional(Type.Integer({ description: 'Gets or sets the position ticks.' })),
  },
  { ref: 'SeekRequestDto', additionalProperties: false, description: 'Class SeekRequestDto.' },
)

export type SeekRequestDto = Static<typeof SeekRequestDtoSchema>

export const SeriesInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    OriginalTitle: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the original title.' }), Type.Null()]),
    ),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
  },
  { ref: 'SeriesInfo', additionalProperties: false, description: 'The lookup info for series.' },
)

export type SeriesInfo = Static<typeof SeriesInfoSchema>

export const SeriesInfoRemoteSearchQuerySchema = Type.Object(
  {
    SearchInfo: Type.Optional(Type.Union([SeriesInfoSchema, Type.Null()])),
    ItemId: Type.Optional(Type.String({ format: 'uuid' })),
    SearchProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the provider name to search within if set.' }),
        Type.Null(),
      ]),
    ),
    IncludeDisabledProviders: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  },
  { ref: 'SeriesInfoRemoteSearchQuery', additionalProperties: false },
)

export type SeriesInfoRemoteSearchQuery = Static<typeof SeriesInfoRemoteSearchQuerySchema>

export const SeriesStatusSchema = Type.Union(
  [Type.Literal('Continuing'), Type.Literal('Ended'), Type.Literal('Unreleased')],
  { ref: 'SeriesStatus', description: 'The status of a series.' },
)

export type SeriesStatus = Static<typeof SeriesStatusSchema>

export const SeriesTimerInfoDtoSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the Id of the recording.' }),
        Type.Null(),
      ]),
    ),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ServerId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the server identifier.' }),
        Type.Null(),
      ]),
    ),
    ExternalId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the external identifier.' }),
        Type.Null(),
      ]),
    ),
    ChannelId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the channel id of the recording.' }),
    ),
    ExternalChannelId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the external channel identifier.' }),
        Type.Null(),
      ]),
    ),
    ChannelName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the channel name of the recording.' }),
        Type.Null(),
      ]),
    ),
    ChannelPrimaryImageTag: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ProgramId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the program identifier.' }),
        Type.Null(),
      ]),
    ),
    ExternalProgramId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the external program identifier.' }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the recording.' }),
        Type.Null(),
      ]),
    ),
    Overview: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the description of the recording.' }),
        Type.Null(),
      ]),
    ),
    StartDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets or sets the start date of the recording, in UTC.',
      }),
    ),
    EndDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets or sets the end date of the recording, in UTC.',
      }),
    ),
    ServiceName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the service.' }),
        Type.Null(),
      ]),
    ),
    Priority: Type.Optional(Type.Integer({ description: 'Gets or sets the priority.' })),
    PrePaddingSeconds: Type.Optional(
      Type.Integer({ description: 'Gets or sets the pre padding seconds.' }),
    ),
    PostPaddingSeconds: Type.Optional(
      Type.Integer({ description: 'Gets or sets the post padding seconds.' }),
    ),
    IsPrePaddingRequired: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether this instance is pre padding required.',
      }),
    ),
    ParentBackdropItemId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Gets or sets the Id of the Parent that has a backdrop if the item does not have one.',
        }),
        Type.Null(),
      ]),
    ),
    ParentBackdropImageTags: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets or sets the parent backdrop image tags.' }),
        Type.Null(),
      ]),
    ),
    IsPostPaddingRequired: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether this instance is post padding required.',
      }),
    ),
    KeepUntil: Type.Optional(KeepUntilSchema),
    RecordAnyTime: Type.Optional(
      Type.Boolean({ description: 'Gets or sets a value indicating whether [record any time].' }),
    ),
    SkipEpisodesInLibrary: Type.Optional(Type.Boolean()),
    RecordAnyChannel: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether [record any channel].',
      }),
    ),
    KeepUpTo: Type.Optional(Type.Integer()),
    RecordNewOnly: Type.Optional(
      Type.Boolean({ description: 'Gets or sets a value indicating whether [record new only].' }),
    ),
    Days: Type.Optional(
      Type.Union([
        Type.Array(DayOfWeekSchema, { description: 'Gets or sets the days.' }),
        Type.Null(),
      ]),
    ),
    DayPattern: Type.Optional(Type.Union([DayPatternSchema, Type.Null()])),
    ImageTags: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
          description: 'Gets or sets the image tags.',
        }),
        Type.Null(),
      ]),
    ),
    ParentThumbItemId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the parent thumb item id.' }),
        Type.Null(),
      ]),
    ),
    ParentThumbImageTag: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the parent thumb image tag.' }),
        Type.Null(),
      ]),
    ),
    ParentPrimaryImageItemId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Gets or sets the parent primary image item identifier.',
        }),
        Type.Null(),
      ]),
    ),
    ParentPrimaryImageTag: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the parent primary image tag.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SeriesTimerInfoDto',
    additionalProperties: false,
    description: 'Class SeriesTimerInfoDto.',
  },
)

export type SeriesTimerInfoDto = Static<typeof SeriesTimerInfoDtoSchema>

export const SeriesTimerInfoDtoQueryResultSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Array(SeriesTimerInfoDtoSchema, { description: 'Gets or sets the items.' }),
    ),
    TotalRecordCount: Type.Optional(
      Type.Integer({ description: 'Gets or sets the total number of records available.' }),
    ),
    StartIndex: Type.Optional(
      Type.Integer({ description: 'Gets or sets the index of the first record in Items.' }),
    ),
  },
  {
    ref: 'SeriesTimerInfoDtoQueryResult',
    additionalProperties: false,
    description: 'Query result container.',
  },
)

export type SeriesTimerInfoDtoQueryResult = Static<typeof SeriesTimerInfoDtoQueryResultSchema>

export const TrickplayScanBehaviorSchema = Type.Union(
  [Type.Literal('Blocking'), Type.Literal('NonBlocking')],
  { ref: 'TrickplayScanBehavior', description: 'Enum TrickplayScanBehavior.' },
)

export type TrickplayScanBehavior = Static<typeof TrickplayScanBehaviorSchema>

export const TrickplayOptionsSchema = Type.Object(
  {
    EnableHwAcceleration: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether or not to use HW acceleration.',
      }),
    ),
    EnableHwEncoding: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether or not to use HW accelerated MJPEG encoding.',
      }),
    ),
    EnableKeyFrameOnlyExtraction: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether to only extract key frames.\nSignificantly faster, but is not compatible with all decoders and/or video files.',
      }),
    ),
    ScanBehavior: Type.Optional(TrickplayScanBehaviorSchema),
    ProcessPriority: Type.Optional(ProcessPriorityClassSchema),
    Interval: Type.Optional(
      Type.Integer({
        description: 'Gets or sets the interval, in ms, between each new trickplay image.',
      }),
    ),
    WidthResolutions: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Gets or sets the target width resolutions, in px, to generates preview images for.',
      }),
    ),
    TileWidth: Type.Optional(
      Type.Integer({ description: 'Gets or sets number of tile images to allow in X dimension.' }),
    ),
    TileHeight: Type.Optional(
      Type.Integer({ description: 'Gets or sets number of tile images to allow in Y dimension.' }),
    ),
    Qscale: Type.Optional(
      Type.Integer({ description: 'Gets or sets the ffmpeg output quality level.' }),
    ),
    JpegQuality: Type.Optional(
      Type.Integer({ description: 'Gets or sets the jpeg quality to use for image tiles.' }),
    ),
    ProcessThreads: Type.Optional(
      Type.Integer({ description: 'Gets or sets the number of threads to be used by ffmpeg.' }),
    ),
  },
  { ref: 'TrickplayOptions', additionalProperties: false, description: 'Class TrickplayOptions.' },
)

export type TrickplayOptions = Static<typeof TrickplayOptionsSchema>

export const ServerConfigurationSchema = Type.Object(
  {
    LogFileRetentionDays: Type.Optional(
      Type.Integer({ description: 'Gets or sets the number of days we should retain log files.' }),
    ),
    IsStartupWizardCompleted: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is first run.',
      }),
    ),
    CachePath: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the cache path.' }), Type.Null()]),
    ),
    PreviousVersion: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Gets or sets the last known version that was ran using the configuration.',
        }),
        Type.Null(),
      ]),
    ),
    PreviousVersionStr: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Gets or sets the stringified PreviousVersion to be stored/loaded,\nbecause System.Version itself isn't xml-serializable.",
        }),
        Type.Null(),
      ]),
    ),
    EnableMetrics: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether to enable prometheus metrics exporting.',
      }),
    ),
    EnableNormalizedItemByNameIds: Type.Optional(Type.Boolean()),
    IsPortAuthorized: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance is port authorized.',
      }),
    ),
    QuickConnectAvailable: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether quick connect is available for use on this server.',
      }),
    ),
    EnableCaseSensitiveItemIds: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether [enable case-sensitive item ids].',
      }),
    ),
    DisableLiveTvChannelUserDataName: Type.Optional(Type.Boolean()),
    MetadataPath: Type.Optional(Type.String({ description: 'Gets or sets the metadata path.' })),
    PreferredMetadataLanguage: Type.Optional(
      Type.String({ description: 'Gets or sets the preferred metadata language.' }),
    ),
    MetadataCountryCode: Type.Optional(
      Type.String({ description: 'Gets or sets the metadata country code.' }),
    ),
    SortReplaceCharacters: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Gets or sets characters to be replaced with a ' ' in strings to create a sort name.",
      }),
    ),
    SortRemoveCharacters: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Gets or sets characters to be removed from strings to create a sort name.',
      }),
    ),
    SortRemoveWords: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Gets or sets words to be removed from strings to create a sort name.',
      }),
    ),
    MinResumePct: Type.Optional(
      Type.Integer({
        description:
          'Gets or sets the minimum percentage of an item that must be played in order for playstate to be updated.',
      }),
    ),
    MaxResumePct: Type.Optional(
      Type.Integer({
        description:
          'Gets or sets the maximum percentage of an item that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
      }),
    ),
    MinResumeDurationSeconds: Type.Optional(
      Type.Integer({
        description:
          'Gets or sets the minimum duration that an item must have in order to be eligible for playstate updates..',
      }),
    ),
    MinAudiobookResume: Type.Optional(
      Type.Integer({
        description:
          'Gets or sets the minimum minutes of a book that must be played in order for playstate to be updated.',
      }),
    ),
    MaxAudiobookResume: Type.Optional(
      Type.Integer({
        description:
          'Gets or sets the remaining minutes of a book that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
      }),
    ),
    InactiveSessionThreshold: Type.Optional(
      Type.Integer({
        description:
          'Gets or sets the threshold in minutes after a inactive session gets closed automatically.\nIf set to 0 the check for inactive sessions gets disabled.',
      }),
    ),
    LibraryMonitorDelay: Type.Optional(
      Type.Integer({
        description:
          'Gets or sets the delay in seconds that we will wait after a file system change to try and discover what has been added/removed\nSome delay is necessary with some items because their creation is not atomic.  It involves the creation of several\ndifferent directories and files.',
      }),
    ),
    LibraryUpdateDuration: Type.Optional(
      Type.Integer({
        description:
          'Gets or sets the duration in seconds that we will wait after a library updated event before executing the library changed notification.',
      }),
    ),
    CacheSize: Type.Optional(
      Type.Integer({ description: 'Gets or sets the maximum amount of items to cache.' }),
    ),
    ImageSavingConvention: Type.Optional(ImageSavingConventionSchema),
    MetadataOptions: Type.Optional(Type.Array(MetadataOptionsSchema)),
    SkipDeserializationForBasicTypes: Type.Optional(Type.Boolean()),
    ServerName: Type.Optional(Type.String()),
    UICulture: Type.Optional(Type.String()),
    SaveMetadataHidden: Type.Optional(Type.Boolean()),
    ContentTypes: Type.Optional(Type.Array(NameValuePairSchema)),
    RemoteClientBitrateLimit: Type.Optional(Type.Integer()),
    EnableFolderView: Type.Optional(Type.Boolean()),
    EnableGroupingMoviesIntoCollections: Type.Optional(Type.Boolean()),
    EnableGroupingShowsIntoCollections: Type.Optional(Type.Boolean()),
    DisplaySpecialsWithinSeasons: Type.Optional(Type.Boolean()),
    CodecsUsed: Type.Optional(Type.Array(Type.String())),
    PluginRepositories: Type.Optional(Type.Array(RepositoryInfoSchema)),
    EnableExternalContentInSuggestions: Type.Optional(Type.Boolean()),
    ImageExtractionTimeoutMs: Type.Optional(Type.Integer()),
    PathSubstitutions: Type.Optional(Type.Array(PathSubstitutionSchema)),
    EnableSlowResponseWarning: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether slow server responses should be logged as a warning.',
      }),
    ),
    SlowResponseThresholdMs: Type.Optional(
      Type.Integer({
        description: 'Gets or sets the threshold for the slow response time warning in ms.',
      }),
    ),
    CorsHosts: Type.Optional(
      Type.Array(Type.String(), { description: 'Gets or sets the cors hosts.' }),
    ),
    ActivityLogRetentionDays: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Gets or sets the number of days we should retain activity logs.',
        }),
        Type.Null(),
      ]),
    ),
    LibraryScanFanoutConcurrency: Type.Optional(
      Type.Integer({ description: 'Gets or sets the how the library scan fans out.' }),
    ),
    LibraryMetadataRefreshConcurrency: Type.Optional(
      Type.Integer({
        description: 'Gets or sets the how many metadata refreshes can run concurrently.',
      }),
    ),
    AllowClientLogUpload: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether clients should be allowed to upload logs.',
      }),
    ),
    DummyChapterDuration: Type.Optional(
      Type.Integer({
        description:
          'Gets or sets the dummy chapter duration in seconds, use 0 (zero) or less to disable generation altogether.',
      }),
    ),
    ChapterImageResolution: Type.Optional(ImageResolutionSchema),
    ParallelImageEncodingLimit: Type.Optional(
      Type.Integer({ description: 'Gets or sets the limit for parallel image encoding.' }),
    ),
    CastReceiverApplications: Type.Optional(
      Type.Array(CastReceiverApplicationSchema, {
        description: 'Gets or sets the list of cast receiver applications.',
      }),
    ),
    TrickplayOptions: Type.Optional(TrickplayOptionsSchema),
    EnableLegacyAuthorization: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether old authorization methods are allowed.',
      }),
    ),
  },
  {
    ref: 'ServerConfiguration',
    additionalProperties: false,
    description: 'Represents the server configuration.',
  },
)

export type ServerConfiguration = Static<typeof ServerConfigurationSchema>

export const ServerDiscoveryInfoSchema = Type.Object(
  {
    Address: Type.Optional(Type.String({ description: 'Gets the address.' })),
    Id: Type.Optional(Type.String({ description: 'Gets the server identifier.' })),
    Name: Type.Optional(Type.String({ description: 'Gets the name.' })),
    EndpointAddress: Type.Optional(
      Type.Union([Type.String({ description: 'Gets the endpoint address.' }), Type.Null()]),
    ),
  },
  {
    ref: 'ServerDiscoveryInfo',
    additionalProperties: false,
    description: 'The server discovery info model.',
  },
)

export type ServerDiscoveryInfo = Static<typeof ServerDiscoveryInfoSchema>

export const SetChannelMappingDtoSchema = Type.Object(
  {
    ProviderId: Type.String({ minLength: 1, description: 'Gets or sets the provider id.' }),
    TunerChannelId: Type.String({
      minLength: 1,
      description: 'Gets or sets the tuner channel id.',
    }),
    ProviderChannelId: Type.String({
      minLength: 1,
      description: 'Gets or sets the provider channel id.',
    }),
  },
  {
    ref: 'SetChannelMappingDto',
    additionalProperties: false,
    description: 'Set channel mapping dto.',
  },
)

export type SetChannelMappingDto = Static<typeof SetChannelMappingDtoSchema>

export const SetPlaylistItemRequestDtoSchema = Type.Object(
  {
    PlaylistItemId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Gets or sets the playlist identifier of the playing item.',
      }),
    ),
  },
  {
    ref: 'SetPlaylistItemRequestDto',
    additionalProperties: false,
    description: 'Class SetPlaylistItemRequestDto.',
  },
)

export type SetPlaylistItemRequestDto = Static<typeof SetPlaylistItemRequestDtoSchema>

export const SetRepeatModeRequestDtoSchema = Type.Object(
  { Mode: Type.Optional(GroupRepeatModeSchema) },
  {
    ref: 'SetRepeatModeRequestDto',
    additionalProperties: false,
    description: 'Class SetRepeatModeRequestDto.',
  },
)

export type SetRepeatModeRequestDto = Static<typeof SetRepeatModeRequestDtoSchema>

export const SetShuffleModeRequestDtoSchema = Type.Object(
  { Mode: Type.Optional(GroupShuffleModeSchema) },
  {
    ref: 'SetShuffleModeRequestDto',
    additionalProperties: false,
    description: 'Class SetShuffleModeRequestDto.',
  },
)

export type SetShuffleModeRequestDto = Static<typeof SetShuffleModeRequestDtoSchema>

export const SpecialViewOptionDtoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets view option name.' }), Type.Null()]),
    ),
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets view option id.' }), Type.Null()]),
    ),
  },
  {
    ref: 'SpecialViewOptionDto',
    additionalProperties: false,
    description: 'Special view option dto.',
  },
)

export type SpecialViewOptionDto = Static<typeof SpecialViewOptionDtoSchema>

export const StartupConfigurationDtoSchema = Type.Object(
  {
    ServerName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the server name.' }), Type.Null()]),
    ),
    UICulture: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets UI language culture.' }), Type.Null()]),
    ),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    PreferredMetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the preferred language for the metadata.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'StartupConfigurationDto',
    additionalProperties: false,
    description: 'The startup configuration DTO.',
  },
)

export type StartupConfigurationDto = Static<typeof StartupConfigurationDtoSchema>

export const StartupRemoteAccessDtoSchema = Type.Object(
  {
    EnableRemoteAccess: Type.Boolean({
      description: 'Gets or sets a value indicating whether enable remote access.',
    }),
  },
  {
    ref: 'StartupRemoteAccessDto',
    additionalProperties: false,
    description: 'Startup remote access dto.',
  },
)

export type StartupRemoteAccessDto = Static<typeof StartupRemoteAccessDtoSchema>

export const StartupUserDtoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the username.' }), Type.Null()]),
    ),
    Password: Type.Optional(
      Type.Union([Type.String({ description: "Gets or sets the user's password." }), Type.Null()]),
    ),
  },
  { ref: 'StartupUserDto', additionalProperties: false, description: 'The startup user DTO.' },
)

export type StartupUserDto = Static<typeof StartupUserDtoSchema>

export const SystemInfoSchema = Type.Object(
  {
    LocalAddress: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the local address.' }), Type.Null()]),
    ),
    ServerName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the server.' }),
        Type.Null(),
      ]),
    ),
    Version: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the server version.' }), Type.Null()]),
    ),
    ProductName: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Gets or sets the product name. This is the AssemblyProduct name.',
        }),
        Type.Null(),
      ]),
    ),
    OperatingSystem: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the operating system.', deprecated: true }),
        Type.Null(),
      ]),
    ),
    Id: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the id.' }), Type.Null()]),
    ),
    StartupWizardCompleted: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether the startup wizard is completed.',
        }),
        Type.Null(),
      ]),
    ),
    OperatingSystemDisplayName: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Gets or sets the display name of the operating system.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    PackageName: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the package name.' }), Type.Null()]),
    ),
    HasPendingRestart: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance has pending restart.',
      }),
    ),
    IsShuttingDown: Type.Optional(Type.Boolean()),
    SupportsLibraryMonitor: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether [supports library monitor].',
      }),
    ),
    WebSocketPortNumber: Type.Optional(
      Type.Integer({ description: 'Gets or sets the web socket port number.' }),
    ),
    CompletedInstallations: Type.Optional(
      Type.Union([
        Type.Array(InstallationInfoSchema, {
          description: 'Gets or sets the completed installations.',
        }),
        Type.Null(),
      ]),
    ),
    CanSelfRestart: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance can self restart.',
        deprecated: true,
        default: true,
      }),
    ),
    CanLaunchWebBrowser: Type.Optional(Type.Boolean({ deprecated: true, default: false })),
    ProgramDataPath: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the program data path.', deprecated: true }),
        Type.Null(),
      ]),
    ),
    WebPath: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the web UI resources path.', deprecated: true }),
        Type.Null(),
      ]),
    ),
    ItemsByNamePath: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the items by name path.', deprecated: true }),
        Type.Null(),
      ]),
    ),
    CachePath: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the cache path.', deprecated: true }),
        Type.Null(),
      ]),
    ),
    LogPath: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the log path.', deprecated: true }),
        Type.Null(),
      ]),
    ),
    InternalMetadataPath: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the internal metadata path.', deprecated: true }),
        Type.Null(),
      ]),
    ),
    TranscodingTempPath: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the transcode path.', deprecated: true }),
        Type.Null(),
      ]),
    ),
    CastReceiverApplications: Type.Optional(
      Type.Union([
        Type.Array(CastReceiverApplicationSchema, {
          description: 'Gets or sets the list of cast receiver applications.',
        }),
        Type.Null(),
      ]),
    ),
    HasUpdateAvailable: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether this instance has update available.',
        deprecated: true,
        default: false,
      }),
    ),
    EncoderLocation: Type.Optional(
      Type.Union([Type.String({ deprecated: true, default: 'System' }), Type.Null()]),
    ),
    SystemArchitecture: Type.Optional(
      Type.Union([Type.String({ deprecated: true, default: 'X64' }), Type.Null()]),
    ),
  },
  { ref: 'SystemInfo', additionalProperties: false, description: 'Class SystemInfo.' },
)

export type SystemInfo = Static<typeof SystemInfoSchema>

export const SystemStorageDtoSchema = Type.Object(
  {
    ProgramDataFolder: FolderStorageDtoSchema,
    WebFolder: FolderStorageDtoSchema,
    ImageCacheFolder: FolderStorageDtoSchema,
    CacheFolder: FolderStorageDtoSchema,
    LogFolder: FolderStorageDtoSchema,
    InternalMetadataFolder: FolderStorageDtoSchema,
    TranscodingTempFolder: FolderStorageDtoSchema,
    Libraries: Type.Array(LibraryStorageDtoSchema, {
      description: 'Gets or sets the storage informations of all libraries.',
    }),
  },
  {
    ref: 'SystemStorageDto',
    additionalProperties: false,
    description: 'Contains informations about the systems storage.',
  },
)

export type SystemStorageDto = Static<typeof SystemStorageDtoSchema>

export const TimerInfoDtoSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the Id of the recording.' }),
        Type.Null(),
      ]),
    ),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ServerId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the server identifier.' }),
        Type.Null(),
      ]),
    ),
    ExternalId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the external identifier.' }),
        Type.Null(),
      ]),
    ),
    ChannelId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the channel id of the recording.' }),
    ),
    ExternalChannelId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the external channel identifier.' }),
        Type.Null(),
      ]),
    ),
    ChannelName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the channel name of the recording.' }),
        Type.Null(),
      ]),
    ),
    ChannelPrimaryImageTag: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ProgramId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the program identifier.' }),
        Type.Null(),
      ]),
    ),
    ExternalProgramId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the external program identifier.' }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the recording.' }),
        Type.Null(),
      ]),
    ),
    Overview: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the description of the recording.' }),
        Type.Null(),
      ]),
    ),
    StartDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets or sets the start date of the recording, in UTC.',
      }),
    ),
    EndDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets or sets the end date of the recording, in UTC.',
      }),
    ),
    ServiceName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the service.' }),
        Type.Null(),
      ]),
    ),
    Priority: Type.Optional(Type.Integer({ description: 'Gets or sets the priority.' })),
    PrePaddingSeconds: Type.Optional(
      Type.Integer({ description: 'Gets or sets the pre padding seconds.' }),
    ),
    PostPaddingSeconds: Type.Optional(
      Type.Integer({ description: 'Gets or sets the post padding seconds.' }),
    ),
    IsPrePaddingRequired: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether this instance is pre padding required.',
      }),
    ),
    ParentBackdropItemId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Gets or sets the Id of the Parent that has a backdrop if the item does not have one.',
        }),
        Type.Null(),
      ]),
    ),
    ParentBackdropImageTags: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets or sets the parent backdrop image tags.' }),
        Type.Null(),
      ]),
    ),
    IsPostPaddingRequired: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether this instance is post padding required.',
      }),
    ),
    KeepUntil: Type.Optional(KeepUntilSchema),
    Status: Type.Optional(RecordingStatusSchema),
    SeriesTimerId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the series timer identifier.' }),
        Type.Null(),
      ]),
    ),
    ExternalSeriesTimerId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the external series timer identifier.' }),
        Type.Null(),
      ]),
    ),
    RunTimeTicks: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the run time ticks.' }), Type.Null()]),
    ),
    ProgramInfo: Type.Optional(Type.Union([BaseItemDtoSchema, Type.Null()])),
  },
  { ref: 'TimerInfoDto', additionalProperties: false },
)

export type TimerInfoDto = Static<typeof TimerInfoDtoSchema>

export const TimerInfoDtoQueryResultSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Array(TimerInfoDtoSchema, { description: 'Gets or sets the items.' }),
    ),
    TotalRecordCount: Type.Optional(
      Type.Integer({ description: 'Gets or sets the total number of records available.' }),
    ),
    StartIndex: Type.Optional(
      Type.Integer({ description: 'Gets or sets the index of the first record in Items.' }),
    ),
  },
  {
    ref: 'TimerInfoDtoQueryResult',
    additionalProperties: false,
    description: 'Query result container.',
  },
)

export type TimerInfoDtoQueryResult = Static<typeof TimerInfoDtoQueryResultSchema>

export const TrailerInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    OriginalTitle: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the original title.' }), Type.Null()]),
    ),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    MetadataLanguage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata language.' }),
        Type.Null(),
      ]),
    ),
    MetadataCountryCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the metadata country code.' }),
        Type.Null(),
      ]),
    ),
    ProviderIds: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
          description: 'Gets or sets the provider ids.',
        }),
        Type.Null(),
      ]),
    ),
    Year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the year.' }), Type.Null()]),
    ),
    IndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ParentIndexNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PremiereDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    IsAutomated: Type.Optional(Type.Boolean()),
  },
  { ref: 'TrailerInfo', additionalProperties: false, description: 'The lookup info for trailers.' },
)

export type TrailerInfo = Static<typeof TrailerInfoSchema>

export const TrailerInfoRemoteSearchQuerySchema = Type.Object(
  {
    SearchInfo: Type.Optional(Type.Union([TrailerInfoSchema, Type.Null()])),
    ItemId: Type.Optional(Type.String({ format: 'uuid' })),
    SearchProviderName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the provider name to search within if set.' }),
        Type.Null(),
      ]),
    ),
    IncludeDisabledProviders: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      }),
    ),
  },
  { ref: 'TrailerInfoRemoteSearchQuery', additionalProperties: false },
)

export type TrailerInfoRemoteSearchQuery = Static<typeof TrailerInfoRemoteSearchQuerySchema>

export const UpdateLibraryOptionsDtoSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Gets or sets the library item id.' }),
    ),
    LibraryOptions: Type.Optional(Type.Union([LibraryOptionsSchema, Type.Null()])),
  },
  {
    ref: 'UpdateLibraryOptionsDto',
    additionalProperties: false,
    description: 'Update library options dto.',
  },
)

export type UpdateLibraryOptionsDto = Static<typeof UpdateLibraryOptionsDtoSchema>

export const UpdateMediaPathRequestDtoSchema = Type.Object(
  {
    Name: Type.String({ minLength: 1, description: 'Gets or sets the library name.' }),
    PathInfo: MediaPathInfoSchema,
  },
  {
    ref: 'UpdateMediaPathRequestDto',
    additionalProperties: false,
    description: 'Update library options dto.',
  },
)

export type UpdateMediaPathRequestDto = Static<typeof UpdateMediaPathRequestDtoSchema>

export const UpdatePlaylistDtoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the name of the new playlist.' }),
        Type.Null(),
      ]),
    ),
    Ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ format: 'uuid' }), {
          description: 'Gets or sets item ids of the playlist.',
        }),
        Type.Null(),
      ]),
    ),
    Users: Type.Optional(
      Type.Union([
        Type.Array(PlaylistUserPermissionsSchema, {
          description: 'Gets or sets the playlist users.',
        }),
        Type.Null(),
      ]),
    ),
    IsPublic: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether the playlist is public.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UpdatePlaylistDto',
    additionalProperties: false,
    description:
      'Update existing playlist dto. Fields set to `null` will not be updated and keep their current values.',
  },
)

export type UpdatePlaylistDto = Static<typeof UpdatePlaylistDtoSchema>

export const UpdatePlaylistUserDtoSchema = Type.Object(
  {
    CanEdit: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether the user can edit the playlist.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UpdatePlaylistUserDto',
    additionalProperties: false,
    description:
      'Update existing playlist user dto. Fields set to `null` will not be updated and keep their current values.',
  },
)

export type UpdatePlaylistUserDto = Static<typeof UpdatePlaylistUserDtoSchema>

export const UpdateUserItemDataDtoSchema = Type.Object(
  {
    Rating: Type.Optional(
      Type.Union([Type.Number({ description: 'Gets or sets the rating.' }), Type.Null()]),
    ),
    PlayedPercentage: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Gets or sets the played percentage.' }),
        Type.Null(),
      ]),
    ),
    UnplayedItemCount: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the unplayed item count.' }),
        Type.Null(),
      ]),
    ),
    PlaybackPositionTicks: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Gets or sets the playback position ticks.' }),
        Type.Null(),
      ]),
    ),
    PlayCount: Type.Optional(
      Type.Union([Type.Integer({ description: 'Gets or sets the play count.' }), Type.Null()]),
    ),
    IsFavorite: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Gets or sets a value indicating whether this instance is favorite.',
        }),
        Type.Null(),
      ]),
    ),
    Likes: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UpdateUserItemDataDto is likes.',
        }),
        Type.Null(),
      ]),
    ),
    LastPlayedDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Gets or sets the last played date.' }),
        Type.Null(),
      ]),
    ),
    Played: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is played.',
        }),
        Type.Null(),
      ]),
    ),
    Key: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the key.' }), Type.Null()]),
    ),
    ItemId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the item identifier.' }), Type.Null()]),
    ),
  },
  {
    ref: 'UpdateUserItemDataDto',
    additionalProperties: false,
    description: 'This is used by the api to get information about a item user data.',
  },
)

export type UpdateUserItemDataDto = Static<typeof UpdateUserItemDataDtoSchema>

export const UpdateUserPasswordSchema = Type.Object(
  {
    CurrentPassword: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the current sha1-hashed password.' }),
        Type.Null(),
      ]),
    ),
    CurrentPw: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the current plain text password.' }),
        Type.Null(),
      ]),
    ),
    NewPw: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the new plain text password.' }),
        Type.Null(),
      ]),
    ),
    ResetPassword: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether to reset the password.',
      }),
    ),
  },
  {
    ref: 'UpdateUserPassword',
    additionalProperties: false,
    description: 'The update user password request body.',
  },
)

export type UpdateUserPassword = Static<typeof UpdateUserPasswordSchema>

export const UploadSubtitleDtoSchema = Type.Object(
  {
    Language: Type.String({ minLength: 1, description: 'Gets or sets the subtitle language.' }),
    Format: Type.String({ minLength: 1, description: 'Gets or sets the subtitle format.' }),
    IsForced: Type.Boolean({
      description: 'Gets or sets a value indicating whether the subtitle is forced.',
    }),
    IsHearingImpaired: Type.Boolean({
      description: 'Gets or sets a value indicating whether the subtitle is for hearing impaired.',
    }),
    Data: Type.String({ minLength: 1, description: 'Gets or sets the subtitle data.' }),
  },
  { ref: 'UploadSubtitleDto', additionalProperties: false, description: 'Upload subtitles dto.' },
)

export type UploadSubtitleDto = Static<typeof UploadSubtitleDtoSchema>

export const UtcTimeResponseSchema = Type.Object(
  {
    RequestReceptionTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets the UTC time when request has been received.',
      }),
    ),
    ResponseTransmissionTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets the UTC time when response has been sent.',
      }),
    ),
  },
  { ref: 'UtcTimeResponse', additionalProperties: false, description: 'Class UtcTimeResponse.' },
)

export type UtcTimeResponse = Static<typeof UtcTimeResponseSchema>

export const ValidatePathDtoSchema = Type.Object(
  {
    ValidateWritable: Type.Optional(
      Type.Boolean({
        description: 'Gets or sets a value indicating whether validate if path is writable.',
      }),
    ),
    Path: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the path.' }), Type.Null()]),
    ),
    IsFile: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Gets or sets is path file.' }), Type.Null()]),
    ),
  },
  { ref: 'ValidatePathDto', additionalProperties: false, description: 'Validate path object.' },
)

export type ValidatePathDto = Static<typeof ValidatePathDtoSchema>

export const VirtualFolderInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the name.' }), Type.Null()]),
    ),
    Locations: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Gets or sets the locations.' }),
        Type.Null(),
      ]),
    ),
    CollectionType: Type.Optional(Type.Union([CollectionTypeOptionsSchema, Type.Null()])),
    LibraryOptions: Type.Optional(Type.Union([LibraryOptionsSchema, Type.Null()])),
    ItemId: Type.Optional(
      Type.Union([Type.String({ description: 'Gets or sets the item identifier.' }), Type.Null()]),
    ),
    PrimaryImageItemId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Gets or sets the primary image item identifier.' }),
        Type.Null(),
      ]),
    ),
    RefreshProgress: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    RefreshStatus: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'VirtualFolderInfo',
    additionalProperties: false,
    description: "Used to hold information about a user's list of configured virtual folders.",
  },
)

export type VirtualFolderInfo = Static<typeof VirtualFolderInfoSchema>

export const WebSocketMessageSchema = Type.Union(
  [InboundWebSocketMessageSchema, OutboundWebSocketMessageSchema],
  { ref: 'WebSocketMessage', description: 'Represents the possible websocket types' },
)

export type WebSocketMessage = Static<typeof WebSocketMessageSchema>

export const XbmcMetadataOptionsSchema = Type.Object(
  {
    UserId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ReleaseDateFormat: Type.Optional(Type.String()),
    SaveImagePathsInNfo: Type.Optional(Type.Boolean()),
    EnablePathSubstitution: Type.Optional(Type.Boolean()),
    EnableExtraThumbsDuplication: Type.Optional(Type.Boolean()),
  },
  { ref: 'XbmcMetadataOptions', additionalProperties: false },
)

export type XbmcMetadataOptions = Static<typeof XbmcMetadataOptionsSchema>

export const CustomAuthenticationSecurityScheme = {
  type: 'apiKey',
  description: 'API key header parameter',
  name: 'Authorization',
  in: 'header',
}
