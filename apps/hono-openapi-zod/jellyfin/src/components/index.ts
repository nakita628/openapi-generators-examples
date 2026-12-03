import * as z from 'zod'

export const DynamicDayOfWeekSchema = z
  .enum([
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
  .meta({
    description: 'An enum that represents a day of the week, weekdays, weekends, or all days.',
  })
  .meta({ ref: 'DynamicDayOfWeek' })

export type DynamicDayOfWeek = z.infer<typeof DynamicDayOfWeekSchema>

export const AccessScheduleSchema = z
  .strictObject({
    Id: z
      .int32()
      .meta({ description: 'Gets the id of this instance.', readOnly: true })
      .exactOptional(),
    UserId: z.uuid().meta({ description: 'Gets the id of the associated user.' }).exactOptional(),
    DayOfWeek: DynamicDayOfWeekSchema.meta({
      description: 'Gets or sets the day of week.',
    }).exactOptional(),
    StartHour: z.number().meta({ description: 'Gets or sets the start hour.' }).exactOptional(),
    EndHour: z.number().meta({ description: 'Gets or sets the end hour.' }).exactOptional(),
  })
  .meta({ description: "An entity representing a user's access schedule." })
  .meta({ ref: 'AccessSchedule' })

export type AccessSchedule = z.infer<typeof AccessScheduleSchema>

export const LogLevelSchema = z
  .enum(['Trace', 'Debug', 'Information', 'Warning', 'Error', 'Critical', 'None'])
  .meta({ ref: 'LogLevel' })

export type LogLevel = z.infer<typeof LogLevelSchema>

export const ActivityLogEntrySchema = z
  .strictObject({
    Id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the identifier.' })
      .exactOptional(),
    Name: z.string().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Overview: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the overview.' })
      .exactOptional(),
    ShortOverview: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the short overview.' })
      .exactOptional(),
    Type: z.string().meta({ description: 'Gets or sets the type.' }).exactOptional(),
    ItemId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the item identifier.' })
      .exactOptional(),
    Date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the date.' })
      .exactOptional(),
    UserId: z.uuid().meta({ description: 'Gets or sets the user identifier.' }).exactOptional(),
    UserPrimaryImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the user primary image tag.', deprecated: true })
      .exactOptional(),
    Severity: LogLevelSchema.meta({
      description: 'Gets or sets the log severity.',
    }).exactOptional(),
  })
  .meta({ description: 'An activity log entry.' })
  .meta({ ref: 'ActivityLogEntry' })

export type ActivityLogEntry = z.infer<typeof ActivityLogEntrySchema>

export const SessionMessageTypeSchema = z
  .enum([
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
  .meta({ description: 'The different kinds of messages that are used in the WebSocket api.' })
  .meta({ ref: 'SessionMessageType' })

export type SessionMessageType = z.infer<typeof SessionMessageTypeSchema>

export const ActivityLogEntryMessageSchema = z
  .strictObject({
    Data: z
      .array(ActivityLogEntrySchema)
      .nullable()
      .meta({ description: 'Gets or sets the data.' })
      .exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('ActivityLogEntry')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Activity log created message.' })
  .meta({ ref: 'ActivityLogEntryMessage' })

export type ActivityLogEntryMessage = z.infer<typeof ActivityLogEntryMessageSchema>

export const ActivityLogEntryQueryResultSchema = z
  .strictObject({
    Items: z
      .array(ActivityLogEntrySchema)
      .meta({ description: 'Gets or sets the items.' })
      .exactOptional(),
    TotalRecordCount: z
      .int32()
      .meta({ description: 'Gets or sets the total number of records available.' })
      .exactOptional(),
    StartIndex: z
      .int32()
      .meta({ description: 'Gets or sets the index of the first record in Items.' })
      .exactOptional(),
  })
  .meta({ description: 'Query result container.' })
  .meta({ ref: 'ActivityLogEntryQueryResult' })

export type ActivityLogEntryQueryResult = z.infer<typeof ActivityLogEntryQueryResultSchema>

export const ActivityLogEntryStartMessageSchema = z
  .strictObject({
    Data: z.string().nullable().meta({ description: 'Gets or sets the data.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('ActivityLogEntryStart')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Activity log entry start message.\nData is the timing data encoded as "$initialDelay,$interval" in ms.',
  })
  .meta({ ref: 'ActivityLogEntryStartMessage' })

export type ActivityLogEntryStartMessage = z.infer<typeof ActivityLogEntryStartMessageSchema>

export const ActivityLogEntryStopMessageSchema = z
  .strictObject({
    MessageType: SessionMessageTypeSchema.default('ActivityLogEntryStop')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Activity log entry stop message.' })
  .meta({ ref: 'ActivityLogEntryStopMessage' })

export type ActivityLogEntryStopMessage = z.infer<typeof ActivityLogEntryStopMessageSchema>

export const ActivityLogSortBySchema = z
  .enum(['Name', 'Overiew', 'ShortOverview', 'Type', 'DateCreated', 'Username', 'LogSeverity'])
  .meta({ description: 'Activity log sorting options.' })
  .meta({ ref: 'ActivityLogSortBy' })

export type ActivityLogSortBy = z.infer<typeof ActivityLogSortBySchema>

export const MediaPathInfoSchema = z
  .strictObject({ Path: z.string().exactOptional() })
  .meta({ ref: 'MediaPathInfo' })

export type MediaPathInfo = z.infer<typeof MediaPathInfoSchema>

export const EmbeddedSubtitleOptionsSchema = z
  .enum(['AllowAll', 'AllowText', 'AllowImage', 'AllowNone'])
  .meta({ description: 'An enum representing the options to disable embedded subs.' })
  .meta({ ref: 'EmbeddedSubtitleOptions' })

export type EmbeddedSubtitleOptions = z.infer<typeof EmbeddedSubtitleOptionsSchema>

export const ImageTypeSchema = z
  .enum([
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
  .meta({ description: 'Enum ImageType.' })
  .meta({ ref: 'ImageType' })

export type ImageType = z.infer<typeof ImageTypeSchema>

export const ImageOptionSchema = z
  .strictObject({
    Type: ImageTypeSchema.meta({ description: 'Gets or sets the type.' }).exactOptional(),
    Limit: z.int32().meta({ description: 'Gets or sets the limit.' }).exactOptional(),
    MinWidth: z.int32().meta({ description: 'Gets or sets the minimum width.' }).exactOptional(),
  })
  .meta({ ref: 'ImageOption' })

export type ImageOption = z.infer<typeof ImageOptionSchema>

export const TypeOptionsSchema = z
  .strictObject({
    Type: z.string().nullable().exactOptional(),
    MetadataFetchers: z.array(z.string()).nullable().exactOptional(),
    MetadataFetcherOrder: z.array(z.string()).nullable().exactOptional(),
    ImageFetchers: z.array(z.string()).nullable().exactOptional(),
    ImageFetcherOrder: z.array(z.string()).nullable().exactOptional(),
    ImageOptions: z.array(ImageOptionSchema).nullable().exactOptional(),
    SimilarItemProviders: z.array(z.string()).nullable().exactOptional(),
    SimilarItemProviderOrder: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'TypeOptions' })

export type TypeOptions = z.infer<typeof TypeOptionsSchema>

export const LibraryOptionsSchema = z
  .strictObject({
    Enabled: z.boolean().exactOptional(),
    EnablePhotos: z.boolean().exactOptional(),
    EnableRealtimeMonitor: z.boolean().exactOptional(),
    EnableLUFSScan: z.boolean().exactOptional(),
    EnableChapterImageExtraction: z.boolean().exactOptional(),
    ExtractChapterImagesDuringLibraryScan: z.boolean().exactOptional(),
    EnableTrickplayImageExtraction: z.boolean().exactOptional(),
    ExtractTrickplayImagesDuringLibraryScan: z.boolean().exactOptional(),
    PathInfos: z.array(MediaPathInfoSchema).exactOptional(),
    SaveLocalMetadata: z.boolean().exactOptional(),
    EnableInternetProviders: z.boolean().meta({ deprecated: true }).exactOptional(),
    EnableAutomaticSeriesGrouping: z.boolean().exactOptional(),
    EnableEmbeddedTitles: z.boolean().exactOptional(),
    EnableEmbeddedExtrasTitles: z.boolean().exactOptional(),
    EnableEmbeddedEpisodeInfos: z.boolean().exactOptional(),
    AutomaticRefreshIntervalDays: z.int32().exactOptional(),
    PreferredMetadataLanguage: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the preferred metadata language.' })
      .exactOptional(),
    MetadataCountryCode: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata country code.' })
      .exactOptional(),
    SeasonZeroDisplayName: z.string().exactOptional(),
    MetadataSavers: z.array(z.string()).nullable().exactOptional(),
    DisabledLocalMetadataReaders: z.array(z.string()).exactOptional(),
    LocalMetadataReaderOrder: z.array(z.string()).nullable().exactOptional(),
    DisabledSubtitleFetchers: z.array(z.string()).exactOptional(),
    SubtitleFetcherOrder: z.array(z.string()).exactOptional(),
    DisabledMediaSegmentProviders: z.array(z.string()).exactOptional(),
    MediaSegmentProviderOrder: z.array(z.string()).exactOptional(),
    SkipSubtitlesIfEmbeddedSubtitlesPresent: z.boolean().exactOptional(),
    SkipSubtitlesIfAudioTrackMatches: z.boolean().exactOptional(),
    SubtitleDownloadLanguages: z.array(z.string()).nullable().exactOptional(),
    RequirePerfectSubtitleMatch: z.boolean().exactOptional(),
    SaveSubtitlesWithMedia: z.boolean().exactOptional(),
    SaveLyricsWithMedia: z.boolean().default(false).exactOptional(),
    SaveTrickplayWithMedia: z.boolean().default(false).exactOptional(),
    DisabledLyricFetchers: z.array(z.string()).exactOptional(),
    LyricFetcherOrder: z.array(z.string()).exactOptional(),
    PreferNonstandardArtistsTag: z.boolean().default(false).exactOptional(),
    UseCustomTagDelimiters: z.boolean().default(false).exactOptional(),
    CustomTagDelimiters: z.array(z.string()).exactOptional(),
    DelimiterWhitelist: z.array(z.string()).exactOptional(),
    AutomaticallyAddToCollection: z.boolean().exactOptional(),
    AllowEmbeddedSubtitles: EmbeddedSubtitleOptionsSchema.meta({
      description: 'An enum representing the options to disable embedded subs.',
    }).exactOptional(),
    TypeOptions: z.array(TypeOptionsSchema).exactOptional(),
  })
  .meta({ ref: 'LibraryOptions' })

export type LibraryOptions = z.infer<typeof LibraryOptionsSchema>

export const AddVirtualFolderDtoSchema = z
  .strictObject({
    LibraryOptions: LibraryOptionsSchema.nullable()
      .meta({ description: 'Gets or sets library options.' })
      .exactOptional(),
  })
  .meta({ description: 'Add virtual folder dto.' })
  .meta({ ref: 'AddVirtualFolderDto' })

export type AddVirtualFolderDto = z.infer<typeof AddVirtualFolderDtoSchema>

export const SongInfoSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    OriginalTitle: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the original title.' })
      .exactOptional(),
    Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
    MetadataLanguage: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata language.' })
      .exactOptional(),
    MetadataCountryCode: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata country code.' })
      .exactOptional(),
    ProviderIds: z
      .record(z.string(), z.string().nullable())
      .nullable()
      .meta({ description: 'Gets or sets the provider ids.' })
      .exactOptional(),
    Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
    IndexNumber: z.int32().nullable().exactOptional(),
    ParentIndexNumber: z.int32().nullable().exactOptional(),
    PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    IsAutomated: z.boolean().exactOptional(),
    AlbumArtists: z.array(z.string()).nullable().exactOptional(),
    Album: z.string().nullable().exactOptional(),
    Artists: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'SongInfo' })

export type SongInfo = z.infer<typeof SongInfoSchema>

export const AlbumInfoSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    OriginalTitle: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the original title.' })
      .exactOptional(),
    Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
    MetadataLanguage: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata language.' })
      .exactOptional(),
    MetadataCountryCode: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata country code.' })
      .exactOptional(),
    ProviderIds: z
      .record(z.string(), z.string().nullable())
      .nullable()
      .meta({ description: 'Gets or sets the provider ids.' })
      .exactOptional(),
    Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
    IndexNumber: z.int32().nullable().exactOptional(),
    ParentIndexNumber: z.int32().nullable().exactOptional(),
    PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    IsAutomated: z.boolean().exactOptional(),
    AlbumArtists: z
      .array(z.string())
      .meta({ description: 'Gets or sets the album artist.' })
      .exactOptional(),
    ArtistProviderIds: z
      .record(z.string(), z.string())
      .meta({ description: 'Gets or sets the artist provider ids.' })
      .exactOptional(),
    SongInfos: z.array(SongInfoSchema).exactOptional(),
  })
  .meta({ ref: 'AlbumInfo' })

export type AlbumInfo = z.infer<typeof AlbumInfoSchema>

export const AlbumInfoRemoteSearchQuerySchema = z
  .strictObject({
    SearchInfo: AlbumInfoSchema.nullable().exactOptional(),
    ItemId: z.uuid().exactOptional(),
    SearchProviderName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the provider name to search within if set.' })
      .exactOptional(),
    IncludeDisabledProviders: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AlbumInfoRemoteSearchQuery' })

export type AlbumInfoRemoteSearchQuery = z.infer<typeof AlbumInfoRemoteSearchQuerySchema>

export const ExtraTypeSchema = z
  .enum([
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
  .meta({ ref: 'ExtraType' })

export type ExtraType = z.infer<typeof ExtraTypeSchema>

export const Video3DFormatSchema = z
  .enum(['HalfSideBySide', 'FullSideBySide', 'FullTopAndBottom', 'HalfTopAndBottom', 'MVC'])
  .meta({ ref: 'Video3DFormat' })

export type Video3DFormat = z.infer<typeof Video3DFormatSchema>

export const ExternalUrlSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Url: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the type of the item.' })
      .exactOptional(),
  })
  .meta({ ref: 'ExternalUrl' })

export type ExternalUrl = z.infer<typeof ExternalUrlSchema>

export const MediaProtocolSchema = z
  .enum(['File', 'Http', 'Rtmp', 'Rtsp', 'Udp', 'Rtp', 'Ftp'])
  .meta({ ref: 'MediaProtocol' })

export type MediaProtocol = z.infer<typeof MediaProtocolSchema>

export const MediaSourceTypeSchema = z
  .enum(['Default', 'Grouping', 'Placeholder'])
  .meta({ description: 'The type of a media source.' })
  .meta({ ref: 'MediaSourceType' })

export type MediaSourceType = z.infer<typeof MediaSourceTypeSchema>

export const VideoTypeSchema = z
  .enum(['VideoFile', 'Iso', 'Dvd', 'BluRay'])
  .meta({ description: 'Enum VideoType.' })
  .meta({ ref: 'VideoType' })

export type VideoType = z.infer<typeof VideoTypeSchema>

export const IsoTypeSchema = z
  .enum(['Dvd', 'BluRay'])
  .meta({ description: 'Enum IsoType.' })
  .meta({ ref: 'IsoType' })

export type IsoType = z.infer<typeof IsoTypeSchema>

export const VideoRangeSchema = z
  .enum(['Unknown', 'SDR', 'HDR'])
  .meta({ description: 'An enum representing video ranges.' })
  .meta({ ref: 'VideoRange' })

export type VideoRange = z.infer<typeof VideoRangeSchema>

export const VideoRangeTypeSchema = z
  .enum([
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
  .meta({ description: 'An enum representing types of video ranges.' })
  .meta({ ref: 'VideoRangeType' })

export type VideoRangeType = z.infer<typeof VideoRangeTypeSchema>

export const AudioSpatialFormatSchema = z
  .enum(['None', 'DolbyAtmos', 'DTSX'])
  .meta({ description: 'An enum representing formats of spatial audio.' })
  .meta({ ref: 'AudioSpatialFormat' })

export type AudioSpatialFormat = z.infer<typeof AudioSpatialFormatSchema>

export const MediaStreamTypeSchema = z
  .enum(['Audio', 'Video', 'Subtitle', 'EmbeddedImage', 'Data', 'Lyric'])
  .meta({ description: 'Enum MediaStreamType.' })
  .meta({ ref: 'MediaStreamType' })

export type MediaStreamType = z.infer<typeof MediaStreamTypeSchema>

export const SubtitleDeliveryMethodSchema = z
  .enum(['Encode', 'Embed', 'External', 'Hls', 'Drop'])
  .meta({ description: 'Delivery method to use during playback of a specific subtitle format.' })
  .meta({ ref: 'SubtitleDeliveryMethod' })

export type SubtitleDeliveryMethod = z.infer<typeof SubtitleDeliveryMethodSchema>

export const MediaStreamSchema = z
  .strictObject({
    Codec: z.string().nullable().meta({ description: 'Gets or sets the codec.' }).exactOptional(),
    CodecTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the codec tag.' })
      .exactOptional(),
    Language: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the language.' })
      .exactOptional(),
    ColorRange: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the color range.' })
      .exactOptional(),
    ColorSpace: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the color space.' })
      .exactOptional(),
    ColorTransfer: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the color transfer.' })
      .exactOptional(),
    ColorPrimaries: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the color primaries.' })
      .exactOptional(),
    DvVersionMajor: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the Dolby Vision version major.' })
      .exactOptional(),
    DvVersionMinor: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the Dolby Vision version minor.' })
      .exactOptional(),
    DvProfile: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the Dolby Vision profile.' })
      .exactOptional(),
    DvLevel: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the Dolby Vision level.' })
      .exactOptional(),
    RpuPresentFlag: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the Dolby Vision rpu present flag.' })
      .exactOptional(),
    ElPresentFlag: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the Dolby Vision el present flag.' })
      .exactOptional(),
    BlPresentFlag: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the Dolby Vision bl present flag.' })
      .exactOptional(),
    DvBlSignalCompatibilityId: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the Dolby Vision bl signal compatibility id.' })
      .exactOptional(),
    Rotation: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the Rotation in degrees.' })
      .exactOptional(),
    Comment: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the comment.' })
      .exactOptional(),
    TimeBase: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the time base.' })
      .exactOptional(),
    CodecTimeBase: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the codec time base.' })
      .exactOptional(),
    Title: z.string().nullable().meta({ description: 'Gets or sets the title.' }).exactOptional(),
    Hdr10PlusPresentFlag: z.boolean().nullable().exactOptional(),
    VideoRange: VideoRangeSchema.default('Unknown')
      .meta({ description: 'An enum representing video ranges.', readOnly: true })
      .exactOptional(),
    VideoRangeType: VideoRangeTypeSchema.default('Unknown')
      .meta({ description: 'An enum representing types of video ranges.', readOnly: true })
      .exactOptional(),
    VideoDoViTitle: z
      .string()
      .nullable()
      .meta({ description: 'Gets the video dovi title.', readOnly: true })
      .exactOptional(),
    AudioSpatialFormat: AudioSpatialFormatSchema.default('None')
      .meta({ description: 'An enum representing formats of spatial audio.', readOnly: true })
      .exactOptional(),
    LocalizedUndefined: z.string().nullable().exactOptional(),
    LocalizedDefault: z.string().nullable().exactOptional(),
    LocalizedForced: z.string().nullable().exactOptional(),
    LocalizedExternal: z.string().nullable().exactOptional(),
    LocalizedHearingImpaired: z.string().nullable().exactOptional(),
    LocalizedLanguage: z.string().nullable().exactOptional(),
    LocalizedOriginal: z.string().nullable().exactOptional(),
    DisplayTitle: z.string().nullable().meta({ readOnly: true }).exactOptional(),
    NalLengthSize: z.string().nullable().exactOptional(),
    IsInterlaced: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is interlaced.' })
      .exactOptional(),
    IsAVC: z.boolean().nullable().exactOptional(),
    ChannelLayout: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the channel layout.' })
      .exactOptional(),
    BitRate: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the bit rate.' })
      .exactOptional(),
    BitDepth: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the bit depth.' })
      .exactOptional(),
    RefFrames: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the reference frames.' })
      .exactOptional(),
    PacketLength: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the length of the packet.' })
      .exactOptional(),
    Channels: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the channels.' })
      .exactOptional(),
    SampleRate: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the sample rate.' })
      .exactOptional(),
    IsDefault: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is default.' })
      .exactOptional(),
    IsForced: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is forced.' })
      .exactOptional(),
    IsHearingImpaired: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether this instance is for the hearing impaired.',
      })
      .exactOptional(),
    IsOriginal: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is original.' })
      .exactOptional(),
    Height: z.int32().nullable().meta({ description: 'Gets or sets the height.' }).exactOptional(),
    Width: z.int32().nullable().meta({ description: 'Gets or sets the width.' }).exactOptional(),
    AverageFrameRate: z
      .float32()
      .nullable()
      .meta({ description: 'Gets or sets the average frame rate.' })
      .exactOptional(),
    RealFrameRate: z
      .float32()
      .nullable()
      .meta({ description: 'Gets or sets the real frame rate.' })
      .exactOptional(),
    ReferenceFrameRate: z
      .float32()
      .nullable()
      .meta({
        description:
          'Gets the framerate used as reference.\nPrefer AverageFrameRate, if that is null or an unrealistic value\nthen fallback to RealFrameRate.',
        readOnly: true,
      })
      .exactOptional(),
    Profile: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the profile.' })
      .exactOptional(),
    Type: MediaStreamTypeSchema.meta({ description: 'Gets or sets the type.' }).exactOptional(),
    AspectRatio: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the aspect ratio.' })
      .exactOptional(),
    Index: z.int32().meta({ description: 'Gets or sets the index.' }).exactOptional(),
    Score: z.int32().nullable().meta({ description: 'Gets or sets the score.' }).exactOptional(),
    IsExternal: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is external.' })
      .exactOptional(),
    DeliveryMethod: SubtitleDeliveryMethodSchema.nullable()
      .meta({ description: 'Gets or sets the method.' })
      .exactOptional(),
    DeliveryUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the delivery URL.' })
      .exactOptional(),
    IsExternalUrl: z
      .boolean()
      .nullable()
      .meta({
        description: 'Gets or sets a value indicating whether this instance is external URL.',
      })
      .exactOptional(),
    IsTextSubtitleStream: z.boolean().meta({ readOnly: true }).exactOptional(),
    SupportsExternalStream: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [supports external stream].' })
      .exactOptional(),
    Path: z.string().nullable().meta({ description: 'Gets or sets the filename.' }).exactOptional(),
    PixelFormat: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the pixel format.' })
      .exactOptional(),
    Level: z.number().nullable().meta({ description: 'Gets or sets the level.' }).exactOptional(),
    IsAnamorphic: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets whether this instance is anamorphic.' })
      .exactOptional(),
  })
  .meta({ description: 'Class MediaStream.' })
  .meta({ ref: 'MediaStream' })

export type MediaStream = z.infer<typeof MediaStreamSchema>

export const MediaAttachmentSchema = z
  .strictObject({
    Codec: z.string().nullable().meta({ description: 'Gets or sets the codec.' }).exactOptional(),
    CodecTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the codec tag.' })
      .exactOptional(),
    Comment: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the comment.' })
      .exactOptional(),
    Index: z.int32().meta({ description: 'Gets or sets the index.' }).exactOptional(),
    FileName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the filename.' })
      .exactOptional(),
    MimeType: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the MIME type.' })
      .exactOptional(),
    DeliveryUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the delivery URL.' })
      .exactOptional(),
  })
  .meta({ description: 'Class MediaAttachment.' })
  .meta({ ref: 'MediaAttachment' })

export type MediaAttachment = z.infer<typeof MediaAttachmentSchema>

export const TransportStreamTimestampSchema = z
  .enum(['None', 'Zero', 'Valid'])
  .meta({ description: 'The type of timestamps used in a transport stream.' })
  .meta({ ref: 'TransportStreamTimestamp' })

export type TransportStreamTimestamp = z.infer<typeof TransportStreamTimestampSchema>

export const MediaStreamProtocolSchema = z
  .enum(['http', 'hls'])
  .meta({ description: 'Media streaming protocol.\nLowercase for backwards compatibility.' })
  .meta({ ref: 'MediaStreamProtocol' })

export type MediaStreamProtocol = z.infer<typeof MediaStreamProtocolSchema>

export const MediaSourceInfoSchema = z
  .strictObject({
    Protocol: MediaProtocolSchema.exactOptional(),
    Id: z.string().nullable().exactOptional(),
    Path: z.string().nullable().exactOptional(),
    EncoderPath: z.string().nullable().exactOptional(),
    EncoderProtocol: MediaProtocolSchema.nullable().exactOptional(),
    Type: MediaSourceTypeSchema.meta({
      description: 'The type of a media source.',
    }).exactOptional(),
    Container: z.string().nullable().exactOptional(),
    Size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    Name: z.string().nullable().exactOptional(),
    IsRemote: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the media is remote.\nDifferentiate internet url vs local network.',
      })
      .exactOptional(),
    ETag: z.string().nullable().exactOptional(),
    RunTimeTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    ReadAtNativeFramerate: z.boolean().exactOptional(),
    IgnoreDts: z.boolean().exactOptional(),
    IgnoreIndex: z.boolean().exactOptional(),
    GenPtsInput: z.boolean().exactOptional(),
    SupportsTranscoding: z.boolean().exactOptional(),
    SupportsDirectStream: z.boolean().exactOptional(),
    SupportsDirectPlay: z.boolean().exactOptional(),
    IsInfiniteStream: z.boolean().exactOptional(),
    UseMostCompatibleTranscodingProfile: z.boolean().default(false).exactOptional(),
    RequiresOpening: z.boolean().exactOptional(),
    OpenToken: z.string().nullable().exactOptional(),
    RequiresClosing: z.boolean().exactOptional(),
    LiveStreamId: z.string().nullable().exactOptional(),
    BufferMs: z.int32().nullable().exactOptional(),
    RequiresLooping: z.boolean().exactOptional(),
    SupportsProbing: z.boolean().exactOptional(),
    VideoType: VideoTypeSchema.nullable().exactOptional(),
    IsoType: IsoTypeSchema.nullable().exactOptional(),
    Video3DFormat: Video3DFormatSchema.nullable().exactOptional(),
    MediaStreams: z.array(MediaStreamSchema).nullable().exactOptional(),
    MediaAttachments: z.array(MediaAttachmentSchema).nullable().exactOptional(),
    Formats: z.array(z.string()).nullable().exactOptional(),
    Bitrate: z.int32().nullable().exactOptional(),
    FallbackMaxStreamingBitrate: z.int32().nullable().exactOptional(),
    Timestamp: TransportStreamTimestampSchema.nullable().exactOptional(),
    RequiredHttpHeaders: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
    TranscodingUrl: z.string().nullable().exactOptional(),
    TranscodingSubProtocol: MediaStreamProtocolSchema.meta({
      description: 'Media streaming protocol.\nLowercase for backwards compatibility.',
    }).exactOptional(),
    TranscodingContainer: z.string().nullable().exactOptional(),
    AnalyzeDurationMs: z.int32().nullable().exactOptional(),
    DefaultAudioStreamIndex: z.int32().nullable().exactOptional(),
    DefaultSubtitleStreamIndex: z.int32().nullable().exactOptional(),
    HasSegments: z.boolean().exactOptional(),
  })
  .meta({ ref: 'MediaSourceInfo' })

export type MediaSourceInfo = z.infer<typeof MediaSourceInfoSchema>

export const PlayAccessSchema = z
  .enum(['Full', 'None'])
  .meta({ description: 'The play access of an item.' })
  .meta({ ref: 'PlayAccess' })

export type PlayAccess = z.infer<typeof PlayAccessSchema>

export const MediaUrlSchema = z
  .strictObject({
    Url: z.string().nullable().exactOptional(),
    Name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'MediaUrl' })

export type MediaUrl = z.infer<typeof MediaUrlSchema>

export const BaseItemKindSchema = z
  .enum([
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
  .meta({ description: 'The base item kind.' })
  .meta({ ref: 'BaseItemKind' })

export type BaseItemKind = z.infer<typeof BaseItemKindSchema>

export const PersonKindSchema = z
  .enum([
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
  .meta({ description: 'The person kind.' })
  .meta({ ref: 'PersonKind' })

export type PersonKind = z.infer<typeof PersonKindSchema>

export const BaseItemPersonSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Id: z.uuid().meta({ description: 'Gets or sets the identifier.' }).exactOptional(),
    Role: z.string().nullable().meta({ description: 'Gets or sets the role.' }).exactOptional(),
    Type: PersonKindSchema.default('Unknown')
      .meta({ description: 'The person kind.' })
      .exactOptional(),
    PrimaryImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the primary image tag.' })
      .exactOptional(),
    ImageBlurHashes: z
      .strictObject({
        Primary: z.record(z.string(), z.string().nullable()).exactOptional(),
        Art: z.record(z.string(), z.string().nullable()).exactOptional(),
        Backdrop: z.record(z.string(), z.string().nullable()).exactOptional(),
        Banner: z.record(z.string(), z.string().nullable()).exactOptional(),
        Logo: z.record(z.string(), z.string().nullable()).exactOptional(),
        Thumb: z.record(z.string(), z.string().nullable()).exactOptional(),
        Disc: z.record(z.string(), z.string().nullable()).exactOptional(),
        Box: z.record(z.string(), z.string().nullable()).exactOptional(),
        Screenshot: z.record(z.string(), z.string().nullable()).exactOptional(),
        Menu: z.record(z.string(), z.string().nullable()).exactOptional(),
        Chapter: z.record(z.string(), z.string().nullable()).exactOptional(),
        BoxRear: z.record(z.string(), z.string().nullable()).exactOptional(),
        Profile: z.record(z.string(), z.string().nullable()).exactOptional(),
      })
      .nullable()
      .meta({ description: 'Gets or sets the primary image blurhash.' })
      .exactOptional(),
  })
  .meta({
    description: 'This is used by the api to get information about a Person within a BaseItem.',
  })
  .meta({ ref: 'BaseItemPerson' })

export type BaseItemPerson = z.infer<typeof BaseItemPersonSchema>

export const NameGuidPairSchema = z
  .strictObject({ Name: z.string().nullable().exactOptional(), Id: z.uuid().exactOptional() })
  .meta({ ref: 'NameGuidPair' })

export type NameGuidPair = z.infer<typeof NameGuidPairSchema>

export const UserItemDataDtoSchema = z
  .strictObject({
    Rating: z.number().nullable().meta({ description: 'Gets or sets the rating.' }).exactOptional(),
    PlayedPercentage: z
      .number()
      .nullable()
      .meta({ description: 'Gets or sets the played percentage.' })
      .exactOptional(),
    UnplayedItemCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the unplayed item count.' })
      .exactOptional(),
    PlaybackPositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the playback position ticks.' })
      .exactOptional(),
    PlayCount: z.int32().meta({ description: 'Gets or sets the play count.' }).exactOptional(),
    IsFavorite: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is favorite.' })
      .exactOptional(),
    Likes: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is likes.',
      })
      .exactOptional(),
    LastPlayedDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the last played date.' })
      .exactOptional(),
    Played: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is played.',
      })
      .exactOptional(),
    Key: z.string().meta({ description: 'Gets or sets the key.' }),
    ItemId: z.uuid().meta({ description: 'Gets or sets the item identifier.' }).exactOptional(),
  })
  .meta({ description: 'Class UserItemDataDto.' })
  .meta({ ref: 'UserItemDataDto' })

export type UserItemDataDto = z.infer<typeof UserItemDataDtoSchema>

export const DayOfWeekSchema = z
  .enum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
  .meta({ ref: 'DayOfWeek' })

export type DayOfWeek = z.infer<typeof DayOfWeekSchema>

export const CollectionTypeSchema = z
  .enum([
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
  .meta({ description: 'Collection type.' })
  .meta({ ref: 'CollectionType' })

export type CollectionType = z.infer<typeof CollectionTypeSchema>

export const ChapterInfoSchema = z
  .strictObject({
    StartPositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the start position ticks.' })
      .exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    ImagePath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the image path.' })
      .exactOptional(),
    ImageDateModified: z.iso.datetime({ offset: true }).exactOptional(),
    ImageTag: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'Class ChapterInfo.' })
  .meta({ ref: 'ChapterInfo' })

export type ChapterInfo = z.infer<typeof ChapterInfoSchema>

export const TrickplayInfoDtoSchema = z
  .strictObject({
    Width: z
      .int32()
      .meta({ description: 'Gets the width of an individual thumbnail.' })
      .exactOptional(),
    Height: z
      .int32()
      .meta({ description: 'Gets the height of an individual thumbnail.' })
      .exactOptional(),
    TileWidth: z
      .int32()
      .meta({ description: 'Gets the amount of thumbnails per row.' })
      .exactOptional(),
    TileHeight: z
      .int32()
      .meta({ description: 'Gets the amount of thumbnails per column.' })
      .exactOptional(),
    ThumbnailCount: z
      .int32()
      .meta({ description: 'Gets the total amount of non-black thumbnails.' })
      .exactOptional(),
    Interval: z
      .int32()
      .meta({ description: 'Gets the interval in milliseconds between each trickplay thumbnail.' })
      .exactOptional(),
    Bandwidth: z
      .int32()
      .meta({ description: 'Gets the peak bandwidth usage in bits per second.' })
      .exactOptional(),
  })
  .meta({ description: 'The trickplay api model.' })
  .meta({ ref: 'TrickplayInfoDto' })

export type TrickplayInfoDto = z.infer<typeof TrickplayInfoDtoSchema>

export const LocationTypeSchema = z
  .enum(['FileSystem', 'Remote', 'Virtual', 'Offline'])
  .meta({ description: 'Enum LocationType.' })
  .meta({ ref: 'LocationType' })

export type LocationType = z.infer<typeof LocationTypeSchema>

export const MediaTypeSchema = z
  .enum(['Unknown', 'Video', 'Audio', 'Photo', 'Book'])
  .meta({ description: 'Media types.' })
  .meta({ ref: 'MediaType' })

export type MediaType = z.infer<typeof MediaTypeSchema>

export const MetadataFieldSchema = z
  .enum([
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
  .meta({ description: 'Enum MetadataFields.' })
  .meta({ ref: 'MetadataField' })

export type MetadataField = z.infer<typeof MetadataFieldSchema>

export const ImageOrientationSchema = z
  .enum([
    'TopLeft',
    'TopRight',
    'BottomRight',
    'BottomLeft',
    'LeftTop',
    'RightTop',
    'RightBottom',
    'LeftBottom',
  ])
  .meta({ ref: 'ImageOrientation' })

export type ImageOrientation = z.infer<typeof ImageOrientationSchema>

export const ChannelTypeSchema = z
  .enum(['TV', 'Radio'])
  .meta({ description: 'Enum ChannelType.' })
  .meta({ ref: 'ChannelType' })

export type ChannelType = z.infer<typeof ChannelTypeSchema>

export const ProgramAudioSchema = z
  .enum(['Mono', 'Stereo', 'Dolby', 'DolbyDigital', 'Thx', 'Atmos'])
  .meta({ ref: 'ProgramAudio' })

export type ProgramAudio = z.infer<typeof ProgramAudioSchema>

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
  ExtraType?: z.infer<typeof ExtraTypeSchema>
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
  Video3DFormat?: z.infer<typeof Video3DFormatSchema>
  PremiereDate?: string | null
  ExternalUrls?: z.infer<typeof ExternalUrlSchema>[] | null
  MediaSources?: z.infer<typeof MediaSourceInfoSchema>[] | null
  CriticRating?: number | null
  ProductionLocations?: string[] | null
  Path?: string | null
  EnableMediaSourceDisplay?: boolean | null
  OfficialRating?: string | null
  CustomRating?: string | null
  ChannelId?: string | null
  ChannelName?: string | null
  Overview?: string | null
  Taglines?: string[] | null
  Genres?: string[] | null
  CommunityRating?: number | null
  CumulativeRunTimeTicks?: number | null
  RunTimeTicks?: number | null
  PlayAccess?: z.infer<typeof PlayAccessSchema>
  AspectRatio?: string | null
  ProductionYear?: number | null
  IsPlaceHolder?: boolean | null
  Number?: string | null
  ChannelNumber?: string | null
  IndexNumber?: number | null
  IndexNumberEnd?: number | null
  ParentIndexNumber?: number | null
  RemoteTrailers?: z.infer<typeof MediaUrlSchema>[] | null
  ProviderIds?: { [key: string]: string | null } | null
  IsHD?: boolean | null
  IsFolder?: boolean | null
  ParentId?: string | null
  Type?: z.infer<typeof BaseItemKindSchema>
  People?: z.infer<typeof BaseItemPersonSchema>[] | null
  Studios?: z.infer<typeof NameGuidPairSchema>[] | null
  GenreItems?: z.infer<typeof NameGuidPairSchema>[] | null
  ParentLogoItemId?: string | null
  ParentBackdropItemId?: string | null
  ParentBackdropImageTags?: string[] | null
  LocalTrailerCount?: number | null
  UserData?: z.infer<typeof UserItemDataDtoSchema>
  RecursiveItemCount?: number | null
  ChildCount?: number | null
  SeriesName?: string | null
  SeriesId?: string | null
  SeasonId?: string | null
  SpecialFeatureCount?: number | null
  DisplayPreferencesId?: string | null
  Status?: string | null
  AirTime?: string | null
  AirDays?: z.infer<typeof DayOfWeekSchema>[] | null
  Tags?: string[] | null
  PrimaryImageAspectRatio?: number | null
  Artists?: string[] | null
  ArtistItems?: z.infer<typeof NameGuidPairSchema>[] | null
  Album?: string | null
  CollectionType?: z.infer<typeof CollectionTypeSchema>
  DisplayOrder?: string | null
  AlbumId?: string | null
  AlbumPrimaryImageTag?: string | null
  SeriesPrimaryImageTag?: string | null
  AlbumArtist?: string | null
  AlbumArtists?: z.infer<typeof NameGuidPairSchema>[] | null
  SeasonName?: string | null
  MediaStreams?: z.infer<typeof MediaStreamSchema>[] | null
  VideoType?: z.infer<typeof VideoTypeSchema>
  PartCount?: number | null
  MediaSourceCount?: number | null
  ImageTags?: { [key: string]: string | null } | null
  BackdropImageTags?: string[] | null
  ScreenshotImageTags?: string[] | null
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
  Chapters?: z.infer<typeof ChapterInfoSchema>[] | null
  Trickplay?: {
    [key: string]: { [key: string]: z.infer<typeof TrickplayInfoDtoSchema> } | null
  } | null
  LocationType?: z.infer<typeof LocationTypeSchema>
  IsoType?: z.infer<typeof IsoTypeSchema>
  MediaType?: z.infer<typeof MediaTypeSchema>
  EndDate?: string | null
  LockedFields?: z.infer<typeof MetadataFieldSchema>[] | null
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
  ImageOrientation?: z.infer<typeof ImageOrientationSchema>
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
  ChannelType?: z.infer<typeof ChannelTypeSchema>
  Audio?: z.infer<typeof ProgramAudioSchema>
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

export const BaseItemDtoSchema: z.ZodType<BaseItemDtoType> = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    OriginalTitle: z.string().nullable().exactOptional(),
    ServerId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the server identifier.' })
      .exactOptional(),
    Id: z.uuid().meta({ description: 'Gets or sets the id.' }).exactOptional(),
    Etag: z.string().nullable().meta({ description: 'Gets or sets the etag.' }).exactOptional(),
    SourceType: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the type of the source.' })
      .exactOptional(),
    PlaylistItemId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the playlist item identifier.' })
      .exactOptional(),
    DateCreated: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the date created.' })
      .exactOptional(),
    DateLastMediaAdded: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    ExtraType: ExtraTypeSchema.nullable().exactOptional(),
    AirsBeforeSeasonNumber: z.int32().nullable().exactOptional(),
    AirsAfterSeasonNumber: z.int32().nullable().exactOptional(),
    AirsBeforeEpisodeNumber: z.int32().nullable().exactOptional(),
    CanDelete: z.boolean().nullable().exactOptional(),
    CanDownload: z.boolean().nullable().exactOptional(),
    HasLyrics: z.boolean().nullable().exactOptional(),
    HasSubtitles: z.boolean().nullable().exactOptional(),
    PreferredMetadataLanguage: z.string().nullable().exactOptional(),
    PreferredMetadataCountryCode: z.string().nullable().exactOptional(),
    Container: z.string().nullable().exactOptional(),
    SortName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the sort.' })
      .exactOptional(),
    ForcedSortName: z.string().nullable().exactOptional(),
    Video3DFormat: Video3DFormatSchema.nullable()
      .meta({ description: 'Gets or sets the video3 D format.' })
      .exactOptional(),
    PremiereDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the premiere date.' })
      .exactOptional(),
    ExternalUrls: z
      .array(ExternalUrlSchema)
      .nullable()
      .meta({ description: 'Gets or sets the external urls.' })
      .exactOptional(),
    MediaSources: z
      .array(MediaSourceInfoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the media versions.' })
      .exactOptional(),
    CriticRating: z
      .float32()
      .nullable()
      .meta({ description: 'Gets or sets the critic rating.' })
      .exactOptional(),
    ProductionLocations: z.array(z.string()).nullable().exactOptional(),
    Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
    EnableMediaSourceDisplay: z.boolean().nullable().exactOptional(),
    OfficialRating: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the official rating.' })
      .exactOptional(),
    CustomRating: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the custom rating.' })
      .exactOptional(),
    ChannelId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the channel identifier.' })
      .exactOptional(),
    ChannelName: z.string().nullable().exactOptional(),
    Overview: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the overview.' })
      .exactOptional(),
    Taglines: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the taglines.' })
      .exactOptional(),
    Genres: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the genres.' })
      .exactOptional(),
    CommunityRating: z
      .float32()
      .nullable()
      .meta({ description: 'Gets or sets the community rating.' })
      .exactOptional(),
    CumulativeRunTimeTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the cumulative run time ticks.' })
      .exactOptional(),
    RunTimeTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the run time ticks.' })
      .exactOptional(),
    PlayAccess: PlayAccessSchema.nullable()
      .meta({ description: 'Gets or sets the play access.' })
      .exactOptional(),
    AspectRatio: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the aspect ratio.' })
      .exactOptional(),
    ProductionYear: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the production year.' })
      .exactOptional(),
    IsPlaceHolder: z
      .boolean()
      .nullable()
      .meta({
        description: 'Gets or sets a value indicating whether this instance is place holder.',
      })
      .exactOptional(),
    Number: z.string().nullable().meta({ description: 'Gets or sets the number.' }).exactOptional(),
    ChannelNumber: z.string().nullable().exactOptional(),
    IndexNumber: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the index number.' })
      .exactOptional(),
    IndexNumberEnd: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the index number end.' })
      .exactOptional(),
    ParentIndexNumber: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the parent index number.' })
      .exactOptional(),
    RemoteTrailers: z
      .array(MediaUrlSchema)
      .nullable()
      .meta({ description: 'Gets or sets the trailer urls.' })
      .exactOptional(),
    ProviderIds: z
      .record(z.string(), z.string().nullable())
      .nullable()
      .meta({ description: 'Gets or sets the provider ids.' })
      .exactOptional(),
    IsHD: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is HD.' })
      .exactOptional(),
    IsFolder: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is folder.' })
      .exactOptional(),
    ParentId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the parent id.' })
      .exactOptional(),
    Type: BaseItemKindSchema.meta({ description: 'The base item kind.' }).exactOptional(),
    People: z
      .array(BaseItemPersonSchema)
      .nullable()
      .meta({ description: 'Gets or sets the people.' })
      .exactOptional(),
    Studios: z
      .array(NameGuidPairSchema)
      .nullable()
      .meta({ description: 'Gets or sets the studios.' })
      .exactOptional(),
    GenreItems: z.array(NameGuidPairSchema).nullable().exactOptional(),
    ParentLogoItemId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Gets or sets whether the item has a logo, this will hold the Id of the Parent that has one.',
      })
      .exactOptional(),
    ParentBackdropItemId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Gets or sets whether the item has any backdrops, this will hold the Id of the Parent that has one.',
      })
      .exactOptional(),
    ParentBackdropImageTags: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the parent backdrop image tags.' })
      .exactOptional(),
    LocalTrailerCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the local trailer count.' })
      .exactOptional(),
    UserData: UserItemDataDtoSchema.nullable()
      .meta({
        description:
          "Gets or sets the user data for this item based on the user it's being requested for.",
      })
      .exactOptional(),
    RecursiveItemCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the recursive item count.' })
      .exactOptional(),
    ChildCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the child count.' })
      .exactOptional(),
    SeriesName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the series.' })
      .exactOptional(),
    SeriesId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the series id.' })
      .exactOptional(),
    SeasonId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the season identifier.' })
      .exactOptional(),
    SpecialFeatureCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the special feature count.' })
      .exactOptional(),
    DisplayPreferencesId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the display preferences id.' })
      .exactOptional(),
    Status: z.string().nullable().meta({ description: 'Gets or sets the status.' }).exactOptional(),
    AirTime: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the air time.' })
      .exactOptional(),
    AirDays: z
      .array(DayOfWeekSchema)
      .nullable()
      .meta({ description: 'Gets or sets the air days.' })
      .exactOptional(),
    Tags: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the tags.' })
      .exactOptional(),
    PrimaryImageAspectRatio: z
      .number()
      .nullable()
      .meta({
        description: 'Gets or sets the primary image aspect ratio, after image enhancements.',
      })
      .exactOptional(),
    Artists: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the artists.' })
      .exactOptional(),
    ArtistItems: z
      .array(NameGuidPairSchema)
      .nullable()
      .meta({ description: 'Gets or sets the artist items.' })
      .exactOptional(),
    Album: z.string().nullable().meta({ description: 'Gets or sets the album.' }).exactOptional(),
    CollectionType: CollectionTypeSchema.nullable()
      .meta({ description: 'Gets or sets the type of the collection.' })
      .exactOptional(),
    DisplayOrder: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the display order.' })
      .exactOptional(),
    AlbumId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the album id.' })
      .exactOptional(),
    AlbumPrimaryImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the album image tag.' })
      .exactOptional(),
    SeriesPrimaryImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the series primary image tag.' })
      .exactOptional(),
    AlbumArtist: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the album artist.' })
      .exactOptional(),
    AlbumArtists: z
      .array(NameGuidPairSchema)
      .nullable()
      .meta({ description: 'Gets or sets the album artists.' })
      .exactOptional(),
    SeasonName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the season.' })
      .exactOptional(),
    MediaStreams: z
      .array(MediaStreamSchema)
      .nullable()
      .meta({ description: 'Gets or sets the media streams.' })
      .exactOptional(),
    VideoType: VideoTypeSchema.nullable()
      .meta({ description: 'Gets or sets the type of the video.' })
      .exactOptional(),
    PartCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the part count.' })
      .exactOptional(),
    MediaSourceCount: z.int32().nullable().exactOptional(),
    ImageTags: z
      .record(z.string(), z.string().nullable())
      .nullable()
      .meta({ description: 'Gets or sets the image tags.' })
      .exactOptional(),
    BackdropImageTags: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the backdrop image tags.' })
      .exactOptional(),
    ScreenshotImageTags: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the screenshot image tags.' })
      .exactOptional(),
    ParentLogoImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the parent logo image tag.' })
      .exactOptional(),
    ParentArtItemId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Gets or sets whether the item has fan art, this will hold the Id of the Parent that has one.',
      })
      .exactOptional(),
    ParentArtImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the parent art image tag.' })
      .exactOptional(),
    SeriesThumbImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the series thumb image tag.' })
      .exactOptional(),
    ImageBlurHashes: z
      .strictObject({
        Primary: z.record(z.string(), z.string().nullable()).exactOptional(),
        Art: z.record(z.string(), z.string().nullable()).exactOptional(),
        Backdrop: z.record(z.string(), z.string().nullable()).exactOptional(),
        Banner: z.record(z.string(), z.string().nullable()).exactOptional(),
        Logo: z.record(z.string(), z.string().nullable()).exactOptional(),
        Thumb: z.record(z.string(), z.string().nullable()).exactOptional(),
        Disc: z.record(z.string(), z.string().nullable()).exactOptional(),
        Box: z.record(z.string(), z.string().nullable()).exactOptional(),
        Screenshot: z.record(z.string(), z.string().nullable()).exactOptional(),
        Menu: z.record(z.string(), z.string().nullable()).exactOptional(),
        Chapter: z.record(z.string(), z.string().nullable()).exactOptional(),
        BoxRear: z.record(z.string(), z.string().nullable()).exactOptional(),
        Profile: z.record(z.string(), z.string().nullable()).exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'Gets or sets the blurhashes for the image tags.\nMaps image type to dictionary mapping image tag to blurhash value.',
      })
      .exactOptional(),
    SeriesStudio: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the series studio.' })
      .exactOptional(),
    ParentThumbItemId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the parent thumb item id.' })
      .exactOptional(),
    ParentThumbImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the parent thumb image tag.' })
      .exactOptional(),
    ParentPrimaryImageItemId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the parent primary image item identifier.' })
      .exactOptional(),
    ParentPrimaryImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the parent primary image tag.' })
      .exactOptional(),
    Chapters: z
      .array(ChapterInfoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the chapters.' })
      .exactOptional(),
    Trickplay: z
      .record(z.string(), z.record(z.string(), TrickplayInfoDtoSchema).nullable())
      .nullable()
      .meta({ description: 'Gets or sets the trickplay manifest.' })
      .exactOptional(),
    LocationType: LocationTypeSchema.nullable()
      .meta({ description: 'Gets or sets the type of the location.' })
      .exactOptional(),
    IsoType: IsoTypeSchema.nullable()
      .meta({ description: 'Gets or sets the type of the iso.' })
      .exactOptional(),
    MediaType: MediaTypeSchema.default('Unknown')
      .meta({ description: 'Media types.' })
      .exactOptional(),
    EndDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the end date.' })
      .exactOptional(),
    LockedFields: z
      .array(MetadataFieldSchema)
      .nullable()
      .meta({ description: 'Gets or sets the locked fields.' })
      .exactOptional(),
    TrailerCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the trailer count.' })
      .exactOptional(),
    MovieCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the movie count.' })
      .exactOptional(),
    SeriesCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the series count.' })
      .exactOptional(),
    ProgramCount: z.int32().nullable().exactOptional(),
    EpisodeCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the episode count.' })
      .exactOptional(),
    SongCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the song count.' })
      .exactOptional(),
    AlbumCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the album count.' })
      .exactOptional(),
    ArtistCount: z.int32().nullable().exactOptional(),
    MusicVideoCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the music video count.' })
      .exactOptional(),
    LockData: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether [enable internet providers].' })
      .exactOptional(),
    Width: z.int32().nullable().exactOptional(),
    Height: z.int32().nullable().exactOptional(),
    CameraMake: z.string().nullable().exactOptional(),
    CameraModel: z.string().nullable().exactOptional(),
    Software: z.string().nullable().exactOptional(),
    ExposureTime: z.number().nullable().exactOptional(),
    FocalLength: z.number().nullable().exactOptional(),
    ImageOrientation: ImageOrientationSchema.nullable().exactOptional(),
    Aperture: z.number().nullable().exactOptional(),
    ShutterSpeed: z.number().nullable().exactOptional(),
    Latitude: z.number().nullable().exactOptional(),
    Longitude: z.number().nullable().exactOptional(),
    Altitude: z.number().nullable().exactOptional(),
    IsoSpeedRating: z.int32().nullable().exactOptional(),
    SeriesTimerId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the series timer identifier.' })
      .exactOptional(),
    ProgramId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the program identifier.' })
      .exactOptional(),
    ChannelPrimaryImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the channel primary image tag.' })
      .exactOptional(),
    StartDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the start date of the recording, in UTC.' })
      .exactOptional(),
    CompletionPercentage: z
      .number()
      .nullable()
      .meta({ description: 'Gets or sets the completion percentage.' })
      .exactOptional(),
    IsRepeat: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is repeat.' })
      .exactOptional(),
    EpisodeTitle: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the episode title.' })
      .exactOptional(),
    ChannelType: ChannelTypeSchema.nullable()
      .meta({ description: 'Gets or sets the type of the channel.' })
      .exactOptional(),
    Audio: ProgramAudioSchema.nullable()
      .meta({ description: 'Gets or sets the audio.' })
      .exactOptional(),
    IsMovie: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is movie.' })
      .exactOptional(),
    IsSports: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is sports.' })
      .exactOptional(),
    IsSeries: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is series.' })
      .exactOptional(),
    IsLive: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is live.' })
      .exactOptional(),
    IsNews: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is news.' })
      .exactOptional(),
    IsKids: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is kids.' })
      .exactOptional(),
    IsPremiere: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is premiere.' })
      .exactOptional(),
    TimerId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the timer identifier.' })
      .exactOptional(),
    NormalizationGain: z
      .float32()
      .nullable()
      .meta({ description: 'Gets or sets the gain required for audio normalization.' })
      .exactOptional(),
    AlbumNormalizationGain: z
      .float32()
      .nullable()
      .meta({
        description:
          'Gets or sets the gain required for audio normalization. This field is inherited from music album normalization gain.',
      })
      .exactOptional(),
    CurrentProgram: z
      .lazy(() => BaseItemDtoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the current program.' })
      .exactOptional(),
    OriginalLanguage: z.string().nullable().exactOptional(),
  })
  .meta({
    description:
      'This is strictly used as a data transfer object from the api layer.\nThis holds information about a BaseItem in a format that is convenient for the client.',
  })
  .meta({ ref: 'BaseItemDto' })

export type BaseItemDto = z.infer<typeof BaseItemDtoSchema>

export const ThemeMediaResultSchema = z
  .strictObject({
    Items: z
      .array(BaseItemDtoSchema)
      .meta({ description: 'Gets or sets the items.' })
      .exactOptional(),
    TotalRecordCount: z
      .int32()
      .meta({ description: 'Gets or sets the total number of records available.' })
      .exactOptional(),
    StartIndex: z
      .int32()
      .meta({ description: 'Gets or sets the index of the first record in Items.' })
      .exactOptional(),
    OwnerId: z.uuid().meta({ description: 'Gets or sets the owner id.' }).exactOptional(),
  })
  .meta({ description: 'Class ThemeMediaResult.' })
  .meta({ ref: 'ThemeMediaResult' })

export type ThemeMediaResult = z.infer<typeof ThemeMediaResultSchema>

export const AllThemeMediaResultSchema = z
  .strictObject({
    ThemeVideosResult: ThemeMediaResultSchema.nullable()
      .meta({ description: 'Class ThemeMediaResult.' })
      .exactOptional(),
    ThemeSongsResult: ThemeMediaResultSchema.nullable()
      .meta({ description: 'Class ThemeMediaResult.' })
      .exactOptional(),
    SoundtrackSongsResult: ThemeMediaResultSchema.nullable()
      .meta({ description: 'Class ThemeMediaResult.' })
      .exactOptional(),
  })
  .meta({ ref: 'AllThemeMediaResult' })

export type AllThemeMediaResult = z.infer<typeof AllThemeMediaResultSchema>

export const ArtistInfoSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    OriginalTitle: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the original title.' })
      .exactOptional(),
    Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
    MetadataLanguage: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata language.' })
      .exactOptional(),
    MetadataCountryCode: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata country code.' })
      .exactOptional(),
    ProviderIds: z
      .record(z.string(), z.string().nullable())
      .nullable()
      .meta({ description: 'Gets or sets the provider ids.' })
      .exactOptional(),
    Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
    IndexNumber: z.int32().nullable().exactOptional(),
    ParentIndexNumber: z.int32().nullable().exactOptional(),
    PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    IsAutomated: z.boolean().exactOptional(),
    SongInfos: z.array(SongInfoSchema).exactOptional(),
  })
  .meta({ ref: 'ArtistInfo' })

export type ArtistInfo = z.infer<typeof ArtistInfoSchema>

export const ArtistInfoRemoteSearchQuerySchema = z
  .strictObject({
    SearchInfo: ArtistInfoSchema.nullable().exactOptional(),
    ItemId: z.uuid().exactOptional(),
    SearchProviderName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the provider name to search within if set.' })
      .exactOptional(),
    IncludeDisabledProviders: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ArtistInfoRemoteSearchQuery' })

export type ArtistInfoRemoteSearchQuery = z.infer<typeof ArtistInfoRemoteSearchQuerySchema>

export const AuthenticateUserByNameSchema = z
  .strictObject({
    Username: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the username.' })
      .exactOptional(),
    Pw: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the plain text password.' })
      .exactOptional(),
  })
  .meta({ description: 'The authenticate user by name request body.' })
  .meta({ ref: 'AuthenticateUserByName' })

export type AuthenticateUserByName = z.infer<typeof AuthenticateUserByNameSchema>

export const AuthenticationInfoSchema = z
  .strictObject({
    Id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the identifier.' })
      .exactOptional(),
    AccessToken: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the access token.' })
      .exactOptional(),
    DeviceId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the device identifier.' })
      .exactOptional(),
    AppName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the application.' })
      .exactOptional(),
    AppVersion: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the application version.' })
      .exactOptional(),
    DeviceName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the device.' })
      .exactOptional(),
    UserId: z.uuid().meta({ description: 'Gets or sets the user identifier.' }).exactOptional(),
    IsActive: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is active.' })
      .exactOptional(),
    DateCreated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the date created.' })
      .exactOptional(),
    DateRevoked: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the date revoked.' })
      .exactOptional(),
    DateLastActivity: z.iso.datetime({ offset: true }).exactOptional(),
    UserName: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'AuthenticationInfo' })

export type AuthenticationInfo = z.infer<typeof AuthenticationInfoSchema>

export const AuthenticationInfoQueryResultSchema = z
  .strictObject({
    Items: z
      .array(AuthenticationInfoSchema)
      .meta({ description: 'Gets or sets the items.' })
      .exactOptional(),
    TotalRecordCount: z
      .int32()
      .meta({ description: 'Gets or sets the total number of records available.' })
      .exactOptional(),
    StartIndex: z
      .int32()
      .meta({ description: 'Gets or sets the index of the first record in Items.' })
      .exactOptional(),
  })
  .meta({ description: 'Query result container.' })
  .meta({ ref: 'AuthenticationInfoQueryResult' })

export type AuthenticationInfoQueryResult = z.infer<typeof AuthenticationInfoQueryResultSchema>

export const SubtitlePlaybackModeSchema = z
  .enum(['Default', 'Always', 'OnlyForced', 'None', 'Smart'])
  .meta({ description: 'An enum representing a subtitle playback mode.' })
  .meta({ ref: 'SubtitlePlaybackMode' })

export type SubtitlePlaybackMode = z.infer<typeof SubtitlePlaybackModeSchema>

export const UserConfigurationSchema = z
  .strictObject({
    AudioLanguagePreference: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the audio language preference.' })
      .exactOptional(),
    PlayDefaultAudioTrack: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [play default audio track].' })
      .exactOptional(),
    SubtitleLanguagePreference: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the subtitle language preference.' })
      .exactOptional(),
    DisplayMissingEpisodes: z.boolean().exactOptional(),
    GroupedFolders: z.array(z.uuid()).exactOptional(),
    SubtitleMode: SubtitlePlaybackModeSchema.meta({
      description: 'An enum representing a subtitle playback mode.',
    }).exactOptional(),
    DisplayCollectionsView: z.boolean().exactOptional(),
    EnableLocalPassword: z.boolean().exactOptional(),
    OrderedViews: z.array(z.uuid()).exactOptional(),
    LatestItemsExcludes: z.array(z.uuid()).exactOptional(),
    MyMediaExcludes: z.array(z.uuid()).exactOptional(),
    HidePlayedInLatest: z.boolean().exactOptional(),
    RememberAudioSelections: z.boolean().exactOptional(),
    RememberSubtitleSelections: z.boolean().exactOptional(),
    EnableNextEpisodeAutoPlay: z.boolean().exactOptional(),
    CastReceiverId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the id of the selected cast receiver.' })
      .exactOptional(),
  })
  .meta({ description: 'Class UserConfiguration.' })
  .meta({ ref: 'UserConfiguration' })

export type UserConfiguration = z.infer<typeof UserConfigurationSchema>

export const UnratedItemSchema = z
  .enum([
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
  .meta({ description: 'An enum representing an unrated item.' })
  .meta({ ref: 'UnratedItem' })

export type UnratedItem = z.infer<typeof UnratedItemSchema>

export const SyncPlayUserAccessTypeSchema = z
  .enum(['CreateAndJoinGroups', 'JoinGroups', 'None'])
  .meta({ description: 'Enum SyncPlayUserAccessType.' })
  .meta({ ref: 'SyncPlayUserAccessType' })

export type SyncPlayUserAccessType = z.infer<typeof SyncPlayUserAccessTypeSchema>

export const UserPolicySchema = z
  .strictObject({
    IsAdministrator: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether this instance is administrator.',
      })
      .exactOptional(),
    IsHidden: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is hidden.' })
      .exactOptional(),
    EnableCollectionManagement: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Gets or sets a value indicating whether this instance can manage collections.',
      })
      .exactOptional(),
    EnableSubtitleManagement: z
      .boolean()
      .default(false)
      .meta({
        description: 'Gets or sets a value indicating whether this instance can manage subtitles.',
      })
      .exactOptional(),
    EnableLyricManagement: z
      .boolean()
      .default(false)
      .meta({ description: 'Gets or sets a value indicating whether this user can manage lyrics.' })
      .exactOptional(),
    IsDisabled: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is disabled.' })
      .exactOptional(),
    MaxParentalRating: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the max parental rating.' })
      .exactOptional(),
    MaxParentalSubRating: z.int32().nullable().exactOptional(),
    BlockedTags: z.array(z.string()).nullable().exactOptional(),
    AllowedTags: z.array(z.string()).nullable().exactOptional(),
    EnableUserPreferenceAccess: z.boolean().exactOptional(),
    AccessSchedules: z.array(AccessScheduleSchema).nullable().exactOptional(),
    BlockUnratedItems: z.array(UnratedItemSchema).nullable().exactOptional(),
    EnableRemoteControlOfOtherUsers: z.boolean().exactOptional(),
    EnableSharedDeviceControl: z.boolean().exactOptional(),
    EnableRemoteAccess: z.boolean().exactOptional(),
    EnableLiveTvManagement: z.boolean().exactOptional(),
    EnableLiveTvAccess: z.boolean().exactOptional(),
    EnableMediaPlayback: z.boolean().exactOptional(),
    EnableAudioPlaybackTranscoding: z.boolean().exactOptional(),
    EnableVideoPlaybackTranscoding: z.boolean().exactOptional(),
    EnablePlaybackRemuxing: z.boolean().exactOptional(),
    ForceRemoteSourceTranscoding: z.boolean().exactOptional(),
    EnableContentDeletion: z.boolean().exactOptional(),
    EnableContentDeletionFromFolders: z.array(z.string()).nullable().exactOptional(),
    EnableContentDownloading: z.boolean().exactOptional(),
    EnableSyncTranscoding: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [enable synchronize].' })
      .exactOptional(),
    EnableMediaConversion: z.boolean().exactOptional(),
    EnabledDevices: z.array(z.string()).nullable().exactOptional(),
    EnableAllDevices: z.boolean().exactOptional(),
    EnabledChannels: z.array(z.uuid()).nullable().exactOptional(),
    EnableAllChannels: z.boolean().exactOptional(),
    EnabledFolders: z.array(z.uuid()).nullable().exactOptional(),
    EnableAllFolders: z.boolean().exactOptional(),
    InvalidLoginAttemptCount: z.int32().exactOptional(),
    LoginAttemptsBeforeLockout: z.int32().exactOptional(),
    MaxActiveSessions: z.int32().exactOptional(),
    EnablePublicSharing: z.boolean().exactOptional(),
    BlockedMediaFolders: z.array(z.uuid()).nullable().exactOptional(),
    BlockedChannels: z.array(z.uuid()).nullable().exactOptional(),
    RemoteClientBitrateLimit: z.int32().exactOptional(),
    AuthenticationProviderId: z.string().min(1),
    PasswordResetProviderId: z.string().min(1),
    SyncPlayAccess: SyncPlayUserAccessTypeSchema.meta({
      description: 'Gets or sets a value indicating what SyncPlay features the user can access.',
    }).exactOptional(),
  })
  .meta({ ref: 'UserPolicy' })

export type UserPolicy = z.infer<typeof UserPolicySchema>

export const UserDtoSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    ServerId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the server identifier.' })
      .exactOptional(),
    ServerName: z
      .string()
      .nullable()
      .meta({
        description:
          'Gets or sets the name of the server.\nThis is not used by the server and is for client-side usage only.',
      })
      .exactOptional(),
    Id: z.uuid().meta({ description: 'Gets or sets the id.' }).exactOptional(),
    PrimaryImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the primary image tag.' })
      .exactOptional(),
    HasPassword: z
      .boolean()
      .nullable()
      .meta({
        description: 'Gets or sets a value indicating whether this instance has password.',
        deprecated: true,
      })
      .exactOptional(),
    HasConfiguredPassword: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Gets or sets a value indicating whether this instance has configured password.',
        deprecated: true,
      })
      .exactOptional(),
    HasConfiguredEasyPassword: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Gets or sets a value indicating whether this instance has configured easy password.',
        deprecated: true,
      })
      .exactOptional(),
    EnableAutoLogin: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets whether async login is enabled or not.' })
      .exactOptional(),
    LastLoginDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the last login date.' })
      .exactOptional(),
    LastActivityDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the last activity date.' })
      .exactOptional(),
    Configuration: UserConfigurationSchema.nullable()
      .meta({ description: 'Gets or sets the configuration.' })
      .exactOptional(),
    Policy: UserPolicySchema.nullable()
      .meta({ description: 'Gets or sets the policy.' })
      .exactOptional(),
    PrimaryImageAspectRatio: z
      .number()
      .nullable()
      .meta({ description: 'Gets or sets the primary image aspect ratio.' })
      .exactOptional(),
  })
  .meta({ description: 'Class UserDto.' })
  .meta({ ref: 'UserDto' })

export type UserDto = z.infer<typeof UserDtoSchema>

export const PlayMethodSchema = z
  .enum(['Transcode', 'DirectStream', 'DirectPlay'])
  .meta({ description: 'The play method.' })
  .meta({ ref: 'PlayMethod' })

export type PlayMethod = z.infer<typeof PlayMethodSchema>

export const RepeatModeSchema = z
  .enum(['RepeatNone', 'RepeatAll', 'RepeatOne'])
  .meta({ description: 'The repeat mode of a play queue.' })
  .meta({ ref: 'RepeatMode' })

export type RepeatMode = z.infer<typeof RepeatModeSchema>

export const PlaybackOrderSchema = z
  .enum(['Default', 'Shuffle'])
  .meta({ description: 'Enum PlaybackOrder.' })
  .meta({ ref: 'PlaybackOrder' })

export type PlaybackOrder = z.infer<typeof PlaybackOrderSchema>

export const PlayerStateInfoSchema = z
  .strictObject({
    PositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the now playing position ticks.' })
      .exactOptional(),
    CanSeek: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance can seek.' })
      .exactOptional(),
    IsPaused: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is paused.' })
      .exactOptional(),
    IsMuted: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is muted.' })
      .exactOptional(),
    VolumeLevel: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the volume level.' })
      .exactOptional(),
    AudioStreamIndex: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the index of the now playing audio stream.' })
      .exactOptional(),
    SubtitleStreamIndex: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the index of the now playing subtitle stream.' })
      .exactOptional(),
    MediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the now playing media version identifier.' })
      .exactOptional(),
    PlayMethod: PlayMethodSchema.nullable()
      .meta({ description: 'Gets or sets the play method.' })
      .exactOptional(),
    RepeatMode: RepeatModeSchema.meta({
      description: 'Gets or sets the repeat mode.',
    }).exactOptional(),
    PlaybackOrder: PlaybackOrderSchema.meta({
      description: 'Gets or sets the playback order.',
    }).exactOptional(),
    LiveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the now playing live stream identifier.' })
      .exactOptional(),
  })
  .meta({ ref: 'PlayerStateInfo' })

export type PlayerStateInfo = z.infer<typeof PlayerStateInfoSchema>

export const SessionUserInfoSchema = z
  .strictObject({
    UserId: z.uuid().meta({ description: 'Gets or sets the user identifier.' }).exactOptional(),
    UserName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the user.' })
      .exactOptional(),
  })
  .meta({ description: 'Class SessionUserInfo.' })
  .meta({ ref: 'SessionUserInfo' })

export type SessionUserInfo = z.infer<typeof SessionUserInfoSchema>

export const GeneralCommandTypeSchema = z
  .enum([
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
  .meta({ description: 'This exists simply to identify a set of known commands.' })
  .meta({ ref: 'GeneralCommandType' })

export type GeneralCommandType = z.infer<typeof GeneralCommandTypeSchema>

export const DlnaProfileTypeSchema = z
  .enum(['Audio', 'Video', 'Photo', 'Subtitle', 'Lyric'])
  .meta({ ref: 'DlnaProfileType' })

export type DlnaProfileType = z.infer<typeof DlnaProfileTypeSchema>

export const DirectPlayProfileSchema = z
  .strictObject({
    Container: z.string().meta({ description: 'Gets or sets the container.' }).exactOptional(),
    AudioCodec: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the audio codec.' })
      .exactOptional(),
    VideoCodec: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the video codec.' })
      .exactOptional(),
    Type: DlnaProfileTypeSchema.meta({
      description: 'Gets or sets the Dlna profile type.',
    }).exactOptional(),
  })
  .meta({ description: 'Defines the MediaBrowser.Model.Dlna.DirectPlayProfile.' })
  .meta({ ref: 'DirectPlayProfile' })

export type DirectPlayProfile = z.infer<typeof DirectPlayProfileSchema>

export const TranscodeSeekInfoSchema = z
  .enum(['Auto', 'Bytes'])
  .meta({ description: 'The transcode seek info.' })
  .meta({ ref: 'TranscodeSeekInfo' })

export type TranscodeSeekInfo = z.infer<typeof TranscodeSeekInfoSchema>

export const EncodingContextSchema = z
  .enum(['Streaming', 'Static'])
  .meta({ description: 'The encoding context.' })
  .meta({ ref: 'EncodingContext' })

export type EncodingContext = z.infer<typeof EncodingContextSchema>

export const ProfileConditionTypeSchema = z
  .enum(['Equals', 'NotEquals', 'LessThanEqual', 'GreaterThanEqual', 'EqualsAny'])
  .meta({ ref: 'ProfileConditionType' })

export type ProfileConditionType = z.infer<typeof ProfileConditionTypeSchema>

export const ProfileConditionValueSchema = z
  .enum([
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
  .meta({ ref: 'ProfileConditionValue' })

export type ProfileConditionValue = z.infer<typeof ProfileConditionValueSchema>

export const ProfileConditionSchema = z
  .strictObject({
    Condition: ProfileConditionTypeSchema.exactOptional(),
    Property: ProfileConditionValueSchema.exactOptional(),
    Value: z.string().nullable().exactOptional(),
    IsRequired: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ProfileCondition' })

export type ProfileCondition = z.infer<typeof ProfileConditionSchema>

export const TranscodingProfileSchema = z
  .strictObject({
    Container: z.string().meta({ description: 'Gets or sets the container.' }).exactOptional(),
    Type: DlnaProfileTypeSchema.meta({
      description: 'Gets or sets the DLNA profile type.',
    }).exactOptional(),
    VideoCodec: z.string().meta({ description: 'Gets or sets the video codec.' }).exactOptional(),
    AudioCodec: z.string().meta({ description: 'Gets or sets the audio codec.' }).exactOptional(),
    Protocol: MediaStreamProtocolSchema.meta({
      description: 'Media streaming protocol.\nLowercase for backwards compatibility.',
    }).exactOptional(),
    EstimateContentLength: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Gets or sets a value indicating whether the content length should be estimated.',
      })
      .exactOptional(),
    EnableMpegtsM2TsMode: z
      .boolean()
      .default(false)
      .meta({ description: 'Gets or sets a value indicating whether M2TS mode is enabled.' })
      .exactOptional(),
    TranscodeSeekInfo: TranscodeSeekInfoSchema.default('Auto')
      .meta({ description: 'Gets or sets the transcoding seek info mode.' })
      .exactOptional(),
    CopyTimestamps: z
      .boolean()
      .default(false)
      .meta({ description: 'Gets or sets a value indicating whether timestamps should be copied.' })
      .exactOptional(),
    Context: EncodingContextSchema.default('Streaming')
      .meta({ description: 'Gets or sets the encoding context.' })
      .exactOptional(),
    EnableSubtitlesInManifest: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Gets or sets a value indicating whether subtitles are allowed in the manifest.',
      })
      .exactOptional(),
    MaxAudioChannels: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the maximum audio channels.' })
      .exactOptional(),
    MinSegments: z
      .int32()
      .default(0)
      .meta({ description: 'Gets or sets the minimum amount of segments.' })
      .exactOptional(),
    SegmentLength: z
      .int32()
      .default(0)
      .meta({ description: 'Gets or sets the segment length.' })
      .exactOptional(),
    BreakOnNonKeyFrames: z
      .boolean()
      .nullable()
      .default(false)
      .meta({
        description:
          'Gets or sets a value indicating whether breaking the video stream on non-keyframes is supported.',
        deprecated: true,
      })
      .exactOptional(),
    Conditions: z
      .array(ProfileConditionSchema)
      .meta({ description: 'Gets or sets the profile conditions.' })
      .exactOptional(),
    EnableAudioVbrEncoding: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Gets or sets a value indicating whether variable bitrate encoding is supported.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A class for transcoding profile information.\nNote for client developers: Conditions defined in MediaBrowser.Model.Dlna.CodecProfile has higher priority and can override values defined here.',
  })
  .meta({ ref: 'TranscodingProfile' })

export type TranscodingProfile = z.infer<typeof TranscodingProfileSchema>

export const ContainerProfileSchema = z
  .strictObject({
    Type: DlnaProfileTypeSchema.meta({
      description:
        'Gets or sets the MediaBrowser.Model.Dlna.DlnaProfileType which this container must meet.',
    }).exactOptional(),
    Conditions: z
      .array(ProfileConditionSchema)
      .meta({
        description:
          'Gets or sets the list of MediaBrowser.Model.Dlna.ProfileCondition which this container will be applied to.',
      })
      .exactOptional(),
    Container: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the container(s) which this container must meet.' })
      .exactOptional(),
    SubContainer: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the sub container(s) which this container must meet.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines the MediaBrowser.Model.Dlna.ContainerProfile.' })
  .meta({ ref: 'ContainerProfile' })

export type ContainerProfile = z.infer<typeof ContainerProfileSchema>

export const CodecTypeSchema = z
  .enum(['Video', 'VideoAudio', 'Audio'])
  .meta({ description: 'The codec type of a codec profile.' })
  .meta({ ref: 'CodecType' })

export type CodecType = z.infer<typeof CodecTypeSchema>

export const CodecProfileSchema = z
  .strictObject({
    Type: CodecTypeSchema.meta({
      description:
        'Gets or sets the MediaBrowser.Model.Dlna.CodecType which this container must meet.',
    }).exactOptional(),
    Conditions: z
      .array(ProfileConditionSchema)
      .meta({
        description:
          'Gets or sets the list of MediaBrowser.Model.Dlna.ProfileCondition which this profile must meet.',
      })
      .exactOptional(),
    ApplyConditions: z
      .array(ProfileConditionSchema)
      .meta({
        description:
          'Gets or sets the list of MediaBrowser.Model.Dlna.ProfileCondition to apply if this profile is met.',
      })
      .exactOptional(),
    Codec: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the codec(s) that this profile applies to.' })
      .exactOptional(),
    Container: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the container(s) which this profile will be applied to.' })
      .exactOptional(),
    SubContainer: z
      .string()
      .nullable()
      .meta({
        description: 'Gets or sets the sub-container(s) which this profile will be applied to.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines the MediaBrowser.Model.Dlna.CodecProfile.' })
  .meta({ ref: 'CodecProfile' })

export type CodecProfile = z.infer<typeof CodecProfileSchema>

export const SubtitleProfileSchema = z
  .strictObject({
    Format: z.string().nullable().meta({ description: 'Gets or sets the format.' }).exactOptional(),
    Method: SubtitleDeliveryMethodSchema.meta({
      description: 'Gets or sets the delivery method.',
    }).exactOptional(),
    DidlMode: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the DIDL mode.' })
      .exactOptional(),
    Language: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the language.' })
      .exactOptional(),
    Container: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the container.' })
      .exactOptional(),
  })
  .meta({ description: 'A class for subtitle profile information.' })
  .meta({ ref: 'SubtitleProfile' })

export type SubtitleProfile = z.infer<typeof SubtitleProfileSchema>

export const DeviceProfileSchema = z
  .strictObject({
    Name: z
      .string()
      .nullable()
      .meta({
        description:
          'Gets or sets the name of this device profile. User profiles must have a unique name.',
      })
      .exactOptional(),
    Id: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the unique internal identifier.' })
      .exactOptional(),
    MaxStreamingBitrate: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the maximum allowed bitrate for all streamed content.' })
      .exactOptional(),
    MaxStaticBitrate: z
      .int32()
      .nullable()
      .meta({
        description:
          'Gets or sets the maximum allowed bitrate for statically streamed content (= direct played files).',
      })
      .exactOptional(),
    MusicStreamingTranscodingBitrate: z
      .int32()
      .nullable()
      .meta({
        description: 'Gets or sets the maximum allowed bitrate for transcoded music streams.',
      })
      .exactOptional(),
    MaxStaticMusicBitrate: z
      .int32()
      .nullable()
      .meta({
        description:
          'Gets or sets the maximum allowed bitrate for statically streamed (= direct played) music files.',
      })
      .exactOptional(),
    DirectPlayProfiles: z
      .array(DirectPlayProfileSchema)
      .meta({ description: 'Gets or sets the direct play profiles.' })
      .exactOptional(),
    TranscodingProfiles: z
      .array(TranscodingProfileSchema)
      .meta({ description: 'Gets or sets the transcoding profiles.' })
      .exactOptional(),
    ContainerProfiles: z
      .array(ContainerProfileSchema)
      .meta({
        description:
          'Gets or sets the container profiles. Failing to meet these optional conditions causes transcoding to occur.',
      })
      .exactOptional(),
    CodecProfiles: z
      .array(CodecProfileSchema)
      .meta({ description: 'Gets or sets the codec profiles.' })
      .exactOptional(),
    SubtitleProfiles: z
      .array(SubtitleProfileSchema)
      .meta({ description: 'Gets or sets the subtitle profiles.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A MediaBrowser.Model.Dlna.DeviceProfile represents a set of metadata which determines which content a certain device is able to play.\n\n\nSpecifically, it defines the supported <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.ContainerProfiles">containers</see> and\n<see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.CodecProfiles">codecs</see> (video and/or audio, including codec profiles and levels)\nthe device is able to direct play (without transcoding or remuxing),\nas well as which <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.TranscodingProfiles">containers/codecs to transcode to</see> in case it isn\'t.',
  })
  .meta({ ref: 'DeviceProfile' })

export type DeviceProfile = z.infer<typeof DeviceProfileSchema>

export const ClientCapabilitiesDtoSchema = z
  .strictObject({
    PlayableMediaTypes: z
      .array(MediaTypeSchema)
      .meta({ description: 'Gets or sets the list of playable media types.' })
      .exactOptional(),
    SupportedCommands: z
      .array(GeneralCommandTypeSchema)
      .meta({ description: 'Gets or sets the list of supported commands.' })
      .exactOptional(),
    SupportsMediaControl: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether session supports media control.',
      })
      .exactOptional(),
    SupportsPersistentIdentifier: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether session supports a persistent identifier.',
      })
      .exactOptional(),
    DeviceProfile: DeviceProfileSchema.nullable()
      .meta({ description: 'Gets or sets the device profile.' })
      .exactOptional(),
    AppStoreUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the app store url.' })
      .exactOptional(),
    IconUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the icon url.' })
      .exactOptional(),
  })
  .meta({ description: 'Client capabilities dto.' })
  .meta({ ref: 'ClientCapabilitiesDto' })

export type ClientCapabilitiesDto = z.infer<typeof ClientCapabilitiesDtoSchema>

export const HardwareAccelerationTypeSchema = z
  .enum(['none', 'amf', 'qsv', 'nvenc', 'v4l2m2m', 'vaapi', 'videotoolbox', 'rkmpp'])
  .meta({ description: 'Enum containing hardware acceleration types.' })
  .meta({ ref: 'HardwareAccelerationType' })

export type HardwareAccelerationType = z.infer<typeof HardwareAccelerationTypeSchema>

export const TranscodeReasonSchema = z
  .enum([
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
  .meta({ ref: 'TranscodeReason' })

export type TranscodeReason = z.infer<typeof TranscodeReasonSchema>

export const TranscodingInfoSchema = z
  .strictObject({
    AudioCodec: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the thread count used for encoding.' })
      .exactOptional(),
    VideoCodec: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the thread count used for encoding.' })
      .exactOptional(),
    Container: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the thread count used for encoding.' })
      .exactOptional(),
    IsVideoDirect: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether the video is passed through.' })
      .exactOptional(),
    IsAudioDirect: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether the audio is passed through.' })
      .exactOptional(),
    Bitrate: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the bitrate.' })
      .exactOptional(),
    Framerate: z
      .float32()
      .nullable()
      .meta({ description: 'Gets or sets the framerate.' })
      .exactOptional(),
    CompletionPercentage: z
      .number()
      .nullable()
      .meta({ description: 'Gets or sets the completion percentage.' })
      .exactOptional(),
    Width: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the video width.' })
      .exactOptional(),
    Height: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the video height.' })
      .exactOptional(),
    AudioChannels: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the audio channels.' })
      .exactOptional(),
    HardwareAccelerationType: HardwareAccelerationTypeSchema.nullable()
      .meta({ description: 'Gets or sets the hardware acceleration type.' })
      .exactOptional(),
    TranscodeReasons: z
      .array(TranscodeReasonSchema)
      .meta({ description: 'Gets or sets the transcode reasons.' })
      .exactOptional(),
  })
  .meta({ description: 'Class holding information on a running transcode.' })
  .meta({ ref: 'TranscodingInfo' })

export type TranscodingInfo = z.infer<typeof TranscodingInfoSchema>

export const QueueItemSchema = z
  .strictObject({
    Id: z.uuid().meta({ description: 'Gets or sets the item id.' }).exactOptional(),
    PlaylistItemId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the playlist item id.' })
      .exactOptional(),
  })
  .meta({ description: 'An item in a play queue.' })
  .meta({ ref: 'QueueItem' })

export type QueueItem = z.infer<typeof QueueItemSchema>

export const SessionInfoDtoSchema = z
  .strictObject({
    PlayState: PlayerStateInfoSchema.nullable()
      .meta({ description: 'Gets or sets the play state.' })
      .exactOptional(),
    AdditionalUsers: z
      .array(SessionUserInfoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the additional users.' })
      .exactOptional(),
    Capabilities: ClientCapabilitiesDtoSchema.nullable()
      .meta({ description: 'Gets or sets the client capabilities.' })
      .exactOptional(),
    RemoteEndPoint: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the remote end point.' })
      .exactOptional(),
    PlayableMediaTypes: z
      .array(MediaTypeSchema)
      .meta({ description: 'Gets or sets the playable media types.' })
      .exactOptional(),
    Id: z.string().nullable().meta({ description: 'Gets or sets the id.' }).exactOptional(),
    UserId: z.uuid().meta({ description: 'Gets or sets the user id.' }).exactOptional(),
    UserName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the username.' })
      .exactOptional(),
    Client: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the type of the client.' })
      .exactOptional(),
    LastActivityDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the last activity date.' })
      .exactOptional(),
    LastPlaybackCheckIn: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the last playback check in.' })
      .exactOptional(),
    LastPausedDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the last paused date.' })
      .exactOptional(),
    DeviceName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the device.' })
      .exactOptional(),
    DeviceType: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the type of the device.' })
      .exactOptional(),
    NowPlayingItem: BaseItemDtoSchema.nullable()
      .meta({ description: 'Gets or sets the now playing item.' })
      .exactOptional(),
    NowViewingItem: BaseItemDtoSchema.nullable()
      .meta({ description: 'Gets or sets the now viewing item.' })
      .exactOptional(),
    DeviceId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the device id.' })
      .exactOptional(),
    ApplicationVersion: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the application version.' })
      .exactOptional(),
    TranscodingInfo: TranscodingInfoSchema.nullable()
      .meta({ description: 'Gets or sets the transcoding info.' })
      .exactOptional(),
    IsActive: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this session is active.' })
      .exactOptional(),
    SupportsMediaControl: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether the session supports media control.',
      })
      .exactOptional(),
    SupportsRemoteControl: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether the session supports remote control.',
      })
      .exactOptional(),
    NowPlayingQueue: z
      .array(QueueItemSchema)
      .nullable()
      .meta({ description: 'Gets or sets the now playing queue.' })
      .exactOptional(),
    HasCustomDeviceName: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether this session has a custom device name.',
      })
      .exactOptional(),
    PlaylistItemId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the playlist item id.' })
      .exactOptional(),
    ServerId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the server id.' })
      .exactOptional(),
    UserPrimaryImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the user primary image tag.' })
      .exactOptional(),
    SupportedCommands: z
      .array(GeneralCommandTypeSchema)
      .meta({ description: 'Gets or sets the supported commands.' })
      .exactOptional(),
  })
  .meta({ description: 'Session info DTO.' })
  .meta({ ref: 'SessionInfoDto' })

export type SessionInfoDto = z.infer<typeof SessionInfoDtoSchema>

export const AuthenticationResultSchema = z
  .strictObject({
    User: UserDtoSchema.nullable().meta({ description: 'Class UserDto.' }).exactOptional(),
    SessionInfo: SessionInfoDtoSchema.nullable()
      .meta({ description: 'Session info DTO.' })
      .exactOptional(),
    AccessToken: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the access token.' })
      .exactOptional(),
    ServerId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the server id.' })
      .exactOptional(),
  })
  .meta({ description: 'A class representing an authentication result.' })
  .meta({ ref: 'AuthenticationResult' })

export type AuthenticationResult = z.infer<typeof AuthenticationResultSchema>

export const BackupOptionsDtoSchema = z
  .strictObject({
    Metadata: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the archive contains the Metadata contents.',
      })
      .exactOptional(),
    Trickplay: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the archive contains the Trickplay contents.',
      })
      .exactOptional(),
    Subtitles: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the archive contains the Subtitle contents.',
      })
      .exactOptional(),
    Database: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the archive contains the Database contents.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines the optional contents of the backup archive.' })
  .meta({ ref: 'BackupOptionsDto' })

export type BackupOptionsDto = z.infer<typeof BackupOptionsDtoSchema>

export const BackupManifestDtoSchema = z
  .strictObject({
    ServerVersion: z
      .string()
      .meta({ description: 'Gets or sets the jellyfin version this backup was created with.' }),
    BackupEngineVersion: z
      .string()
      .meta({
        description: 'Gets or sets the backup engine version this backup was created with.',
      }),
    DateCreated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the date this backup was created with.' }),
    Path: z.string().meta({ description: 'Gets or sets the path to the backup on the system.' }),
    Options: BackupOptionsDtoSchema.meta({
      description: 'Gets or sets the contents of the backup archive.',
    }),
  })
  .meta({ description: 'Manifest type for backups internal structure.' })
  .meta({ ref: 'BackupManifestDto' })

export type BackupManifestDto = z.infer<typeof BackupManifestDtoSchema>

export const BackupRestoreRequestDtoSchema = z
  .strictObject({
    ArchiveFileName: z
      .string()
      .meta({
        description:
          'Gets or Sets the name of the backup archive to restore from. Must be present in MediaBrowser.Common.Configuration.IApplicationPaths.BackupPath.',
      }),
  })
  .meta({ description: 'Defines properties used to start a restore process.' })
  .meta({ ref: 'BackupRestoreRequestDto' })

export type BackupRestoreRequestDto = z.infer<typeof BackupRestoreRequestDtoSchema>

export const BaseItemDtoQueryResultSchema = z
  .strictObject({
    Items: z
      .array(BaseItemDtoSchema)
      .meta({ description: 'Gets or sets the items.' })
      .exactOptional(),
    TotalRecordCount: z
      .int32()
      .meta({ description: 'Gets or sets the total number of records available.' })
      .exactOptional(),
    StartIndex: z
      .int32()
      .meta({ description: 'Gets or sets the index of the first record in Items.' })
      .exactOptional(),
  })
  .meta({ description: 'Query result container.' })
  .meta({ ref: 'BaseItemDtoQueryResult' })

export type BaseItemDtoQueryResult = z.infer<typeof BaseItemDtoQueryResultSchema>

export const BasePluginConfigurationSchema = z
  .strictObject({})
  .meta({ description: 'Class BasePluginConfiguration.' })
  .meta({ ref: 'BasePluginConfiguration' })

export type BasePluginConfiguration = z.infer<typeof BasePluginConfigurationSchema>

export const BookInfoSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    OriginalTitle: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the original title.' })
      .exactOptional(),
    Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
    MetadataLanguage: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata language.' })
      .exactOptional(),
    MetadataCountryCode: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata country code.' })
      .exactOptional(),
    ProviderIds: z
      .record(z.string(), z.string().nullable())
      .nullable()
      .meta({ description: 'Gets or sets the provider ids.' })
      .exactOptional(),
    Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
    IndexNumber: z.int32().nullable().exactOptional(),
    ParentIndexNumber: z.int32().nullable().exactOptional(),
    PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    IsAutomated: z.boolean().exactOptional(),
    SeriesName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the series the book belongs to.' })
      .exactOptional(),
  })
  .meta({ description: 'The lookup info for books.' })
  .meta({ ref: 'BookInfo' })

export type BookInfo = z.infer<typeof BookInfoSchema>

export const BookInfoRemoteSearchQuerySchema = z
  .strictObject({
    SearchInfo: BookInfoSchema.nullable()
      .meta({ description: 'The lookup info for books.' })
      .exactOptional(),
    ItemId: z.uuid().exactOptional(),
    SearchProviderName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the provider name to search within if set.' })
      .exactOptional(),
    IncludeDisabledProviders: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'BookInfoRemoteSearchQuery' })

export type BookInfoRemoteSearchQuery = z.infer<typeof BookInfoRemoteSearchQuerySchema>

export const BoxSetInfoSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    OriginalTitle: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the original title.' })
      .exactOptional(),
    Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
    MetadataLanguage: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata language.' })
      .exactOptional(),
    MetadataCountryCode: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata country code.' })
      .exactOptional(),
    ProviderIds: z
      .record(z.string(), z.string().nullable())
      .nullable()
      .meta({ description: 'Gets or sets the provider ids.' })
      .exactOptional(),
    Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
    IndexNumber: z.int32().nullable().exactOptional(),
    ParentIndexNumber: z.int32().nullable().exactOptional(),
    PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    IsAutomated: z.boolean().exactOptional(),
  })
  .meta({ description: 'The lookup info for box sets.' })
  .meta({ ref: 'BoxSetInfo' })

export type BoxSetInfo = z.infer<typeof BoxSetInfoSchema>

export const BoxSetInfoRemoteSearchQuerySchema = z
  .strictObject({
    SearchInfo: BoxSetInfoSchema.nullable()
      .meta({ description: 'The lookup info for box sets.' })
      .exactOptional(),
    ItemId: z.uuid().exactOptional(),
    SearchProviderName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the provider name to search within if set.' })
      .exactOptional(),
    IncludeDisabledProviders: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'BoxSetInfoRemoteSearchQuery' })

export type BoxSetInfoRemoteSearchQuery = z.infer<typeof BoxSetInfoRemoteSearchQuerySchema>

export const BrandingOptionsDtoSchema = z
  .strictObject({
    LoginDisclaimer: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the login disclaimer.' })
      .exactOptional(),
    CustomCss: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the custom CSS.' })
      .exactOptional(),
    SplashscreenEnabled: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether to enable the splashscreen.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The branding options DTO for API use.\nThis DTO excludes SplashscreenLocation to prevent it from being updated via API.',
  })
  .meta({ ref: 'BrandingOptionsDto' })

export type BrandingOptionsDto = z.infer<typeof BrandingOptionsDtoSchema>

export const BufferRequestDtoSchema = z
  .strictObject({
    When: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets when the request has been made by the client.' })
      .exactOptional(),
    PositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the position ticks.' })
      .exactOptional(),
    IsPlaying: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether the client playback is unpaused.',
      })
      .exactOptional(),
    PlaylistItemId: z
      .uuid()
      .meta({ description: 'Gets or sets the playlist item identifier of the playing item.' })
      .exactOptional(),
  })
  .meta({ description: 'Class BufferRequestDto.' })
  .meta({ ref: 'BufferRequestDto' })

export type BufferRequestDto = z.infer<typeof BufferRequestDtoSchema>

export const CastReceiverApplicationSchema = z
  .strictObject({
    Id: z.string().meta({ description: 'Gets or sets the cast receiver application id.' }),
    Name: z.string().meta({ description: 'Gets or sets the cast receiver application name.' }),
  })
  .meta({ description: 'The cast receiver application model.' })
  .meta({ ref: 'CastReceiverApplication' })

export type CastReceiverApplication = z.infer<typeof CastReceiverApplicationSchema>

export const ChannelMediaTypeSchema = z
  .enum(['Audio', 'Video', 'Photo'])
  .meta({ ref: 'ChannelMediaType' })

export type ChannelMediaType = z.infer<typeof ChannelMediaTypeSchema>

export const ChannelMediaContentTypeSchema = z
  .enum(['Clip', 'Podcast', 'Trailer', 'Movie', 'Episode', 'Song', 'MovieExtra', 'TvExtra'])
  .meta({ ref: 'ChannelMediaContentType' })

export type ChannelMediaContentType = z.infer<typeof ChannelMediaContentTypeSchema>

export const ChannelItemSortFieldSchema = z
  .enum([
    'Name',
    'CommunityRating',
    'PremiereDate',
    'DateCreated',
    'Runtime',
    'PlayCount',
    'CommunityPlayCount',
  ])
  .meta({ ref: 'ChannelItemSortField' })

export type ChannelItemSortField = z.infer<typeof ChannelItemSortFieldSchema>

export const ChannelFeaturesSchema = z
  .strictObject({
    Name: z.string().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Id: z.uuid().meta({ description: 'Gets or sets the identifier.' }).exactOptional(),
    CanSearch: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance can search.' })
      .exactOptional(),
    MediaTypes: z
      .array(ChannelMediaTypeSchema)
      .meta({ description: 'Gets or sets the media types.' })
      .exactOptional(),
    ContentTypes: z
      .array(ChannelMediaContentTypeSchema)
      .meta({ description: 'Gets or sets the content types.' })
      .exactOptional(),
    MaxPageSize: z
      .int32()
      .nullable()
      .meta({
        description:
          'Gets or sets the maximum number of records the channel allows retrieving at a time.',
      })
      .exactOptional(),
    AutoRefreshLevels: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the automatic refresh levels.' })
      .exactOptional(),
    DefaultSortFields: z
      .array(ChannelItemSortFieldSchema)
      .meta({ description: 'Gets or sets the default sort orders.' })
      .exactOptional(),
    SupportsSortOrderToggle: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether a sort ascending/descending toggle is supported.',
      })
      .exactOptional(),
    SupportsLatestMedia: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [supports latest media].' })
      .exactOptional(),
    CanFilter: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance can filter.' })
      .exactOptional(),
    SupportsContentDownloading: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether [supports content downloading].',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ChannelFeatures' })

export type ChannelFeatures = z.infer<typeof ChannelFeaturesSchema>

export const TunerChannelMappingSchema = z
  .strictObject({
    Name: z.string().nullable().exactOptional(),
    ProviderChannelName: z.string().nullable().exactOptional(),
    ProviderChannelId: z.string().nullable().exactOptional(),
    Id: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'TunerChannelMapping' })

export type TunerChannelMapping = z.infer<typeof TunerChannelMappingSchema>

export const NameIdPairSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Id: z.string().nullable().meta({ description: 'Gets or sets the identifier.' }).exactOptional(),
  })
  .meta({ ref: 'NameIdPair' })

export type NameIdPair = z.infer<typeof NameIdPairSchema>

export const NameValuePairSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Value: z.string().nullable().meta({ description: 'Gets or sets the value.' }).exactOptional(),
  })
  .meta({ ref: 'NameValuePair' })

export type NameValuePair = z.infer<typeof NameValuePairSchema>

export const ChannelMappingOptionsDtoSchema = z
  .strictObject({
    TunerChannels: z
      .array(TunerChannelMappingSchema)
      .meta({ description: 'Gets or sets list of tuner channels.' }),
    ProviderChannels: z
      .array(NameIdPairSchema)
      .meta({ description: 'Gets or sets list of provider channels.' }),
    Mappings: z
      .array(NameValuePairSchema)
      .meta({ description: 'Gets or sets list of mappings.' })
      .exactOptional(),
    ProviderName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets provider name.' })
      .exactOptional(),
  })
  .meta({ description: 'Channel mapping options dto.' })
  .meta({ ref: 'ChannelMappingOptionsDto' })

export type ChannelMappingOptionsDto = z.infer<typeof ChannelMappingOptionsDtoSchema>

export const ClientLogDocumentResponseDtoSchema = z
  .strictObject({
    FileName: z.string().meta({ description: 'Gets the resulting filename.' }).exactOptional(),
  })
  .meta({ description: 'Client log document response dto.' })
  .meta({ ref: 'ClientLogDocumentResponseDto' })

export type ClientLogDocumentResponseDto = z.infer<typeof ClientLogDocumentResponseDtoSchema>

export const CollectionCreationResultSchema = z
  .strictObject({ Id: z.uuid().exactOptional() })
  .meta({ ref: 'CollectionCreationResult' })

export type CollectionCreationResult = z.infer<typeof CollectionCreationResultSchema>

export const CollectionTypeOptionsSchema = z
  .enum(['movies', 'tvshows', 'music', 'musicvideos', 'homevideos', 'boxsets', 'books', 'mixed'])
  .meta({ description: 'The collection type options.' })
  .meta({ ref: 'CollectionTypeOptions' })

export type CollectionTypeOptions = z.infer<typeof CollectionTypeOptionsSchema>

export const ConfigurationPageInfoSchema = z
  .strictObject({
    Name: z.string().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    EnableInMainMenu: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the configurations page is enabled in the main menu.',
      })
      .exactOptional(),
    MenuSection: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the menu section.' })
      .exactOptional(),
    MenuIcon: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the menu icon.' })
      .exactOptional(),
    DisplayName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the display name.' })
      .exactOptional(),
    PluginId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the plugin id.' })
      .exactOptional(),
  })
  .meta({ description: 'The configuration page info.' })
  .meta({ ref: 'ConfigurationPageInfo' })

export type ConfigurationPageInfo = z.infer<typeof ConfigurationPageInfoSchema>

export const CountryInfoSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    DisplayName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the display name.' })
      .exactOptional(),
    TwoLetterISORegionName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the two letter ISO region.' })
      .exactOptional(),
    ThreeLetterISORegionName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the three letter ISO region.' })
      .exactOptional(),
  })
  .meta({ description: 'Class CountryInfo.' })
  .meta({ ref: 'CountryInfo' })

export type CountryInfo = z.infer<typeof CountryInfoSchema>

export const PlaylistUserPermissionsSchema = z
  .strictObject({
    UserId: z.uuid().meta({ description: 'Gets or sets the user id.' }).exactOptional(),
    CanEdit: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether the user has edit permissions.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Class to hold data on user permissions for playlists.' })
  .meta({ ref: 'PlaylistUserPermissions' })

export type PlaylistUserPermissions = z.infer<typeof PlaylistUserPermissionsSchema>

export const CreatePlaylistDtoSchema = z
  .strictObject({
    Name: z.string().meta({ description: 'Gets or sets the name of the new playlist.' }),
    Ids: z
      .array(z.uuid())
      .meta({ description: 'Gets or sets item ids to add to the playlist.' })
      .exactOptional(),
    UserId: z.uuid().nullable().meta({ description: 'Gets or sets the user id.' }).exactOptional(),
    MediaType: MediaTypeSchema.nullable()
      .meta({ description: 'Gets or sets the media type.' })
      .exactOptional(),
    Users: z
      .array(PlaylistUserPermissionsSchema)
      .meta({ description: 'Gets or sets the playlist users.' })
      .exactOptional(),
    IsPublic: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether the playlist is public.' })
      .exactOptional(),
  })
  .meta({ description: 'Create new playlist dto.' })
  .meta({ ref: 'CreatePlaylistDto' })

export type CreatePlaylistDto = z.infer<typeof CreatePlaylistDtoSchema>

export const CreateUserByNameSchema = z
  .strictObject({
    Name: z.string().min(1).meta({ description: 'Gets or sets the username.' }),
    Password: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the password.' })
      .exactOptional(),
  })
  .meta({ description: 'The create user by name request body.' })
  .meta({ ref: 'CreateUserByName' })

export type CreateUserByName = z.infer<typeof CreateUserByNameSchema>

export const CultureDtoSchema = z
  .strictObject({
    Name: z.string().meta({ description: 'Gets the name.' }).exactOptional(),
    DisplayName: z.string().meta({ description: 'Gets the display name.' }).exactOptional(),
    TwoLetterISOLanguageName: z
      .string()
      .meta({ description: 'Gets the name of the two letter ISO language.' })
      .exactOptional(),
    ThreeLetterISOLanguageName: z
      .string()
      .nullable()
      .meta({ description: 'Gets the name of the three letter ISO language.', readOnly: true })
      .exactOptional(),
    ThreeLetterISOLanguageNames: z.array(z.string()).exactOptional(),
  })
  .meta({ description: 'Class CultureDto.' })
  .meta({ ref: 'CultureDto' })

export type CultureDto = z.infer<typeof CultureDtoSchema>

export const CustomDatabaseOptionSchema = z
  .strictObject({
    Key: z.string().meta({ description: 'Gets or sets the key of the value.' }),
    Value: z.string().meta({ description: 'Gets or sets the value.' }),
  })
  .meta({ description: 'The custom value option for custom database providers.' })
  .meta({ ref: 'CustomDatabaseOption' })

export type CustomDatabaseOption = z.infer<typeof CustomDatabaseOptionSchema>

export const CustomDatabaseOptionsSchema = z
  .strictObject({
    PluginName: z
      .string()
      .meta({ description: 'Gets or sets the Plugin name to search for database providers.' }),
    PluginAssembly: z
      .string()
      .meta({ description: 'Gets or sets the plugin assembly to search for providers.' }),
    ConnectionString: z
      .string()
      .meta({
        description: 'Gets or sets the connection string for the custom database provider.',
      }),
    Options: z
      .array(CustomDatabaseOptionSchema)
      .meta({ description: 'Gets or sets the list of extra options for the custom provider.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines the options for a custom database connector.' })
  .meta({ ref: 'CustomDatabaseOptions' })

export type CustomDatabaseOptions = z.infer<typeof CustomDatabaseOptionsSchema>

export const DatabaseLockingBehaviorTypesSchema = z
  .enum(['NoLock', 'Pessimistic', 'Optimistic'])
  .meta({
    description: 'Defines all possible methods for locking database access for concurrent queries.',
  })
  .meta({ ref: 'DatabaseLockingBehaviorTypes' })

export type DatabaseLockingBehaviorTypes = z.infer<typeof DatabaseLockingBehaviorTypesSchema>

export const DatabaseConfigurationOptionsSchema = z
  .strictObject({
    DatabaseType: z
      .string()
      .meta({ description: 'Gets or Sets the type of database jellyfin should use.' }),
    CustomProviderOptions: CustomDatabaseOptionsSchema.nullable()
      .meta({ description: 'Gets or sets the options required to use a custom database provider.' })
      .exactOptional(),
    LockingBehavior: DatabaseLockingBehaviorTypesSchema.meta({
      description:
        'Gets or Sets the kind of locking behavior jellyfin should perform. Possible options are "NoLock", "Pessimistic", "Optimistic".\nDefaults to "NoLock".',
    }).exactOptional(),
  })
  .meta({ description: 'Options to configure jellyfins managed database.' })
  .meta({ ref: 'DatabaseConfigurationOptions' })

export type DatabaseConfigurationOptions = z.infer<typeof DatabaseConfigurationOptionsSchema>

export const DayPatternSchema = z
  .enum(['Daily', 'Weekdays', 'Weekends'])
  .meta({ description: 'The day pattern of a recurring timer.' })
  .meta({ ref: 'DayPattern' })

export type DayPattern = z.infer<typeof DayPatternSchema>

export const DefaultDirectoryBrowserInfoDtoSchema = z
  .strictObject({
    Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
  })
  .meta({ description: 'Default directory browser info.' })
  .meta({ ref: 'DefaultDirectoryBrowserInfoDto' })

export type DefaultDirectoryBrowserInfoDto = z.infer<typeof DefaultDirectoryBrowserInfoDtoSchema>

export const DeinterlaceMethodSchema = z
  .enum(['yadif', 'bwdif'])
  .meta({ description: 'Enum containing deinterlace methods.' })
  .meta({ ref: 'DeinterlaceMethod' })

export type DeinterlaceMethod = z.infer<typeof DeinterlaceMethodSchema>

export const DeviceInfoDtoSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    CustomName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the custom name.' })
      .exactOptional(),
    AccessToken: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the access token.' })
      .exactOptional(),
    Id: z.string().nullable().meta({ description: 'Gets or sets the identifier.' }).exactOptional(),
    LastUserName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the last name of the user.' })
      .exactOptional(),
    AppName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the application.' })
      .exactOptional(),
    AppVersion: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the application version.' })
      .exactOptional(),
    LastUserId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the last user identifier.' })
      .exactOptional(),
    DateLastActivity: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the date last modified.' })
      .exactOptional(),
    Capabilities: ClientCapabilitiesDtoSchema.meta({
      description: 'Gets or sets the capabilities.',
    }).exactOptional(),
    IconUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the icon URL.' })
      .exactOptional(),
  })
  .meta({ description: 'A DTO representing device information.' })
  .meta({ ref: 'DeviceInfoDto' })

export type DeviceInfoDto = z.infer<typeof DeviceInfoDtoSchema>

export const DeviceInfoDtoQueryResultSchema = z
  .strictObject({
    Items: z
      .array(DeviceInfoDtoSchema)
      .meta({ description: 'Gets or sets the items.' })
      .exactOptional(),
    TotalRecordCount: z
      .int32()
      .meta({ description: 'Gets or sets the total number of records available.' })
      .exactOptional(),
    StartIndex: z
      .int32()
      .meta({ description: 'Gets or sets the index of the first record in Items.' })
      .exactOptional(),
  })
  .meta({ description: 'Query result container.' })
  .meta({ ref: 'DeviceInfoDtoQueryResult' })

export type DeviceInfoDtoQueryResult = z.infer<typeof DeviceInfoDtoQueryResultSchema>

export const DeviceOptionsDtoSchema = z
  .strictObject({
    Id: z.int32().meta({ description: 'Gets or sets the id.' }).exactOptional(),
    DeviceId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the device id.' })
      .exactOptional(),
    CustomName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the custom name.' })
      .exactOptional(),
  })
  .meta({ description: 'A dto representing custom options for a device.' })
  .meta({ ref: 'DeviceOptionsDto' })

export type DeviceOptionsDto = z.infer<typeof DeviceOptionsDtoSchema>

export const ScrollDirectionSchema = z
  .enum(['Horizontal', 'Vertical'])
  .meta({ description: 'An enum representing the axis that should be scrolled.' })
  .meta({ ref: 'ScrollDirection' })

export type ScrollDirection = z.infer<typeof ScrollDirectionSchema>

export const SortOrderSchema = z
  .enum(['Ascending', 'Descending'])
  .meta({ description: 'An enum representing the sorting order.' })
  .meta({ ref: 'SortOrder' })

export type SortOrder = z.infer<typeof SortOrderSchema>

export const DisplayPreferencesDtoSchema = z
  .strictObject({
    Id: z.string().nullable().meta({ description: 'Gets or sets the user id.' }).exactOptional(),
    ViewType: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the type of the view.' })
      .exactOptional(),
    SortBy: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the sort by.' })
      .exactOptional(),
    IndexBy: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the index by.' })
      .exactOptional(),
    RememberIndexing: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [remember indexing].' })
      .exactOptional(),
    PrimaryImageHeight: z
      .int32()
      .meta({ description: 'Gets or sets the height of the primary image.' })
      .exactOptional(),
    PrimaryImageWidth: z
      .int32()
      .meta({ description: 'Gets or sets the width of the primary image.' })
      .exactOptional(),
    CustomPrefs: z
      .record(z.string(), z.string().nullable())
      .meta({ description: 'Gets or sets the custom prefs.' })
      .exactOptional(),
    ScrollDirection: ScrollDirectionSchema.meta({
      description: 'Gets or sets the scroll direction.',
    }).exactOptional(),
    ShowBackdrop: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether to show backdrops on this item.',
      })
      .exactOptional(),
    RememberSorting: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [remember sorting].' })
      .exactOptional(),
    SortOrder: SortOrderSchema.meta({
      description: 'Gets or sets the sort order.',
    }).exactOptional(),
    ShowSidebar: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [show sidebar].' })
      .exactOptional(),
    Client: z.string().nullable().meta({ description: 'Gets or sets the client.' }).exactOptional(),
  })
  .meta({
    description:
      'Defines the display preferences for any item that supports them (usually Folders).',
  })
  .meta({ ref: 'DisplayPreferencesDto' })

export type DisplayPreferencesDto = z.infer<typeof DisplayPreferencesDtoSchema>

export const DownMixStereoAlgorithmsSchema = z
  .enum(['None', 'Dave750', 'NightmodeDialogue', 'Rfc7845', 'Ac4'])
  .meta({ description: 'An enum representing an algorithm to downmix surround sound to stereo.' })
  .meta({ ref: 'DownMixStereoAlgorithms' })

export type DownMixStereoAlgorithms = z.infer<typeof DownMixStereoAlgorithmsSchema>

export const EncoderPresetSchema = z
  .enum([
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
  .meta({ description: 'Enum containing encoder presets.' })
  .meta({ ref: 'EncoderPreset' })

export type EncoderPreset = z.infer<typeof EncoderPresetSchema>

export const TonemappingAlgorithmSchema = z
  .enum(['none', 'clip', 'linear', 'gamma', 'reinhard', 'hable', 'mobius', 'bt2390'])
  .meta({ description: 'Enum containing tonemapping algorithms.' })
  .meta({ ref: 'TonemappingAlgorithm' })

export type TonemappingAlgorithm = z.infer<typeof TonemappingAlgorithmSchema>

export const TonemappingModeSchema = z
  .enum(['auto', 'max', 'rgb', 'lum', 'itp'])
  .meta({ description: 'Enum containing tonemapping modes.' })
  .meta({ ref: 'TonemappingMode' })

export type TonemappingMode = z.infer<typeof TonemappingModeSchema>

export const TonemappingRangeSchema = z
  .enum(['auto', 'tv', 'pc'])
  .meta({ description: 'Enum containing tonemapping ranges.' })
  .meta({ ref: 'TonemappingRange' })

export type TonemappingRange = z.infer<typeof TonemappingRangeSchema>

export const HlsAudioSeekStrategySchema = z
  .enum(['TrimCopiedAudio', 'TranscodeAudio'])
  .meta({
    description:
      'An enum representing the options to seek the input audio stream when\ntranscoding HLS segments.',
  })
  .meta({ ref: 'HlsAudioSeekStrategy' })

export type HlsAudioSeekStrategy = z.infer<typeof HlsAudioSeekStrategySchema>

export const EncodingOptionsSchema = z
  .strictObject({
    EncodingThreadCount: z
      .int32()
      .meta({ description: 'Gets or sets the thread count used for encoding.' })
      .exactOptional(),
    TranscodingTempPath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the temporary transcoding path.' })
      .exactOptional(),
    FallbackFontPath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the path to the fallback font.' })
      .exactOptional(),
    EnableFallbackFont: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether to use the fallback font.' })
      .exactOptional(),
    EnableAudioVbr: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether audio VBR is enabled.' })
      .exactOptional(),
    DownMixAudioBoost: z
      .number()
      .meta({ description: 'Gets or sets the audio boost applied when downmixing audio.' })
      .exactOptional(),
    DownMixStereoAlgorithm: DownMixStereoAlgorithmsSchema.meta({
      description: 'Gets or sets the algorithm used for downmixing audio to stereo.',
    }).exactOptional(),
    MaxMuxingQueueSize: z
      .int32()
      .meta({ description: 'Gets or sets the maximum size of the muxing queue.' })
      .exactOptional(),
    EnableThrottling: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether throttling is enabled.' })
      .exactOptional(),
    ThrottleDelaySeconds: z
      .int32()
      .meta({ description: 'Gets or sets the delay after which throttling happens.' })
      .exactOptional(),
    EnableSegmentDeletion: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether segment deletion is enabled.' })
      .exactOptional(),
    SegmentKeepSeconds: z
      .int32()
      .meta({
        description: 'Gets or sets seconds for which segments should be kept before being deleted.',
      })
      .exactOptional(),
    HardwareAccelerationType: HardwareAccelerationTypeSchema.meta({
      description: 'Gets or sets the hardware acceleration type.',
    }).exactOptional(),
    EncoderAppPath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the FFmpeg path as set by the user via the UI.' })
      .exactOptional(),
    EncoderAppPathDisplay: z
      .string()
      .nullable()
      .meta({
        description:
          'Gets or sets the current FFmpeg path being used by the system and displayed on the transcode page.',
      })
      .exactOptional(),
    VaapiDevice: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the VA-API device.' })
      .exactOptional(),
    QsvDevice: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the QSV device.' })
      .exactOptional(),
    EnableTonemapping: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether tonemapping is enabled.' })
      .exactOptional(),
    EnableVppTonemapping: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether VPP tonemapping is enabled.' })
      .exactOptional(),
    EnableVideoToolboxTonemapping: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether videotoolbox tonemapping is enabled.',
      })
      .exactOptional(),
    TonemappingAlgorithm: TonemappingAlgorithmSchema.meta({
      description: 'Gets or sets the tone-mapping algorithm.',
    }).exactOptional(),
    TonemappingMode: TonemappingModeSchema.meta({
      description: 'Gets or sets the tone-mapping mode.',
    }).exactOptional(),
    TonemappingRange: TonemappingRangeSchema.meta({
      description: 'Gets or sets the tone-mapping range.',
    }).exactOptional(),
    TonemappingDesat: z
      .number()
      .meta({ description: 'Gets or sets the tone-mapping desaturation.' })
      .exactOptional(),
    TonemappingPeak: z
      .number()
      .meta({ description: 'Gets or sets the tone-mapping peak.' })
      .exactOptional(),
    TonemappingParam: z
      .number()
      .meta({ description: 'Gets or sets the tone-mapping parameters.' })
      .exactOptional(),
    VppTonemappingBrightness: z
      .number()
      .meta({ description: 'Gets or sets the VPP tone-mapping brightness.' })
      .exactOptional(),
    VppTonemappingContrast: z
      .number()
      .meta({ description: 'Gets or sets the VPP tone-mapping contrast.' })
      .exactOptional(),
    H264Crf: z.int32().meta({ description: 'Gets or sets the H264 CRF.' }).exactOptional(),
    H265Crf: z.int32().meta({ description: 'Gets or sets the H265 CRF.' }).exactOptional(),
    EncoderPreset: EncoderPresetSchema.meta({
      description: 'Gets or sets the encoder preset.',
    }).exactOptional(),
    DeinterlaceDoubleRate: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the framerate is doubled when deinterlacing.',
      })
      .exactOptional(),
    DeinterlaceMethod: DeinterlaceMethodSchema.meta({
      description: 'Gets or sets the deinterlace method.',
    }).exactOptional(),
    EnableDecodingColorDepth10Hevc: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether 10bit HEVC decoding is enabled.',
      })
      .exactOptional(),
    EnableDecodingColorDepth10Vp9: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether 10bit VP9 decoding is enabled.',
      })
      .exactOptional(),
    EnableDecodingColorDepth10HevcRext: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether 8/10bit HEVC RExt decoding is enabled.',
      })
      .exactOptional(),
    EnableDecodingColorDepth12HevcRext: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether 12bit HEVC RExt decoding is enabled.',
      })
      .exactOptional(),
    EnableEnhancedNvdecDecoder: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether the enhanced NVDEC is enabled.',
      })
      .exactOptional(),
    PreferSystemNativeHwDecoder: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the system native hardware decoder should be used.',
      })
      .exactOptional(),
    EnableIntelLowPowerH264HwEncoder: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the Intel H264 low-power hardware encoder should be used.',
      })
      .exactOptional(),
    EnableIntelLowPowerHevcHwEncoder: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the Intel HEVC low-power hardware encoder should be used.',
      })
      .exactOptional(),
    EnableHardwareEncoding: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether hardware encoding is enabled.',
      })
      .exactOptional(),
    AllowHevcEncoding: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether HEVC encoding is enabled.' })
      .exactOptional(),
    AllowAv1Encoding: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether AV1 encoding is enabled.' })
      .exactOptional(),
    EnableSubtitleExtraction: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether subtitle extraction is enabled.',
      })
      .exactOptional(),
    SubtitleExtractionTimeoutMinutes: z
      .int32()
      .meta({ description: 'Gets or sets the timeout for subtitle extraction in minutes.' })
      .exactOptional(),
    HardwareDecodingCodecs: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the codecs hardware encoding is used for.' })
      .exactOptional(),
    AllowOnDemandMetadataBasedKeyframeExtractionForExtensions: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'Gets or sets the file extensions on-demand metadata based keyframe extraction is enabled for.',
      })
      .exactOptional(),
    HlsAudioSeekStrategy: HlsAudioSeekStrategySchema.default('TrimCopiedAudio')
      .meta({ description: 'Gets or sets the method used for audio seeking in HLS.' })
      .exactOptional(),
  })
  .meta({ description: 'Class EncodingOptions.' })
  .meta({ ref: 'EncodingOptions' })

export type EncodingOptions = z.infer<typeof EncodingOptionsSchema>

export const EndPointInfoSchema = z
  .strictObject({ IsLocal: z.boolean().exactOptional(), IsInNetwork: z.boolean().exactOptional() })
  .meta({ ref: 'EndPointInfo' })

export type EndPointInfo = z.infer<typeof EndPointInfoSchema>

export const ExternalIdMediaTypeSchema = z
  .enum([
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
  .meta({
    description: 'The specific media type of an MediaBrowser.Model.Providers.ExternalIdInfo.',
  })
  .meta({ ref: 'ExternalIdMediaType' })

export type ExternalIdMediaType = z.infer<typeof ExternalIdMediaTypeSchema>

export const ExternalIdInfoSchema = z
  .strictObject({
    Name: z
      .string()
      .meta({
        description:
          'Gets or sets the display name of the external id provider (IE: IMDB, MusicBrainz, etc).',
      })
      .exactOptional(),
    Key: z
      .string()
      .meta({
        description:
          'Gets or sets the unique key for this id. This key should be unique across all providers.',
      })
      .exactOptional(),
    Type: ExternalIdMediaTypeSchema.nullable()
      .meta({
        description:
          'Gets or sets the specific media type for this id. This is used to distinguish between the different\nexternal id types for providers with multiple ids.\nA null value indicates there is no specific media type associated with the external id, or this is the\ndefault id for the external provider so there is no need to specify a type.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the external id information for serialization to the client.' })
  .meta({ ref: 'ExternalIdInfo' })

export type ExternalIdInfo = z.infer<typeof ExternalIdInfoSchema>

export const FileSystemEntryTypeSchema = z
  .enum(['File', 'Directory', 'NetworkComputer', 'NetworkShare'])
  .meta({ description: 'Enum FileSystemEntryType.' })
  .meta({ ref: 'FileSystemEntryType' })

export type FileSystemEntryType = z.infer<typeof FileSystemEntryTypeSchema>

export const FileSystemEntryInfoSchema = z
  .strictObject({
    Name: z.string().meta({ description: 'Gets the name.' }).exactOptional(),
    Path: z.string().meta({ description: 'Gets the path.' }).exactOptional(),
    Type: FileSystemEntryTypeSchema.meta({ description: 'Gets the type.' }).exactOptional(),
  })
  .meta({ description: 'Class FileSystemEntryInfo.' })
  .meta({ ref: 'FileSystemEntryInfo' })

export type FileSystemEntryInfo = z.infer<typeof FileSystemEntryInfoSchema>

export const FolderStorageDtoSchema = z
  .strictObject({
    Path: z.string().meta({ description: 'Gets the path of the folder in question.' }),
    FreeSpace: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Gets the free space of the underlying storage device of the Jellyfin.Api.Models.SystemInfoDtos.FolderStorageDto.Path.',
      })
      .exactOptional(),
    UsedSpace: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Gets the used space of the underlying storage device of the Jellyfin.Api.Models.SystemInfoDtos.FolderStorageDto.Path.',
      })
      .exactOptional(),
    StorageType: z
      .string()
      .nullable()
      .meta({
        description:
          'Gets the kind of storage device of the Jellyfin.Api.Models.SystemInfoDtos.FolderStorageDto.Path.',
      })
      .exactOptional(),
    DeviceId: z
      .string()
      .nullable()
      .meta({ description: 'Gets the Device Identifier.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a specific folder.' })
  .meta({ ref: 'FolderStorageDto' })

export type FolderStorageDto = z.infer<typeof FolderStorageDtoSchema>

export const FontFileSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the size.' })
      .exactOptional(),
    DateCreated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the date created.' })
      .exactOptional(),
    DateModified: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the date modified.' })
      .exactOptional(),
  })
  .meta({ description: 'Class FontFile.' })
  .meta({ ref: 'FontFile' })

export type FontFile = z.infer<typeof FontFileSchema>

export const ForceKeepAliveMessageSchema = z
  .strictObject({
    Data: z.int32().meta({ description: 'Gets or sets the data.' }).exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('ForceKeepAlive')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Force keep alive websocket messages. The data is the timeout in seconds after which the\nserver considers the connection lost; clients are expected to answer with a KeepAlive\nmessage and to keep sending one at least every half of that timeout.',
  })
  .meta({ ref: 'ForceKeepAliveMessage' })

export type ForceKeepAliveMessage = z.infer<typeof ForceKeepAliveMessageSchema>

export const ForgotPasswordActionSchema = z
  .enum(['ContactAdmin', 'PinCode', 'InNetworkRequired'])
  .meta({ ref: 'ForgotPasswordAction' })

export type ForgotPasswordAction = z.infer<typeof ForgotPasswordActionSchema>

export const ForgotPasswordDtoSchema = z
  .strictObject({
    EnteredUsername: z
      .string()
      .min(1)
      .meta({ description: 'Gets or sets the entered username to have its password reset.' }),
  })
  .meta({ description: 'Forgot Password request body DTO.' })
  .meta({ ref: 'ForgotPasswordDto' })

export type ForgotPasswordDto = z.infer<typeof ForgotPasswordDtoSchema>

export const ForgotPasswordPinDtoSchema = z
  .strictObject({
    Pin: z
      .string()
      .min(1)
      .meta({ description: 'Gets or sets the entered pin to have the password reset.' }),
  })
  .meta({ description: 'Forgot Password Pin enter request body DTO.' })
  .meta({ ref: 'ForgotPasswordPinDto' })

export type ForgotPasswordPinDto = z.infer<typeof ForgotPasswordPinDtoSchema>

export const ForgotPasswordResultSchema = z
  .strictObject({
    Action: ForgotPasswordActionSchema.meta({
      description: 'Gets or sets the action.',
    }).exactOptional(),
    PinFile: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the pin file.' })
      .exactOptional(),
    PinExpirationDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the pin expiration date.' })
      .exactOptional(),
  })
  .meta({ ref: 'ForgotPasswordResult' })

export type ForgotPasswordResult = z.infer<typeof ForgotPasswordResultSchema>

export const GeneralCommandSchema = z
  .strictObject({
    Name: GeneralCommandTypeSchema.meta({
      description: 'This exists simply to identify a set of known commands.',
    }).exactOptional(),
    ControllingUserId: z.uuid().exactOptional(),
    Arguments: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'GeneralCommand' })

export type GeneralCommand = z.infer<typeof GeneralCommandSchema>

export const GeneralCommandMessageSchema = z
  .strictObject({
    Data: GeneralCommandSchema.nullable()
      .meta({ description: 'Gets or sets the data.' })
      .exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('GeneralCommand')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'General command websocket message.' })
  .meta({ ref: 'GeneralCommandMessage' })

export type GeneralCommandMessage = z.infer<typeof GeneralCommandMessageSchema>

export const ItemSortBySchema = z
  .enum([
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
  .meta({ description: 'These represent sort orders.' })
  .meta({ ref: 'ItemSortBy' })

export type ItemSortBy = z.infer<typeof ItemSortBySchema>

export const ItemFieldsSchema = z
  .enum([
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
  .meta({ description: 'Used to control the data that gets attached to DtoBaseItems.' })
  .meta({ ref: 'ItemFields' })

export type ItemFields = z.infer<typeof ItemFieldsSchema>

export const GetProgramsDtoSchema = z
  .strictObject({
    ChannelIds: z
      .array(z.uuid())
      .nullable()
      .meta({ description: 'Gets or sets the channels to return guide information for.' })
      .exactOptional(),
    UserId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets optional. Filter by user id.' })
      .exactOptional(),
    MinStartDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the minimum premiere start date.' })
      .exactOptional(),
    HasAired: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets filter by programs that have completed airing, or not.' })
      .exactOptional(),
    IsAiring: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets filter by programs that are currently airing, or not.' })
      .exactOptional(),
    MaxStartDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the maximum premiere start date.' })
      .exactOptional(),
    MinEndDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the minimum premiere end date.' })
      .exactOptional(),
    MaxEndDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the maximum premiere end date.' })
      .exactOptional(),
    IsMovie: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets filter for movies.' })
      .exactOptional(),
    IsSeries: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets filter for series.' })
      .exactOptional(),
    IsNews: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets filter for news.' })
      .exactOptional(),
    IsKids: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets filter for kids.' })
      .exactOptional(),
    IsSports: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets filter for sports.' })
      .exactOptional(),
    StartIndex: z
      .int32()
      .nullable()
      .meta({
        description:
          'Gets or sets the record index to start at. All items with a lower index will be dropped from the results.',
      })
      .exactOptional(),
    Limit: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the maximum number of records to return.' })
      .exactOptional(),
    SortBy: z
      .array(ItemSortBySchema)
      .nullable()
      .meta({
        description:
          'Gets or sets specify one or more sort orders, comma delimited. Options: Name, StartDate.',
      })
      .exactOptional(),
    SortOrder: z
      .array(SortOrderSchema)
      .nullable()
      .meta({ description: 'Gets or sets sort order.' })
      .exactOptional(),
    Genres: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the genres to return guide information for.' })
      .exactOptional(),
    GenreIds: z
      .array(z.uuid())
      .nullable()
      .meta({ description: 'Gets or sets the genre ids to return guide information for.' })
      .exactOptional(),
    EnableImages: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets include image information in output.' })
      .exactOptional(),
    EnableTotalRecordCount: z
      .boolean()
      .default(true)
      .meta({ description: 'Gets or sets a value indicating whether retrieve total record count.' })
      .exactOptional(),
    ImageTypeLimit: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the max number of images to return, per image type.' })
      .exactOptional(),
    EnableImageTypes: z
      .array(ImageTypeSchema)
      .nullable()
      .meta({ description: 'Gets or sets the image types to include in the output.' })
      .exactOptional(),
    EnableUserData: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets include user data.' })
      .exactOptional(),
    SeriesTimerId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets filter by series timer id.' })
      .exactOptional(),
    LibrarySeriesId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets filter by library series id.' })
      .exactOptional(),
    Fields: z
      .array(ItemFieldsSchema)
      .nullable()
      .meta({
        description:
          'Gets or sets specify additional fields of information to return in the output.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Get programs dto.' })
  .meta({ ref: 'GetProgramsDto' })

export type GetProgramsDto = z.infer<typeof GetProgramsDtoSchema>

export const GroupStateTypeSchema = z
  .enum(['Idle', 'Waiting', 'Paused', 'Playing'])
  .meta({ description: 'Enum GroupState.' })
  .meta({ ref: 'GroupStateType' })

export type GroupStateType = z.infer<typeof GroupStateTypeSchema>

export const GroupInfoDtoSchema = z
  .strictObject({
    GroupId: z.uuid().meta({ description: 'Gets the group identifier.' }).exactOptional(),
    GroupName: z.string().meta({ description: 'Gets the group name.' }).exactOptional(),
    State: GroupStateTypeSchema.meta({ description: 'Gets the group state.' }).exactOptional(),
    Participants: z
      .array(z.string())
      .meta({ description: 'Gets the participants.' })
      .exactOptional(),
    LastUpdatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets the date when this DTO has been created.' })
      .exactOptional(),
  })
  .meta({ description: 'Class GroupInfoDto.' })
  .meta({ ref: 'GroupInfoDto' })

export type GroupInfoDto = z.infer<typeof GroupInfoDtoSchema>

export const GroupQueueModeSchema = z
  .enum(['Queue', 'QueueNext'])
  .meta({ description: 'Enum GroupQueueMode.' })
  .meta({ ref: 'GroupQueueMode' })

export type GroupQueueMode = z.infer<typeof GroupQueueModeSchema>

export const GroupRepeatModeSchema = z
  .enum(['RepeatOne', 'RepeatAll', 'RepeatNone'])
  .meta({ description: 'Enum GroupRepeatMode.' })
  .meta({ ref: 'GroupRepeatMode' })

export type GroupRepeatMode = z.infer<typeof GroupRepeatModeSchema>

export const GroupShuffleModeSchema = z
  .enum(['Sorted', 'Shuffle'])
  .meta({ description: 'Enum GroupShuffleMode.' })
  .meta({ ref: 'GroupShuffleMode' })

export type GroupShuffleMode = z.infer<typeof GroupShuffleModeSchema>

export const PlaybackRequestTypeSchema = z
  .enum([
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
  .meta({ description: 'Enum PlaybackRequestType.' })
  .meta({ ref: 'PlaybackRequestType' })

export type PlaybackRequestType = z.infer<typeof PlaybackRequestTypeSchema>

export const GroupStateUpdateSchema = z
  .strictObject({
    State: GroupStateTypeSchema.meta({
      description: 'Gets the state of the group.',
    }).exactOptional(),
    Reason: PlaybackRequestTypeSchema.meta({
      description: 'Gets the reason of the state change.',
    }).exactOptional(),
  })
  .meta({ description: 'Class GroupStateUpdate.' })
  .meta({ ref: 'GroupStateUpdate' })

export type GroupStateUpdate = z.infer<typeof GroupStateUpdateSchema>

export const GroupUpdateTypeSchema = z
  .enum([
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
  .meta({ description: 'Enum GroupUpdateType.' })
  .meta({ ref: 'GroupUpdateType' })

export type GroupUpdateType = z.infer<typeof GroupUpdateTypeSchema>

export const SyncPlayGroupDoesNotExistUpdateSchema = z
  .strictObject({
    GroupId: z
      .uuid()
      .meta({ description: 'Gets the group identifier.', readOnly: true })
      .exactOptional(),
    Data: z.string().meta({ description: 'Gets the update data.', readOnly: true }).exactOptional(),
    Type: GroupUpdateTypeSchema.default('GroupDoesNotExist')
      .meta({ description: 'Enum GroupUpdateType.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'SyncPlayGroupDoesNotExistUpdate' })

export type SyncPlayGroupDoesNotExistUpdate = z.infer<typeof SyncPlayGroupDoesNotExistUpdateSchema>

export const SyncPlayGroupJoinedUpdateSchema = z
  .strictObject({
    GroupId: z
      .uuid()
      .meta({ description: 'Gets the group identifier.', readOnly: true })
      .exactOptional(),
    Data: GroupInfoDtoSchema.meta({
      description: 'Gets the update data.',
      readOnly: true,
    }).exactOptional(),
    Type: GroupUpdateTypeSchema.default('GroupJoined')
      .meta({ description: 'Enum GroupUpdateType.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'SyncPlayGroupJoinedUpdate' })

export type SyncPlayGroupJoinedUpdate = z.infer<typeof SyncPlayGroupJoinedUpdateSchema>

export const SyncPlayGroupLeftUpdateSchema = z
  .strictObject({
    GroupId: z
      .uuid()
      .meta({ description: 'Gets the group identifier.', readOnly: true })
      .exactOptional(),
    Data: z.string().meta({ description: 'Gets the update data.', readOnly: true }).exactOptional(),
    Type: GroupUpdateTypeSchema.default('GroupLeft')
      .meta({ description: 'Enum GroupUpdateType.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'SyncPlayGroupLeftUpdate' })

export type SyncPlayGroupLeftUpdate = z.infer<typeof SyncPlayGroupLeftUpdateSchema>

export const SyncPlayLibraryAccessDeniedUpdateSchema = z
  .strictObject({
    GroupId: z
      .uuid()
      .meta({ description: 'Gets the group identifier.', readOnly: true })
      .exactOptional(),
    Data: z.string().meta({ description: 'Gets the update data.', readOnly: true }).exactOptional(),
    Type: GroupUpdateTypeSchema.default('LibraryAccessDenied')
      .meta({ description: 'Enum GroupUpdateType.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'SyncPlayLibraryAccessDeniedUpdate' })

export type SyncPlayLibraryAccessDeniedUpdate = z.infer<
  typeof SyncPlayLibraryAccessDeniedUpdateSchema
>

export const SyncPlayNotInGroupUpdateSchema = z
  .strictObject({
    GroupId: z
      .uuid()
      .meta({ description: 'Gets the group identifier.', readOnly: true })
      .exactOptional(),
    Data: z.string().meta({ description: 'Gets the update data.', readOnly: true }).exactOptional(),
    Type: GroupUpdateTypeSchema.default('NotInGroup')
      .meta({ description: 'Enum GroupUpdateType.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'SyncPlayNotInGroupUpdate' })

export type SyncPlayNotInGroupUpdate = z.infer<typeof SyncPlayNotInGroupUpdateSchema>

export const PlayQueueUpdateReasonSchema = z
  .enum([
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
  .meta({ description: 'Enum PlayQueueUpdateReason.' })
  .meta({ ref: 'PlayQueueUpdateReason' })

export type PlayQueueUpdateReason = z.infer<typeof PlayQueueUpdateReasonSchema>

export const SyncPlayQueueItemSchema = z
  .strictObject({
    ItemId: z.uuid().meta({ description: 'Gets the item identifier.' }).exactOptional(),
    PlaylistItemId: z
      .uuid()
      .meta({ description: 'Gets the playlist identifier of the item.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Class QueueItem.' })
  .meta({ ref: 'SyncPlayQueueItem' })

export type SyncPlayQueueItem = z.infer<typeof SyncPlayQueueItemSchema>

export const PlayQueueUpdateSchema = z
  .strictObject({
    Reason: PlayQueueUpdateReasonSchema.meta({
      description: 'Gets the request type that originated this update.',
    }).exactOptional(),
    LastUpdate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets the UTC time of the last change to the playing queue.' })
      .exactOptional(),
    Playlist: z
      .array(SyncPlayQueueItemSchema)
      .meta({ description: 'Gets the playlist.' })
      .exactOptional(),
    PlayingItemIndex: z
      .int32()
      .meta({ description: 'Gets the playing item index in the playlist.' })
      .exactOptional(),
    StartPositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets the start position ticks.' })
      .exactOptional(),
    IsPlaying: z
      .boolean()
      .meta({ description: 'Gets a value indicating whether the current item is playing.' })
      .exactOptional(),
    ShuffleMode: GroupShuffleModeSchema.meta({
      description: 'Gets the shuffle mode.',
    }).exactOptional(),
    RepeatMode: GroupRepeatModeSchema.meta({
      description: 'Gets the repeat mode.',
    }).exactOptional(),
  })
  .meta({ description: 'Class PlayQueueUpdate.' })
  .meta({ ref: 'PlayQueueUpdate' })

export type PlayQueueUpdate = z.infer<typeof PlayQueueUpdateSchema>

export const SyncPlayPlayQueueUpdateSchema = z
  .strictObject({
    GroupId: z
      .uuid()
      .meta({ description: 'Gets the group identifier.', readOnly: true })
      .exactOptional(),
    Data: PlayQueueUpdateSchema.meta({
      description: 'Gets the update data.',
      readOnly: true,
    }).exactOptional(),
    Type: GroupUpdateTypeSchema.default('PlayQueue')
      .meta({ description: 'Enum GroupUpdateType.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'SyncPlayPlayQueueUpdate' })

export type SyncPlayPlayQueueUpdate = z.infer<typeof SyncPlayPlayQueueUpdateSchema>

export const SyncPlayStateUpdateSchema = z
  .strictObject({
    GroupId: z
      .uuid()
      .meta({ description: 'Gets the group identifier.', readOnly: true })
      .exactOptional(),
    Data: GroupStateUpdateSchema.meta({
      description: 'Gets the update data.',
      readOnly: true,
    }).exactOptional(),
    Type: GroupUpdateTypeSchema.default('StateUpdate')
      .meta({ description: 'Enum GroupUpdateType.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'SyncPlayStateUpdate' })

export type SyncPlayStateUpdate = z.infer<typeof SyncPlayStateUpdateSchema>

export const SyncPlayUserJoinedUpdateSchema = z
  .strictObject({
    GroupId: z
      .uuid()
      .meta({ description: 'Gets the group identifier.', readOnly: true })
      .exactOptional(),
    Data: z.string().meta({ description: 'Gets the update data.', readOnly: true }).exactOptional(),
    Type: GroupUpdateTypeSchema.default('UserJoined')
      .meta({ description: 'Enum GroupUpdateType.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'SyncPlayUserJoinedUpdate' })

export type SyncPlayUserJoinedUpdate = z.infer<typeof SyncPlayUserJoinedUpdateSchema>

export const SyncPlayUserLeftUpdateSchema = z
  .strictObject({
    GroupId: z
      .uuid()
      .meta({ description: 'Gets the group identifier.', readOnly: true })
      .exactOptional(),
    Data: z.string().meta({ description: 'Gets the update data.', readOnly: true }).exactOptional(),
    Type: GroupUpdateTypeSchema.default('UserLeft')
      .meta({ description: 'Enum GroupUpdateType.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'SyncPlayUserLeftUpdate' })

export type SyncPlayUserLeftUpdate = z.infer<typeof SyncPlayUserLeftUpdateSchema>

export const GroupUpdateSchema = z
  .xor([
    z.intersection(
      SyncPlayGroupDoesNotExistUpdateSchema,
      z.object({ Type: z.literal('GroupDoesNotExist') }),
    ),
    z.intersection(SyncPlayGroupJoinedUpdateSchema, z.object({ Type: z.literal('GroupJoined') })),
    z.intersection(SyncPlayGroupLeftUpdateSchema, z.object({ Type: z.literal('GroupLeft') })),
    z.intersection(
      SyncPlayLibraryAccessDeniedUpdateSchema,
      z.object({ Type: z.literal('LibraryAccessDenied') }),
    ),
    z.intersection(SyncPlayNotInGroupUpdateSchema, z.object({ Type: z.literal('NotInGroup') })),
    z.intersection(SyncPlayPlayQueueUpdateSchema, z.object({ Type: z.literal('PlayQueue') })),
    z.intersection(SyncPlayStateUpdateSchema, z.object({ Type: z.literal('StateUpdate') })),
    z.intersection(SyncPlayUserJoinedUpdateSchema, z.object({ Type: z.literal('UserJoined') })),
    z.intersection(SyncPlayUserLeftUpdateSchema, z.object({ Type: z.literal('UserLeft') })),
  ])
  .meta({ description: 'Represents the list of possible group update types' })
  .meta({ ref: 'GroupUpdate' })

export type GroupUpdate = z.infer<typeof GroupUpdateSchema>

export const GuideInfoSchema = z
  .strictObject({
    StartDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the start date.' })
      .exactOptional(),
    EndDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the end date.' })
      .exactOptional(),
  })
  .meta({ ref: 'GuideInfo' })

export type GuideInfo = z.infer<typeof GuideInfoSchema>

export const IPluginSchema = z
  .strictObject({
    Name: z
      .string()
      .nullable()
      .meta({ description: 'Gets the name of the plugin.', readOnly: true })
      .exactOptional(),
    Description: z
      .string()
      .nullable()
      .meta({ description: 'Gets the Description.', readOnly: true })
      .exactOptional(),
    Id: z.uuid().meta({ description: 'Gets the unique id.', readOnly: true }).exactOptional(),
    Version: z
      .string()
      .nullable()
      .meta({ description: 'Gets the plugin version.', readOnly: true })
      .exactOptional(),
    AssemblyFilePath: z
      .string()
      .nullable()
      .meta({ description: 'Gets the path to the assembly file.', readOnly: true })
      .exactOptional(),
    CanUninstall: z
      .boolean()
      .meta({
        description: 'Gets a value indicating whether the plugin can be uninstalled.',
        readOnly: true,
      })
      .exactOptional(),
    DataFolderPath: z
      .string()
      .nullable()
      .meta({
        description:
          'Gets the full path to the data folder, where the plugin can store any miscellaneous files needed.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines the MediaBrowser.Common.Plugins.IPlugin.' })
  .meta({ ref: 'IPlugin' })

export type IPlugin = z.infer<typeof IPluginSchema>

export const IgnoreWaitRequestDtoSchema = z
  .strictObject({
    IgnoreWait: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether the client should be ignored.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Class IgnoreWaitRequestDto.' })
  .meta({ ref: 'IgnoreWaitRequestDto' })

export type IgnoreWaitRequestDto = z.infer<typeof IgnoreWaitRequestDtoSchema>

export const ImageFormatSchema = z
  .enum(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp', 'Svg'])
  .meta({ description: 'Enum ImageOutputFormat.' })
  .meta({ ref: 'ImageFormat' })

export type ImageFormat = z.infer<typeof ImageFormatSchema>

export const ImageInfoSchema = z
  .strictObject({
    ImageType: ImageTypeSchema.meta({
      description: 'Gets or sets the type of the image.',
    }).exactOptional(),
    ImageIndex: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the index of the image.' })
      .exactOptional(),
    ImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the image tag.' })
      .exactOptional(),
    Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
    BlurHash: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the blurhash.' })
      .exactOptional(),
    Height: z.int32().nullable().meta({ description: 'Gets or sets the height.' }).exactOptional(),
    Width: z.int32().nullable().meta({ description: 'Gets or sets the width.' }).exactOptional(),
    Size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the size.' })
      .exactOptional(),
  })
  .meta({ description: 'Class ImageInfo.' })
  .meta({ ref: 'ImageInfo' })

export type ImageInfo = z.infer<typeof ImageInfoSchema>

export const ImageProviderInfoSchema = z
  .strictObject({
    Name: z.string().meta({ description: 'Gets the name.' }).exactOptional(),
    SupportedImages: z
      .array(ImageTypeSchema)
      .meta({ description: 'Gets the supported image types.' })
      .exactOptional(),
  })
  .meta({ description: 'Class ImageProviderInfo.' })
  .meta({ ref: 'ImageProviderInfo' })

export type ImageProviderInfo = z.infer<typeof ImageProviderInfoSchema>

export const ImageResolutionSchema = z
  .enum(['MatchSource', 'P144', 'P240', 'P360', 'P480', 'P720', 'P1080', 'P1440', 'P2160'])
  .meta({ description: 'Enum ImageResolution.' })
  .meta({ ref: 'ImageResolution' })

export type ImageResolution = z.infer<typeof ImageResolutionSchema>

export const ImageSavingConventionSchema = z
  .enum(['Legacy', 'Compatible'])
  .meta({ description: 'The convention used for naming saved images.' })
  .meta({ ref: 'ImageSavingConvention' })

export type ImageSavingConvention = z.infer<typeof ImageSavingConventionSchema>

export const InboundKeepAliveMessageSchema = z
  .strictObject({
    MessageType: SessionMessageTypeSchema.default('KeepAlive')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Keep alive websocket messages.' })
  .meta({ ref: 'InboundKeepAliveMessage' })

export type InboundKeepAliveMessage = z.infer<typeof InboundKeepAliveMessageSchema>

export const ScheduledTasksInfoStartMessageSchema = z
  .strictObject({
    Data: z.string().nullable().meta({ description: 'Gets or sets the data.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('ScheduledTasksInfoStart')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Scheduled tasks info start message.\nData is the timing data encoded as "$initialDelay,$interval" in ms.',
  })
  .meta({ ref: 'ScheduledTasksInfoStartMessage' })

export type ScheduledTasksInfoStartMessage = z.infer<typeof ScheduledTasksInfoStartMessageSchema>

export const ScheduledTasksInfoStopMessageSchema = z
  .strictObject({
    MessageType: SessionMessageTypeSchema.default('ScheduledTasksInfoStop')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Scheduled tasks info stop message.' })
  .meta({ ref: 'ScheduledTasksInfoStopMessage' })

export type ScheduledTasksInfoStopMessage = z.infer<typeof ScheduledTasksInfoStopMessageSchema>

export const SessionsStartMessageSchema = z
  .strictObject({
    Data: z.string().nullable().meta({ description: 'Gets or sets the data.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('SessionsStart')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Sessions start message.\nData is the timing data encoded as "$initialDelay,$interval" in ms.',
  })
  .meta({ ref: 'SessionsStartMessage' })

export type SessionsStartMessage = z.infer<typeof SessionsStartMessageSchema>

export const SessionsStopMessageSchema = z
  .strictObject({
    MessageType: SessionMessageTypeSchema.default('SessionsStop')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Sessions stop message.' })
  .meta({ ref: 'SessionsStopMessage' })

export type SessionsStopMessage = z.infer<typeof SessionsStopMessageSchema>

export const InboundWebSocketMessageSchema = z
  .xor([
    z.intersection(
      ActivityLogEntryStartMessageSchema,
      z.object({ MessageType: z.literal('ActivityLogEntryStart') }),
    ),
    z.intersection(
      ActivityLogEntryStopMessageSchema,
      z.object({ MessageType: z.literal('ActivityLogEntryStop') }),
    ),
    z.intersection(
      InboundKeepAliveMessageSchema,
      z.object({ MessageType: z.literal('KeepAlive') }),
    ),
    z.intersection(
      ScheduledTasksInfoStartMessageSchema,
      z.object({ MessageType: z.literal('ScheduledTasksInfoStart') }),
    ),
    z.intersection(
      ScheduledTasksInfoStopMessageSchema,
      z.object({ MessageType: z.literal('ScheduledTasksInfoStop') }),
    ),
    z.intersection(
      SessionsStartMessageSchema,
      z.object({ MessageType: z.literal('SessionsStart') }),
    ),
    z.intersection(SessionsStopMessageSchema, z.object({ MessageType: z.literal('SessionsStop') })),
  ])
  .meta({ description: 'Represents the list of possible inbound websocket types' })
  .meta({ ref: 'InboundWebSocketMessage' })

export type InboundWebSocketMessage = z.infer<typeof InboundWebSocketMessageSchema>

export const VersionInfoSchema = z
  .strictObject({
    version: z.string().meta({ description: 'Gets or sets the version.' }).exactOptional(),
    VersionNumber: z
      .string()
      .meta({ description: 'Gets the version as a System.Version.', readOnly: true })
      .exactOptional(),
    changelog: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the changelog for this version.' })
      .exactOptional(),
    targetAbi: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the ABI that this version was built against.' })
      .exactOptional(),
    sourceUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the source URL.' })
      .exactOptional(),
    checksum: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets a checksum for the binary.' })
      .exactOptional(),
    timestamp: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets a timestamp of when the binary was built.' })
      .exactOptional(),
    repositoryName: z
      .string()
      .meta({ description: 'Gets or sets the repository name.' })
      .exactOptional(),
    repositoryUrl: z
      .string()
      .meta({ description: 'Gets or sets the repository url.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines the MediaBrowser.Model.Updates.VersionInfo class.' })
  .meta({ ref: 'VersionInfo' })

export type VersionInfo = z.infer<typeof VersionInfoSchema>

export const PackageInfoSchema = z
  .strictObject({
    name: z.string().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Gets or sets a long description of the plugin containing features or helpful explanations.',
      })
      .exactOptional(),
    overview: z
      .string()
      .meta({ description: 'Gets or sets a short overview of what the plugin does.' })
      .exactOptional(),
    owner: z.string().meta({ description: 'Gets or sets the owner.' }).exactOptional(),
    category: z.string().meta({ description: 'Gets or sets the category.' }).exactOptional(),
    guid: z
      .uuid()
      .meta({
        description:
          'Gets or sets the guid of the assembly associated with this plugin.\nThis is used to identify the proper item for automatic updates.',
      })
      .exactOptional(),
    versions: z
      .array(VersionInfoSchema)
      .meta({ description: 'Gets or sets the versions.' })
      .exactOptional(),
    imageUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the image url for the package.' })
      .exactOptional(),
  })
  .meta({ description: 'Class PackageInfo.' })
  .meta({ ref: 'PackageInfo' })

export type PackageInfo = z.infer<typeof PackageInfoSchema>

export const InstallationInfoSchema = z
  .strictObject({
    Guid: z.uuid().meta({ description: 'Gets or sets the Id.' }).exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Version: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the version.' })
      .exactOptional(),
    Changelog: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the changelog for this version.' })
      .exactOptional(),
    SourceUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the source URL.' })
      .exactOptional(),
    Checksum: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets a checksum for the binary.' })
      .exactOptional(),
    PackageInfo: PackageInfoSchema.nullable()
      .meta({ description: 'Gets or sets package information for the installation.' })
      .exactOptional(),
  })
  .meta({ description: 'Class InstallationInfo.' })
  .meta({ ref: 'InstallationInfo' })

export type InstallationInfo = z.infer<typeof InstallationInfoSchema>

export const ItemCountsSchema = z
  .strictObject({
    MovieCount: z.int32().meta({ description: 'Gets or sets the movie count.' }).exactOptional(),
    SeriesCount: z.int32().meta({ description: 'Gets or sets the series count.' }).exactOptional(),
    EpisodeCount: z
      .int32()
      .meta({ description: 'Gets or sets the episode count.' })
      .exactOptional(),
    ArtistCount: z.int32().meta({ description: 'Gets or sets the artist count.' }).exactOptional(),
    ProgramCount: z
      .int32()
      .meta({ description: 'Gets or sets the program count.' })
      .exactOptional(),
    TrailerCount: z
      .int32()
      .meta({ description: 'Gets or sets the trailer count.' })
      .exactOptional(),
    SongCount: z.int32().meta({ description: 'Gets or sets the song count.' }).exactOptional(),
    AlbumCount: z.int32().meta({ description: 'Gets or sets the album count.' }).exactOptional(),
    MusicVideoCount: z
      .int32()
      .meta({ description: 'Gets or sets the music video count.' })
      .exactOptional(),
    BoxSetCount: z.int32().meta({ description: 'Gets or sets the box set count.' }).exactOptional(),
    BookCount: z.int32().meta({ description: 'Gets or sets the book count.' }).exactOptional(),
    ItemCount: z.int32().meta({ description: 'Gets or sets the item count.' }).exactOptional(),
  })
  .meta({ description: 'Class LibrarySummary.' })
  .meta({ ref: 'ItemCounts' })

export type ItemCounts = z.infer<typeof ItemCountsSchema>

export const ItemFilterSchema = z
  .enum([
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
  .meta({ description: 'Enum ItemFilter.' })
  .meta({ ref: 'ItemFilter' })

export type ItemFilter = z.infer<typeof ItemFilterSchema>

export const JoinGroupRequestDtoSchema = z
  .strictObject({
    GroupId: z.uuid().meta({ description: 'Gets or sets the group identifier.' }).exactOptional(),
  })
  .meta({ description: 'Class JoinGroupRequestDto.' })
  .meta({ ref: 'JoinGroupRequestDto' })

export type JoinGroupRequestDto = z.infer<typeof JoinGroupRequestDtoSchema>

export const KeepUntilSchema = z
  .enum(['UntilDeleted', 'UntilSpaceNeeded', 'UntilWatched', 'UntilDate'])
  .meta({ ref: 'KeepUntil' })

export type KeepUntil = z.infer<typeof KeepUntilSchema>

export const LibraryUpdateInfoSchema = z
  .strictObject({
    FoldersAddedTo: z
      .array(z.string())
      .meta({ description: 'Gets or sets the folders added to.' })
      .exactOptional(),
    FoldersRemovedFrom: z
      .array(z.string())
      .meta({ description: 'Gets or sets the folders removed from.' })
      .exactOptional(),
    ItemsAdded: z
      .array(z.string())
      .meta({ description: 'Gets or sets the items added.' })
      .exactOptional(),
    ItemsRemoved: z
      .array(z.string())
      .meta({ description: 'Gets or sets the items removed.' })
      .exactOptional(),
    ItemsUpdated: z
      .array(z.string())
      .meta({ description: 'Gets or sets the items updated.' })
      .exactOptional(),
    CollectionFolders: z.array(z.string()).exactOptional(),
    IsEmpty: z.boolean().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Class LibraryUpdateInfo.' })
  .meta({ ref: 'LibraryUpdateInfo' })

export type LibraryUpdateInfo = z.infer<typeof LibraryUpdateInfoSchema>

export const LibraryChangedMessageSchema = z
  .strictObject({
    Data: LibraryUpdateInfoSchema.nullable()
      .meta({ description: 'Class LibraryUpdateInfo.' })
      .exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('LibraryChanged')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Library changed message.' })
  .meta({ ref: 'LibraryChangedMessage' })

export type LibraryChangedMessage = z.infer<typeof LibraryChangedMessageSchema>

export const LibraryOptionInfoDtoSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets name.' }).exactOptional(),
    DefaultEnabled: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether default enabled.' })
      .exactOptional(),
  })
  .meta({ description: 'Library option info dto.' })
  .meta({ ref: 'LibraryOptionInfoDto' })

export type LibraryOptionInfoDto = z.infer<typeof LibraryOptionInfoDtoSchema>

export const LibraryTypeOptionsDtoSchema = z
  .strictObject({
    Type: z.string().nullable().meta({ description: 'Gets or sets the type.' }).exactOptional(),
    MetadataFetchers: z
      .array(LibraryOptionInfoDtoSchema)
      .meta({ description: 'Gets or sets the metadata fetchers.' })
      .exactOptional(),
    ImageFetchers: z
      .array(LibraryOptionInfoDtoSchema)
      .meta({ description: 'Gets or sets the image fetchers.' })
      .exactOptional(),
    SimilarItemProviders: z
      .array(LibraryOptionInfoDtoSchema)
      .meta({ description: 'Gets or sets the similar item providers.' })
      .exactOptional(),
    SupportedImageTypes: z
      .array(ImageTypeSchema)
      .meta({ description: 'Gets or sets the supported image types.' })
      .exactOptional(),
    DefaultImageOptions: z
      .array(ImageOptionSchema)
      .meta({ description: 'Gets or sets the default image options.' })
      .exactOptional(),
  })
  .meta({ description: 'Library type options dto.' })
  .meta({ ref: 'LibraryTypeOptionsDto' })

export type LibraryTypeOptionsDto = z.infer<typeof LibraryTypeOptionsDtoSchema>

export const LibraryOptionsResultDtoSchema = z
  .strictObject({
    MetadataSavers: z
      .array(LibraryOptionInfoDtoSchema)
      .meta({ description: 'Gets or sets the metadata savers.' })
      .exactOptional(),
    MetadataReaders: z
      .array(LibraryOptionInfoDtoSchema)
      .meta({ description: 'Gets or sets the metadata readers.' })
      .exactOptional(),
    SubtitleFetchers: z
      .array(LibraryOptionInfoDtoSchema)
      .meta({ description: 'Gets or sets the subtitle fetchers.' })
      .exactOptional(),
    LyricFetchers: z
      .array(LibraryOptionInfoDtoSchema)
      .meta({ description: 'Gets or sets the list of lyric fetchers.' })
      .exactOptional(),
    MediaSegmentProviders: z
      .array(LibraryOptionInfoDtoSchema)
      .meta({ description: 'Gets or sets the list of MediaSegment Providers.' })
      .exactOptional(),
    TypeOptions: z
      .array(LibraryTypeOptionsDtoSchema)
      .meta({ description: 'Gets or sets the type options.' })
      .exactOptional(),
  })
  .meta({ description: 'Library options result dto.' })
  .meta({ ref: 'LibraryOptionsResultDto' })

export type LibraryOptionsResultDto = z.infer<typeof LibraryOptionsResultDtoSchema>

export const LibraryStorageDtoSchema = z
  .strictObject({
    Id: z.uuid().meta({ description: 'Gets or sets the Library Id.' }),
    Name: z.string().meta({ description: 'Gets or sets the name of the library.' }),
    Folders: z
      .array(FolderStorageDtoSchema)
      .meta({
        description: 'Gets or sets the storage informations about the folders used in a library.',
      }),
  })
  .meta({ description: 'Contains informations about a libraries storage informations.' })
  .meta({ ref: 'LibraryStorageDto' })

export type LibraryStorageDto = z.infer<typeof LibraryStorageDtoSchema>

export const ListingsProviderInfoSchema = z
  .strictObject({
    Id: z.string().nullable().exactOptional(),
    Type: z.string().nullable().exactOptional(),
    Username: z.string().nullable().exactOptional(),
    Password: z.string().nullable().exactOptional(),
    ListingsId: z.string().nullable().exactOptional(),
    ZipCode: z.string().nullable().exactOptional(),
    Country: z.string().nullable().exactOptional(),
    Path: z.string().nullable().exactOptional(),
    EnabledTuners: z.array(z.string()).nullable().exactOptional(),
    EnableAllTuners: z.boolean().exactOptional(),
    NewsCategories: z.array(z.string()).nullable().exactOptional(),
    SportsCategories: z.array(z.string()).nullable().exactOptional(),
    KidsCategories: z.array(z.string()).nullable().exactOptional(),
    MovieCategories: z.array(z.string()).nullable().exactOptional(),
    ChannelMappings: z.array(NameValuePairSchema).nullable().exactOptional(),
    MoviePrefix: z.string().nullable().exactOptional(),
    PreferredLanguage: z.string().nullable().exactOptional(),
    UserAgent: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ListingsProviderInfo' })

export type ListingsProviderInfo = z.infer<typeof ListingsProviderInfoSchema>

export const LiveStreamResponseSchema = z
  .strictObject({ MediaSource: MediaSourceInfoSchema.exactOptional() })
  .meta({ ref: 'LiveStreamResponse' })

export type LiveStreamResponse = z.infer<typeof LiveStreamResponseSchema>

export const LiveTvServiceStatusSchema = z
  .enum(['Ok', 'Unavailable'])
  .meta({ description: 'The status of a live TV service.' })
  .meta({ ref: 'LiveTvServiceStatus' })

export type LiveTvServiceStatus = z.infer<typeof LiveTvServiceStatusSchema>

export const LiveTvServiceInfoSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    HomePageUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the home page URL.' })
      .exactOptional(),
    Status: LiveTvServiceStatusSchema.meta({
      description: 'Gets or sets the status.',
    }).exactOptional(),
    StatusMessage: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the status message.' })
      .exactOptional(),
    Version: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the version.' })
      .exactOptional(),
    HasUpdateAvailable: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether this instance has update available.',
      })
      .exactOptional(),
    IsVisible: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is visible.' })
      .exactOptional(),
    Tuners: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ description: 'Class ServiceInfo.' })
  .meta({ ref: 'LiveTvServiceInfo' })

export type LiveTvServiceInfo = z.infer<typeof LiveTvServiceInfoSchema>

export const LiveTvInfoSchema = z
  .strictObject({
    Services: z
      .array(LiveTvServiceInfoSchema)
      .meta({ description: 'Gets or sets the services.' })
      .exactOptional(),
    IsEnabled: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is enabled.' })
      .exactOptional(),
    EnabledUsers: z
      .array(z.string())
      .meta({ description: 'Gets or sets the enabled users.' })
      .exactOptional(),
  })
  .meta({ ref: 'LiveTvInfo' })

export type LiveTvInfo = z.infer<typeof LiveTvInfoSchema>

export const TunerHostInfoSchema = z
  .strictObject({
    Id: z.string().nullable().exactOptional(),
    Url: z.string().nullable().exactOptional(),
    Type: z.string().nullable().exactOptional(),
    DeviceId: z.string().nullable().exactOptional(),
    FriendlyName: z.string().nullable().exactOptional(),
    ImportFavoritesOnly: z.boolean().exactOptional(),
    AllowHWTranscoding: z.boolean().exactOptional(),
    AllowFmp4TranscodingContainer: z.boolean().exactOptional(),
    AllowStreamSharing: z.boolean().exactOptional(),
    FallbackMaxStreamingBitrate: z.int32().exactOptional(),
    EnableStreamLooping: z.boolean().exactOptional(),
    Source: z.string().nullable().exactOptional(),
    TunerCount: z.int32().exactOptional(),
    UserAgent: z.string().nullable().exactOptional(),
    IgnoreDts: z.boolean().exactOptional(),
    ReadAtNativeFramerate: z.boolean().exactOptional(),
  })
  .meta({ ref: 'TunerHostInfo' })

export type TunerHostInfo = z.infer<typeof TunerHostInfoSchema>

export const LiveTvOptionsSchema = z
  .strictObject({
    GuideDays: z.int32().nullable().exactOptional(),
    RecordingPath: z.string().nullable().exactOptional(),
    MovieRecordingPath: z.string().nullable().exactOptional(),
    SeriesRecordingPath: z.string().nullable().exactOptional(),
    EnableRecordingSubfolders: z.boolean().exactOptional(),
    EnableOriginalAudioWithEncodedRecordings: z.boolean().exactOptional(),
    TunerHosts: z.array(TunerHostInfoSchema).nullable().exactOptional(),
    ListingProviders: z.array(ListingsProviderInfoSchema).nullable().exactOptional(),
    PrePaddingSeconds: z.int32().exactOptional(),
    PostPaddingSeconds: z.int32().exactOptional(),
    MediaLocationsCreated: z.array(z.string()).nullable().exactOptional(),
    RecordingPostProcessor: z.string().nullable().exactOptional(),
    RecordingPostProcessorArguments: z.string().nullable().exactOptional(),
    SaveRecordingNFO: z.boolean().exactOptional(),
    SaveRecordingImages: z.boolean().exactOptional(),
  })
  .meta({ ref: 'LiveTvOptions' })

export type LiveTvOptions = z.infer<typeof LiveTvOptionsSchema>

export const LocalizationOptionSchema = z
  .strictObject({
    Name: z.string().nullable().exactOptional(),
    Value: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'LocalizationOption' })

export type LocalizationOption = z.infer<typeof LocalizationOptionSchema>

export const LogFileSchema = z
  .strictObject({
    DateCreated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the date created.' })
      .exactOptional(),
    DateModified: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the date modified.' })
      .exactOptional(),
    Size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the size.' })
      .exactOptional(),
    Name: z.string().meta({ description: 'Gets or sets the name.' }),
  })
  .meta({ ref: 'LogFile' })

export type LogFile = z.infer<typeof LogFileSchema>

export const LyricMetadataSchema = z
  .strictObject({
    Artist: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the song artist.' })
      .exactOptional(),
    Album: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the album this song is on.' })
      .exactOptional(),
    Title: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the title of the song.' })
      .exactOptional(),
    Author: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the author of the lyric data.' })
      .exactOptional(),
    Length: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the length of the song in ticks.' })
      .exactOptional(),
    By: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets who the LRC file was created by.' })
      .exactOptional(),
    Offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the lyric offset compared to audio in ticks.' })
      .exactOptional(),
    Creator: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the software used to create the LRC file.' })
      .exactOptional(),
    Version: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the version of the creator used.' })
      .exactOptional(),
    IsSynced: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this lyric is synced.' })
      .exactOptional(),
  })
  .meta({ description: 'LyricMetadata model.' })
  .meta({ ref: 'LyricMetadata' })

export type LyricMetadata = z.infer<typeof LyricMetadataSchema>

export const LyricLineCueSchema = z
  .strictObject({
    Position: z
      .int32()
      .meta({ description: 'Gets the start character index of the cue.' })
      .exactOptional(),
    EndPosition: z
      .int32()
      .meta({ description: 'Gets the end character index of the cue.' })
      .exactOptional(),
    Start: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets the timestamp the lyric is synced to in ticks.' })
      .exactOptional(),
    End: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets the end timestamp the lyric is synced to in ticks.' })
      .exactOptional(),
  })
  .meta({
    description:
      'LyricLineCue model, holds information about the timing of words within a LyricLine.',
  })
  .meta({ ref: 'LyricLineCue' })

export type LyricLineCue = z.infer<typeof LyricLineCueSchema>

export const LyricLineSchema = z
  .strictObject({
    Text: z.string().meta({ description: 'Gets the text of this lyric line.' }).exactOptional(),
    Start: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets the start time in ticks.' })
      .exactOptional(),
    Cues: z
      .array(LyricLineCueSchema)
      .nullable()
      .meta({ description: "Gets the time-aligned cues for the song's lyrics." })
      .exactOptional(),
  })
  .meta({ description: 'Lyric model.' })
  .meta({ ref: 'LyricLine' })

export type LyricLine = z.infer<typeof LyricLineSchema>

export const LyricDtoSchema = z
  .strictObject({
    Metadata: LyricMetadataSchema.meta({
      description: 'Gets or sets Metadata for the lyrics.',
    }).exactOptional(),
    Lyrics: z
      .array(LyricLineSchema)
      .meta({ description: 'Gets or sets a collection of individual lyric lines.' })
      .exactOptional(),
  })
  .meta({ description: 'LyricResponse model.' })
  .meta({ ref: 'LyricDto' })

export type LyricDto = z.infer<typeof LyricDtoSchema>

export const MediaPathDtoSchema = z
  .strictObject({
    Name: z.string().min(1).meta({ description: 'Gets or sets the name of the library.' }),
    Path: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the path to add.' })
      .exactOptional(),
    PathInfo: MediaPathInfoSchema.nullable()
      .meta({ description: 'Gets or sets the path info.' })
      .exactOptional(),
  })
  .meta({ description: 'Media Path dto.' })
  .meta({ ref: 'MediaPathDto' })

export type MediaPathDto = z.infer<typeof MediaPathDtoSchema>

export const MediaSegmentTypeSchema = z
  .enum(['Unknown', 'Commercial', 'Preview', 'Recap', 'Outro', 'Intro'])
  .meta({
    description:
      'Defines the types of content an individual Jellyfin.Database.Implementations.Entities.MediaSegment represents.',
  })
  .meta({ ref: 'MediaSegmentType' })

export type MediaSegmentType = z.infer<typeof MediaSegmentTypeSchema>

export const MediaSegmentDtoSchema = z
  .strictObject({
    Id: z.uuid().meta({ description: 'Gets or sets the id of the media segment.' }).exactOptional(),
    ItemId: z
      .uuid()
      .meta({ description: 'Gets or sets the id of the associated item.' })
      .exactOptional(),
    Type: MediaSegmentTypeSchema.default('Unknown')
      .meta({ description: 'Gets or sets the type of content this segment defines.' })
      .exactOptional(),
    StartTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the start of the segment.' })
      .exactOptional(),
    EndTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the end of the segment.' })
      .exactOptional(),
  })
  .meta({ description: "Api model for MediaSegment's." })
  .meta({ ref: 'MediaSegmentDto' })

export type MediaSegmentDto = z.infer<typeof MediaSegmentDtoSchema>

export const MediaSegmentDtoQueryResultSchema = z
  .strictObject({
    Items: z
      .array(MediaSegmentDtoSchema)
      .meta({ description: 'Gets or sets the items.' })
      .exactOptional(),
    TotalRecordCount: z
      .int32()
      .meta({ description: 'Gets or sets the total number of records available.' })
      .exactOptional(),
    StartIndex: z
      .int32()
      .meta({ description: 'Gets or sets the index of the first record in Items.' })
      .exactOptional(),
  })
  .meta({ description: 'Query result container.' })
  .meta({ ref: 'MediaSegmentDtoQueryResult' })

export type MediaSegmentDtoQueryResult = z.infer<typeof MediaSegmentDtoQueryResultSchema>

export const MediaUpdateInfoPathDtoSchema = z
  .strictObject({
    Path: z.string().nullable().meta({ description: 'Gets or sets media path.' }).exactOptional(),
    UpdateType: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets media update type.\nCreated, Modified, Deleted.' })
      .exactOptional(),
  })
  .meta({ description: 'The media update info path.' })
  .meta({ ref: 'MediaUpdateInfoPathDto' })

export type MediaUpdateInfoPathDto = z.infer<typeof MediaUpdateInfoPathDtoSchema>

export const MediaUpdateInfoDtoSchema = z
  .strictObject({
    Updates: z
      .array(MediaUpdateInfoPathDtoSchema)
      .meta({ description: 'Gets or sets the list of updates.' })
      .exactOptional(),
  })
  .meta({ description: 'Media Update Info Dto.' })
  .meta({ ref: 'MediaUpdateInfoDto' })

export type MediaUpdateInfoDto = z.infer<typeof MediaUpdateInfoDtoSchema>

export const MessageCommandSchema = z
  .strictObject({
    Header: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the message header.' })
      .exactOptional(),
    Text: z.string().min(1).meta({ description: 'Gets or sets the message text.' }),
    TimeoutMs: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          'Gets or sets the timeout in milliseconds after which the message should be dismissed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A command to display a message on a client.' })
  .meta({ ref: 'MessageCommand' })

export type MessageCommand = z.infer<typeof MessageCommandSchema>

export const MetadataConfigurationSchema = z
  .strictObject({ UseFileCreationTimeForDateAdded: z.boolean().exactOptional() })
  .meta({ ref: 'MetadataConfiguration' })

export type MetadataConfiguration = z.infer<typeof MetadataConfigurationSchema>

export const ParentalRatingScoreSchema = z
  .strictObject({
    score: z.int32().meta({ description: 'Gets or sets the score.' }).exactOptional(),
    subScore: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the sub score.' })
      .exactOptional(),
  })
  .meta({ description: 'A class representing an parental rating score.' })
  .meta({ ref: 'ParentalRatingScore' })

export type ParentalRatingScore = z.infer<typeof ParentalRatingScoreSchema>

export const ParentalRatingSchema = z
  .strictObject({
    Name: z.string().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Value: z.int32().nullable().meta({ description: 'Gets or sets the value.' }).exactOptional(),
    RatingScore: ParentalRatingScoreSchema.nullable()
      .meta({ description: 'Gets or sets the rating score.' })
      .exactOptional(),
  })
  .meta({ description: 'Class ParentalRating.' })
  .meta({ ref: 'ParentalRating' })

export type ParentalRating = z.infer<typeof ParentalRatingSchema>

export const MetadataEditorInfoSchema = z
  .strictObject({
    ParentalRatingOptions: z
      .array(ParentalRatingSchema)
      .meta({ description: 'Gets or sets the parental rating options.' })
      .exactOptional(),
    Countries: z
      .array(CountryInfoSchema)
      .meta({ description: 'Gets or sets the countries.' })
      .exactOptional(),
    Cultures: z
      .array(CultureDtoSchema)
      .meta({ description: 'Gets or sets the cultures.' })
      .exactOptional(),
    ExternalIdInfos: z
      .array(ExternalIdInfoSchema)
      .meta({ description: 'Gets or sets the external id infos.' })
      .exactOptional(),
    ContentType: CollectionTypeSchema.nullable()
      .meta({ description: 'Gets or sets the content type.' })
      .exactOptional(),
    ContentTypeOptions: z
      .array(NameValuePairSchema)
      .meta({ description: 'Gets or sets the content type options.' })
      .exactOptional(),
  })
  .meta({ description: 'A class representing metadata editor information.' })
  .meta({ ref: 'MetadataEditorInfo' })

export type MetadataEditorInfo = z.infer<typeof MetadataEditorInfoSchema>

export const MetadataOptionsSchema = z
  .strictObject({
    ItemType: z.string().nullable().exactOptional(),
    DisabledMetadataSavers: z.array(z.string()).nullable().exactOptional(),
    LocalMetadataReaderOrder: z.array(z.string()).nullable().exactOptional(),
    DisabledMetadataFetchers: z.array(z.string()).nullable().exactOptional(),
    MetadataFetcherOrder: z.array(z.string()).nullable().exactOptional(),
    DisabledImageFetchers: z.array(z.string()).nullable().exactOptional(),
    ImageFetcherOrder: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ description: 'Class MetadataOptions.' })
  .meta({ ref: 'MetadataOptions' })

export type MetadataOptions = z.infer<typeof MetadataOptionsSchema>

export const MetadataRefreshModeSchema = z
  .enum(['None', 'ValidationOnly', 'Default', 'FullRefresh'])
  .meta({ ref: 'MetadataRefreshMode' })

export type MetadataRefreshMode = z.infer<typeof MetadataRefreshModeSchema>

export const MovePlaylistItemRequestDtoSchema = z
  .strictObject({
    PlaylistItemId: z
      .uuid()
      .meta({ description: 'Gets or sets the playlist identifier of the item.' })
      .exactOptional(),
    NewIndex: z.int32().meta({ description: 'Gets or sets the new position.' }).exactOptional(),
  })
  .meta({ description: 'Class MovePlaylistItemRequestDto.' })
  .meta({ ref: 'MovePlaylistItemRequestDto' })

export type MovePlaylistItemRequestDto = z.infer<typeof MovePlaylistItemRequestDtoSchema>

export const MovieInfoSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    OriginalTitle: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the original title.' })
      .exactOptional(),
    Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
    MetadataLanguage: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata language.' })
      .exactOptional(),
    MetadataCountryCode: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata country code.' })
      .exactOptional(),
    ProviderIds: z
      .record(z.string(), z.string().nullable())
      .nullable()
      .meta({ description: 'Gets or sets the provider ids.' })
      .exactOptional(),
    Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
    IndexNumber: z.int32().nullable().exactOptional(),
    ParentIndexNumber: z.int32().nullable().exactOptional(),
    PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    IsAutomated: z.boolean().exactOptional(),
  })
  .meta({ description: 'The lookup info for movies.' })
  .meta({ ref: 'MovieInfo' })

export type MovieInfo = z.infer<typeof MovieInfoSchema>

export const MovieInfoRemoteSearchQuerySchema = z
  .strictObject({
    SearchInfo: MovieInfoSchema.nullable()
      .meta({ description: 'The lookup info for movies.' })
      .exactOptional(),
    ItemId: z.uuid().exactOptional(),
    SearchProviderName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the provider name to search within if set.' })
      .exactOptional(),
    IncludeDisabledProviders: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'MovieInfoRemoteSearchQuery' })

export type MovieInfoRemoteSearchQuery = z.infer<typeof MovieInfoRemoteSearchQuerySchema>

export const MusicVideoInfoSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    OriginalTitle: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the original title.' })
      .exactOptional(),
    Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
    MetadataLanguage: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata language.' })
      .exactOptional(),
    MetadataCountryCode: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata country code.' })
      .exactOptional(),
    ProviderIds: z
      .record(z.string(), z.string().nullable())
      .nullable()
      .meta({ description: 'Gets or sets the provider ids.' })
      .exactOptional(),
    Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
    IndexNumber: z.int32().nullable().exactOptional(),
    ParentIndexNumber: z.int32().nullable().exactOptional(),
    PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    IsAutomated: z.boolean().exactOptional(),
    Artists: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'MusicVideoInfo' })

export type MusicVideoInfo = z.infer<typeof MusicVideoInfoSchema>

export const MusicVideoInfoRemoteSearchQuerySchema = z
  .strictObject({
    SearchInfo: MusicVideoInfoSchema.nullable().exactOptional(),
    ItemId: z.uuid().exactOptional(),
    SearchProviderName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the provider name to search within if set.' })
      .exactOptional(),
    IncludeDisabledProviders: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'MusicVideoInfoRemoteSearchQuery' })

export type MusicVideoInfoRemoteSearchQuery = z.infer<typeof MusicVideoInfoRemoteSearchQuerySchema>

export const NetworkConfigurationSchema = z
  .strictObject({
    BaseUrl: z
      .string()
      .meta({
        description:
          'Gets or sets a value used to specify the URL prefix that your Jellyfin instance can be accessed at.',
      })
      .exactOptional(),
    EnableHttps: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether to use HTTPS.' })
      .exactOptional(),
    RequireHttps: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the server should force connections over HTTPS.',
      })
      .exactOptional(),
    CertificatePath: z
      .string()
      .meta({
        description: 'Gets or sets the filesystem path of an X.509 certificate to use for SSL.',
      })
      .exactOptional(),
    CertificatePassword: z
      .string()
      .meta({
        description:
          'Gets or sets the password required to access the X.509 certificate data in the file specified by MediaBrowser.Common.Net.NetworkConfiguration.CertificatePath.',
      })
      .exactOptional(),
    InternalHttpPort: z
      .int32()
      .meta({ description: 'Gets or sets the internal HTTP server port.' })
      .exactOptional(),
    InternalHttpsPort: z
      .int32()
      .meta({ description: 'Gets or sets the internal HTTPS server port.' })
      .exactOptional(),
    PublicHttpPort: z
      .int32()
      .meta({ description: 'Gets or sets the public HTTP port.' })
      .exactOptional(),
    PublicHttpsPort: z
      .int32()
      .meta({ description: 'Gets or sets the public HTTPS port.' })
      .exactOptional(),
    AutoDiscovery: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether Autodiscovery is enabled.' })
      .exactOptional(),
    EnableUPnP: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether to enable automatic port forwarding.',
        deprecated: true,
      })
      .exactOptional(),
    EnableIPv4: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether IPv6 is enabled.' })
      .exactOptional(),
    EnableIPv6: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether IPv6 is enabled.' })
      .exactOptional(),
    EnableRemoteAccess: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether access from outside of the LAN is permitted.',
      })
      .exactOptional(),
    LocalNetworkSubnets: z
      .array(z.string())
      .meta({ description: 'Gets or sets the subnets that are deemed to make up the LAN.' })
      .exactOptional(),
    LocalNetworkAddresses: z
      .array(z.string())
      .meta({
        description:
          'Gets or sets the interface addresses which Jellyfin will bind to. If empty, all interfaces will be used.',
      })
      .exactOptional(),
    KnownProxies: z
      .array(z.string())
      .meta({ description: 'Gets or sets the known proxies.' })
      .exactOptional(),
    IgnoreVirtualInterfaces: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether address names that match MediaBrowser.Common.Net.NetworkConfiguration.VirtualInterfaceNames should be ignored for the purposes of binding.',
      })
      .exactOptional(),
    VirtualInterfaceNames: z
      .array(z.string())
      .meta({
        description:
          'Gets or sets a value indicating the interface name prefixes that should be ignored. The list can be comma separated and values are case-insensitive. <seealso cref="P:MediaBrowser.Common.Net.NetworkConfiguration.IgnoreVirtualInterfaces" />.',
      })
      .exactOptional(),
    EnablePublishedServerUriByRequest: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the published server uri is based on information in HTTP requests.',
      })
      .exactOptional(),
    PublishedServerUriBySubnet: z
      .array(z.string())
      .meta({
        description:
          'Gets or sets the PublishedServerUriBySubnet\nGets or sets PublishedServerUri to advertise for specific subnets.',
      })
      .exactOptional(),
    RemoteIPFilter: z
      .array(z.string())
      .meta({
        description:
          'Gets or sets the filter for remote IP connectivity. Used in conjunction with <seealso cref="P:MediaBrowser.Common.Net.NetworkConfiguration.IsRemoteIPFilterBlacklist" />.',
      })
      .exactOptional(),
    IsRemoteIPFilterBlacklist: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether <seealso cref="P:MediaBrowser.Common.Net.NetworkConfiguration.RemoteIPFilter" /> contains a blacklist or a whitelist. Default is a whitelist.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines the MediaBrowser.Common.Net.NetworkConfiguration.' })
  .meta({ ref: 'NetworkConfiguration' })

export type NetworkConfiguration = z.infer<typeof NetworkConfigurationSchema>

export const NewGroupRequestDtoSchema = z
  .strictObject({
    GroupName: z
      .string()
      .min(0)
      .max(200)
      .meta({ description: 'Gets or sets the group name.' })
      .exactOptional(),
  })
  .meta({ description: 'Class NewGroupRequestDto.' })
  .meta({ ref: 'NewGroupRequestDto' })

export type NewGroupRequestDto = z.infer<typeof NewGroupRequestDtoSchema>

export const NextItemRequestDtoSchema = z
  .strictObject({
    PlaylistItemId: z
      .uuid()
      .meta({ description: 'Gets or sets the playing item identifier.' })
      .exactOptional(),
  })
  .meta({ description: 'Class NextItemRequestDto.' })
  .meta({ ref: 'NextItemRequestDto' })

export type NextItemRequestDto = z.infer<typeof NextItemRequestDtoSchema>

export const OpenLiveStreamDtoSchema = z
  .strictObject({
    OpenToken: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the open token.' })
      .exactOptional(),
    UserId: z.uuid().nullable().meta({ description: 'Gets or sets the user id.' }).exactOptional(),
    PlaySessionId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the play session id.' })
      .exactOptional(),
    MaxStreamingBitrate: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the max streaming bitrate.' })
      .exactOptional(),
    StartTimeTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the start time in ticks.' })
      .exactOptional(),
    AudioStreamIndex: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the audio stream index.' })
      .exactOptional(),
    SubtitleStreamIndex: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the subtitle stream index.' })
      .exactOptional(),
    MaxAudioChannels: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the max audio channels.' })
      .exactOptional(),
    ItemId: z.uuid().nullable().meta({ description: 'Gets or sets the item id.' }).exactOptional(),
    EnableDirectPlay: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether to enable direct play.' })
      .exactOptional(),
    EnableDirectStream: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether to enable direct stream.' })
      .exactOptional(),
    AlwaysBurnInSubtitleWhenTranscoding: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Gets or sets a value indicating whether always burn in subtitles when transcoding.',
      })
      .exactOptional(),
    DeviceProfile: DeviceProfileSchema.nullable()
      .meta({
        description:
          'A MediaBrowser.Model.Dlna.DeviceProfile represents a set of metadata which determines which content a certain device is able to play.\n\n\nSpecifically, it defines the supported <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.ContainerProfiles">containers</see> and\n<see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.CodecProfiles">codecs</see> (video and/or audio, including codec profiles and levels)\nthe device is able to direct play (without transcoding or remuxing),\nas well as which <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.TranscodingProfiles">containers/codecs to transcode to</see> in case it isn\'t.',
      })
      .exactOptional(),
    DirectPlayProtocols: z
      .array(MediaProtocolSchema)
      .meta({ description: 'Gets or sets the device play protocols.' })
      .exactOptional(),
  })
  .meta({ description: 'Open live stream dto.' })
  .meta({ ref: 'OpenLiveStreamDto' })

export type OpenLiveStreamDto = z.infer<typeof OpenLiveStreamDtoSchema>

export const OutboundKeepAliveMessageSchema = z
  .strictObject({
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('KeepAlive')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Keep alive websocket messages.' })
  .meta({ ref: 'OutboundKeepAliveMessage' })

export type OutboundKeepAliveMessage = z.infer<typeof OutboundKeepAliveMessageSchema>

export const PlayCommandSchema = z
  .enum(['PlayNow', 'PlayNext', 'PlayLast', 'PlayInstantMix', 'PlayShuffle'])
  .meta({ description: 'Enum PlayCommand.' })
  .meta({ ref: 'PlayCommand' })

export type PlayCommand = z.infer<typeof PlayCommandSchema>

export const PlayRequestSchema = z
  .strictObject({
    ItemIds: z
      .array(z.uuid())
      .nullable()
      .meta({ description: 'Gets or sets the item ids.' })
      .exactOptional(),
    StartPositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          'Gets or sets the start position ticks that the first item should be played at.',
      })
      .exactOptional(),
    PlayCommand: PlayCommandSchema.meta({
      description: 'Gets or sets the play command.',
    }).exactOptional(),
    ControllingUserId: z
      .uuid()
      .meta({ description: 'Gets or sets the controlling user identifier.' })
      .exactOptional(),
    SubtitleStreamIndex: z.int32().nullable().exactOptional(),
    AudioStreamIndex: z.int32().nullable().exactOptional(),
    MediaSourceId: z.string().nullable().exactOptional(),
    StartIndex: z.int32().nullable().exactOptional(),
  })
  .meta({ description: 'Class PlayRequest.' })
  .meta({ ref: 'PlayRequest' })

export type PlayRequest = z.infer<typeof PlayRequestSchema>

export const PlayMessageSchema = z
  .strictObject({
    Data: PlayRequestSchema.nullable().meta({ description: 'Class PlayRequest.' }).exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('Play')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Play command websocket message.' })
  .meta({ ref: 'PlayMessage' })

export type PlayMessage = z.infer<typeof PlayMessageSchema>

export const PlaystateCommandSchema = z
  .enum([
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
  .meta({ description: 'Enum PlaystateCommand.' })
  .meta({ ref: 'PlaystateCommand' })

export type PlaystateCommand = z.infer<typeof PlaystateCommandSchema>

export const PlaystateRequestSchema = z
  .strictObject({
    Command: PlaystateCommandSchema.meta({
      description: 'Gets or sets the playstate command.',
    }).exactOptional(),
    SeekPositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the seek position in ticks.' })
      .exactOptional(),
    ControllingUserId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the controlling user identifier.' })
      .exactOptional(),
  })
  .meta({ description: 'A request to change the playstate of a session.' })
  .meta({ ref: 'PlaystateRequest' })

export type PlaystateRequest = z.infer<typeof PlaystateRequestSchema>

export const PlaystateMessageSchema = z
  .strictObject({
    Data: PlaystateRequestSchema.nullable()
      .meta({ description: 'A request to change the playstate of a session.' })
      .exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('Playstate')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Playstate message.' })
  .meta({ ref: 'PlaystateMessage' })

export type PlaystateMessage = z.infer<typeof PlaystateMessageSchema>

export const PluginInstallationCancelledMessageSchema = z
  .strictObject({
    Data: InstallationInfoSchema.nullable()
      .meta({ description: 'Class InstallationInfo.' })
      .exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('PackageInstallationCancelled')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Plugin installation cancelled message.' })
  .meta({ ref: 'PluginInstallationCancelledMessage' })

export type PluginInstallationCancelledMessage = z.infer<
  typeof PluginInstallationCancelledMessageSchema
>

export const PluginInstallationCompletedMessageSchema = z
  .strictObject({
    Data: InstallationInfoSchema.nullable()
      .meta({ description: 'Class InstallationInfo.' })
      .exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('PackageInstallationCompleted')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Plugin installation completed message.' })
  .meta({ ref: 'PluginInstallationCompletedMessage' })

export type PluginInstallationCompletedMessage = z.infer<
  typeof PluginInstallationCompletedMessageSchema
>

export const PluginInstallationFailedMessageSchema = z
  .strictObject({
    Data: InstallationInfoSchema.nullable()
      .meta({ description: 'Class InstallationInfo.' })
      .exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('PackageInstallationFailed')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Plugin installation failed message.' })
  .meta({ ref: 'PluginInstallationFailedMessage' })

export type PluginInstallationFailedMessage = z.infer<typeof PluginInstallationFailedMessageSchema>

export const PluginInstallingMessageSchema = z
  .strictObject({
    Data: InstallationInfoSchema.nullable()
      .meta({ description: 'Class InstallationInfo.' })
      .exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('PackageInstalling')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Package installing message.' })
  .meta({ ref: 'PluginInstallingMessage' })

export type PluginInstallingMessage = z.infer<typeof PluginInstallingMessageSchema>

export const PluginStatusSchema = z
  .enum([
    'Active',
    'Restart',
    'Deleted',
    'Superseded',
    'Superceded',
    'Malfunctioned',
    'NotSupported',
    'Disabled',
  ])
  .meta({ description: 'Plugin load status.' })
  .meta({ ref: 'PluginStatus' })

export type PluginStatus = z.infer<typeof PluginStatusSchema>

export const PluginInfoSchema = z
  .strictObject({
    Name: z.string().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Version: z.string().meta({ description: 'Gets or sets the version.' }).exactOptional(),
    ConfigurationFileName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the configuration file.' })
      .exactOptional(),
    Description: z.string().meta({ description: 'Gets or sets the description.' }).exactOptional(),
    Id: z.uuid().meta({ description: 'Gets or sets the unique id.' }).exactOptional(),
    CanUninstall: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether the plugin can be uninstalled.',
      })
      .exactOptional(),
    HasImage: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether this plugin has a valid image.',
      })
      .exactOptional(),
    Status: PluginStatusSchema.meta({
      description: 'Gets or sets a value indicating the status of the plugin.',
    }).exactOptional(),
  })
  .meta({
    description:
      'This is a serializable stub class that is used by the api to provide information about installed plugins.',
  })
  .meta({ ref: 'PluginInfo' })

export type PluginInfo = z.infer<typeof PluginInfoSchema>

export const PluginUninstalledMessageSchema = z
  .strictObject({
    Data: PluginInfoSchema.nullable()
      .meta({
        description:
          'This is a serializable stub class that is used by the api to provide information about installed plugins.',
      })
      .exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('PackageUninstalled')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Plugin uninstalled message.' })
  .meta({ ref: 'PluginUninstalledMessage' })

export type PluginUninstalledMessage = z.infer<typeof PluginUninstalledMessageSchema>

export const RefreshProgressMessageSchema = z
  .strictObject({
    Data: z
      .record(z.string(), z.string().nullable())
      .nullable()
      .meta({ description: 'Gets or sets the data.' })
      .exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('RefreshProgress')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Refresh progress message.' })
  .meta({ ref: 'RefreshProgressMessage' })

export type RefreshProgressMessage = z.infer<typeof RefreshProgressMessageSchema>

export const RestartRequiredMessageSchema = z
  .strictObject({
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('RestartRequired')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Restart required.' })
  .meta({ ref: 'RestartRequiredMessage' })

export type RestartRequiredMessage = z.infer<typeof RestartRequiredMessageSchema>

export const TaskCompletionStatusSchema = z
  .enum(['Completed', 'Failed', 'Cancelled', 'Aborted'])
  .meta({ description: 'Enum TaskCompletionStatus.' })
  .meta({ ref: 'TaskCompletionStatus' })

export type TaskCompletionStatus = z.infer<typeof TaskCompletionStatusSchema>

export const TaskResultSchema = z
  .strictObject({
    StartTimeUtc: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the start time UTC.' })
      .exactOptional(),
    EndTimeUtc: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the end time UTC.' })
      .exactOptional(),
    Status: TaskCompletionStatusSchema.meta({
      description: 'Gets or sets the status.',
    }).exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Key: z.string().nullable().meta({ description: 'Gets or sets the key.' }).exactOptional(),
    Id: z.string().nullable().meta({ description: 'Gets or sets the id.' }).exactOptional(),
    ErrorMessage: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the error message.' })
      .exactOptional(),
    LongErrorMessage: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the long error message.' })
      .exactOptional(),
  })
  .meta({ description: 'Class TaskExecutionInfo.' })
  .meta({ ref: 'TaskResult' })

export type TaskResult = z.infer<typeof TaskResultSchema>

export const ScheduledTaskEndedMessageSchema = z
  .strictObject({
    Data: TaskResultSchema.nullable()
      .meta({ description: 'Class TaskExecutionInfo.' })
      .exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('ScheduledTaskEnded')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Scheduled task ended message.' })
  .meta({ ref: 'ScheduledTaskEndedMessage' })

export type ScheduledTaskEndedMessage = z.infer<typeof ScheduledTaskEndedMessageSchema>

export const TaskStateSchema = z
  .enum(['Idle', 'Cancelling', 'Running'])
  .meta({ description: 'Enum TaskState.' })
  .meta({ ref: 'TaskState' })

export type TaskState = z.infer<typeof TaskStateSchema>

export const TaskTriggerInfoTypeSchema = z
  .enum(['DailyTrigger', 'WeeklyTrigger', 'IntervalTrigger', 'StartupTrigger'])
  .meta({ description: 'Enum TaskTriggerInfoType.' })
  .meta({ ref: 'TaskTriggerInfoType' })

export type TaskTriggerInfoType = z.infer<typeof TaskTriggerInfoTypeSchema>

export const TaskTriggerInfoSchema = z
  .strictObject({
    Type: TaskTriggerInfoTypeSchema.meta({ description: 'Gets or sets the type.' }).exactOptional(),
    TimeOfDayTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the time of day.' })
      .exactOptional(),
    IntervalTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the interval.' })
      .exactOptional(),
    DayOfWeek: DayOfWeekSchema.nullable()
      .meta({ description: 'Gets or sets the day of week.' })
      .exactOptional(),
    MaxRuntimeTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the maximum runtime ticks.' })
      .exactOptional(),
  })
  .meta({ description: 'Class TaskTriggerInfo.' })
  .meta({ ref: 'TaskTriggerInfo' })

export type TaskTriggerInfo = z.infer<typeof TaskTriggerInfoSchema>

export const TaskInfoSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    State: TaskStateSchema.meta({
      description: 'Gets or sets the state of the task.',
    }).exactOptional(),
    CurrentProgressPercentage: z
      .number()
      .nullable()
      .meta({ description: 'Gets or sets the progress.' })
      .exactOptional(),
    Id: z.string().nullable().meta({ description: 'Gets or sets the id.' }).exactOptional(),
    LastExecutionResult: TaskResultSchema.nullable()
      .meta({ description: 'Gets or sets the last execution result.' })
      .exactOptional(),
    Triggers: z
      .array(TaskTriggerInfoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the triggers.' })
      .exactOptional(),
    Description: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the description.' })
      .exactOptional(),
    Category: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the category.' })
      .exactOptional(),
    IsHidden: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is hidden.' })
      .exactOptional(),
    Key: z.string().nullable().meta({ description: 'Gets or sets the key.' }).exactOptional(),
  })
  .meta({ description: 'Class TaskInfo.' })
  .meta({ ref: 'TaskInfo' })

export type TaskInfo = z.infer<typeof TaskInfoSchema>

export const ScheduledTasksInfoMessageSchema = z
  .strictObject({
    Data: z
      .array(TaskInfoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the data.' })
      .exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('ScheduledTasksInfo')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Scheduled tasks info message.' })
  .meta({ ref: 'ScheduledTasksInfoMessage' })

export type ScheduledTasksInfoMessage = z.infer<typeof ScheduledTasksInfoMessageSchema>

export const TimerEventInfoSchema = z
  .strictObject({ Id: z.string().exactOptional(), ProgramId: z.uuid().nullable().exactOptional() })
  .meta({ ref: 'TimerEventInfo' })

export type TimerEventInfo = z.infer<typeof TimerEventInfoSchema>

export const SeriesTimerCancelledMessageSchema = z
  .strictObject({
    Data: TimerEventInfoSchema.nullable()
      .meta({ description: 'Gets or sets the data.' })
      .exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('SeriesTimerCancelled')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Series timer cancelled message.' })
  .meta({ ref: 'SeriesTimerCancelledMessage' })

export type SeriesTimerCancelledMessage = z.infer<typeof SeriesTimerCancelledMessageSchema>

export const SeriesTimerCreatedMessageSchema = z
  .strictObject({
    Data: TimerEventInfoSchema.nullable()
      .meta({ description: 'Gets or sets the data.' })
      .exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('SeriesTimerCreated')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Series timer created message.' })
  .meta({ ref: 'SeriesTimerCreatedMessage' })

export type SeriesTimerCreatedMessage = z.infer<typeof SeriesTimerCreatedMessageSchema>

export const ServerRestartingMessageSchema = z
  .strictObject({
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('ServerRestarting')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Server restarting down message.' })
  .meta({ ref: 'ServerRestartingMessage' })

export type ServerRestartingMessage = z.infer<typeof ServerRestartingMessageSchema>

export const ServerShuttingDownMessageSchema = z
  .strictObject({
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('ServerShuttingDown')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Server shutting down message.' })
  .meta({ ref: 'ServerShuttingDownMessage' })

export type ServerShuttingDownMessage = z.infer<typeof ServerShuttingDownMessageSchema>

export const SessionsMessageSchema = z
  .strictObject({
    Data: z
      .array(SessionInfoDtoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the data.' })
      .exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('Sessions')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Sessions message.' })
  .meta({ ref: 'SessionsMessage' })

export type SessionsMessage = z.infer<typeof SessionsMessageSchema>

export const SendCommandTypeSchema = z
  .enum(['Unpause', 'Pause', 'Stop', 'Seek'])
  .meta({ description: 'Enum SendCommandType.' })
  .meta({ ref: 'SendCommandType' })

export type SendCommandType = z.infer<typeof SendCommandTypeSchema>

export const SendCommandSchema = z
  .strictObject({
    GroupId: z.uuid().meta({ description: 'Gets the group identifier.' }).exactOptional(),
    PlaylistItemId: z
      .uuid()
      .meta({ description: 'Gets the playlist identifier of the playing item.' })
      .exactOptional(),
    When: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the UTC time when to execute the command.' })
      .exactOptional(),
    PositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets the position ticks.' })
      .exactOptional(),
    Command: SendCommandTypeSchema.meta({ description: 'Gets the command.' }).exactOptional(),
    EmittedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets the UTC time when this command has been emitted.' })
      .exactOptional(),
  })
  .meta({ description: 'Class SendCommand.' })
  .meta({ ref: 'SendCommand' })

export type SendCommand = z.infer<typeof SendCommandSchema>

export const SyncPlayCommandMessageSchema = z
  .strictObject({
    Data: SendCommandSchema.nullable().meta({ description: 'Class SendCommand.' }).exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('SyncPlayCommand')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Sync play command.' })
  .meta({ ref: 'SyncPlayCommandMessage' })

export type SyncPlayCommandMessage = z.infer<typeof SyncPlayCommandMessageSchema>

export const TimerCancelledMessageSchema = z
  .strictObject({
    Data: TimerEventInfoSchema.nullable()
      .meta({ description: 'Gets or sets the data.' })
      .exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('TimerCancelled')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Timer cancelled message.' })
  .meta({ ref: 'TimerCancelledMessage' })

export type TimerCancelledMessage = z.infer<typeof TimerCancelledMessageSchema>

export const TimerCreatedMessageSchema = z
  .strictObject({
    Data: TimerEventInfoSchema.nullable()
      .meta({ description: 'Gets or sets the data.' })
      .exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('TimerCreated')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Timer created message.' })
  .meta({ ref: 'TimerCreatedMessage' })

export type TimerCreatedMessage = z.infer<typeof TimerCreatedMessageSchema>

export const UserDataChangeInfoSchema = z
  .strictObject({
    UserId: z.uuid().meta({ description: 'Gets or sets the user id.' }).exactOptional(),
    UserDataList: z
      .array(UserItemDataDtoSchema)
      .meta({ description: 'Gets or sets the user data list.' }),
  })
  .meta({ description: 'Class UserDataChangeInfo.' })
  .meta({ ref: 'UserDataChangeInfo' })

export type UserDataChangeInfo = z.infer<typeof UserDataChangeInfoSchema>

export const UserDataChangedMessageSchema = z
  .strictObject({
    Data: UserDataChangeInfoSchema.nullable()
      .meta({ description: 'Class UserDataChangeInfo.' })
      .exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('UserDataChanged')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'User data changed message.' })
  .meta({ ref: 'UserDataChangedMessage' })

export type UserDataChangedMessage = z.infer<typeof UserDataChangedMessageSchema>

export const UserDeletedMessageSchema = z
  .strictObject({
    Data: z.uuid().meta({ description: 'Gets or sets the data.' }).exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('UserDeleted')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'User deleted message.' })
  .meta({ ref: 'UserDeletedMessage' })

export type UserDeletedMessage = z.infer<typeof UserDeletedMessageSchema>

export const UserUpdatedMessageSchema = z
  .strictObject({
    Data: UserDtoSchema.nullable().meta({ description: 'Class UserDto.' }).exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('UserUpdated')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'User updated message.' })
  .meta({ ref: 'UserUpdatedMessage' })

export type UserUpdatedMessage = z.infer<typeof UserUpdatedMessageSchema>

export const SyncPlayGroupUpdateMessageSchema = z
  .strictObject({
    Data: GroupUpdateSchema.meta({ description: 'Group update data' }).exactOptional(),
    MessageId: z.uuid().meta({ description: 'Gets or sets the message id.' }).exactOptional(),
    MessageType: SessionMessageTypeSchema.default('SyncPlayGroupUpdate')
      .meta({
        description: 'The different kinds of messages that are used in the WebSocket api.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Untyped sync play command.' })
  .meta({ ref: 'SyncPlayGroupUpdateMessage' })

export type SyncPlayGroupUpdateMessage = z.infer<typeof SyncPlayGroupUpdateMessageSchema>

export const OutboundWebSocketMessageSchema = z
  .xor([
    z.intersection(
      ActivityLogEntryMessageSchema,
      z.object({ MessageType: z.literal('ActivityLogEntry') }),
    ),
    z.intersection(
      ForceKeepAliveMessageSchema,
      z.object({ MessageType: z.literal('ForceKeepAlive') }),
    ),
    z.intersection(
      GeneralCommandMessageSchema,
      z.object({ MessageType: z.literal('GeneralCommand') }),
    ),
    z.intersection(
      LibraryChangedMessageSchema,
      z.object({ MessageType: z.literal('LibraryChanged') }),
    ),
    z.intersection(
      OutboundKeepAliveMessageSchema,
      z.object({ MessageType: z.literal('KeepAlive') }),
    ),
    z.intersection(PlayMessageSchema, z.object({ MessageType: z.literal('Play') })),
    z.intersection(PlaystateMessageSchema, z.object({ MessageType: z.literal('Playstate') })),
    z.intersection(
      PluginInstallationCancelledMessageSchema,
      z.object({ MessageType: z.literal('PackageInstallationCancelled') }),
    ),
    z.intersection(
      PluginInstallationCompletedMessageSchema,
      z.object({ MessageType: z.literal('PackageInstallationCompleted') }),
    ),
    z.intersection(
      PluginInstallationFailedMessageSchema,
      z.object({ MessageType: z.literal('PackageInstallationFailed') }),
    ),
    z.intersection(
      PluginInstallingMessageSchema,
      z.object({ MessageType: z.literal('PackageInstalling') }),
    ),
    z.intersection(
      PluginUninstalledMessageSchema,
      z.object({ MessageType: z.literal('PackageUninstalled') }),
    ),
    z.intersection(
      RefreshProgressMessageSchema,
      z.object({ MessageType: z.literal('RefreshProgress') }),
    ),
    z.intersection(
      RestartRequiredMessageSchema,
      z.object({ MessageType: z.literal('RestartRequired') }),
    ),
    z.intersection(
      ScheduledTaskEndedMessageSchema,
      z.object({ MessageType: z.literal('ScheduledTaskEnded') }),
    ),
    z.intersection(
      ScheduledTasksInfoMessageSchema,
      z.object({ MessageType: z.literal('ScheduledTasksInfo') }),
    ),
    z.intersection(
      SeriesTimerCancelledMessageSchema,
      z.object({ MessageType: z.literal('SeriesTimerCancelled') }),
    ),
    z.intersection(
      SeriesTimerCreatedMessageSchema,
      z.object({ MessageType: z.literal('SeriesTimerCreated') }),
    ),
    z.intersection(
      ServerRestartingMessageSchema,
      z.object({ MessageType: z.literal('ServerRestarting') }),
    ),
    z.intersection(
      ServerShuttingDownMessageSchema,
      z.object({ MessageType: z.literal('ServerShuttingDown') }),
    ),
    z.intersection(SessionsMessageSchema, z.object({ MessageType: z.literal('Sessions') })),
    z.intersection(
      SyncPlayCommandMessageSchema,
      z.object({ MessageType: z.literal('SyncPlayCommand') }),
    ),
    z.intersection(
      TimerCancelledMessageSchema,
      z.object({ MessageType: z.literal('TimerCancelled') }),
    ),
    z.intersection(TimerCreatedMessageSchema, z.object({ MessageType: z.literal('TimerCreated') })),
    z.intersection(
      UserDataChangedMessageSchema,
      z.object({ MessageType: z.literal('UserDataChanged') }),
    ),
    z.intersection(UserDeletedMessageSchema, z.object({ MessageType: z.literal('UserDeleted') })),
    z.intersection(UserUpdatedMessageSchema, z.object({ MessageType: z.literal('UserUpdated') })),
    z.intersection(
      SyncPlayGroupUpdateMessageSchema,
      z.object({ MessageType: z.literal('SyncPlayGroupUpdate') }),
    ),
  ])
  .meta({ description: 'Represents the list of possible outbound websocket types' })
  .meta({ ref: 'OutboundWebSocketMessage' })

export type OutboundWebSocketMessage = z.infer<typeof OutboundWebSocketMessageSchema>

export const PathSubstitutionSchema = z
  .strictObject({
    From: z.string().meta({ description: 'Gets or sets the value to substitute.' }).exactOptional(),
    To: z
      .string()
      .meta({ description: 'Gets or sets the value to substitution with.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines the MediaBrowser.Model.Configuration.PathSubstitution.' })
  .meta({ ref: 'PathSubstitution' })

export type PathSubstitution = z.infer<typeof PathSubstitutionSchema>

export const PersonLookupInfoSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    OriginalTitle: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the original title.' })
      .exactOptional(),
    Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
    MetadataLanguage: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata language.' })
      .exactOptional(),
    MetadataCountryCode: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata country code.' })
      .exactOptional(),
    ProviderIds: z
      .record(z.string(), z.string().nullable())
      .nullable()
      .meta({ description: 'Gets or sets the provider ids.' })
      .exactOptional(),
    Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
    IndexNumber: z.int32().nullable().exactOptional(),
    ParentIndexNumber: z.int32().nullable().exactOptional(),
    PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    IsAutomated: z.boolean().exactOptional(),
  })
  .meta({ description: 'The lookup info for persons.' })
  .meta({ ref: 'PersonLookupInfo' })

export type PersonLookupInfo = z.infer<typeof PersonLookupInfoSchema>

export const PersonLookupInfoRemoteSearchQuerySchema = z
  .strictObject({
    SearchInfo: PersonLookupInfoSchema.nullable()
      .meta({ description: 'The lookup info for persons.' })
      .exactOptional(),
    ItemId: z.uuid().exactOptional(),
    SearchProviderName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the provider name to search within if set.' })
      .exactOptional(),
    IncludeDisabledProviders: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PersonLookupInfoRemoteSearchQuery' })

export type PersonLookupInfoRemoteSearchQuery = z.infer<
  typeof PersonLookupInfoRemoteSearchQuerySchema
>

export const PinRedeemResultSchema = z
  .strictObject({
    Success: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Users.PinRedeemResult is success.',
      })
      .exactOptional(),
    UsersReset: z
      .array(z.string())
      .meta({ description: 'Gets or sets the users reset.' })
      .exactOptional(),
  })
  .meta({ ref: 'PinRedeemResult' })

export type PinRedeemResult = z.infer<typeof PinRedeemResultSchema>

export const PingRequestDtoSchema = z
  .strictObject({
    Ping: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the ping time.' })
      .exactOptional(),
  })
  .meta({ description: 'Class PingRequestDto.' })
  .meta({ ref: 'PingRequestDto' })

export type PingRequestDto = z.infer<typeof PingRequestDtoSchema>

export const PlayRequestDtoSchema = z
  .strictObject({
    PlayingQueue: z
      .array(z.uuid())
      .meta({ description: 'Gets or sets the playing queue.' })
      .exactOptional(),
    PlayingItemPosition: z
      .int32()
      .meta({ description: 'Gets or sets the position of the playing item in the queue.' })
      .exactOptional(),
    StartPositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the start position ticks.' })
      .exactOptional(),
  })
  .meta({ description: 'Class PlayRequestDto.' })
  .meta({ ref: 'PlayRequestDto' })

export type PlayRequestDto = z.infer<typeof PlayRequestDtoSchema>

export const PlaybackErrorCodeSchema = z
  .enum(['NotAllowed', 'NoCompatibleStream', 'RateLimitExceeded'])
  .meta({ description: 'The playback error code.' })
  .meta({ ref: 'PlaybackErrorCode' })

export type PlaybackErrorCode = z.infer<typeof PlaybackErrorCodeSchema>

export const PlaybackInfoDtoSchema = z
  .strictObject({
    UserId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the playback userId.' })
      .exactOptional(),
    MaxStreamingBitrate: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the max streaming bitrate.' })
      .exactOptional(),
    StartTimeTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the start time in ticks.' })
      .exactOptional(),
    AudioStreamIndex: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the audio stream index.' })
      .exactOptional(),
    SubtitleStreamIndex: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the subtitle stream index.' })
      .exactOptional(),
    MaxAudioChannels: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the max audio channels.' })
      .exactOptional(),
    MediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the media source id.' })
      .exactOptional(),
    LiveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the live stream id.' })
      .exactOptional(),
    DeviceProfile: DeviceProfileSchema.nullable()
      .meta({
        description:
          'A MediaBrowser.Model.Dlna.DeviceProfile represents a set of metadata which determines which content a certain device is able to play.\n\n\nSpecifically, it defines the supported <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.ContainerProfiles">containers</see> and\n<see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.CodecProfiles">codecs</see> (video and/or audio, including codec profiles and levels)\nthe device is able to direct play (without transcoding or remuxing),\nas well as which <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.TranscodingProfiles">containers/codecs to transcode to</see> in case it isn\'t.',
      })
      .exactOptional(),
    EnableDirectPlay: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether to enable direct play.' })
      .exactOptional(),
    EnableDirectStream: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether to enable direct stream.' })
      .exactOptional(),
    EnableTranscoding: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether to enable transcoding.' })
      .exactOptional(),
    AllowVideoStreamCopy: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether to enable video stream copy.' })
      .exactOptional(),
    AllowAudioStreamCopy: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether to allow audio stream copy.' })
      .exactOptional(),
    AutoOpenLiveStream: z
      .boolean()
      .nullable()
      .meta({
        description: 'Gets or sets a value indicating whether to auto open the live stream.',
      })
      .exactOptional(),
    AlwaysBurnInSubtitleWhenTranscoding: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Gets or sets a value indicating whether always burn in subtitles when transcoding.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Playback info dto.' })
  .meta({ ref: 'PlaybackInfoDto' })

export type PlaybackInfoDto = z.infer<typeof PlaybackInfoDtoSchema>

export const PlaybackInfoResponseSchema = z
  .strictObject({
    MediaSources: z
      .array(MediaSourceInfoSchema)
      .meta({ description: 'Gets or sets the media sources.' })
      .exactOptional(),
    PlaySessionId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the play session identifier.' })
      .exactOptional(),
    ErrorCode: PlaybackErrorCodeSchema.nullable()
      .meta({ description: 'Gets or sets the error code.' })
      .exactOptional(),
  })
  .meta({ description: 'Class PlaybackInfoResponse.' })
  .meta({ ref: 'PlaybackInfoResponse' })

export type PlaybackInfoResponse = z.infer<typeof PlaybackInfoResponseSchema>

export const PlaybackProgressInfoSchema = z
  .strictObject({
    CanSeek: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance can seek.' })
      .exactOptional(),
    Item: BaseItemDtoSchema.nullable()
      .meta({ description: 'Gets or sets the item.' })
      .exactOptional(),
    ItemId: z.uuid().meta({ description: 'Gets or sets the item identifier.' }).exactOptional(),
    SessionId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the session id.' })
      .exactOptional(),
    MediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the media version identifier.' })
      .exactOptional(),
    AudioStreamIndex: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the index of the audio stream.' })
      .exactOptional(),
    SubtitleStreamIndex: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the index of the subtitle stream.' })
      .exactOptional(),
    IsPaused: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is paused.' })
      .exactOptional(),
    IsMuted: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is muted.' })
      .exactOptional(),
    PositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the position ticks.' })
      .exactOptional(),
    PlaybackStartTimeTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    VolumeLevel: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the volume level.' })
      .exactOptional(),
    Brightness: z.int32().nullable().exactOptional(),
    AspectRatio: z.string().nullable().exactOptional(),
    PlayMethod: PlayMethodSchema.meta({
      description: 'Gets or sets the play method.',
    }).exactOptional(),
    LiveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the live stream identifier.' })
      .exactOptional(),
    PlaySessionId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the play session identifier.' })
      .exactOptional(),
    RepeatMode: RepeatModeSchema.meta({
      description: 'Gets or sets the repeat mode.',
    }).exactOptional(),
    PlaybackOrder: PlaybackOrderSchema.meta({
      description: 'Gets or sets the playback order.',
    }).exactOptional(),
    NowPlayingQueue: z.array(QueueItemSchema).nullable().exactOptional(),
    PlaylistItemId: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'Class PlaybackProgressInfo.' })
  .meta({ ref: 'PlaybackProgressInfo' })

export type PlaybackProgressInfo = z.infer<typeof PlaybackProgressInfoSchema>

export const PlaybackStartInfoSchema = z
  .strictObject({
    CanSeek: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance can seek.' })
      .exactOptional(),
    Item: BaseItemDtoSchema.nullable()
      .meta({ description: 'Gets or sets the item.' })
      .exactOptional(),
    ItemId: z.uuid().meta({ description: 'Gets or sets the item identifier.' }).exactOptional(),
    SessionId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the session id.' })
      .exactOptional(),
    MediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the media version identifier.' })
      .exactOptional(),
    AudioStreamIndex: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the index of the audio stream.' })
      .exactOptional(),
    SubtitleStreamIndex: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the index of the subtitle stream.' })
      .exactOptional(),
    IsPaused: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is paused.' })
      .exactOptional(),
    IsMuted: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is muted.' })
      .exactOptional(),
    PositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the position ticks.' })
      .exactOptional(),
    PlaybackStartTimeTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    VolumeLevel: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the volume level.' })
      .exactOptional(),
    Brightness: z.int32().nullable().exactOptional(),
    AspectRatio: z.string().nullable().exactOptional(),
    PlayMethod: PlayMethodSchema.meta({
      description: 'Gets or sets the play method.',
    }).exactOptional(),
    LiveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the live stream identifier.' })
      .exactOptional(),
    PlaySessionId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the play session identifier.' })
      .exactOptional(),
    RepeatMode: RepeatModeSchema.meta({
      description: 'Gets or sets the repeat mode.',
    }).exactOptional(),
    PlaybackOrder: PlaybackOrderSchema.meta({
      description: 'Gets or sets the playback order.',
    }).exactOptional(),
    NowPlayingQueue: z.array(QueueItemSchema).nullable().exactOptional(),
    PlaylistItemId: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'Class PlaybackStartInfo.' })
  .meta({ ref: 'PlaybackStartInfo' })

export type PlaybackStartInfo = z.infer<typeof PlaybackStartInfoSchema>

export const PlaybackStopInfoSchema = z
  .strictObject({
    Item: BaseItemDtoSchema.nullable()
      .meta({ description: 'Gets or sets the item.' })
      .exactOptional(),
    ItemId: z.uuid().meta({ description: 'Gets or sets the item identifier.' }).exactOptional(),
    SessionId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the session id.' })
      .exactOptional(),
    MediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the media version identifier.' })
      .exactOptional(),
    PositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the position ticks.' })
      .exactOptional(),
    LiveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the live stream identifier.' })
      .exactOptional(),
    PlaySessionId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the play session identifier.' })
      .exactOptional(),
    Failed: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Session.PlaybackStopInfo is failed.',
      })
      .exactOptional(),
    NextMediaType: z.string().nullable().exactOptional(),
    PlaylistItemId: z.string().nullable().exactOptional(),
    NowPlayingQueue: z.array(QueueItemSchema).nullable().exactOptional(),
  })
  .meta({ description: 'Class PlaybackStopInfo.' })
  .meta({ ref: 'PlaybackStopInfo' })

export type PlaybackStopInfo = z.infer<typeof PlaybackStopInfoSchema>

export const PlaylistCreationResultSchema = z
  .strictObject({ Id: z.string().exactOptional() })
  .meta({ ref: 'PlaylistCreationResult' })

export type PlaylistCreationResult = z.infer<typeof PlaylistCreationResultSchema>

export const PlaylistDtoSchema = z
  .strictObject({
    OpenAccess: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether the playlist is publicly readable.',
      })
      .exactOptional(),
    Shares: z
      .array(PlaylistUserPermissionsSchema)
      .meta({ description: 'Gets or sets the share permissions.' }),
    ItemIds: z.array(z.uuid()).meta({ description: 'Gets or sets the item ids.' }),
  })
  .meta({ description: 'DTO for playlists.' })
  .meta({ ref: 'PlaylistDto' })

export type PlaylistDto = z.infer<typeof PlaylistDtoSchema>

export const PreviousItemRequestDtoSchema = z
  .strictObject({
    PlaylistItemId: z
      .uuid()
      .meta({ description: 'Gets or sets the playing item identifier.' })
      .exactOptional(),
  })
  .meta({ description: 'Class PreviousItemRequestDto.' })
  .meta({ ref: 'PreviousItemRequestDto' })

export type PreviousItemRequestDto = z.infer<typeof PreviousItemRequestDtoSchema>

export const ProblemDetailsSchema = z
  .looseObject({
    type: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    status: z.int32().nullable().exactOptional(),
    detail: z.string().nullable().exactOptional(),
    instance: z.string().nullable().exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['type', 'title', 'status', 'detail', 'instance'].includes(key) ||
        z.any().safeParse(value).success,
    ),
  )
  .meta({ ref: 'ProblemDetails' })

export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>

export const ProcessPriorityClassSchema = z
  .enum(['Normal', 'Idle', 'High', 'RealTime', 'BelowNormal', 'AboveNormal'])
  .meta({ ref: 'ProcessPriorityClass' })

export type ProcessPriorityClass = z.infer<typeof ProcessPriorityClassSchema>

export const PublicSystemInfoSchema = z
  .strictObject({
    LocalAddress: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the local address.' })
      .exactOptional(),
    ServerName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the server.' })
      .exactOptional(),
    Version: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the server version.' })
      .exactOptional(),
    ProductName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the product name. This is the AssemblyProduct name.' })
      .exactOptional(),
    OperatingSystem: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the operating system.', deprecated: true })
      .exactOptional(),
    Id: z.string().nullable().meta({ description: 'Gets or sets the id.' }).exactOptional(),
    StartupWizardCompleted: z
      .boolean()
      .nullable()
      .meta({
        description: 'Gets or sets a value indicating whether the startup wizard is completed.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PublicSystemInfo' })

export type PublicSystemInfo = z.infer<typeof PublicSystemInfoSchema>

export const QueryFiltersSchema = z
  .strictObject({
    Genres: z.array(NameGuidPairSchema).nullable().exactOptional(),
    Tags: z.array(z.string()).nullable().exactOptional(),
    AudioLanguages: z.array(NameValuePairSchema).nullable().exactOptional(),
    SubtitleLanguages: z.array(NameValuePairSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'QueryFilters' })

export type QueryFilters = z.infer<typeof QueryFiltersSchema>

export const QueryFiltersLegacySchema = z
  .strictObject({
    Genres: z.array(z.string()).nullable().exactOptional(),
    Tags: z.array(z.string()).nullable().exactOptional(),
    OfficialRatings: z.array(z.string()).nullable().exactOptional(),
    Years: z.array(z.int32()).nullable().exactOptional(),
  })
  .meta({ ref: 'QueryFiltersLegacy' })

export type QueryFiltersLegacy = z.infer<typeof QueryFiltersLegacySchema>

export const QueueRequestDtoSchema = z
  .strictObject({
    ItemIds: z
      .array(z.uuid())
      .meta({ description: 'Gets or sets the items to enqueue.' })
      .exactOptional(),
    Mode: GroupQueueModeSchema.meta({ description: 'Enum GroupQueueMode.' }).exactOptional(),
  })
  .meta({ description: 'Class QueueRequestDto.' })
  .meta({ ref: 'QueueRequestDto' })

export type QueueRequestDto = z.infer<typeof QueueRequestDtoSchema>

export const QuickConnectDtoSchema = z
  .strictObject({
    Secret: z.string().min(1).meta({ description: 'Gets or sets the quick connect secret.' }),
  })
  .meta({ description: 'The quick connect request body.' })
  .meta({ ref: 'QuickConnectDto' })

export type QuickConnectDto = z.infer<typeof QuickConnectDtoSchema>

export const QuickConnectResultSchema = z
  .strictObject({
    Authenticated: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this request is authorized.' })
      .exactOptional(),
    Secret: z
      .string()
      .meta({
        description:
          'Gets the secret value used to uniquely identify this request. Can be used to retrieve authentication information.',
      })
      .exactOptional(),
    Code: z
      .string()
      .meta({
        description:
          'Gets the user facing code used so the user can quickly differentiate this request from others.',
      })
      .exactOptional(),
    DeviceId: z.string().meta({ description: 'Gets the requesting device id.' }).exactOptional(),
    DeviceName: z
      .string()
      .meta({ description: 'Gets the requesting device name.' })
      .exactOptional(),
    AppName: z.string().meta({ description: 'Gets the requesting app name.' }).exactOptional(),
    AppVersion: z
      .string()
      .meta({ description: 'Gets the requesting app version.' })
      .exactOptional(),
    DateAdded: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the DateTime that this request was created.' })
      .exactOptional(),
  })
  .meta({ description: 'Stores the state of an quick connect request.' })
  .meta({ ref: 'QuickConnectResult' })

export type QuickConnectResult = z.infer<typeof QuickConnectResultSchema>

export const RatingTypeSchema = z
  .enum(['Score', 'Likes'])
  .meta({ description: 'The type of a community rating.' })
  .meta({ ref: 'RatingType' })

export type RatingType = z.infer<typeof RatingTypeSchema>

export const ReadyRequestDtoSchema = z
  .strictObject({
    When: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets when the request has been made by the client.' })
      .exactOptional(),
    PositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the position ticks.' })
      .exactOptional(),
    IsPlaying: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether the client playback is unpaused.',
      })
      .exactOptional(),
    PlaylistItemId: z
      .uuid()
      .meta({ description: 'Gets or sets the playlist item identifier of the playing item.' })
      .exactOptional(),
  })
  .meta({ description: 'Class ReadyRequest.' })
  .meta({ ref: 'ReadyRequestDto' })

export type ReadyRequestDto = z.infer<typeof ReadyRequestDtoSchema>

export const RecommendationTypeSchema = z
  .enum([
    'SimilarToRecentlyPlayed',
    'SimilarToLikedItem',
    'HasDirectorFromRecentlyPlayed',
    'HasActorFromRecentlyPlayed',
    'HasLikedDirector',
    'HasLikedActor',
  ])
  .meta({ ref: 'RecommendationType' })

export type RecommendationType = z.infer<typeof RecommendationTypeSchema>

export const RecommendationDtoSchema = z
  .strictObject({
    Items: z.array(BaseItemDtoSchema).nullable().exactOptional(),
    RecommendationType: RecommendationTypeSchema.exactOptional(),
    BaselineItemName: z.string().nullable().exactOptional(),
    CategoryId: z.uuid().exactOptional(),
  })
  .meta({ ref: 'RecommendationDto' })

export type RecommendationDto = z.infer<typeof RecommendationDtoSchema>

export const RecordingStatusSchema = z
  .enum(['New', 'InProgress', 'Completed', 'Cancelled', 'ConflictedOk', 'ConflictedNotOk', 'Error'])
  .meta({ ref: 'RecordingStatus' })

export type RecordingStatus = z.infer<typeof RecordingStatusSchema>

export const RemoteImageInfoSchema = z
  .strictObject({
    ProviderName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the provider.' })
      .exactOptional(),
    Url: z.string().nullable().meta({ description: 'Gets or sets the URL.' }).exactOptional(),
    ThumbnailUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets a url used for previewing a smaller version.' })
      .exactOptional(),
    Height: z.int32().nullable().meta({ description: 'Gets or sets the height.' }).exactOptional(),
    Width: z.int32().nullable().meta({ description: 'Gets or sets the width.' }).exactOptional(),
    CommunityRating: z
      .number()
      .nullable()
      .meta({ description: 'Gets or sets the community rating.' })
      .exactOptional(),
    VoteCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the vote count.' })
      .exactOptional(),
    Language: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the language.' })
      .exactOptional(),
    Type: ImageTypeSchema.meta({ description: 'Gets or sets the type.' }).exactOptional(),
    RatingType: RatingTypeSchema.meta({
      description: 'Gets or sets the type of the rating.',
    }).exactOptional(),
  })
  .meta({ description: 'Class RemoteImageInfo.' })
  .meta({ ref: 'RemoteImageInfo' })

export type RemoteImageInfo = z.infer<typeof RemoteImageInfoSchema>

export const RemoteImageResultSchema = z
  .strictObject({
    Images: z
      .array(RemoteImageInfoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the images.' })
      .exactOptional(),
    TotalRecordCount: z
      .int32()
      .meta({ description: 'Gets or sets the total record count.' })
      .exactOptional(),
    Providers: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the providers.' })
      .exactOptional(),
  })
  .meta({ description: 'Class RemoteImageResult.' })
  .meta({ ref: 'RemoteImageResult' })

export type RemoteImageResult = z.infer<typeof RemoteImageResultSchema>

export const RemoteLyricInfoDtoSchema = z
  .strictObject({
    Id: z.string().meta({ description: 'Gets or sets the id for the lyric.' }),
    ProviderName: z.string().meta({ description: 'Gets the provider name.' }),
    Lyrics: LyricDtoSchema.meta({ description: 'Gets the lyrics.' }),
  })
  .meta({ description: 'The remote lyric info dto.' })
  .meta({ ref: 'RemoteLyricInfoDto' })

export type RemoteLyricInfoDto = z.infer<typeof RemoteLyricInfoDtoSchema>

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
  Artists?: RemoteSearchResultType[]
}

export const RemoteSearchResultSchema: z.ZodType<RemoteSearchResultType> = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    ProviderIds: z
      .record(z.string(), z.string())
      .meta({ description: 'Gets or sets the provider ids.' })
      .exactOptional(),
    ProductionYear: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the year.' })
      .exactOptional(),
    IndexNumber: z.int32().nullable().exactOptional(),
    IndexNumberEnd: z.int32().nullable().exactOptional(),
    ParentIndexNumber: z.int32().nullable().exactOptional(),
    PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    ImageUrl: z.string().nullable().exactOptional(),
    SearchProviderName: z.string().nullable().exactOptional(),
    Overview: z.string().nullable().exactOptional(),
    AlbumArtist: z
      .lazy(() => RemoteSearchResultSchema)
      .nullable()
      .exactOptional(),
    Artists: z.array(z.lazy(() => RemoteSearchResultSchema)).exactOptional(),
  })
  .meta({ ref: 'RemoteSearchResult' })

export type RemoteSearchResult = z.infer<typeof RemoteSearchResultSchema>

export const RemoteSubtitleInfoSchema = z
  .strictObject({
    ThreeLetterISOLanguageName: z.string().nullable().exactOptional(),
    Id: z.string().nullable().exactOptional(),
    ProviderName: z.string().nullable().exactOptional(),
    Name: z.string().nullable().exactOptional(),
    Format: z.string().nullable().exactOptional(),
    Author: z.string().nullable().exactOptional(),
    Comment: z.string().nullable().exactOptional(),
    DateCreated: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    CommunityRating: z.float32().nullable().exactOptional(),
    FrameRate: z.float32().nullable().exactOptional(),
    DownloadCount: z.int32().nullable().exactOptional(),
    IsHashMatch: z.boolean().nullable().exactOptional(),
    AiTranslated: z.boolean().nullable().exactOptional(),
    MachineTranslated: z.boolean().nullable().exactOptional(),
    Forced: z.boolean().nullable().exactOptional(),
    HearingImpaired: z.boolean().nullable().exactOptional(),
  })
  .meta({ ref: 'RemoteSubtitleInfo' })

export type RemoteSubtitleInfo = z.infer<typeof RemoteSubtitleInfoSchema>

export const RemoveFromPlaylistRequestDtoSchema = z
  .strictObject({
    PlaylistItemIds: z
      .array(z.uuid())
      .meta({
        description:
          'Gets or sets the playlist identifiers of the items. Ignored when clearing the playlist.',
      })
      .exactOptional(),
    ClearPlaylist: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the entire playlist should be cleared.',
      })
      .exactOptional(),
    ClearPlayingItem: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the playing item should be removed as well. Used only when clearing the playlist.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Class RemoveFromPlaylistRequestDto.' })
  .meta({ ref: 'RemoveFromPlaylistRequestDto' })

export type RemoveFromPlaylistRequestDto = z.infer<typeof RemoveFromPlaylistRequestDtoSchema>

export const RepositoryInfoSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Url: z.string().nullable().meta({ description: 'Gets or sets the URL.' }).exactOptional(),
    Enabled: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether the repository is enabled.' })
      .exactOptional(),
  })
  .meta({ description: 'Class RepositoryInfo.' })
  .meta({ ref: 'RepositoryInfo' })

export type RepositoryInfo = z.infer<typeof RepositoryInfoSchema>

export const SearchHintSchema = z
  .strictObject({
    ItemId: z
      .uuid()
      .meta({ description: 'Gets or sets the item id.', deprecated: true })
      .exactOptional(),
    Id: z.uuid().meta({ description: 'Gets or sets the item id.' }).exactOptional(),
    Name: z.string().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    MatchedTerm: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the matched term.' })
      .exactOptional(),
    IndexNumber: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the index number.' })
      .exactOptional(),
    ProductionYear: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the production year.' })
      .exactOptional(),
    ParentIndexNumber: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the parent index number.' })
      .exactOptional(),
    PrimaryImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the image tag.' })
      .exactOptional(),
    ThumbImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the thumb image tag.' })
      .exactOptional(),
    ThumbImageItemId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the thumb image item identifier.' })
      .exactOptional(),
    BackdropImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the backdrop image tag.' })
      .exactOptional(),
    BackdropImageItemId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the backdrop image item identifier.' })
      .exactOptional(),
    Type: BaseItemKindSchema.meta({ description: 'The base item kind.' }).exactOptional(),
    IsFolder: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is folder.' })
      .exactOptional(),
    RunTimeTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the run time ticks.' })
      .exactOptional(),
    MediaType: MediaTypeSchema.default('Unknown')
      .meta({ description: 'Media types.' })
      .exactOptional(),
    StartDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the start date.' })
      .exactOptional(),
    EndDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the end date.' })
      .exactOptional(),
    Series: z.string().nullable().meta({ description: 'Gets or sets the series.' }).exactOptional(),
    Status: z.string().nullable().meta({ description: 'Gets or sets the status.' }).exactOptional(),
    Album: z.string().nullable().meta({ description: 'Gets or sets the album.' }).exactOptional(),
    AlbumId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the album id.' })
      .exactOptional(),
    AlbumArtist: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the album artist.' })
      .exactOptional(),
    Artists: z.array(z.string()).meta({ description: 'Gets or sets the artists.' }).exactOptional(),
    SongCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the song count.' })
      .exactOptional(),
    EpisodeCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the episode count.' })
      .exactOptional(),
    ChannelId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the channel identifier.' })
      .exactOptional(),
    ChannelName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the channel.' })
      .exactOptional(),
    PrimaryImageAspectRatio: z
      .number()
      .nullable()
      .meta({ description: 'Gets or sets the primary image aspect ratio.' })
      .exactOptional(),
  })
  .meta({ description: 'Class SearchHintResult.' })
  .meta({ ref: 'SearchHint' })

export type SearchHint = z.infer<typeof SearchHintSchema>

export const SearchHintResultSchema = z
  .strictObject({
    SearchHints: z
      .array(SearchHintSchema)
      .meta({ description: 'Gets the search hints.' })
      .exactOptional(),
    TotalRecordCount: z
      .int32()
      .meta({ description: 'Gets the total record count.' })
      .exactOptional(),
  })
  .meta({ description: 'Class SearchHintResult.' })
  .meta({ ref: 'SearchHintResult' })

export type SearchHintResult = z.infer<typeof SearchHintResultSchema>

export const SeekRequestDtoSchema = z
  .strictObject({
    PositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the position ticks.' })
      .exactOptional(),
  })
  .meta({ description: 'Class SeekRequestDto.' })
  .meta({ ref: 'SeekRequestDto' })

export type SeekRequestDto = z.infer<typeof SeekRequestDtoSchema>

export const SeriesInfoSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    OriginalTitle: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the original title.' })
      .exactOptional(),
    Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
    MetadataLanguage: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata language.' })
      .exactOptional(),
    MetadataCountryCode: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata country code.' })
      .exactOptional(),
    ProviderIds: z
      .record(z.string(), z.string().nullable())
      .nullable()
      .meta({ description: 'Gets or sets the provider ids.' })
      .exactOptional(),
    Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
    IndexNumber: z.int32().nullable().exactOptional(),
    ParentIndexNumber: z.int32().nullable().exactOptional(),
    PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    IsAutomated: z.boolean().exactOptional(),
  })
  .meta({ description: 'The lookup info for series.' })
  .meta({ ref: 'SeriesInfo' })

export type SeriesInfo = z.infer<typeof SeriesInfoSchema>

export const SeriesInfoRemoteSearchQuerySchema = z
  .strictObject({
    SearchInfo: SeriesInfoSchema.nullable()
      .meta({ description: 'The lookup info for series.' })
      .exactOptional(),
    ItemId: z.uuid().exactOptional(),
    SearchProviderName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the provider name to search within if set.' })
      .exactOptional(),
    IncludeDisabledProviders: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SeriesInfoRemoteSearchQuery' })

export type SeriesInfoRemoteSearchQuery = z.infer<typeof SeriesInfoRemoteSearchQuerySchema>

export const SeriesStatusSchema = z
  .enum(['Continuing', 'Ended', 'Unreleased'])
  .meta({ description: 'The status of a series.' })
  .meta({ ref: 'SeriesStatus' })

export type SeriesStatus = z.infer<typeof SeriesStatusSchema>

export const SeriesTimerInfoDtoSchema = z
  .strictObject({
    Id: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the Id of the recording.' })
      .exactOptional(),
    Type: z.string().nullable().exactOptional(),
    ServerId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the server identifier.' })
      .exactOptional(),
    ExternalId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the external identifier.' })
      .exactOptional(),
    ChannelId: z
      .uuid()
      .meta({ description: 'Gets or sets the channel id of the recording.' })
      .exactOptional(),
    ExternalChannelId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the external channel identifier.' })
      .exactOptional(),
    ChannelName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the channel name of the recording.' })
      .exactOptional(),
    ChannelPrimaryImageTag: z.string().nullable().exactOptional(),
    ProgramId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the program identifier.' })
      .exactOptional(),
    ExternalProgramId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the external program identifier.' })
      .exactOptional(),
    Name: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the recording.' })
      .exactOptional(),
    Overview: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the description of the recording.' })
      .exactOptional(),
    StartDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the start date of the recording, in UTC.' })
      .exactOptional(),
    EndDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the end date of the recording, in UTC.' })
      .exactOptional(),
    ServiceName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the service.' })
      .exactOptional(),
    Priority: z.int32().meta({ description: 'Gets or sets the priority.' }).exactOptional(),
    PrePaddingSeconds: z
      .int32()
      .meta({ description: 'Gets or sets the pre padding seconds.' })
      .exactOptional(),
    PostPaddingSeconds: z
      .int32()
      .meta({ description: 'Gets or sets the post padding seconds.' })
      .exactOptional(),
    IsPrePaddingRequired: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether this instance is pre padding required.',
      })
      .exactOptional(),
    ParentBackdropItemId: z
      .string()
      .nullable()
      .meta({
        description:
          'Gets or sets the Id of the Parent that has a backdrop if the item does not have one.',
      })
      .exactOptional(),
    ParentBackdropImageTags: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the parent backdrop image tags.' })
      .exactOptional(),
    IsPostPaddingRequired: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether this instance is post padding required.',
      })
      .exactOptional(),
    KeepUntil: KeepUntilSchema.exactOptional(),
    RecordAnyTime: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [record any time].' })
      .exactOptional(),
    SkipEpisodesInLibrary: z.boolean().exactOptional(),
    RecordAnyChannel: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [record any channel].' })
      .exactOptional(),
    KeepUpTo: z.int32().exactOptional(),
    RecordNewOnly: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [record new only].' })
      .exactOptional(),
    Days: z
      .array(DayOfWeekSchema)
      .nullable()
      .meta({ description: 'Gets or sets the days.' })
      .exactOptional(),
    DayPattern: DayPatternSchema.nullable()
      .meta({ description: 'Gets or sets the day pattern.' })
      .exactOptional(),
    ImageTags: z
      .record(z.string(), z.string().nullable())
      .nullable()
      .meta({ description: 'Gets or sets the image tags.' })
      .exactOptional(),
    ParentThumbItemId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the parent thumb item id.' })
      .exactOptional(),
    ParentThumbImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the parent thumb image tag.' })
      .exactOptional(),
    ParentPrimaryImageItemId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the parent primary image item identifier.' })
      .exactOptional(),
    ParentPrimaryImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the parent primary image tag.' })
      .exactOptional(),
  })
  .meta({ description: 'Class SeriesTimerInfoDto.' })
  .meta({ ref: 'SeriesTimerInfoDto' })

export type SeriesTimerInfoDto = z.infer<typeof SeriesTimerInfoDtoSchema>

export const SeriesTimerInfoDtoQueryResultSchema = z
  .strictObject({
    Items: z
      .array(SeriesTimerInfoDtoSchema)
      .meta({ description: 'Gets or sets the items.' })
      .exactOptional(),
    TotalRecordCount: z
      .int32()
      .meta({ description: 'Gets or sets the total number of records available.' })
      .exactOptional(),
    StartIndex: z
      .int32()
      .meta({ description: 'Gets or sets the index of the first record in Items.' })
      .exactOptional(),
  })
  .meta({ description: 'Query result container.' })
  .meta({ ref: 'SeriesTimerInfoDtoQueryResult' })

export type SeriesTimerInfoDtoQueryResult = z.infer<typeof SeriesTimerInfoDtoQueryResultSchema>

export const TrickplayScanBehaviorSchema = z
  .enum(['Blocking', 'NonBlocking'])
  .meta({ description: 'Enum TrickplayScanBehavior.' })
  .meta({ ref: 'TrickplayScanBehavior' })

export type TrickplayScanBehavior = z.infer<typeof TrickplayScanBehaviorSchema>

export const TrickplayOptionsSchema = z
  .strictObject({
    EnableHwAcceleration: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether or not to use HW acceleration.',
      })
      .exactOptional(),
    EnableHwEncoding: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether or not to use HW accelerated MJPEG encoding.',
      })
      .exactOptional(),
    EnableKeyFrameOnlyExtraction: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether to only extract key frames.\nSignificantly faster, but is not compatible with all decoders and/or video files.',
      })
      .exactOptional(),
    ScanBehavior: TrickplayScanBehaviorSchema.meta({
      description: 'Gets or sets the behavior used by trickplay provider on library scan/update.',
    }).exactOptional(),
    ProcessPriority: ProcessPriorityClassSchema.meta({
      description: 'Gets or sets the process priority for the ffmpeg process.',
    }).exactOptional(),
    Interval: z
      .int32()
      .meta({ description: 'Gets or sets the interval, in ms, between each new trickplay image.' })
      .exactOptional(),
    WidthResolutions: z
      .array(z.int32())
      .meta({
        description:
          'Gets or sets the target width resolutions, in px, to generates preview images for.',
      })
      .exactOptional(),
    TileWidth: z
      .int32()
      .meta({ description: 'Gets or sets number of tile images to allow in X dimension.' })
      .exactOptional(),
    TileHeight: z
      .int32()
      .meta({ description: 'Gets or sets number of tile images to allow in Y dimension.' })
      .exactOptional(),
    Qscale: z
      .int32()
      .meta({ description: 'Gets or sets the ffmpeg output quality level.' })
      .exactOptional(),
    JpegQuality: z
      .int32()
      .meta({ description: 'Gets or sets the jpeg quality to use for image tiles.' })
      .exactOptional(),
    ProcessThreads: z
      .int32()
      .meta({ description: 'Gets or sets the number of threads to be used by ffmpeg.' })
      .exactOptional(),
  })
  .meta({ description: 'Class TrickplayOptions.' })
  .meta({ ref: 'TrickplayOptions' })

export type TrickplayOptions = z.infer<typeof TrickplayOptionsSchema>

export const ServerConfigurationSchema = z
  .strictObject({
    LogFileRetentionDays: z
      .int32()
      .meta({ description: 'Gets or sets the number of days we should retain log files.' })
      .exactOptional(),
    IsStartupWizardCompleted: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is first run.' })
      .exactOptional(),
    CachePath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the cache path.' })
      .exactOptional(),
    PreviousVersion: z
      .string()
      .nullable()
      .meta({
        description: 'Gets or sets the last known version that was ran using the configuration.',
      })
      .exactOptional(),
    PreviousVersionStr: z
      .string()
      .nullable()
      .meta({
        description:
          "Gets or sets the stringified PreviousVersion to be stored/loaded,\nbecause System.Version itself isn't xml-serializable.",
      })
      .exactOptional(),
    EnableMetrics: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether to enable prometheus metrics exporting.',
      })
      .exactOptional(),
    EnableNormalizedItemByNameIds: z.boolean().exactOptional(),
    IsPortAuthorized: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether this instance is port authorized.',
      })
      .exactOptional(),
    QuickConnectAvailable: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether quick connect is available for use on this server.',
      })
      .exactOptional(),
    EnableCaseSensitiveItemIds: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether [enable case-sensitive item ids].',
      })
      .exactOptional(),
    DisableLiveTvChannelUserDataName: z.boolean().exactOptional(),
    MetadataPath: z
      .string()
      .meta({ description: 'Gets or sets the metadata path.' })
      .exactOptional(),
    PreferredMetadataLanguage: z
      .string()
      .meta({ description: 'Gets or sets the preferred metadata language.' })
      .exactOptional(),
    MetadataCountryCode: z
      .string()
      .meta({ description: 'Gets or sets the metadata country code.' })
      .exactOptional(),
    SortReplaceCharacters: z
      .array(z.string())
      .meta({
        description:
          "Gets or sets characters to be replaced with a ' ' in strings to create a sort name.",
      })
      .exactOptional(),
    SortRemoveCharacters: z
      .array(z.string())
      .meta({
        description: 'Gets or sets characters to be removed from strings to create a sort name.',
      })
      .exactOptional(),
    SortRemoveWords: z
      .array(z.string())
      .meta({ description: 'Gets or sets words to be removed from strings to create a sort name.' })
      .exactOptional(),
    MinResumePct: z
      .int32()
      .meta({
        description:
          'Gets or sets the minimum percentage of an item that must be played in order for playstate to be updated.',
      })
      .exactOptional(),
    MaxResumePct: z
      .int32()
      .meta({
        description:
          'Gets or sets the maximum percentage of an item that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
      })
      .exactOptional(),
    MinResumeDurationSeconds: z
      .int32()
      .meta({
        description:
          'Gets or sets the minimum duration that an item must have in order to be eligible for playstate updates..',
      })
      .exactOptional(),
    MinAudiobookResume: z
      .int32()
      .meta({
        description:
          'Gets or sets the minimum minutes of a book that must be played in order for playstate to be updated.',
      })
      .exactOptional(),
    MaxAudiobookResume: z
      .int32()
      .meta({
        description:
          'Gets or sets the remaining minutes of a book that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
      })
      .exactOptional(),
    InactiveSessionThreshold: z
      .int32()
      .meta({
        description:
          'Gets or sets the threshold in minutes after a inactive session gets closed automatically.\nIf set to 0 the check for inactive sessions gets disabled.',
      })
      .exactOptional(),
    LibraryMonitorDelay: z
      .int32()
      .meta({
        description:
          'Gets or sets the delay in seconds that we will wait after a file system change to try and discover what has been added/removed\nSome delay is necessary with some items because their creation is not atomic.  It involves the creation of several\ndifferent directories and files.',
      })
      .exactOptional(),
    LibraryUpdateDuration: z
      .int32()
      .meta({
        description:
          'Gets or sets the duration in seconds that we will wait after a library updated event before executing the library changed notification.',
      })
      .exactOptional(),
    CacheSize: z
      .int32()
      .meta({ description: 'Gets or sets the maximum amount of items to cache.' })
      .exactOptional(),
    ImageSavingConvention: ImageSavingConventionSchema.meta({
      description: 'Gets or sets the image saving convention.',
    }).exactOptional(),
    MetadataOptions: z.array(MetadataOptionsSchema).exactOptional(),
    SkipDeserializationForBasicTypes: z.boolean().exactOptional(),
    ServerName: z.string().exactOptional(),
    UICulture: z.string().exactOptional(),
    SaveMetadataHidden: z.boolean().exactOptional(),
    ContentTypes: z.array(NameValuePairSchema).exactOptional(),
    RemoteClientBitrateLimit: z.int32().exactOptional(),
    EnableFolderView: z.boolean().exactOptional(),
    EnableGroupingMoviesIntoCollections: z.boolean().exactOptional(),
    EnableGroupingShowsIntoCollections: z.boolean().exactOptional(),
    DisplaySpecialsWithinSeasons: z.boolean().exactOptional(),
    CodecsUsed: z.array(z.string()).exactOptional(),
    PluginRepositories: z.array(RepositoryInfoSchema).exactOptional(),
    EnableExternalContentInSuggestions: z.boolean().exactOptional(),
    ImageExtractionTimeoutMs: z.int32().exactOptional(),
    PathSubstitutions: z.array(PathSubstitutionSchema).exactOptional(),
    EnableSlowResponseWarning: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether slow server responses should be logged as a warning.',
      })
      .exactOptional(),
    SlowResponseThresholdMs: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the threshold for the slow response time warning in ms.' })
      .exactOptional(),
    CorsHosts: z
      .array(z.string())
      .meta({ description: 'Gets or sets the cors hosts.' })
      .exactOptional(),
    ActivityLogRetentionDays: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the number of days we should retain activity logs.' })
      .exactOptional(),
    LibraryScanFanoutConcurrency: z
      .int32()
      .meta({ description: 'Gets or sets the how the library scan fans out.' })
      .exactOptional(),
    LibraryMetadataRefreshConcurrency: z
      .int32()
      .meta({ description: 'Gets or sets the how many metadata refreshes can run concurrently.' })
      .exactOptional(),
    AllowClientLogUpload: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether clients should be allowed to upload logs.',
      })
      .exactOptional(),
    DummyChapterDuration: z
      .int32()
      .meta({
        description:
          'Gets or sets the dummy chapter duration in seconds, use 0 (zero) or less to disable generation altogether.',
      })
      .exactOptional(),
    ChapterImageResolution: ImageResolutionSchema.meta({
      description: 'Gets or sets the chapter image resolution.',
    }).exactOptional(),
    ParallelImageEncodingLimit: z
      .int32()
      .meta({ description: 'Gets or sets the limit for parallel image encoding.' })
      .exactOptional(),
    CastReceiverApplications: z
      .array(CastReceiverApplicationSchema)
      .meta({ description: 'Gets or sets the list of cast receiver applications.' })
      .exactOptional(),
    TrickplayOptions: TrickplayOptionsSchema.meta({
      description: 'Gets or sets the trickplay options.',
    }).exactOptional(),
    EnableLegacyAuthorization: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether old authorization methods are allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the server configuration.' })
  .meta({ ref: 'ServerConfiguration' })

export type ServerConfiguration = z.infer<typeof ServerConfigurationSchema>

export const ServerDiscoveryInfoSchema = z
  .strictObject({
    Address: z.string().meta({ description: 'Gets the address.' }).exactOptional(),
    Id: z.string().meta({ description: 'Gets the server identifier.' }).exactOptional(),
    Name: z.string().meta({ description: 'Gets the name.' }).exactOptional(),
    EndpointAddress: z
      .string()
      .nullable()
      .meta({ description: 'Gets the endpoint address.' })
      .exactOptional(),
  })
  .meta({ description: 'The server discovery info model.' })
  .meta({ ref: 'ServerDiscoveryInfo' })

export type ServerDiscoveryInfo = z.infer<typeof ServerDiscoveryInfoSchema>

export const SetChannelMappingDtoSchema = z
  .strictObject({
    ProviderId: z.string().min(1).meta({ description: 'Gets or sets the provider id.' }),
    TunerChannelId: z.string().min(1).meta({ description: 'Gets or sets the tuner channel id.' }),
    ProviderChannelId: z
      .string()
      .min(1)
      .meta({ description: 'Gets or sets the provider channel id.' }),
  })
  .meta({ description: 'Set channel mapping dto.' })
  .meta({ ref: 'SetChannelMappingDto' })

export type SetChannelMappingDto = z.infer<typeof SetChannelMappingDtoSchema>

export const SetPlaylistItemRequestDtoSchema = z
  .strictObject({
    PlaylistItemId: z
      .uuid()
      .meta({ description: 'Gets or sets the playlist identifier of the playing item.' })
      .exactOptional(),
  })
  .meta({ description: 'Class SetPlaylistItemRequestDto.' })
  .meta({ ref: 'SetPlaylistItemRequestDto' })

export type SetPlaylistItemRequestDto = z.infer<typeof SetPlaylistItemRequestDtoSchema>

export const SetRepeatModeRequestDtoSchema = z
  .strictObject({
    Mode: GroupRepeatModeSchema.meta({ description: 'Enum GroupRepeatMode.' }).exactOptional(),
  })
  .meta({ description: 'Class SetRepeatModeRequestDto.' })
  .meta({ ref: 'SetRepeatModeRequestDto' })

export type SetRepeatModeRequestDto = z.infer<typeof SetRepeatModeRequestDtoSchema>

export const SetShuffleModeRequestDtoSchema = z
  .strictObject({
    Mode: GroupShuffleModeSchema.meta({ description: 'Enum GroupShuffleMode.' }).exactOptional(),
  })
  .meta({ description: 'Class SetShuffleModeRequestDto.' })
  .meta({ ref: 'SetShuffleModeRequestDto' })

export type SetShuffleModeRequestDto = z.infer<typeof SetShuffleModeRequestDtoSchema>

export const SpecialViewOptionDtoSchema = z
  .strictObject({
    Name: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets view option name.' })
      .exactOptional(),
    Id: z.string().nullable().meta({ description: 'Gets or sets view option id.' }).exactOptional(),
  })
  .meta({ description: 'Special view option dto.' })
  .meta({ ref: 'SpecialViewOptionDto' })

export type SpecialViewOptionDto = z.infer<typeof SpecialViewOptionDtoSchema>

export const StartupConfigurationDtoSchema = z
  .strictObject({
    ServerName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the server name.' })
      .exactOptional(),
    UICulture: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets UI language culture.' })
      .exactOptional(),
    MetadataCountryCode: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata country code.' })
      .exactOptional(),
    PreferredMetadataLanguage: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the preferred language for the metadata.' })
      .exactOptional(),
  })
  .meta({ description: 'The startup configuration DTO.' })
  .meta({ ref: 'StartupConfigurationDto' })

export type StartupConfigurationDto = z.infer<typeof StartupConfigurationDtoSchema>

export const StartupRemoteAccessDtoSchema = z
  .strictObject({
    EnableRemoteAccess: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether enable remote access.' }),
  })
  .meta({ description: 'Startup remote access dto.' })
  .meta({ ref: 'StartupRemoteAccessDto' })

export type StartupRemoteAccessDto = z.infer<typeof StartupRemoteAccessDtoSchema>

export const StartupUserDtoSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the username.' }).exactOptional(),
    Password: z
      .string()
      .nullable()
      .meta({ description: "Gets or sets the user's password." })
      .exactOptional(),
  })
  .meta({ description: 'The startup user DTO.' })
  .meta({ ref: 'StartupUserDto' })

export type StartupUserDto = z.infer<typeof StartupUserDtoSchema>

export const SystemInfoSchema = z
  .strictObject({
    LocalAddress: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the local address.' })
      .exactOptional(),
    ServerName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the server.' })
      .exactOptional(),
    Version: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the server version.' })
      .exactOptional(),
    ProductName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the product name. This is the AssemblyProduct name.' })
      .exactOptional(),
    OperatingSystem: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the operating system.', deprecated: true })
      .exactOptional(),
    Id: z.string().nullable().meta({ description: 'Gets or sets the id.' }).exactOptional(),
    StartupWizardCompleted: z
      .boolean()
      .nullable()
      .meta({
        description: 'Gets or sets a value indicating whether the startup wizard is completed.',
      })
      .exactOptional(),
    OperatingSystemDisplayName: z
      .string()
      .nullable()
      .meta({
        description: 'Gets or sets the display name of the operating system.',
        deprecated: true,
      })
      .exactOptional(),
    PackageName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the package name.' })
      .exactOptional(),
    HasPendingRestart: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether this instance has pending restart.',
      })
      .exactOptional(),
    IsShuttingDown: z.boolean().exactOptional(),
    SupportsLibraryMonitor: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [supports library monitor].' })
      .exactOptional(),
    WebSocketPortNumber: z
      .int32()
      .meta({ description: 'Gets or sets the web socket port number.' })
      .exactOptional(),
    CompletedInstallations: z
      .array(InstallationInfoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the completed installations.' })
      .exactOptional(),
    CanSelfRestart: z
      .boolean()
      .default(true)
      .meta({
        description: 'Gets or sets a value indicating whether this instance can self restart.',
        deprecated: true,
      })
      .exactOptional(),
    CanLaunchWebBrowser: z.boolean().default(false).meta({ deprecated: true }).exactOptional(),
    ProgramDataPath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the program data path.', deprecated: true })
      .exactOptional(),
    WebPath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the web UI resources path.', deprecated: true })
      .exactOptional(),
    ItemsByNamePath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the items by name path.', deprecated: true })
      .exactOptional(),
    CachePath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the cache path.', deprecated: true })
      .exactOptional(),
    LogPath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the log path.', deprecated: true })
      .exactOptional(),
    InternalMetadataPath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the internal metadata path.', deprecated: true })
      .exactOptional(),
    TranscodingTempPath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the transcode path.', deprecated: true })
      .exactOptional(),
    CastReceiverApplications: z
      .array(CastReceiverApplicationSchema)
      .nullable()
      .meta({ description: 'Gets or sets the list of cast receiver applications.' })
      .exactOptional(),
    HasUpdateAvailable: z
      .boolean()
      .default(false)
      .meta({
        description: 'Gets or sets a value indicating whether this instance has update available.',
        deprecated: true,
      })
      .exactOptional(),
    EncoderLocation: z
      .string()
      .nullable()
      .default('System')
      .meta({ deprecated: true })
      .exactOptional(),
    SystemArchitecture: z
      .string()
      .nullable()
      .default('X64')
      .meta({ deprecated: true })
      .exactOptional(),
  })
  .meta({ description: 'Class SystemInfo.' })
  .meta({ ref: 'SystemInfo' })

export type SystemInfo = z.infer<typeof SystemInfoSchema>

export const SystemStorageDtoSchema = z
  .strictObject({
    ProgramDataFolder: FolderStorageDtoSchema.meta({
      description: 'Gets or sets the Storage information of the program data folder.',
    }),
    WebFolder: FolderStorageDtoSchema.meta({
      description: 'Gets or sets the Storage information of the web UI resources folder.',
    }),
    ImageCacheFolder: FolderStorageDtoSchema.meta({
      description: 'Gets or sets the Storage information of the folder where images are cached.',
    }),
    CacheFolder: FolderStorageDtoSchema.meta({
      description: 'Gets or sets the Storage information of the cache folder.',
    }),
    LogFolder: FolderStorageDtoSchema.meta({
      description:
        'Gets or sets the Storage information of the folder where logfiles are saved to.',
    }),
    InternalMetadataFolder: FolderStorageDtoSchema.meta({
      description: 'Gets or sets the Storage information of the folder where metadata is stored.',
    }),
    TranscodingTempFolder: FolderStorageDtoSchema.meta({
      description: 'Gets or sets the Storage information of the transcoding cache.',
    }),
    Libraries: z
      .array(LibraryStorageDtoSchema)
      .meta({ description: 'Gets or sets the storage informations of all libraries.' }),
  })
  .meta({ description: 'Contains informations about the systems storage.' })
  .meta({ ref: 'SystemStorageDto' })

export type SystemStorageDto = z.infer<typeof SystemStorageDtoSchema>

export const TimerInfoDtoSchema = z
  .strictObject({
    Id: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the Id of the recording.' })
      .exactOptional(),
    Type: z.string().nullable().exactOptional(),
    ServerId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the server identifier.' })
      .exactOptional(),
    ExternalId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the external identifier.' })
      .exactOptional(),
    ChannelId: z
      .uuid()
      .meta({ description: 'Gets or sets the channel id of the recording.' })
      .exactOptional(),
    ExternalChannelId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the external channel identifier.' })
      .exactOptional(),
    ChannelName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the channel name of the recording.' })
      .exactOptional(),
    ChannelPrimaryImageTag: z.string().nullable().exactOptional(),
    ProgramId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the program identifier.' })
      .exactOptional(),
    ExternalProgramId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the external program identifier.' })
      .exactOptional(),
    Name: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the recording.' })
      .exactOptional(),
    Overview: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the description of the recording.' })
      .exactOptional(),
    StartDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the start date of the recording, in UTC.' })
      .exactOptional(),
    EndDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the end date of the recording, in UTC.' })
      .exactOptional(),
    ServiceName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the service.' })
      .exactOptional(),
    Priority: z.int32().meta({ description: 'Gets or sets the priority.' }).exactOptional(),
    PrePaddingSeconds: z
      .int32()
      .meta({ description: 'Gets or sets the pre padding seconds.' })
      .exactOptional(),
    PostPaddingSeconds: z
      .int32()
      .meta({ description: 'Gets or sets the post padding seconds.' })
      .exactOptional(),
    IsPrePaddingRequired: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether this instance is pre padding required.',
      })
      .exactOptional(),
    ParentBackdropItemId: z
      .string()
      .nullable()
      .meta({
        description:
          'Gets or sets the Id of the Parent that has a backdrop if the item does not have one.',
      })
      .exactOptional(),
    ParentBackdropImageTags: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the parent backdrop image tags.' })
      .exactOptional(),
    IsPostPaddingRequired: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether this instance is post padding required.',
      })
      .exactOptional(),
    KeepUntil: KeepUntilSchema.exactOptional(),
    Status: RecordingStatusSchema.meta({ description: 'Gets or sets the status.' }).exactOptional(),
    SeriesTimerId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the series timer identifier.' })
      .exactOptional(),
    ExternalSeriesTimerId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the external series timer identifier.' })
      .exactOptional(),
    RunTimeTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the run time ticks.' })
      .exactOptional(),
    ProgramInfo: BaseItemDtoSchema.nullable()
      .meta({ description: 'Gets or sets the program information.' })
      .exactOptional(),
  })
  .meta({ ref: 'TimerInfoDto' })

export type TimerInfoDto = z.infer<typeof TimerInfoDtoSchema>

export const TimerInfoDtoQueryResultSchema = z
  .strictObject({
    Items: z
      .array(TimerInfoDtoSchema)
      .meta({ description: 'Gets or sets the items.' })
      .exactOptional(),
    TotalRecordCount: z
      .int32()
      .meta({ description: 'Gets or sets the total number of records available.' })
      .exactOptional(),
    StartIndex: z
      .int32()
      .meta({ description: 'Gets or sets the index of the first record in Items.' })
      .exactOptional(),
  })
  .meta({ description: 'Query result container.' })
  .meta({ ref: 'TimerInfoDtoQueryResult' })

export type TimerInfoDtoQueryResult = z.infer<typeof TimerInfoDtoQueryResultSchema>

export const TrailerInfoSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    OriginalTitle: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the original title.' })
      .exactOptional(),
    Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
    MetadataLanguage: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata language.' })
      .exactOptional(),
    MetadataCountryCode: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata country code.' })
      .exactOptional(),
    ProviderIds: z
      .record(z.string(), z.string().nullable())
      .nullable()
      .meta({ description: 'Gets or sets the provider ids.' })
      .exactOptional(),
    Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
    IndexNumber: z.int32().nullable().exactOptional(),
    ParentIndexNumber: z.int32().nullable().exactOptional(),
    PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    IsAutomated: z.boolean().exactOptional(),
  })
  .meta({ description: 'The lookup info for trailers.' })
  .meta({ ref: 'TrailerInfo' })

export type TrailerInfo = z.infer<typeof TrailerInfoSchema>

export const TrailerInfoRemoteSearchQuerySchema = z
  .strictObject({
    SearchInfo: TrailerInfoSchema.nullable()
      .meta({ description: 'The lookup info for trailers.' })
      .exactOptional(),
    ItemId: z.uuid().exactOptional(),
    SearchProviderName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the provider name to search within if set.' })
      .exactOptional(),
    IncludeDisabledProviders: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether disabled providers should be included.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'TrailerInfoRemoteSearchQuery' })

export type TrailerInfoRemoteSearchQuery = z.infer<typeof TrailerInfoRemoteSearchQuerySchema>

export const UpdateLibraryOptionsDtoSchema = z
  .strictObject({
    Id: z.uuid().meta({ description: 'Gets or sets the library item id.' }).exactOptional(),
    LibraryOptions: LibraryOptionsSchema.nullable()
      .meta({ description: 'Gets or sets library options.' })
      .exactOptional(),
  })
  .meta({ description: 'Update library options dto.' })
  .meta({ ref: 'UpdateLibraryOptionsDto' })

export type UpdateLibraryOptionsDto = z.infer<typeof UpdateLibraryOptionsDtoSchema>

export const UpdateMediaPathRequestDtoSchema = z
  .strictObject({
    Name: z.string().min(1).meta({ description: 'Gets or sets the library name.' }),
    PathInfo: MediaPathInfoSchema.meta({
      description: 'Gets or sets library folder path information.',
    }),
  })
  .meta({ description: 'Update library options dto.' })
  .meta({ ref: 'UpdateMediaPathRequestDto' })

export type UpdateMediaPathRequestDto = z.infer<typeof UpdateMediaPathRequestDtoSchema>

export const UpdatePlaylistDtoSchema = z
  .strictObject({
    Name: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the new playlist.' })
      .exactOptional(),
    Ids: z
      .array(z.uuid())
      .nullable()
      .meta({ description: 'Gets or sets item ids of the playlist.' })
      .exactOptional(),
    Users: z
      .array(PlaylistUserPermissionsSchema)
      .nullable()
      .meta({ description: 'Gets or sets the playlist users.' })
      .exactOptional(),
    IsPublic: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether the playlist is public.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Update existing playlist dto. Fields set to `null` will not be updated and keep their current values.',
  })
  .meta({ ref: 'UpdatePlaylistDto' })

export type UpdatePlaylistDto = z.infer<typeof UpdatePlaylistDtoSchema>

export const UpdatePlaylistUserDtoSchema = z
  .strictObject({
    CanEdit: z
      .boolean()
      .nullable()
      .meta({
        description: 'Gets or sets a value indicating whether the user can edit the playlist.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Update existing playlist user dto. Fields set to `null` will not be updated and keep their current values.',
  })
  .meta({ ref: 'UpdatePlaylistUserDto' })

export type UpdatePlaylistUserDto = z.infer<typeof UpdatePlaylistUserDtoSchema>

export const UpdateUserItemDataDtoSchema = z
  .strictObject({
    Rating: z.number().nullable().meta({ description: 'Gets or sets the rating.' }).exactOptional(),
    PlayedPercentage: z
      .number()
      .nullable()
      .meta({ description: 'Gets or sets the played percentage.' })
      .exactOptional(),
    UnplayedItemCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the unplayed item count.' })
      .exactOptional(),
    PlaybackPositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the playback position ticks.' })
      .exactOptional(),
    PlayCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the play count.' })
      .exactOptional(),
    IsFavorite: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is favorite.' })
      .exactOptional(),
    Likes: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UpdateUserItemDataDto is likes.',
      })
      .exactOptional(),
    LastPlayedDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the last played date.' })
      .exactOptional(),
    Played: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is played.',
      })
      .exactOptional(),
    Key: z.string().nullable().meta({ description: 'Gets or sets the key.' }).exactOptional(),
    ItemId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the item identifier.' })
      .exactOptional(),
  })
  .meta({ description: 'This is used by the api to get information about a item user data.' })
  .meta({ ref: 'UpdateUserItemDataDto' })

export type UpdateUserItemDataDto = z.infer<typeof UpdateUserItemDataDtoSchema>

export const UpdateUserPasswordSchema = z
  .strictObject({
    CurrentPassword: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the current sha1-hashed password.' })
      .exactOptional(),
    CurrentPw: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the current plain text password.' })
      .exactOptional(),
    NewPw: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the new plain text password.' })
      .exactOptional(),
    ResetPassword: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether to reset the password.' })
      .exactOptional(),
  })
  .meta({ description: 'The update user password request body.' })
  .meta({ ref: 'UpdateUserPassword' })

export type UpdateUserPassword = z.infer<typeof UpdateUserPasswordSchema>

export const UploadSubtitleDtoSchema = z
  .strictObject({
    Language: z.string().min(1).meta({ description: 'Gets or sets the subtitle language.' }),
    Format: z.string().min(1).meta({ description: 'Gets or sets the subtitle format.' }),
    IsForced: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether the subtitle is forced.' }),
    IsHearingImpaired: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the subtitle is for hearing impaired.',
      }),
    Data: z.string().min(1).meta({ description: 'Gets or sets the subtitle data.' }),
  })
  .meta({ description: 'Upload subtitles dto.' })
  .meta({ ref: 'UploadSubtitleDto' })

export type UploadSubtitleDto = z.infer<typeof UploadSubtitleDtoSchema>

export const UtcTimeResponseSchema = z
  .strictObject({
    RequestReceptionTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets the UTC time when request has been received.' })
      .exactOptional(),
    ResponseTransmissionTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets the UTC time when response has been sent.' })
      .exactOptional(),
  })
  .meta({ description: 'Class UtcTimeResponse.' })
  .meta({ ref: 'UtcTimeResponse' })

export type UtcTimeResponse = z.infer<typeof UtcTimeResponseSchema>

export const ValidatePathDtoSchema = z
  .strictObject({
    ValidateWritable: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether validate if path is writable.',
      })
      .exactOptional(),
    Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
    IsFile: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets is path file.' })
      .exactOptional(),
  })
  .meta({ description: 'Validate path object.' })
  .meta({ ref: 'ValidatePathDto' })

export type ValidatePathDto = z.infer<typeof ValidatePathDtoSchema>

export const VirtualFolderInfoSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Locations: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the locations.' })
      .exactOptional(),
    CollectionType: CollectionTypeOptionsSchema.nullable()
      .meta({ description: 'Gets or sets the type of the collection.' })
      .exactOptional(),
    LibraryOptions: LibraryOptionsSchema.nullable().exactOptional(),
    ItemId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the item identifier.' })
      .exactOptional(),
    PrimaryImageItemId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the primary image item identifier.' })
      .exactOptional(),
    RefreshProgress: z.number().nullable().exactOptional(),
    RefreshStatus: z.string().nullable().exactOptional(),
  })
  .meta({
    description: "Used to hold information about a user's list of configured virtual folders.",
  })
  .meta({ ref: 'VirtualFolderInfo' })

export type VirtualFolderInfo = z.infer<typeof VirtualFolderInfoSchema>

export const WebSocketMessageSchema = z
  .xor([InboundWebSocketMessageSchema, OutboundWebSocketMessageSchema])
  .meta({ description: 'Represents the possible websocket types' })
  .meta({ ref: 'WebSocketMessage' })

export type WebSocketMessage = z.infer<typeof WebSocketMessageSchema>

export const XbmcMetadataOptionsSchema = z
  .strictObject({
    UserId: z.string().nullable().exactOptional(),
    ReleaseDateFormat: z.string().exactOptional(),
    SaveImagePathsInNfo: z.boolean().exactOptional(),
    EnablePathSubstitution: z.boolean().exactOptional(),
    EnableExtraThumbsDuplication: z.boolean().exactOptional(),
  })
  .meta({ ref: 'XbmcMetadataOptions' })

export type XbmcMetadataOptions = z.infer<typeof XbmcMetadataOptionsSchema>

export const CustomAuthenticationSecurityScheme = {
  type: 'apiKey',
  description: 'API key header parameter',
  name: 'Authorization',
  in: 'header',
}
