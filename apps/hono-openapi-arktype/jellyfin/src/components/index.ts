import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DynamicDayOfWeekSchema = type(
  "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Everyday' | 'Weekday' | 'Weekend'",
)
  .describe('An enum that represents a day of the week, weekdays, weekends, or all days.')
  .configure({ ref: 'DynamicDayOfWeek' })

export type DynamicDayOfWeek = typeof DynamicDayOfWeekSchema.infer

export const AccessScheduleSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets the id of this instance.',
  ),
  'UserId?': type('string.uuid').describe('Gets the id of the associated user.'),
  'DayOfWeek?': DynamicDayOfWeekSchema.describe('Gets or sets the day of week.'),
  'StartHour?': type('number').describe('Gets or sets the start hour.'),
  'EndHour?': type('number').describe('Gets or sets the end hour.'),
  '+': 'reject',
})
  .describe("An entity representing a user's access schedule.")
  .configure({ ref: 'AccessSchedule' })

export type AccessSchedule = typeof AccessScheduleSchema.infer

export const LogLevelSchema = type(
  "'Trace' | 'Debug' | 'Information' | 'Warning' | 'Error' | 'Critical' | 'None'",
).configure({ ref: 'LogLevel' })

export type LogLevel = typeof LogLevelSchema.infer

export const ActivityLogEntrySchema = type({
  'Id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the identifier.'),
  'Name?': type('string').describe('Gets or sets the name.'),
  'Overview?': type('string | null').describe('Gets or sets the overview.'),
  'ShortOverview?': type('string | null').describe('Gets or sets the short overview.'),
  'Type?': type('string').describe('Gets or sets the type.'),
  'ItemId?': type('string | null').describe('Gets or sets the item identifier.'),
  'Date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the date.'),
  'UserId?': type('string.uuid').describe('Gets or sets the user identifier.'),
  'UserPrimaryImageTag?': type('string | null').describe(
    'Gets or sets the user primary image tag.',
  ),
  'Severity?': LogLevelSchema.describe('Gets or sets the log severity.'),
  '+': 'reject',
})
  .describe('An activity log entry.')
  .configure({ ref: 'ActivityLogEntry' })

export type ActivityLogEntry = typeof ActivityLogEntrySchema.infer

export const SessionMessageTypeSchema = type
  .enumerated(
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
  )
  .describe('The different kinds of messages that are used in the WebSocket api.')
  .configure({ ref: 'SessionMessageType' })

export type SessionMessageType = typeof SessionMessageTypeSchema.infer

export const ActivityLogEntryMessageSchema = type({
  'Data?': type(type(ActivityLogEntrySchema).array()).or('null').describe('Gets or sets the data.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Activity log created message.')
  .configure({ ref: 'ActivityLogEntryMessage' })

export type ActivityLogEntryMessage = typeof ActivityLogEntryMessageSchema.infer

export const ActivityLogEntryQueryResultSchema = type({
  'Items?': type(ActivityLogEntrySchema).array().describe('Gets or sets the items.'),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the total number of records available.'),
  'StartIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the index of the first record in Items.',
  ),
  '+': 'reject',
})
  .describe('Query result container.')
  .configure({ ref: 'ActivityLogEntryQueryResult' })

export type ActivityLogEntryQueryResult = typeof ActivityLogEntryQueryResultSchema.infer

export const ActivityLogEntryStartMessageSchema = type({
  'Data?': type('string | null').describe('Gets or sets the data.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe(
    'Activity log entry start message.\nData is the timing data encoded as "$initialDelay,$interval" in ms.',
  )
  .configure({ ref: 'ActivityLogEntryStartMessage' })

export type ActivityLogEntryStartMessage = typeof ActivityLogEntryStartMessageSchema.infer

export const ActivityLogEntryStopMessageSchema = type({
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Activity log entry stop message.')
  .configure({ ref: 'ActivityLogEntryStopMessage' })

export type ActivityLogEntryStopMessage = typeof ActivityLogEntryStopMessageSchema.infer

export const ActivityLogSortBySchema = type(
  "'Name' | 'Overiew' | 'ShortOverview' | 'Type' | 'DateCreated' | 'Username' | 'LogSeverity'",
)
  .describe('Activity log sorting options.')
  .configure({ ref: 'ActivityLogSortBy' })

export type ActivityLogSortBy = typeof ActivityLogSortBySchema.infer

export const MediaPathInfoSchema = type({ 'Path?': 'string', '+': 'reject' }).configure({
  ref: 'MediaPathInfo',
})

export type MediaPathInfo = typeof MediaPathInfoSchema.infer

export const EmbeddedSubtitleOptionsSchema = type(
  "'AllowAll' | 'AllowText' | 'AllowImage' | 'AllowNone'",
)
  .describe('An enum representing the options to disable embedded subs.')
  .configure({ ref: 'EmbeddedSubtitleOptions' })

export type EmbeddedSubtitleOptions = typeof EmbeddedSubtitleOptionsSchema.infer

export const ImageTypeSchema = type(
  "'Primary' | 'Art' | 'Backdrop' | 'Banner' | 'Logo' | 'Thumb' | 'Disc' | 'Box' | 'Screenshot' | 'Menu' | 'Chapter' | 'BoxRear' | 'Profile'",
)
  .describe('Enum ImageType.')
  .configure({ ref: 'ImageType' })

export type ImageType = typeof ImageTypeSchema.infer

export const ImageOptionSchema = type({
  'Type?': ImageTypeSchema.describe('Gets or sets the type.'),
  'Limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the limit.',
  ),
  'MinWidth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the minimum width.',
  ),
  '+': 'reject',
}).configure({ ref: 'ImageOption' })

export type ImageOption = typeof ImageOptionSchema.infer

export const TypeOptionsSchema = type({
  'Type?': 'string | null',
  'MetadataFetchers?': 'string[] | null',
  'MetadataFetcherOrder?': 'string[] | null',
  'ImageFetchers?': 'string[] | null',
  'ImageFetcherOrder?': 'string[] | null',
  'ImageOptions?': type(type(ImageOptionSchema).array()).or('null'),
  'SimilarItemProviders?': 'string[] | null',
  'SimilarItemProviderOrder?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'TypeOptions' })

export type TypeOptions = typeof TypeOptionsSchema.infer

export const LibraryOptionsSchema = type({
  'Enabled?': 'boolean',
  'EnablePhotos?': 'boolean',
  'EnableRealtimeMonitor?': 'boolean',
  'EnableLUFSScan?': 'boolean',
  'EnableChapterImageExtraction?': 'boolean',
  'ExtractChapterImagesDuringLibraryScan?': 'boolean',
  'EnableTrickplayImageExtraction?': 'boolean',
  'ExtractTrickplayImagesDuringLibraryScan?': 'boolean',
  'PathInfos?': type(MediaPathInfoSchema).array(),
  'SaveLocalMetadata?': 'boolean',
  'EnableInternetProviders?': 'boolean',
  'EnableAutomaticSeriesGrouping?': 'boolean',
  'EnableEmbeddedTitles?': 'boolean',
  'EnableEmbeddedExtrasTitles?': 'boolean',
  'EnableEmbeddedEpisodeInfos?': 'boolean',
  'AutomaticRefreshIntervalDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PreferredMetadataLanguage?': type('string | null').describe(
    'Gets or sets the preferred metadata language.',
  ),
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'SeasonZeroDisplayName?': 'string',
  'MetadataSavers?': 'string[] | null',
  'DisabledLocalMetadataReaders?': 'string[]',
  'LocalMetadataReaderOrder?': 'string[] | null',
  'DisabledSubtitleFetchers?': 'string[]',
  'SubtitleFetcherOrder?': 'string[]',
  'DisabledMediaSegmentProviders?': 'string[]',
  'MediaSegmentProviderOrder?': 'string[]',
  'SkipSubtitlesIfEmbeddedSubtitlesPresent?': 'boolean',
  'SkipSubtitlesIfAudioTrackMatches?': 'boolean',
  'SubtitleDownloadLanguages?': 'string[] | null',
  'RequirePerfectSubtitleMatch?': 'boolean',
  'SaveSubtitlesWithMedia?': 'boolean',
  'SaveLyricsWithMedia?': 'boolean',
  'SaveTrickplayWithMedia?': 'boolean',
  'DisabledLyricFetchers?': 'string[]',
  'LyricFetcherOrder?': 'string[]',
  'PreferNonstandardArtistsTag?': 'boolean',
  'UseCustomTagDelimiters?': 'boolean',
  'CustomTagDelimiters?': 'string[]',
  'DelimiterWhitelist?': 'string[]',
  'AutomaticallyAddToCollection?': 'boolean',
  'AllowEmbeddedSubtitles?': EmbeddedSubtitleOptionsSchema.describe(
    'An enum representing the options to disable embedded subs.',
  ),
  'TypeOptions?': type(TypeOptionsSchema).array(),
  '+': 'reject',
}).configure({ ref: 'LibraryOptions' })

export type LibraryOptions = typeof LibraryOptionsSchema.infer

export const AddVirtualFolderDtoSchema = type({
  'LibraryOptions?': type(LibraryOptionsSchema)
    .or('null')
    .describe('Gets or sets library options.'),
  '+': 'reject',
})
  .describe('Add virtual folder dto.')
  .configure({ ref: 'AddVirtualFolderDto' })

export type AddVirtualFolderDto = typeof AddVirtualFolderDtoSchema.infer

export const SongInfoSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'OriginalTitle?': type('string | null').describe('Gets or sets the original title.'),
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'ProviderIds?': type(type({ '[string]': 'string | null' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'IsAutomated?': 'boolean',
  'AlbumArtists?': 'string[] | null',
  'Album?': 'string | null',
  'Artists?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'SongInfo' })

export type SongInfo = typeof SongInfoSchema.infer

export const AlbumInfoSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'OriginalTitle?': type('string | null').describe('Gets or sets the original title.'),
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'ProviderIds?': type(type({ '[string]': 'string | null' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'IsAutomated?': 'boolean',
  'AlbumArtists?': type('string[]').describe('Gets or sets the album artist.'),
  'ArtistProviderIds?': type({ '[string]': 'string' }).describe(
    'Gets or sets the artist provider ids.',
  ),
  'SongInfos?': type(SongInfoSchema).array(),
  '+': 'reject',
}).configure({ ref: 'AlbumInfo' })

export type AlbumInfo = typeof AlbumInfoSchema.infer

export const AlbumInfoRemoteSearchQuerySchema = type({
  'SearchInfo?': type(AlbumInfoSchema).or('null'),
  'ItemId?': 'string.uuid',
  'SearchProviderName?': type('string | null').describe(
    'Gets or sets the provider name to search within if set.',
  ),
  'IncludeDisabledProviders?': type('boolean').describe(
    'Gets or sets a value indicating whether disabled providers should be included.',
  ),
  '+': 'reject',
}).configure({ ref: 'AlbumInfoRemoteSearchQuery' })

export type AlbumInfoRemoteSearchQuery = typeof AlbumInfoRemoteSearchQuerySchema.infer

export const ExtraTypeSchema = type(
  "'Unknown' | 'Clip' | 'Trailer' | 'BehindTheScenes' | 'DeletedScene' | 'Interview' | 'Scene' | 'Sample' | 'ThemeSong' | 'ThemeVideo' | 'Featurette' | 'Short'",
).configure({ ref: 'ExtraType' })

export type ExtraType = typeof ExtraTypeSchema.infer

export const Video3DFormatSchema = type(
  "'HalfSideBySide' | 'FullSideBySide' | 'FullTopAndBottom' | 'HalfTopAndBottom' | 'MVC'",
).configure({ ref: 'Video3DFormat' })

export type Video3DFormat = typeof Video3DFormatSchema.infer

export const ExternalUrlSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Url?': type('string | null').describe('Gets or sets the type of the item.'),
  '+': 'reject',
}).configure({ ref: 'ExternalUrl' })

export type ExternalUrl = typeof ExternalUrlSchema.infer

export const MediaProtocolSchema = type(
  "'File' | 'Http' | 'Rtmp' | 'Rtsp' | 'Udp' | 'Rtp' | 'Ftp'",
).configure({ ref: 'MediaProtocol' })

export type MediaProtocol = typeof MediaProtocolSchema.infer

export const MediaSourceTypeSchema = type("'Default' | 'Grouping' | 'Placeholder'")
  .describe('The type of a media source.')
  .configure({ ref: 'MediaSourceType' })

export type MediaSourceType = typeof MediaSourceTypeSchema.infer

export const VideoTypeSchema = type("'VideoFile' | 'Iso' | 'Dvd' | 'BluRay'")
  .describe('Enum VideoType.')
  .configure({ ref: 'VideoType' })

export type VideoType = typeof VideoTypeSchema.infer

export const IsoTypeSchema = type("'Dvd' | 'BluRay'")
  .describe('Enum IsoType.')
  .configure({ ref: 'IsoType' })

export type IsoType = typeof IsoTypeSchema.infer

export const VideoRangeSchema = type("'Unknown' | 'SDR' | 'HDR'")
  .describe('An enum representing video ranges.')
  .configure({ ref: 'VideoRange' })

export type VideoRange = typeof VideoRangeSchema.infer

export const VideoRangeTypeSchema = type(
  "'Unknown' | 'SDR' | 'HDR10' | 'HLG' | 'DOVI' | 'DOVIWithHDR10' | 'DOVIWithHLG' | 'DOVIWithSDR' | 'DOVIWithEL' | 'DOVIWithHDR10Plus' | 'DOVIWithELHDR10Plus' | 'DOVIInvalid' | 'HDR10Plus'",
)
  .describe('An enum representing types of video ranges.')
  .configure({ ref: 'VideoRangeType' })

export type VideoRangeType = typeof VideoRangeTypeSchema.infer

export const AudioSpatialFormatSchema = type("'None' | 'DolbyAtmos' | 'DTSX'")
  .describe('An enum representing formats of spatial audio.')
  .configure({ ref: 'AudioSpatialFormat' })

export type AudioSpatialFormat = typeof AudioSpatialFormatSchema.infer

export const MediaStreamTypeSchema = type(
  "'Audio' | 'Video' | 'Subtitle' | 'EmbeddedImage' | 'Data' | 'Lyric'",
)
  .describe('Enum MediaStreamType.')
  .configure({ ref: 'MediaStreamType' })

export type MediaStreamType = typeof MediaStreamTypeSchema.infer

export const SubtitleDeliveryMethodSchema = type("'Encode' | 'Embed' | 'External' | 'Hls' | 'Drop'")
  .describe('Delivery method to use during playback of a specific subtitle format.')
  .configure({ ref: 'SubtitleDeliveryMethod' })

export type SubtitleDeliveryMethod = typeof SubtitleDeliveryMethodSchema.infer

export const MediaStreamSchema = type({
  'Codec?': type('string | null').describe('Gets or sets the codec.'),
  'CodecTag?': type('string | null').describe('Gets or sets the codec tag.'),
  'Language?': type('string | null').describe('Gets or sets the language.'),
  'ColorRange?': type('string | null').describe('Gets or sets the color range.'),
  'ColorSpace?': type('string | null').describe('Gets or sets the color space.'),
  'ColorTransfer?': type('string | null').describe('Gets or sets the color transfer.'),
  'ColorPrimaries?': type('string | null').describe('Gets or sets the color primaries.'),
  'DvVersionMajor?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the Dolby Vision version major.'),
  'DvVersionMinor?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the Dolby Vision version minor.'),
  'DvProfile?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the Dolby Vision profile.'),
  'DvLevel?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the Dolby Vision level.',
  ),
  'RpuPresentFlag?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the Dolby Vision rpu present flag.'),
  'ElPresentFlag?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the Dolby Vision el present flag.'),
  'BlPresentFlag?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the Dolby Vision bl present flag.'),
  'DvBlSignalCompatibilityId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the Dolby Vision bl signal compatibility id.'),
  'Rotation?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the Rotation in degrees.',
  ),
  'Comment?': type('string | null').describe('Gets or sets the comment.'),
  'TimeBase?': type('string | null').describe('Gets or sets the time base.'),
  'CodecTimeBase?': type('string | null').describe('Gets or sets the codec time base.'),
  'Title?': type('string | null').describe('Gets or sets the title.'),
  'Hdr10PlusPresentFlag?': 'boolean | null',
  'VideoRange?': VideoRangeSchema.describe('An enum representing video ranges.'),
  'VideoRangeType?': VideoRangeTypeSchema.describe('An enum representing types of video ranges.'),
  'VideoDoViTitle?': type('string | null').describe('Gets the video dovi title.'),
  'AudioSpatialFormat?': AudioSpatialFormatSchema.describe(
    'An enum representing formats of spatial audio.',
  ),
  'LocalizedUndefined?': 'string | null',
  'LocalizedDefault?': 'string | null',
  'LocalizedForced?': 'string | null',
  'LocalizedExternal?': 'string | null',
  'LocalizedHearingImpaired?': 'string | null',
  'LocalizedLanguage?': 'string | null',
  'LocalizedOriginal?': 'string | null',
  'DisplayTitle?': 'string | null',
  'NalLengthSize?': 'string | null',
  'IsInterlaced?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is interlaced.',
  ),
  'IsAVC?': 'boolean | null',
  'ChannelLayout?': type('string | null').describe('Gets or sets the channel layout.'),
  'BitRate?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the bit rate.',
  ),
  'BitDepth?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the bit depth.',
  ),
  'RefFrames?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the reference frames.'),
  'PacketLength?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the length of the packet.'),
  'Channels?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the channels.',
  ),
  'SampleRate?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the sample rate.'),
  'IsDefault?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is default.',
  ),
  'IsForced?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is forced.',
  ),
  'IsHearingImpaired?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is for the hearing impaired.',
  ),
  'IsOriginal?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is original.',
  ),
  'Height?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the height.',
  ),
  'Width?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the width.',
  ),
  'AverageFrameRate?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe('Gets or sets the average frame rate.'),
  'RealFrameRate?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe('Gets or sets the real frame rate.'),
  'ReferenceFrameRate?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe(
      'Gets the framerate used as reference.\nPrefer AverageFrameRate, if that is null or an unrealistic value\nthen fallback to RealFrameRate.',
    ),
  'Profile?': type('string | null').describe('Gets or sets the profile.'),
  'Type?': MediaStreamTypeSchema.describe('Gets or sets the type.'),
  'AspectRatio?': type('string | null').describe('Gets or sets the aspect ratio.'),
  'Index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the index.',
  ),
  'Score?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the score.',
  ),
  'IsExternal?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is external.',
  ),
  'DeliveryMethod?': type(SubtitleDeliveryMethodSchema)
    .or('null')
    .describe('Gets or sets the method.'),
  'DeliveryUrl?': type('string | null').describe('Gets or sets the delivery URL.'),
  'IsExternalUrl?': type('boolean | null').describe(
    'Gets or sets a value indicating whether this instance is external URL.',
  ),
  'IsTextSubtitleStream?': 'boolean',
  'SupportsExternalStream?': type('boolean').describe(
    'Gets or sets a value indicating whether [supports external stream].',
  ),
  'Path?': type('string | null').describe('Gets or sets the filename.'),
  'PixelFormat?': type('string | null').describe('Gets or sets the pixel format.'),
  'Level?': type('number | null').describe('Gets or sets the level.'),
  'IsAnamorphic?': type('boolean | null').describe(
    'Gets or sets whether this instance is anamorphic.',
  ),
  '+': 'reject',
})
  .describe('Class MediaStream.')
  .configure({ ref: 'MediaStream' })

export type MediaStream = typeof MediaStreamSchema.infer

export const MediaAttachmentSchema = type({
  'Codec?': type('string | null').describe('Gets or sets the codec.'),
  'CodecTag?': type('string | null').describe('Gets or sets the codec tag.'),
  'Comment?': type('string | null').describe('Gets or sets the comment.'),
  'Index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the index.',
  ),
  'FileName?': type('string | null').describe('Gets or sets the filename.'),
  'MimeType?': type('string | null').describe('Gets or sets the MIME type.'),
  'DeliveryUrl?': type('string | null').describe('Gets or sets the delivery URL.'),
  '+': 'reject',
})
  .describe('Class MediaAttachment.')
  .configure({ ref: 'MediaAttachment' })

export type MediaAttachment = typeof MediaAttachmentSchema.infer

export const TransportStreamTimestampSchema = type("'None' | 'Zero' | 'Valid'")
  .describe('The type of timestamps used in a transport stream.')
  .configure({ ref: 'TransportStreamTimestamp' })

export type TransportStreamTimestamp = typeof TransportStreamTimestampSchema.infer

export const MediaStreamProtocolSchema = type("'http' | 'hls'")
  .describe('Media streaming protocol.\nLowercase for backwards compatibility.')
  .configure({ ref: 'MediaStreamProtocol' })

export type MediaStreamProtocol = typeof MediaStreamProtocolSchema.infer

export const MediaSourceInfoSchema = type({
  'Protocol?': MediaProtocolSchema,
  'Id?': 'string | null',
  'Path?': 'string | null',
  'EncoderPath?': 'string | null',
  'EncoderProtocol?': type(MediaProtocolSchema).or('null'),
  'Type?': MediaSourceTypeSchema.describe('The type of a media source.'),
  'Container?': 'string | null',
  'Size?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'Name?': 'string | null',
  'IsRemote?': type('boolean').describe(
    'Gets or sets a value indicating whether the media is remote.\nDifferentiate internet url vs local network.',
  ),
  'ETag?': 'string | null',
  'RunTimeTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'ReadAtNativeFramerate?': 'boolean',
  'IgnoreDts?': 'boolean',
  'IgnoreIndex?': 'boolean',
  'GenPtsInput?': 'boolean',
  'SupportsTranscoding?': 'boolean',
  'SupportsDirectStream?': 'boolean',
  'SupportsDirectPlay?': 'boolean',
  'IsInfiniteStream?': 'boolean',
  'UseMostCompatibleTranscodingProfile?': 'boolean',
  'RequiresOpening?': 'boolean',
  'OpenToken?': 'string | null',
  'RequiresClosing?': 'boolean',
  'LiveStreamId?': 'string | null',
  'BufferMs?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'RequiresLooping?': 'boolean',
  'SupportsProbing?': 'boolean',
  'VideoType?': type(VideoTypeSchema).or('null'),
  'IsoType?': type(IsoTypeSchema).or('null'),
  'Video3DFormat?': type(Video3DFormatSchema).or('null'),
  'MediaStreams?': type(type(MediaStreamSchema).array()).or('null'),
  'MediaAttachments?': type(type(MediaAttachmentSchema).array()).or('null'),
  'Formats?': 'string[] | null',
  'Bitrate?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'FallbackMaxStreamingBitrate?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'Timestamp?': type(TransportStreamTimestampSchema).or('null'),
  'RequiredHttpHeaders?': type(type({ '[string]': 'string | null' })).or('null'),
  'TranscodingUrl?': 'string | null',
  'TranscodingSubProtocol?': MediaStreamProtocolSchema.describe(
    'Media streaming protocol.\nLowercase for backwards compatibility.',
  ),
  'TranscodingContainer?': 'string | null',
  'AnalyzeDurationMs?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'DefaultAudioStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'DefaultSubtitleStreamIndex?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'HasSegments?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'MediaSourceInfo' })

export type MediaSourceInfo = typeof MediaSourceInfoSchema.infer

export const PlayAccessSchema = type("'Full' | 'None'")
  .describe('The play access of an item.')
  .configure({ ref: 'PlayAccess' })

export type PlayAccess = typeof PlayAccessSchema.infer

export const MediaUrlSchema = type({
  'Url?': 'string | null',
  'Name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'MediaUrl' })

export type MediaUrl = typeof MediaUrlSchema.infer

export const BaseItemKindSchema = type
  .enumerated(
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
  )
  .describe('The base item kind.')
  .configure({ ref: 'BaseItemKind' })

export type BaseItemKind = typeof BaseItemKindSchema.infer

export const PersonKindSchema = type
  .enumerated(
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
  )
  .describe('The person kind.')
  .configure({ ref: 'PersonKind' })

export type PersonKind = typeof PersonKindSchema.infer

export const BaseItemPersonSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Id?': type('string.uuid').describe('Gets or sets the identifier.'),
  'Role?': type('string | null').describe('Gets or sets the role.'),
  'Type?': PersonKindSchema.describe('The person kind.'),
  'PrimaryImageTag?': type('string | null').describe('Gets or sets the primary image tag.'),
  'ImageBlurHashes?': type(
    type({
      'Primary?': type({ '[string]': 'string | null' }),
      'Art?': type({ '[string]': 'string | null' }),
      'Backdrop?': type({ '[string]': 'string | null' }),
      'Banner?': type({ '[string]': 'string | null' }),
      'Logo?': type({ '[string]': 'string | null' }),
      'Thumb?': type({ '[string]': 'string | null' }),
      'Disc?': type({ '[string]': 'string | null' }),
      'Box?': type({ '[string]': 'string | null' }),
      'Screenshot?': type({ '[string]': 'string | null' }),
      'Menu?': type({ '[string]': 'string | null' }),
      'Chapter?': type({ '[string]': 'string | null' }),
      'BoxRear?': type({ '[string]': 'string | null' }),
      'Profile?': type({ '[string]': 'string | null' }),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe('Gets or sets the primary image blurhash.'),
  '+': 'reject',
})
  .describe('This is used by the api to get information about a Person within a BaseItem.')
  .configure({ ref: 'BaseItemPerson' })

export type BaseItemPerson = typeof BaseItemPersonSchema.infer

export const NameGuidPairSchema = type({
  'Name?': 'string | null',
  'Id?': 'string.uuid',
  '+': 'reject',
}).configure({ ref: 'NameGuidPair' })

export type NameGuidPair = typeof NameGuidPairSchema.infer

export const UserItemDataDtoSchema = type({
  'Rating?': type('number | null').describe('Gets or sets the rating.'),
  'PlayedPercentage?': type('number | null').describe('Gets or sets the played percentage.'),
  'UnplayedItemCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the unplayed item count.'),
  'PlaybackPositionTicks?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the playback position ticks.'),
  'PlayCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the play count.',
  ),
  'IsFavorite?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is favorite.',
  ),
  'Likes?': type('boolean | null').describe(
    'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is likes.',
  ),
  'LastPlayedDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the last played date.'),
  'Played?': type('boolean').describe(
    'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is played.',
  ),
  Key: type('string').describe('Gets or sets the key.'),
  'ItemId?': type('string.uuid').describe('Gets or sets the item identifier.'),
  '+': 'reject',
})
  .describe('Class UserItemDataDto.')
  .configure({ ref: 'UserItemDataDto' })

export type UserItemDataDto = typeof UserItemDataDtoSchema.infer

export const DayOfWeekSchema = type(
  "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday'",
).configure({ ref: 'DayOfWeek' })

export type DayOfWeek = typeof DayOfWeekSchema.infer

export const CollectionTypeSchema = type(
  "'unknown' | 'movies' | 'tvshows' | 'music' | 'musicvideos' | 'trailers' | 'homevideos' | 'boxsets' | 'books' | 'photos' | 'livetv' | 'playlists' | 'folders'",
)
  .describe('Collection type.')
  .configure({ ref: 'CollectionType' })

export type CollectionType = typeof CollectionTypeSchema.infer

export const ChapterInfoSchema = type({
  'StartPositionTicks?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the start position ticks.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'ImagePath?': type('string | null').describe('Gets or sets the image path.'),
  'ImageDateModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ImageTag?': 'string | null',
  '+': 'reject',
})
  .describe('Class ChapterInfo.')
  .configure({ ref: 'ChapterInfo' })

export type ChapterInfo = typeof ChapterInfoSchema.infer

export const TrickplayInfoDtoSchema = type({
  'Width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets the width of an individual thumbnail.',
  ),
  'Height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets the height of an individual thumbnail.',
  ),
  'TileWidth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets the amount of thumbnails per row.',
  ),
  'TileHeight?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets the amount of thumbnails per column.',
  ),
  'ThumbnailCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets the total amount of non-black thumbnails.',
  ),
  'Interval?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets the interval in milliseconds between each trickplay thumbnail.',
  ),
  'Bandwidth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets the peak bandwidth usage in bits per second.',
  ),
  '+': 'reject',
})
  .describe('The trickplay api model.')
  .configure({ ref: 'TrickplayInfoDto' })

export type TrickplayInfoDto = typeof TrickplayInfoDtoSchema.infer

export const LocationTypeSchema = type("'FileSystem' | 'Remote' | 'Virtual' | 'Offline'")
  .describe('Enum LocationType.')
  .configure({ ref: 'LocationType' })

export type LocationType = typeof LocationTypeSchema.infer

export const MediaTypeSchema = type("'Unknown' | 'Video' | 'Audio' | 'Photo' | 'Book'")
  .describe('Media types.')
  .configure({ ref: 'MediaType' })

export type MediaType = typeof MediaTypeSchema.infer

export const MetadataFieldSchema = type(
  "'Cast' | 'Genres' | 'ProductionLocations' | 'Studios' | 'Tags' | 'Name' | 'Overview' | 'Runtime' | 'OfficialRating'",
)
  .describe('Enum MetadataFields.')
  .configure({ ref: 'MetadataField' })

export type MetadataField = typeof MetadataFieldSchema.infer

export const ImageOrientationSchema = type(
  "'TopLeft' | 'TopRight' | 'BottomRight' | 'BottomLeft' | 'LeftTop' | 'RightTop' | 'RightBottom' | 'LeftBottom'",
).configure({ ref: 'ImageOrientation' })

export type ImageOrientation = typeof ImageOrientationSchema.infer

export const ChannelTypeSchema = type("'TV' | 'Radio'")
  .describe('Enum ChannelType.')
  .configure({ ref: 'ChannelType' })

export type ChannelType = typeof ChannelTypeSchema.infer

export const ProgramAudioSchema = type(
  "'Mono' | 'Stereo' | 'Dolby' | 'DolbyDigital' | 'Thx' | 'Atmos'",
).configure({ ref: 'ProgramAudio' })

export type ProgramAudio = typeof ProgramAudioSchema.infer

export const BaseItemDtoSchema = scope({
  ExtraTypeSchema: ExtraTypeSchema,
  Video3DFormatSchema: Video3DFormatSchema,
  ExternalUrlSchema: ExternalUrlSchema,
  MediaSourceInfoSchema: MediaSourceInfoSchema,
  PlayAccessSchema: PlayAccessSchema,
  MediaUrlSchema: MediaUrlSchema,
  BaseItemKindSchema: BaseItemKindSchema,
  BaseItemPersonSchema: BaseItemPersonSchema,
  NameGuidPairSchema: NameGuidPairSchema,
  UserItemDataDtoSchema: UserItemDataDtoSchema,
  DayOfWeekSchema: DayOfWeekSchema,
  CollectionTypeSchema: CollectionTypeSchema,
  MediaStreamSchema: MediaStreamSchema,
  VideoTypeSchema: VideoTypeSchema,
  ChapterInfoSchema: ChapterInfoSchema,
  TrickplayInfoDtoSchema: TrickplayInfoDtoSchema,
  LocationTypeSchema: LocationTypeSchema,
  IsoTypeSchema: IsoTypeSchema,
  MediaTypeSchema: MediaTypeSchema,
  MetadataFieldSchema: MetadataFieldSchema,
  ImageOrientationSchema: ImageOrientationSchema,
  ChannelTypeSchema: ChannelTypeSchema,
  ProgramAudioSchema: ProgramAudioSchema,
  BaseItemDtoSchema: [
    {
      'Name?': ['string | null', '@', 'Gets or sets the name.'],
      'OriginalTitle?': 'string | null',
      'ServerId?': ['string | null', '@', 'Gets or sets the server identifier.'],
      'Id?': ['string.uuid', '@', 'Gets or sets the id.'],
      'Etag?': ['string | null', '@', 'Gets or sets the etag.'],
      'SourceType?': ['string | null', '@', 'Gets or sets the type of the source.'],
      'PlaylistItemId?': ['string | null', '@', 'Gets or sets the playlist item identifier.'],
      'DateCreated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Gets or sets the date created.'),
      'DateLastMediaAdded?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'ExtraType?': 'ExtraTypeSchema | null',
      'AirsBeforeSeasonNumber?':
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      'AirsAfterSeasonNumber?':
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      'AirsBeforeEpisodeNumber?':
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      'CanDelete?': 'boolean | null',
      'CanDownload?': 'boolean | null',
      'HasLyrics?': 'boolean | null',
      'HasSubtitles?': 'boolean | null',
      'PreferredMetadataLanguage?': 'string | null',
      'PreferredMetadataCountryCode?': 'string | null',
      'Container?': 'string | null',
      'SortName?': ['string | null', '@', 'Gets or sets the name of the sort.'],
      'ForcedSortName?': 'string | null',
      'Video3DFormat?': ['Video3DFormatSchema | null', '@', 'Gets or sets the video3 D format.'],
      'PremiereDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Gets or sets the premiere date.'),
      'ExternalUrls?': ['ExternalUrlSchema[] | null', '@', 'Gets or sets the external urls.'],
      'MediaSources?': ['MediaSourceInfoSchema[] | null', '@', 'Gets or sets the media versions.'],
      'CriticRating?': type(
        type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      )
        .or('null')
        .describe('Gets or sets the critic rating.'),
      'ProductionLocations?': 'string[] | null',
      'Path?': ['string | null', '@', 'Gets or sets the path.'],
      'EnableMediaSourceDisplay?': 'boolean | null',
      'OfficialRating?': ['string | null', '@', 'Gets or sets the official rating.'],
      'CustomRating?': ['string | null', '@', 'Gets or sets the custom rating.'],
      'ChannelId?': ['string.uuid | null', '@', 'Gets or sets the channel identifier.'],
      'ChannelName?': 'string | null',
      'Overview?': ['string | null', '@', 'Gets or sets the overview.'],
      'Taglines?': ['string[] | null', '@', 'Gets or sets the taglines.'],
      'Genres?': ['string[] | null', '@', 'Gets or sets the genres.'],
      'CommunityRating?': type(
        type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      )
        .or('null')
        .describe('Gets or sets the community rating.'),
      'CumulativeRunTimeTicks?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('Gets or sets the cumulative run time ticks.'),
      'RunTimeTicks?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('Gets or sets the run time ticks.'),
      'PlayAccess?': ['PlayAccessSchema | null', '@', 'Gets or sets the play access.'],
      'AspectRatio?': ['string | null', '@', 'Gets or sets the aspect ratio.'],
      'ProductionYear?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the production year.',
      ],
      'IsPlaceHolder?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is place holder.',
      ],
      'Number?': ['string | null', '@', 'Gets or sets the number.'],
      'ChannelNumber?': 'string | null',
      'IndexNumber?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the index number.',
      ],
      'IndexNumberEnd?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the index number end.',
      ],
      'ParentIndexNumber?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the parent index number.',
      ],
      'RemoteTrailers?': ['MediaUrlSchema[] | null', '@', 'Gets or sets the trailer urls.'],
      'ProviderIds?': [
        [{ '[string]': 'string | null' }, '|', 'null'],
        '@',
        'Gets or sets the provider ids.',
      ],
      'IsHD?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is HD.',
      ],
      'IsFolder?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is folder.',
      ],
      'ParentId?': ['string.uuid | null', '@', 'Gets or sets the parent id.'],
      'Type?': ['BaseItemKindSchema', '@', 'The base item kind.'],
      'People?': ['BaseItemPersonSchema[] | null', '@', 'Gets or sets the people.'],
      'Studios?': ['NameGuidPairSchema[] | null', '@', 'Gets or sets the studios.'],
      'GenreItems?': 'NameGuidPairSchema[] | null',
      'ParentLogoItemId?': [
        'string.uuid | null',
        '@',
        'Gets or sets whether the item has a logo, this will hold the Id of the Parent that has one.',
      ],
      'ParentBackdropItemId?': [
        'string.uuid | null',
        '@',
        'Gets or sets whether the item has any backdrops, this will hold the Id of the Parent that has one.',
      ],
      'ParentBackdropImageTags?': [
        'string[] | null',
        '@',
        'Gets or sets the parent backdrop image tags.',
      ],
      'LocalTrailerCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the local trailer count.',
      ],
      'UserData?': [
        'UserItemDataDtoSchema | null',
        '@',
        "Gets or sets the user data for this item based on the user it's being requested for.",
      ],
      'RecursiveItemCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the recursive item count.',
      ],
      'ChildCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the child count.',
      ],
      'SeriesName?': ['string | null', '@', 'Gets or sets the name of the series.'],
      'SeriesId?': ['string.uuid | null', '@', 'Gets or sets the series id.'],
      'SeasonId?': ['string.uuid | null', '@', 'Gets or sets the season identifier.'],
      'SpecialFeatureCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the special feature count.',
      ],
      'DisplayPreferencesId?': ['string | null', '@', 'Gets or sets the display preferences id.'],
      'Status?': ['string | null', '@', 'Gets or sets the status.'],
      'AirTime?': ['string | null', '@', 'Gets or sets the air time.'],
      'AirDays?': ['DayOfWeekSchema[] | null', '@', 'Gets or sets the air days.'],
      'Tags?': ['string[] | null', '@', 'Gets or sets the tags.'],
      'PrimaryImageAspectRatio?': [
        'number | null',
        '@',
        'Gets or sets the primary image aspect ratio, after image enhancements.',
      ],
      'Artists?': ['string[] | null', '@', 'Gets or sets the artists.'],
      'ArtistItems?': ['NameGuidPairSchema[] | null', '@', 'Gets or sets the artist items.'],
      'Album?': ['string | null', '@', 'Gets or sets the album.'],
      'CollectionType?': [
        'CollectionTypeSchema | null',
        '@',
        'Gets or sets the type of the collection.',
      ],
      'DisplayOrder?': ['string | null', '@', 'Gets or sets the display order.'],
      'AlbumId?': ['string.uuid | null', '@', 'Gets or sets the album id.'],
      'AlbumPrimaryImageTag?': ['string | null', '@', 'Gets or sets the album image tag.'],
      'SeriesPrimaryImageTag?': [
        'string | null',
        '@',
        'Gets or sets the series primary image tag.',
      ],
      'AlbumArtist?': ['string | null', '@', 'Gets or sets the album artist.'],
      'AlbumArtists?': ['NameGuidPairSchema[] | null', '@', 'Gets or sets the album artists.'],
      'SeasonName?': ['string | null', '@', 'Gets or sets the name of the season.'],
      'MediaStreams?': ['MediaStreamSchema[] | null', '@', 'Gets or sets the media streams.'],
      'VideoType?': ['VideoTypeSchema | null', '@', 'Gets or sets the type of the video.'],
      'PartCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the part count.',
      ],
      'MediaSourceCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      'ImageTags?': [
        [{ '[string]': 'string | null' }, '|', 'null'],
        '@',
        'Gets or sets the image tags.',
      ],
      'BackdropImageTags?': ['string[] | null', '@', 'Gets or sets the backdrop image tags.'],
      'ScreenshotImageTags?': ['string[] | null', '@', 'Gets or sets the screenshot image tags.'],
      'ParentLogoImageTag?': ['string | null', '@', 'Gets or sets the parent logo image tag.'],
      'ParentArtItemId?': [
        'string.uuid | null',
        '@',
        'Gets or sets whether the item has fan art, this will hold the Id of the Parent that has one.',
      ],
      'ParentArtImageTag?': ['string | null', '@', 'Gets or sets the parent art image tag.'],
      'SeriesThumbImageTag?': ['string | null', '@', 'Gets or sets the series thumb image tag.'],
      'ImageBlurHashes?': [
        [
          {
            'Primary?': { '[string]': 'string | null' },
            'Art?': { '[string]': 'string | null' },
            'Backdrop?': { '[string]': 'string | null' },
            'Banner?': { '[string]': 'string | null' },
            'Logo?': { '[string]': 'string | null' },
            'Thumb?': { '[string]': 'string | null' },
            'Disc?': { '[string]': 'string | null' },
            'Box?': { '[string]': 'string | null' },
            'Screenshot?': { '[string]': 'string | null' },
            'Menu?': { '[string]': 'string | null' },
            'Chapter?': { '[string]': 'string | null' },
            'BoxRear?': { '[string]': 'string | null' },
            'Profile?': { '[string]': 'string | null' },
            '+': 'reject',
          },
          '|',
          'null',
        ],
        '@',
        'Gets or sets the blurhashes for the image tags.\nMaps image type to dictionary mapping image tag to blurhash value.',
      ],
      'SeriesStudio?': ['string | null', '@', 'Gets or sets the series studio.'],
      'ParentThumbItemId?': ['string.uuid | null', '@', 'Gets or sets the parent thumb item id.'],
      'ParentThumbImageTag?': ['string | null', '@', 'Gets or sets the parent thumb image tag.'],
      'ParentPrimaryImageItemId?': [
        'string.uuid | null',
        '@',
        'Gets or sets the parent primary image item identifier.',
      ],
      'ParentPrimaryImageTag?': [
        'string | null',
        '@',
        'Gets or sets the parent primary image tag.',
      ],
      'Chapters?': ['ChapterInfoSchema[] | null', '@', 'Gets or sets the chapters.'],
      'Trickplay?': [
        [{ '[string]': [{ '[string]': 'TrickplayInfoDtoSchema' }, '|', 'null'] }, '|', 'null'],
        '@',
        'Gets or sets the trickplay manifest.',
      ],
      'LocationType?': ['LocationTypeSchema | null', '@', 'Gets or sets the type of the location.'],
      'IsoType?': ['IsoTypeSchema | null', '@', 'Gets or sets the type of the iso.'],
      'MediaType?': ['MediaTypeSchema', '@', 'Media types.'],
      'EndDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Gets or sets the end date.'),
      'LockedFields?': ['MetadataFieldSchema[] | null', '@', 'Gets or sets the locked fields.'],
      'TrailerCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the trailer count.',
      ],
      'MovieCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the movie count.',
      ],
      'SeriesCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the series count.',
      ],
      'ProgramCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      'EpisodeCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the episode count.',
      ],
      'SongCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the song count.',
      ],
      'AlbumCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the album count.',
      ],
      'ArtistCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      'MusicVideoCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the music video count.',
      ],
      'LockData?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether [enable internet providers].',
      ],
      'Width?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      'Height?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      'CameraMake?': 'string | null',
      'CameraModel?': 'string | null',
      'Software?': 'string | null',
      'ExposureTime?': 'number | null',
      'FocalLength?': 'number | null',
      'ImageOrientation?': 'ImageOrientationSchema | null',
      'Aperture?': 'number | null',
      'ShutterSpeed?': 'number | null',
      'Latitude?': 'number | null',
      'Longitude?': 'number | null',
      'Altitude?': 'number | null',
      'IsoSpeedRating?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      'SeriesTimerId?': ['string | null', '@', 'Gets or sets the series timer identifier.'],
      'ProgramId?': ['string | null', '@', 'Gets or sets the program identifier.'],
      'ChannelPrimaryImageTag?': [
        'string | null',
        '@',
        'Gets or sets the channel primary image tag.',
      ],
      'StartDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Gets or sets the start date of the recording, in UTC.'),
      'CompletionPercentage?': ['number | null', '@', 'Gets or sets the completion percentage.'],
      'IsRepeat?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is repeat.',
      ],
      'EpisodeTitle?': ['string | null', '@', 'Gets or sets the episode title.'],
      'ChannelType?': ['ChannelTypeSchema | null', '@', 'Gets or sets the type of the channel.'],
      'Audio?': ['ProgramAudioSchema | null', '@', 'Gets or sets the audio.'],
      'IsMovie?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is movie.',
      ],
      'IsSports?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is sports.',
      ],
      'IsSeries?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is series.',
      ],
      'IsLive?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is live.',
      ],
      'IsNews?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is news.',
      ],
      'IsKids?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is kids.',
      ],
      'IsPremiere?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is premiere.',
      ],
      'TimerId?': ['string | null', '@', 'Gets or sets the timer identifier.'],
      'NormalizationGain?': type(
        type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      )
        .or('null')
        .describe('Gets or sets the gain required for audio normalization.'),
      'AlbumNormalizationGain?': type(
        type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      )
        .or('null')
        .describe(
          'Gets or sets the gain required for audio normalization. This field is inherited from music album normalization gain.',
        ),
      'CurrentProgram?': ['BaseItemDtoSchema | null', '@', 'Gets or sets the current program.'],
      'OriginalLanguage?': 'string | null',
      '+': 'reject',
    },
    '@',
    'This is strictly used as a data transfer object from the api layer.\nThis holds information about a BaseItem in a format that is convenient for the client.',
  ],
})
  .export()
  .BaseItemDtoSchema.configure({ ref: 'BaseItemDto' })

export type BaseItemDto = typeof BaseItemDtoSchema.infer

export const ThemeMediaResultSchema = type({
  'Items?': type(BaseItemDtoSchema).array().describe('Gets or sets the items.'),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the total number of records available.'),
  'StartIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the index of the first record in Items.',
  ),
  'OwnerId?': type('string.uuid').describe('Gets or sets the owner id.'),
  '+': 'reject',
})
  .describe('Class ThemeMediaResult.')
  .configure({ ref: 'ThemeMediaResult' })

export type ThemeMediaResult = typeof ThemeMediaResultSchema.infer

export const AllThemeMediaResultSchema = type({
  'ThemeVideosResult?': type(ThemeMediaResultSchema).or('null').describe('Class ThemeMediaResult.'),
  'ThemeSongsResult?': type(ThemeMediaResultSchema).or('null').describe('Class ThemeMediaResult.'),
  'SoundtrackSongsResult?': type(ThemeMediaResultSchema)
    .or('null')
    .describe('Class ThemeMediaResult.'),
  '+': 'reject',
}).configure({ ref: 'AllThemeMediaResult' })

export type AllThemeMediaResult = typeof AllThemeMediaResultSchema.infer

export const ArtistInfoSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'OriginalTitle?': type('string | null').describe('Gets or sets the original title.'),
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'ProviderIds?': type(type({ '[string]': 'string | null' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'IsAutomated?': 'boolean',
  'SongInfos?': type(SongInfoSchema).array(),
  '+': 'reject',
}).configure({ ref: 'ArtistInfo' })

export type ArtistInfo = typeof ArtistInfoSchema.infer

export const ArtistInfoRemoteSearchQuerySchema = type({
  'SearchInfo?': type(ArtistInfoSchema).or('null'),
  'ItemId?': 'string.uuid',
  'SearchProviderName?': type('string | null').describe(
    'Gets or sets the provider name to search within if set.',
  ),
  'IncludeDisabledProviders?': type('boolean').describe(
    'Gets or sets a value indicating whether disabled providers should be included.',
  ),
  '+': 'reject',
}).configure({ ref: 'ArtistInfoRemoteSearchQuery' })

export type ArtistInfoRemoteSearchQuery = typeof ArtistInfoRemoteSearchQuerySchema.infer

export const AuthenticateUserByNameSchema = type({
  'Username?': type('string | null').describe('Gets or sets the username.'),
  'Pw?': type('string | null').describe('Gets or sets the plain text password.'),
  '+': 'reject',
})
  .describe('The authenticate user by name request body.')
  .configure({ ref: 'AuthenticateUserByName' })

export type AuthenticateUserByName = typeof AuthenticateUserByNameSchema.infer

export const AuthenticationInfoSchema = type({
  'Id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the identifier.'),
  'AccessToken?': type('string | null').describe('Gets or sets the access token.'),
  'DeviceId?': type('string | null').describe('Gets or sets the device identifier.'),
  'AppName?': type('string | null').describe('Gets or sets the name of the application.'),
  'AppVersion?': type('string | null').describe('Gets or sets the application version.'),
  'DeviceName?': type('string | null').describe('Gets or sets the name of the device.'),
  'UserId?': type('string.uuid').describe('Gets or sets the user identifier.'),
  'IsActive?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is active.',
  ),
  'DateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the date created.'),
  'DateRevoked?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the date revoked.'),
  'DateLastActivity?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'UserName?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'AuthenticationInfo' })

export type AuthenticationInfo = typeof AuthenticationInfoSchema.infer

export const AuthenticationInfoQueryResultSchema = type({
  'Items?': type(AuthenticationInfoSchema).array().describe('Gets or sets the items.'),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the total number of records available.'),
  'StartIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the index of the first record in Items.',
  ),
  '+': 'reject',
})
  .describe('Query result container.')
  .configure({ ref: 'AuthenticationInfoQueryResult' })

export type AuthenticationInfoQueryResult = typeof AuthenticationInfoQueryResultSchema.infer

export const SubtitlePlaybackModeSchema = type(
  "'Default' | 'Always' | 'OnlyForced' | 'None' | 'Smart'",
)
  .describe('An enum representing a subtitle playback mode.')
  .configure({ ref: 'SubtitlePlaybackMode' })

export type SubtitlePlaybackMode = typeof SubtitlePlaybackModeSchema.infer

export const UserConfigurationSchema = type({
  'AudioLanguagePreference?': type('string | null').describe(
    'Gets or sets the audio language preference.',
  ),
  'PlayDefaultAudioTrack?': type('boolean').describe(
    'Gets or sets a value indicating whether [play default audio track].',
  ),
  'SubtitleLanguagePreference?': type('string | null').describe(
    'Gets or sets the subtitle language preference.',
  ),
  'DisplayMissingEpisodes?': 'boolean',
  'GroupedFolders?': 'string.uuid[]',
  'SubtitleMode?': SubtitlePlaybackModeSchema.describe(
    'An enum representing a subtitle playback mode.',
  ),
  'DisplayCollectionsView?': 'boolean',
  'EnableLocalPassword?': 'boolean',
  'OrderedViews?': 'string.uuid[]',
  'LatestItemsExcludes?': 'string.uuid[]',
  'MyMediaExcludes?': 'string.uuid[]',
  'HidePlayedInLatest?': 'boolean',
  'RememberAudioSelections?': 'boolean',
  'RememberSubtitleSelections?': 'boolean',
  'EnableNextEpisodeAutoPlay?': 'boolean',
  'CastReceiverId?': type('string | null').describe(
    'Gets or sets the id of the selected cast receiver.',
  ),
  '+': 'reject',
})
  .describe('Class UserConfiguration.')
  .configure({ ref: 'UserConfiguration' })

export type UserConfiguration = typeof UserConfigurationSchema.infer

export const UnratedItemSchema = type(
  "'Movie' | 'Trailer' | 'Series' | 'Music' | 'Book' | 'LiveTvChannel' | 'LiveTvProgram' | 'ChannelContent' | 'Other'",
)
  .describe('An enum representing an unrated item.')
  .configure({ ref: 'UnratedItem' })

export type UnratedItem = typeof UnratedItemSchema.infer

export const SyncPlayUserAccessTypeSchema = type("'CreateAndJoinGroups' | 'JoinGroups' | 'None'")
  .describe('Enum SyncPlayUserAccessType.')
  .configure({ ref: 'SyncPlayUserAccessType' })

export type SyncPlayUserAccessType = typeof SyncPlayUserAccessTypeSchema.infer

export const UserPolicySchema = type({
  'IsAdministrator?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is administrator.',
  ),
  'IsHidden?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is hidden.',
  ),
  'EnableCollectionManagement?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance can manage collections.',
  ),
  'EnableSubtitleManagement?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance can manage subtitles.',
  ),
  'EnableLyricManagement?': type('boolean').describe(
    'Gets or sets a value indicating whether this user can manage lyrics.',
  ),
  'IsDisabled?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is disabled.',
  ),
  'MaxParentalRating?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the max parental rating.'),
  'MaxParentalSubRating?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'BlockedTags?': 'string[] | null',
  'AllowedTags?': 'string[] | null',
  'EnableUserPreferenceAccess?': 'boolean',
  'AccessSchedules?': type(type(AccessScheduleSchema).array()).or('null'),
  'BlockUnratedItems?': type(type(UnratedItemSchema).array()).or('null'),
  'EnableRemoteControlOfOtherUsers?': 'boolean',
  'EnableSharedDeviceControl?': 'boolean',
  'EnableRemoteAccess?': 'boolean',
  'EnableLiveTvManagement?': 'boolean',
  'EnableLiveTvAccess?': 'boolean',
  'EnableMediaPlayback?': 'boolean',
  'EnableAudioPlaybackTranscoding?': 'boolean',
  'EnableVideoPlaybackTranscoding?': 'boolean',
  'EnablePlaybackRemuxing?': 'boolean',
  'ForceRemoteSourceTranscoding?': 'boolean',
  'EnableContentDeletion?': 'boolean',
  'EnableContentDeletionFromFolders?': 'string[] | null',
  'EnableContentDownloading?': 'boolean',
  'EnableSyncTranscoding?': type('boolean').describe(
    'Gets or sets a value indicating whether [enable synchronize].',
  ),
  'EnableMediaConversion?': 'boolean',
  'EnabledDevices?': 'string[] | null',
  'EnableAllDevices?': 'boolean',
  'EnabledChannels?': 'string.uuid[] | null',
  'EnableAllChannels?': 'boolean',
  'EnabledFolders?': 'string.uuid[] | null',
  'EnableAllFolders?': 'boolean',
  'InvalidLoginAttemptCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'LoginAttemptsBeforeLockout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MaxActiveSessions?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'EnablePublicSharing?': 'boolean',
  'BlockedMediaFolders?': 'string.uuid[] | null',
  'BlockedChannels?': 'string.uuid[] | null',
  'RemoteClientBitrateLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  AuthenticationProviderId: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  PasswordResetProviderId: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'SyncPlayAccess?': SyncPlayUserAccessTypeSchema.describe(
    'Gets or sets a value indicating what SyncPlay features the user can access.',
  ),
  '+': 'reject',
}).configure({ ref: 'UserPolicy' })

export type UserPolicy = typeof UserPolicySchema.infer

export const UserDtoSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'ServerId?': type('string | null').describe('Gets or sets the server identifier.'),
  'ServerName?': type('string | null').describe(
    'Gets or sets the name of the server.\nThis is not used by the server and is for client-side usage only.',
  ),
  'Id?': type('string.uuid').describe('Gets or sets the id.'),
  'PrimaryImageTag?': type('string | null').describe('Gets or sets the primary image tag.'),
  'HasPassword?': type('boolean | null').describe(
    'Gets or sets a value indicating whether this instance has password.',
  ),
  'HasConfiguredPassword?': type('boolean | null').describe(
    'Gets or sets a value indicating whether this instance has configured password.',
  ),
  'HasConfiguredEasyPassword?': type('boolean | null').describe(
    'Gets or sets a value indicating whether this instance has configured easy password.',
  ),
  'EnableAutoLogin?': type('boolean | null').describe(
    'Gets or sets whether async login is enabled or not.',
  ),
  'LastLoginDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the last login date.'),
  'LastActivityDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the last activity date.'),
  'Configuration?': type(UserConfigurationSchema)
    .or('null')
    .describe('Gets or sets the configuration.'),
  'Policy?': type(UserPolicySchema).or('null').describe('Gets or sets the policy.'),
  'PrimaryImageAspectRatio?': type('number | null').describe(
    'Gets or sets the primary image aspect ratio.',
  ),
  '+': 'reject',
})
  .describe('Class UserDto.')
  .configure({ ref: 'UserDto' })

export type UserDto = typeof UserDtoSchema.infer

export const PlayMethodSchema = type("'Transcode' | 'DirectStream' | 'DirectPlay'")
  .describe('The play method.')
  .configure({ ref: 'PlayMethod' })

export type PlayMethod = typeof PlayMethodSchema.infer

export const RepeatModeSchema = type("'RepeatNone' | 'RepeatAll' | 'RepeatOne'")
  .describe('The repeat mode of a play queue.')
  .configure({ ref: 'RepeatMode' })

export type RepeatMode = typeof RepeatModeSchema.infer

export const PlaybackOrderSchema = type("'Default' | 'Shuffle'")
  .describe('Enum PlaybackOrder.')
  .configure({ ref: 'PlaybackOrder' })

export type PlaybackOrder = typeof PlaybackOrderSchema.infer

export const PlayerStateInfoSchema = type({
  'PositionTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Gets or sets the now playing position ticks.'),
  'CanSeek?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance can seek.',
  ),
  'IsPaused?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is paused.',
  ),
  'IsMuted?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is muted.',
  ),
  'VolumeLevel?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the volume level.'),
  'AudioStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the index of the now playing audio stream.'),
  'SubtitleStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the index of the now playing subtitle stream.'),
  'MediaSourceId?': type('string | null').describe(
    'Gets or sets the now playing media version identifier.',
  ),
  'PlayMethod?': type(PlayMethodSchema).or('null').describe('Gets or sets the play method.'),
  'RepeatMode?': RepeatModeSchema.describe('Gets or sets the repeat mode.'),
  'PlaybackOrder?': PlaybackOrderSchema.describe('Gets or sets the playback order.'),
  'LiveStreamId?': type('string | null').describe(
    'Gets or sets the now playing live stream identifier.',
  ),
  '+': 'reject',
}).configure({ ref: 'PlayerStateInfo' })

export type PlayerStateInfo = typeof PlayerStateInfoSchema.infer

export const SessionUserInfoSchema = type({
  'UserId?': type('string.uuid').describe('Gets or sets the user identifier.'),
  'UserName?': type('string | null').describe('Gets or sets the name of the user.'),
  '+': 'reject',
})
  .describe('Class SessionUserInfo.')
  .configure({ ref: 'SessionUserInfo' })

export type SessionUserInfo = typeof SessionUserInfoSchema.infer

export const GeneralCommandTypeSchema = type
  .enumerated(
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
  )
  .describe('This exists simply to identify a set of known commands.')
  .configure({ ref: 'GeneralCommandType' })

export type GeneralCommandType = typeof GeneralCommandTypeSchema.infer

export const DlnaProfileTypeSchema = type(
  "'Audio' | 'Video' | 'Photo' | 'Subtitle' | 'Lyric'",
).configure({ ref: 'DlnaProfileType' })

export type DlnaProfileType = typeof DlnaProfileTypeSchema.infer

export const DirectPlayProfileSchema = type({
  'Container?': type('string').describe('Gets or sets the container.'),
  'AudioCodec?': type('string | null').describe('Gets or sets the audio codec.'),
  'VideoCodec?': type('string | null').describe('Gets or sets the video codec.'),
  'Type?': DlnaProfileTypeSchema.describe('Gets or sets the Dlna profile type.'),
  '+': 'reject',
})
  .describe('Defines the MediaBrowser.Model.Dlna.DirectPlayProfile.')
  .configure({ ref: 'DirectPlayProfile' })

export type DirectPlayProfile = typeof DirectPlayProfileSchema.infer

export const TranscodeSeekInfoSchema = type("'Auto' | 'Bytes'")
  .describe('The transcode seek info.')
  .configure({ ref: 'TranscodeSeekInfo' })

export type TranscodeSeekInfo = typeof TranscodeSeekInfoSchema.infer

export const EncodingContextSchema = type("'Streaming' | 'Static'")
  .describe('The encoding context.')
  .configure({ ref: 'EncodingContext' })

export type EncodingContext = typeof EncodingContextSchema.infer

export const ProfileConditionTypeSchema = type(
  "'Equals' | 'NotEquals' | 'LessThanEqual' | 'GreaterThanEqual' | 'EqualsAny'",
).configure({ ref: 'ProfileConditionType' })

export type ProfileConditionType = typeof ProfileConditionTypeSchema.infer

export const ProfileConditionValueSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'ProfileConditionValue' })

export type ProfileConditionValue = typeof ProfileConditionValueSchema.infer

export const ProfileConditionSchema = type({
  'Condition?': ProfileConditionTypeSchema,
  'Property?': ProfileConditionValueSchema,
  'Value?': 'string | null',
  'IsRequired?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'ProfileCondition' })

export type ProfileCondition = typeof ProfileConditionSchema.infer

export const TranscodingProfileSchema = type({
  'Container?': type('string').describe('Gets or sets the container.'),
  'Type?': DlnaProfileTypeSchema.describe('Gets or sets the DLNA profile type.'),
  'VideoCodec?': type('string').describe('Gets or sets the video codec.'),
  'AudioCodec?': type('string').describe('Gets or sets the audio codec.'),
  'Protocol?': MediaStreamProtocolSchema.describe(
    'Media streaming protocol.\nLowercase for backwards compatibility.',
  ),
  'EstimateContentLength?': type('boolean').describe(
    'Gets or sets a value indicating whether the content length should be estimated.',
  ),
  'EnableMpegtsM2TsMode?': type('boolean').describe(
    'Gets or sets a value indicating whether M2TS mode is enabled.',
  ),
  'TranscodeSeekInfo?': TranscodeSeekInfoSchema.describe(
    'Gets or sets the transcoding seek info mode.',
  ),
  'CopyTimestamps?': type('boolean').describe(
    'Gets or sets a value indicating whether timestamps should be copied.',
  ),
  'Context?': EncodingContextSchema.describe('Gets or sets the encoding context.'),
  'EnableSubtitlesInManifest?': type('boolean').describe(
    'Gets or sets a value indicating whether subtitles are allowed in the manifest.',
  ),
  'MaxAudioChannels?': type('string | null').describe('Gets or sets the maximum audio channels.'),
  'MinSegments?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the minimum amount of segments.',
  ),
  'SegmentLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the segment length.',
  ),
  'BreakOnNonKeyFrames?': type('boolean | null').describe(
    'Gets or sets a value indicating whether breaking the video stream on non-keyframes is supported.',
  ),
  'Conditions?': type(ProfileConditionSchema)
    .array()
    .describe('Gets or sets the profile conditions.'),
  'EnableAudioVbrEncoding?': type('boolean').describe(
    'Gets or sets a value indicating whether variable bitrate encoding is supported.',
  ),
  '+': 'reject',
})
  .describe(
    'A class for transcoding profile information.\nNote for client developers: Conditions defined in MediaBrowser.Model.Dlna.CodecProfile has higher priority and can override values defined here.',
  )
  .configure({ ref: 'TranscodingProfile' })

export type TranscodingProfile = typeof TranscodingProfileSchema.infer

export const ContainerProfileSchema = type({
  'Type?': DlnaProfileTypeSchema.describe(
    'Gets or sets the MediaBrowser.Model.Dlna.DlnaProfileType which this container must meet.',
  ),
  'Conditions?': type(ProfileConditionSchema)
    .array()
    .describe(
      'Gets or sets the list of MediaBrowser.Model.Dlna.ProfileCondition which this container will be applied to.',
    ),
  'Container?': type('string | null').describe(
    'Gets or sets the container(s) which this container must meet.',
  ),
  'SubContainer?': type('string | null').describe(
    'Gets or sets the sub container(s) which this container must meet.',
  ),
  '+': 'reject',
})
  .describe('Defines the MediaBrowser.Model.Dlna.ContainerProfile.')
  .configure({ ref: 'ContainerProfile' })

export type ContainerProfile = typeof ContainerProfileSchema.infer

export const CodecTypeSchema = type("'Video' | 'VideoAudio' | 'Audio'")
  .describe('The codec type of a codec profile.')
  .configure({ ref: 'CodecType' })

export type CodecType = typeof CodecTypeSchema.infer

export const CodecProfileSchema = type({
  'Type?': CodecTypeSchema.describe(
    'Gets or sets the MediaBrowser.Model.Dlna.CodecType which this container must meet.',
  ),
  'Conditions?': type(ProfileConditionSchema)
    .array()
    .describe(
      'Gets or sets the list of MediaBrowser.Model.Dlna.ProfileCondition which this profile must meet.',
    ),
  'ApplyConditions?': type(ProfileConditionSchema)
    .array()
    .describe(
      'Gets or sets the list of MediaBrowser.Model.Dlna.ProfileCondition to apply if this profile is met.',
    ),
  'Codec?': type('string | null').describe(
    'Gets or sets the codec(s) that this profile applies to.',
  ),
  'Container?': type('string | null').describe(
    'Gets or sets the container(s) which this profile will be applied to.',
  ),
  'SubContainer?': type('string | null').describe(
    'Gets or sets the sub-container(s) which this profile will be applied to.',
  ),
  '+': 'reject',
})
  .describe('Defines the MediaBrowser.Model.Dlna.CodecProfile.')
  .configure({ ref: 'CodecProfile' })

export type CodecProfile = typeof CodecProfileSchema.infer

export const SubtitleProfileSchema = type({
  'Format?': type('string | null').describe('Gets or sets the format.'),
  'Method?': SubtitleDeliveryMethodSchema.describe('Gets or sets the delivery method.'),
  'DidlMode?': type('string | null').describe('Gets or sets the DIDL mode.'),
  'Language?': type('string | null').describe('Gets or sets the language.'),
  'Container?': type('string | null').describe('Gets or sets the container.'),
  '+': 'reject',
})
  .describe('A class for subtitle profile information.')
  .configure({ ref: 'SubtitleProfile' })

export type SubtitleProfile = typeof SubtitleProfileSchema.infer

export const DeviceProfileSchema = type({
  'Name?': type('string | null').describe(
    'Gets or sets the name of this device profile. User profiles must have a unique name.',
  ),
  'Id?': type('string.uuid | null').describe('Gets or sets the unique internal identifier.'),
  'MaxStreamingBitrate?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the maximum allowed bitrate for all streamed content.'),
  'MaxStaticBitrate?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'Gets or sets the maximum allowed bitrate for statically streamed content (= direct played files).',
  ),
  'MusicStreamingTranscodingBitrate?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the maximum allowed bitrate for transcoded music streams.'),
  'MaxStaticMusicBitrate?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'Gets or sets the maximum allowed bitrate for statically streamed (= direct played) music files.',
  ),
  'DirectPlayProfiles?': type(DirectPlayProfileSchema)
    .array()
    .describe('Gets or sets the direct play profiles.'),
  'TranscodingProfiles?': type(TranscodingProfileSchema)
    .array()
    .describe('Gets or sets the transcoding profiles.'),
  'ContainerProfiles?': type(ContainerProfileSchema)
    .array()
    .describe(
      'Gets or sets the container profiles. Failing to meet these optional conditions causes transcoding to occur.',
    ),
  'CodecProfiles?': type(CodecProfileSchema).array().describe('Gets or sets the codec profiles.'),
  'SubtitleProfiles?': type(SubtitleProfileSchema)
    .array()
    .describe('Gets or sets the subtitle profiles.'),
  '+': 'reject',
})
  .describe(
    'A MediaBrowser.Model.Dlna.DeviceProfile represents a set of metadata which determines which content a certain device is able to play.\n\n\nSpecifically, it defines the supported <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.ContainerProfiles">containers</see> and\n<see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.CodecProfiles">codecs</see> (video and/or audio, including codec profiles and levels)\nthe device is able to direct play (without transcoding or remuxing),\nas well as which <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.TranscodingProfiles">containers/codecs to transcode to</see> in case it isn\'t.',
  )
  .configure({ ref: 'DeviceProfile' })

export type DeviceProfile = typeof DeviceProfileSchema.infer

export const ClientCapabilitiesDtoSchema = type({
  'PlayableMediaTypes?': type(MediaTypeSchema)
    .array()
    .describe('Gets or sets the list of playable media types.'),
  'SupportedCommands?': type(GeneralCommandTypeSchema)
    .array()
    .describe('Gets or sets the list of supported commands.'),
  'SupportsMediaControl?': type('boolean').describe(
    'Gets or sets a value indicating whether session supports media control.',
  ),
  'SupportsPersistentIdentifier?': type('boolean').describe(
    'Gets or sets a value indicating whether session supports a persistent identifier.',
  ),
  'DeviceProfile?': type(DeviceProfileSchema)
    .or('null')
    .describe('Gets or sets the device profile.'),
  'AppStoreUrl?': type('string | null').describe('Gets or sets the app store url.'),
  'IconUrl?': type('string | null').describe('Gets or sets the icon url.'),
  '+': 'reject',
})
  .describe('Client capabilities dto.')
  .configure({ ref: 'ClientCapabilitiesDto' })

export type ClientCapabilitiesDto = typeof ClientCapabilitiesDtoSchema.infer

export const HardwareAccelerationTypeSchema = type(
  "'none' | 'amf' | 'qsv' | 'nvenc' | 'v4l2m2m' | 'vaapi' | 'videotoolbox' | 'rkmpp'",
)
  .describe('Enum containing hardware acceleration types.')
  .configure({ ref: 'HardwareAccelerationType' })

export type HardwareAccelerationType = typeof HardwareAccelerationTypeSchema.infer

export const TranscodeReasonSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'TranscodeReason' })

export type TranscodeReason = typeof TranscodeReasonSchema.infer

export const TranscodingInfoSchema = type({
  'AudioCodec?': type('string | null').describe('Gets or sets the thread count used for encoding.'),
  'VideoCodec?': type('string | null').describe('Gets or sets the thread count used for encoding.'),
  'Container?': type('string | null').describe('Gets or sets the thread count used for encoding.'),
  'IsVideoDirect?': type('boolean').describe(
    'Gets or sets a value indicating whether the video is passed through.',
  ),
  'IsAudioDirect?': type('boolean').describe(
    'Gets or sets a value indicating whether the audio is passed through.',
  ),
  'Bitrate?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the bitrate.',
  ),
  'Framerate?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .or('null')
    .describe('Gets or sets the framerate.'),
  'CompletionPercentage?': type('number | null').describe(
    'Gets or sets the completion percentage.',
  ),
  'Width?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the video width.',
  ),
  'Height?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the video height.',
  ),
  'AudioChannels?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the audio channels.'),
  'HardwareAccelerationType?': type(HardwareAccelerationTypeSchema)
    .or('null')
    .describe('Gets or sets the hardware acceleration type.'),
  'TranscodeReasons?': type(TranscodeReasonSchema)
    .array()
    .describe('Gets or sets the transcode reasons.'),
  '+': 'reject',
})
  .describe('Class holding information on a running transcode.')
  .configure({ ref: 'TranscodingInfo' })

export type TranscodingInfo = typeof TranscodingInfoSchema.infer

export const QueueItemSchema = type({
  'Id?': type('string.uuid').describe('Gets or sets the item id.'),
  'PlaylistItemId?': type('string | null').describe('Gets or sets the playlist item id.'),
  '+': 'reject',
})
  .describe('An item in a play queue.')
  .configure({ ref: 'QueueItem' })

export type QueueItem = typeof QueueItemSchema.infer

export const SessionInfoDtoSchema = type({
  'PlayState?': type(PlayerStateInfoSchema).or('null').describe('Gets or sets the play state.'),
  'AdditionalUsers?': type(type(SessionUserInfoSchema).array())
    .or('null')
    .describe('Gets or sets the additional users.'),
  'Capabilities?': type(ClientCapabilitiesDtoSchema)
    .or('null')
    .describe('Gets or sets the client capabilities.'),
  'RemoteEndPoint?': type('string | null').describe('Gets or sets the remote end point.'),
  'PlayableMediaTypes?': type(MediaTypeSchema)
    .array()
    .describe('Gets or sets the playable media types.'),
  'Id?': type('string | null').describe('Gets or sets the id.'),
  'UserId?': type('string.uuid').describe('Gets or sets the user id.'),
  'UserName?': type('string | null').describe('Gets or sets the username.'),
  'Client?': type('string | null').describe('Gets or sets the type of the client.'),
  'LastActivityDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the last activity date.'),
  'LastPlaybackCheckIn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the last playback check in.'),
  'LastPausedDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the last paused date.'),
  'DeviceName?': type('string | null').describe('Gets or sets the name of the device.'),
  'DeviceType?': type('string | null').describe('Gets or sets the type of the device.'),
  'NowPlayingItem?': type(BaseItemDtoSchema)
    .or('null')
    .describe('Gets or sets the now playing item.'),
  'NowViewingItem?': type(BaseItemDtoSchema)
    .or('null')
    .describe('Gets or sets the now viewing item.'),
  'DeviceId?': type('string | null').describe('Gets or sets the device id.'),
  'ApplicationVersion?': type('string | null').describe('Gets or sets the application version.'),
  'TranscodingInfo?': type(TranscodingInfoSchema)
    .or('null')
    .describe('Gets or sets the transcoding info.'),
  'IsActive?': type('boolean').describe(
    'Gets or sets a value indicating whether this session is active.',
  ),
  'SupportsMediaControl?': type('boolean').describe(
    'Gets or sets a value indicating whether the session supports media control.',
  ),
  'SupportsRemoteControl?': type('boolean').describe(
    'Gets or sets a value indicating whether the session supports remote control.',
  ),
  'NowPlayingQueue?': type(type(QueueItemSchema).array())
    .or('null')
    .describe('Gets or sets the now playing queue.'),
  'HasCustomDeviceName?': type('boolean').describe(
    'Gets or sets a value indicating whether this session has a custom device name.',
  ),
  'PlaylistItemId?': type('string | null').describe('Gets or sets the playlist item id.'),
  'ServerId?': type('string | null').describe('Gets or sets the server id.'),
  'UserPrimaryImageTag?': type('string | null').describe(
    'Gets or sets the user primary image tag.',
  ),
  'SupportedCommands?': type(GeneralCommandTypeSchema)
    .array()
    .describe('Gets or sets the supported commands.'),
  '+': 'reject',
})
  .describe('Session info DTO.')
  .configure({ ref: 'SessionInfoDto' })

export type SessionInfoDto = typeof SessionInfoDtoSchema.infer

export const AuthenticationResultSchema = type({
  'User?': type(UserDtoSchema).or('null').describe('Class UserDto.'),
  'SessionInfo?': type(SessionInfoDtoSchema).or('null').describe('Session info DTO.'),
  'AccessToken?': type('string | null').describe('Gets or sets the access token.'),
  'ServerId?': type('string | null').describe('Gets or sets the server id.'),
  '+': 'reject',
})
  .describe('A class representing an authentication result.')
  .configure({ ref: 'AuthenticationResult' })

export type AuthenticationResult = typeof AuthenticationResultSchema.infer

export const BackupOptionsDtoSchema = type({
  'Metadata?': type('boolean').describe(
    'Gets or sets a value indicating whether the archive contains the Metadata contents.',
  ),
  'Trickplay?': type('boolean').describe(
    'Gets or sets a value indicating whether the archive contains the Trickplay contents.',
  ),
  'Subtitles?': type('boolean').describe(
    'Gets or sets a value indicating whether the archive contains the Subtitle contents.',
  ),
  'Database?': type('boolean').describe(
    'Gets or sets a value indicating whether the archive contains the Database contents.',
  ),
  '+': 'reject',
})
  .describe('Defines the optional contents of the backup archive.')
  .configure({ ref: 'BackupOptionsDto' })

export type BackupOptionsDto = typeof BackupOptionsDtoSchema.infer

export const BackupManifestDtoSchema = type({
  ServerVersion: type('string').describe(
    'Gets or sets the jellyfin version this backup was created with.',
  ),
  BackupEngineVersion: type('string').describe(
    'Gets or sets the backup engine version this backup was created with.',
  ),
  DateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the date this backup was created with.'),
  Path: type('string').describe('Gets or sets the path to the backup on the system.'),
  Options: BackupOptionsDtoSchema.describe('Gets or sets the contents of the backup archive.'),
  '+': 'reject',
})
  .describe('Manifest type for backups internal structure.')
  .configure({ ref: 'BackupManifestDto' })

export type BackupManifestDto = typeof BackupManifestDtoSchema.infer

export const BackupRestoreRequestDtoSchema = type({
  ArchiveFileName: type('string').describe(
    'Gets or Sets the name of the backup archive to restore from. Must be present in MediaBrowser.Common.Configuration.IApplicationPaths.BackupPath.',
  ),
  '+': 'reject',
})
  .describe('Defines properties used to start a restore process.')
  .configure({ ref: 'BackupRestoreRequestDto' })

export type BackupRestoreRequestDto = typeof BackupRestoreRequestDtoSchema.infer

export const BaseItemDtoQueryResultSchema = type({
  'Items?': type(BaseItemDtoSchema).array().describe('Gets or sets the items.'),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the total number of records available.'),
  'StartIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the index of the first record in Items.',
  ),
  '+': 'reject',
})
  .describe('Query result container.')
  .configure({ ref: 'BaseItemDtoQueryResult' })

export type BaseItemDtoQueryResult = typeof BaseItemDtoQueryResultSchema.infer

export const BasePluginConfigurationSchema = type({ '+': 'reject' })
  .describe('Class BasePluginConfiguration.')
  .configure({ ref: 'BasePluginConfiguration' })

export type BasePluginConfiguration = typeof BasePluginConfigurationSchema.infer

export const BookInfoSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'OriginalTitle?': type('string | null').describe('Gets or sets the original title.'),
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'ProviderIds?': type(type({ '[string]': 'string | null' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'IsAutomated?': 'boolean',
  'SeriesName?': type('string | null').describe(
    'Gets or sets the name of the series the book belongs to.',
  ),
  '+': 'reject',
})
  .describe('The lookup info for books.')
  .configure({ ref: 'BookInfo' })

export type BookInfo = typeof BookInfoSchema.infer

export const BookInfoRemoteSearchQuerySchema = type({
  'SearchInfo?': type(BookInfoSchema).or('null').describe('The lookup info for books.'),
  'ItemId?': 'string.uuid',
  'SearchProviderName?': type('string | null').describe(
    'Gets or sets the provider name to search within if set.',
  ),
  'IncludeDisabledProviders?': type('boolean').describe(
    'Gets or sets a value indicating whether disabled providers should be included.',
  ),
  '+': 'reject',
}).configure({ ref: 'BookInfoRemoteSearchQuery' })

export type BookInfoRemoteSearchQuery = typeof BookInfoRemoteSearchQuerySchema.infer

export const BoxSetInfoSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'OriginalTitle?': type('string | null').describe('Gets or sets the original title.'),
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'ProviderIds?': type(type({ '[string]': 'string | null' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'IsAutomated?': 'boolean',
  '+': 'reject',
})
  .describe('The lookup info for box sets.')
  .configure({ ref: 'BoxSetInfo' })

export type BoxSetInfo = typeof BoxSetInfoSchema.infer

export const BoxSetInfoRemoteSearchQuerySchema = type({
  'SearchInfo?': type(BoxSetInfoSchema).or('null').describe('The lookup info for box sets.'),
  'ItemId?': 'string.uuid',
  'SearchProviderName?': type('string | null').describe(
    'Gets or sets the provider name to search within if set.',
  ),
  'IncludeDisabledProviders?': type('boolean').describe(
    'Gets or sets a value indicating whether disabled providers should be included.',
  ),
  '+': 'reject',
}).configure({ ref: 'BoxSetInfoRemoteSearchQuery' })

export type BoxSetInfoRemoteSearchQuery = typeof BoxSetInfoRemoteSearchQuerySchema.infer

export const BrandingOptionsDtoSchema = type({
  'LoginDisclaimer?': type('string | null').describe('Gets or sets the login disclaimer.'),
  'CustomCss?': type('string | null').describe('Gets or sets the custom CSS.'),
  'SplashscreenEnabled?': type('boolean').describe(
    'Gets or sets a value indicating whether to enable the splashscreen.',
  ),
  '+': 'reject',
})
  .describe(
    'The branding options DTO for API use.\nThis DTO excludes SplashscreenLocation to prevent it from being updated via API.',
  )
  .configure({ ref: 'BrandingOptionsDto' })

export type BrandingOptionsDto = typeof BrandingOptionsDtoSchema.infer

export const BufferRequestDtoSchema = type({
  'When?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets when the request has been made by the client.'),
  'PositionTicks?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the position ticks.'),
  'IsPlaying?': type('boolean').describe(
    'Gets or sets a value indicating whether the client playback is unpaused.',
  ),
  'PlaylistItemId?': type('string.uuid').describe(
    'Gets or sets the playlist item identifier of the playing item.',
  ),
  '+': 'reject',
})
  .describe('Class BufferRequestDto.')
  .configure({ ref: 'BufferRequestDto' })

export type BufferRequestDto = typeof BufferRequestDtoSchema.infer

export const CastReceiverApplicationSchema = type({
  Id: type('string').describe('Gets or sets the cast receiver application id.'),
  Name: type('string').describe('Gets or sets the cast receiver application name.'),
  '+': 'reject',
})
  .describe('The cast receiver application model.')
  .configure({ ref: 'CastReceiverApplication' })

export type CastReceiverApplication = typeof CastReceiverApplicationSchema.infer

export const ChannelMediaTypeSchema = type("'Audio' | 'Video' | 'Photo'").configure({
  ref: 'ChannelMediaType',
})

export type ChannelMediaType = typeof ChannelMediaTypeSchema.infer

export const ChannelMediaContentTypeSchema = type(
  "'Clip' | 'Podcast' | 'Trailer' | 'Movie' | 'Episode' | 'Song' | 'MovieExtra' | 'TvExtra'",
).configure({ ref: 'ChannelMediaContentType' })

export type ChannelMediaContentType = typeof ChannelMediaContentTypeSchema.infer

export const ChannelItemSortFieldSchema = type(
  "'Name' | 'CommunityRating' | 'PremiereDate' | 'DateCreated' | 'Runtime' | 'PlayCount' | 'CommunityPlayCount'",
).configure({ ref: 'ChannelItemSortField' })

export type ChannelItemSortField = typeof ChannelItemSortFieldSchema.infer

export const ChannelFeaturesSchema = type({
  'Name?': type('string').describe('Gets or sets the name.'),
  'Id?': type('string.uuid').describe('Gets or sets the identifier.'),
  'CanSearch?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance can search.',
  ),
  'MediaTypes?': type(ChannelMediaTypeSchema).array().describe('Gets or sets the media types.'),
  'ContentTypes?': type(ChannelMediaContentTypeSchema)
    .array()
    .describe('Gets or sets the content types.'),
  'MaxPageSize?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the maximum number of records the channel allows retrieving at a time.'),
  'AutoRefreshLevels?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the automatic refresh levels.'),
  'DefaultSortFields?': type(ChannelItemSortFieldSchema)
    .array()
    .describe('Gets or sets the default sort orders.'),
  'SupportsSortOrderToggle?': type('boolean').describe(
    'Gets or sets a value indicating whether a sort ascending/descending toggle is supported.',
  ),
  'SupportsLatestMedia?': type('boolean').describe(
    'Gets or sets a value indicating whether [supports latest media].',
  ),
  'CanFilter?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance can filter.',
  ),
  'SupportsContentDownloading?': type('boolean').describe(
    'Gets or sets a value indicating whether [supports content downloading].',
  ),
  '+': 'reject',
}).configure({ ref: 'ChannelFeatures' })

export type ChannelFeatures = typeof ChannelFeaturesSchema.infer

export const TunerChannelMappingSchema = type({
  'Name?': 'string | null',
  'ProviderChannelName?': 'string | null',
  'ProviderChannelId?': 'string | null',
  'Id?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TunerChannelMapping' })

export type TunerChannelMapping = typeof TunerChannelMappingSchema.infer

export const NameIdPairSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Id?': type('string | null').describe('Gets or sets the identifier.'),
  '+': 'reject',
}).configure({ ref: 'NameIdPair' })

export type NameIdPair = typeof NameIdPairSchema.infer

export const NameValuePairSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Value?': type('string | null').describe('Gets or sets the value.'),
  '+': 'reject',
}).configure({ ref: 'NameValuePair' })

export type NameValuePair = typeof NameValuePairSchema.infer

export const ChannelMappingOptionsDtoSchema = type({
  TunerChannels: type(TunerChannelMappingSchema)
    .array()
    .describe('Gets or sets list of tuner channels.'),
  ProviderChannels: type(NameIdPairSchema)
    .array()
    .describe('Gets or sets list of provider channels.'),
  'Mappings?': type(NameValuePairSchema).array().describe('Gets or sets list of mappings.'),
  'ProviderName?': type('string | null').describe('Gets or sets provider name.'),
  '+': 'reject',
})
  .describe('Channel mapping options dto.')
  .configure({ ref: 'ChannelMappingOptionsDto' })

export type ChannelMappingOptionsDto = typeof ChannelMappingOptionsDtoSchema.infer

export const ClientLogDocumentResponseDtoSchema = type({
  'FileName?': type('string').describe('Gets the resulting filename.'),
  '+': 'reject',
})
  .describe('Client log document response dto.')
  .configure({ ref: 'ClientLogDocumentResponseDto' })

export type ClientLogDocumentResponseDto = typeof ClientLogDocumentResponseDtoSchema.infer

export const CollectionCreationResultSchema = type({
  'Id?': 'string.uuid',
  '+': 'reject',
}).configure({ ref: 'CollectionCreationResult' })

export type CollectionCreationResult = typeof CollectionCreationResultSchema.infer

export const CollectionTypeOptionsSchema = type(
  "'movies' | 'tvshows' | 'music' | 'musicvideos' | 'homevideos' | 'boxsets' | 'books' | 'mixed'",
)
  .describe('The collection type options.')
  .configure({ ref: 'CollectionTypeOptions' })

export type CollectionTypeOptions = typeof CollectionTypeOptionsSchema.infer

export const ConfigurationPageInfoSchema = type({
  'Name?': type('string').describe('Gets or sets the name.'),
  'EnableInMainMenu?': type('boolean').describe(
    'Gets or sets a value indicating whether the configurations page is enabled in the main menu.',
  ),
  'MenuSection?': type('string | null').describe('Gets or sets the menu section.'),
  'MenuIcon?': type('string | null').describe('Gets or sets the menu icon.'),
  'DisplayName?': type('string | null').describe('Gets or sets the display name.'),
  'PluginId?': type('string.uuid | null').describe('Gets or sets the plugin id.'),
  '+': 'reject',
})
  .describe('The configuration page info.')
  .configure({ ref: 'ConfigurationPageInfo' })

export type ConfigurationPageInfo = typeof ConfigurationPageInfoSchema.infer

export const CountryInfoSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'DisplayName?': type('string | null').describe('Gets or sets the display name.'),
  'TwoLetterISORegionName?': type('string | null').describe(
    'Gets or sets the name of the two letter ISO region.',
  ),
  'ThreeLetterISORegionName?': type('string | null').describe(
    'Gets or sets the name of the three letter ISO region.',
  ),
  '+': 'reject',
})
  .describe('Class CountryInfo.')
  .configure({ ref: 'CountryInfo' })

export type CountryInfo = typeof CountryInfoSchema.infer

export const PlaylistUserPermissionsSchema = type({
  'UserId?': type('string.uuid').describe('Gets or sets the user id.'),
  'CanEdit?': type('boolean').describe(
    'Gets or sets a value indicating whether the user has edit permissions.',
  ),
  '+': 'reject',
})
  .describe('Class to hold data on user permissions for playlists.')
  .configure({ ref: 'PlaylistUserPermissions' })

export type PlaylistUserPermissions = typeof PlaylistUserPermissionsSchema.infer

export const CreatePlaylistDtoSchema = type({
  Name: type('string').describe('Gets or sets the name of the new playlist.'),
  'Ids?': type('string.uuid[]').describe('Gets or sets item ids to add to the playlist.'),
  'UserId?': type('string.uuid | null').describe('Gets or sets the user id.'),
  'MediaType?': type(MediaTypeSchema).or('null').describe('Gets or sets the media type.'),
  'Users?': type(PlaylistUserPermissionsSchema)
    .array()
    .describe('Gets or sets the playlist users.'),
  'IsPublic?': type('boolean').describe(
    'Gets or sets a value indicating whether the playlist is public.',
  ),
  '+': 'reject',
})
  .describe('Create new playlist dto.')
  .configure({ ref: 'CreatePlaylistDto' })

export type CreatePlaylistDto = typeof CreatePlaylistDtoSchema.infer

export const CreateUserByNameSchema = type({
  Name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Gets or sets the username.'),
  'Password?': type('string | null').describe('Gets or sets the password.'),
  '+': 'reject',
})
  .describe('The create user by name request body.')
  .configure({ ref: 'CreateUserByName' })

export type CreateUserByName = typeof CreateUserByNameSchema.infer

export const CultureDtoSchema = type({
  'Name?': type('string').describe('Gets the name.'),
  'DisplayName?': type('string').describe('Gets the display name.'),
  'TwoLetterISOLanguageName?': type('string').describe(
    'Gets the name of the two letter ISO language.',
  ),
  'ThreeLetterISOLanguageName?': type('string | null').describe(
    'Gets the name of the three letter ISO language.',
  ),
  'ThreeLetterISOLanguageNames?': 'string[]',
  '+': 'reject',
})
  .describe('Class CultureDto.')
  .configure({ ref: 'CultureDto' })

export type CultureDto = typeof CultureDtoSchema.infer

export const CustomDatabaseOptionSchema = type({
  Key: type('string').describe('Gets or sets the key of the value.'),
  Value: type('string').describe('Gets or sets the value.'),
  '+': 'reject',
})
  .describe('The custom value option for custom database providers.')
  .configure({ ref: 'CustomDatabaseOption' })

export type CustomDatabaseOption = typeof CustomDatabaseOptionSchema.infer

export const CustomDatabaseOptionsSchema = type({
  PluginName: type('string').describe(
    'Gets or sets the Plugin name to search for database providers.',
  ),
  PluginAssembly: type('string').describe(
    'Gets or sets the plugin assembly to search for providers.',
  ),
  ConnectionString: type('string').describe(
    'Gets or sets the connection string for the custom database provider.',
  ),
  'Options?': type(CustomDatabaseOptionSchema)
    .array()
    .describe('Gets or sets the list of extra options for the custom provider.'),
  '+': 'reject',
})
  .describe('Defines the options for a custom database connector.')
  .configure({ ref: 'CustomDatabaseOptions' })

export type CustomDatabaseOptions = typeof CustomDatabaseOptionsSchema.infer

export const DatabaseLockingBehaviorTypesSchema = type("'NoLock' | 'Pessimistic' | 'Optimistic'")
  .describe('Defines all possible methods for locking database access for concurrent queries.')
  .configure({ ref: 'DatabaseLockingBehaviorTypes' })

export type DatabaseLockingBehaviorTypes = typeof DatabaseLockingBehaviorTypesSchema.infer

export const DatabaseConfigurationOptionsSchema = type({
  DatabaseType: type('string').describe('Gets or Sets the type of database jellyfin should use.'),
  'CustomProviderOptions?': type(CustomDatabaseOptionsSchema)
    .or('null')
    .describe('Gets or sets the options required to use a custom database provider.'),
  'LockingBehavior?': DatabaseLockingBehaviorTypesSchema.describe(
    'Gets or Sets the kind of locking behavior jellyfin should perform. Possible options are "NoLock", "Pessimistic", "Optimistic".\nDefaults to "NoLock".',
  ),
  '+': 'reject',
})
  .describe('Options to configure jellyfins managed database.')
  .configure({ ref: 'DatabaseConfigurationOptions' })

export type DatabaseConfigurationOptions = typeof DatabaseConfigurationOptionsSchema.infer

export const DayPatternSchema = type("'Daily' | 'Weekdays' | 'Weekends'")
  .describe('The day pattern of a recurring timer.')
  .configure({ ref: 'DayPattern' })

export type DayPattern = typeof DayPatternSchema.infer

export const DefaultDirectoryBrowserInfoDtoSchema = type({
  'Path?': type('string | null').describe('Gets or sets the path.'),
  '+': 'reject',
})
  .describe('Default directory browser info.')
  .configure({ ref: 'DefaultDirectoryBrowserInfoDto' })

export type DefaultDirectoryBrowserInfoDto = typeof DefaultDirectoryBrowserInfoDtoSchema.infer

export const DeinterlaceMethodSchema = type("'yadif' | 'bwdif'")
  .describe('Enum containing deinterlace methods.')
  .configure({ ref: 'DeinterlaceMethod' })

export type DeinterlaceMethod = typeof DeinterlaceMethodSchema.infer

export const DeviceInfoDtoSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'CustomName?': type('string | null').describe('Gets or sets the custom name.'),
  'AccessToken?': type('string | null').describe('Gets or sets the access token.'),
  'Id?': type('string | null').describe('Gets or sets the identifier.'),
  'LastUserName?': type('string | null').describe('Gets or sets the last name of the user.'),
  'AppName?': type('string | null').describe('Gets or sets the name of the application.'),
  'AppVersion?': type('string | null').describe('Gets or sets the application version.'),
  'LastUserId?': type('string.uuid | null').describe('Gets or sets the last user identifier.'),
  'DateLastActivity?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the date last modified.'),
  'Capabilities?': ClientCapabilitiesDtoSchema.describe('Gets or sets the capabilities.'),
  'IconUrl?': type('string | null').describe('Gets or sets the icon URL.'),
  '+': 'reject',
})
  .describe('A DTO representing device information.')
  .configure({ ref: 'DeviceInfoDto' })

export type DeviceInfoDto = typeof DeviceInfoDtoSchema.infer

export const DeviceInfoDtoQueryResultSchema = type({
  'Items?': type(DeviceInfoDtoSchema).array().describe('Gets or sets the items.'),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the total number of records available.'),
  'StartIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the index of the first record in Items.',
  ),
  '+': 'reject',
})
  .describe('Query result container.')
  .configure({ ref: 'DeviceInfoDtoQueryResult' })

export type DeviceInfoDtoQueryResult = typeof DeviceInfoDtoQueryResultSchema.infer

export const DeviceOptionsDtoSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the id.',
  ),
  'DeviceId?': type('string | null').describe('Gets or sets the device id.'),
  'CustomName?': type('string | null').describe('Gets or sets the custom name.'),
  '+': 'reject',
})
  .describe('A dto representing custom options for a device.')
  .configure({ ref: 'DeviceOptionsDto' })

export type DeviceOptionsDto = typeof DeviceOptionsDtoSchema.infer

export const ScrollDirectionSchema = type("'Horizontal' | 'Vertical'")
  .describe('An enum representing the axis that should be scrolled.')
  .configure({ ref: 'ScrollDirection' })

export type ScrollDirection = typeof ScrollDirectionSchema.infer

export const SortOrderSchema = type("'Ascending' | 'Descending'")
  .describe('An enum representing the sorting order.')
  .configure({ ref: 'SortOrder' })

export type SortOrder = typeof SortOrderSchema.infer

export const DisplayPreferencesDtoSchema = type({
  'Id?': type('string | null').describe('Gets or sets the user id.'),
  'ViewType?': type('string | null').describe('Gets or sets the type of the view.'),
  'SortBy?': type('string | null').describe('Gets or sets the sort by.'),
  'IndexBy?': type('string | null').describe('Gets or sets the index by.'),
  'RememberIndexing?': type('boolean').describe(
    'Gets or sets a value indicating whether [remember indexing].',
  ),
  'PrimaryImageHeight?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the height of the primary image.'),
  'PrimaryImageWidth?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the width of the primary image.'),
  'CustomPrefs?': type({ '[string]': 'string | null' }).describe('Gets or sets the custom prefs.'),
  'ScrollDirection?': ScrollDirectionSchema.describe('Gets or sets the scroll direction.'),
  'ShowBackdrop?': type('boolean').describe(
    'Gets or sets a value indicating whether to show backdrops on this item.',
  ),
  'RememberSorting?': type('boolean').describe(
    'Gets or sets a value indicating whether [remember sorting].',
  ),
  'SortOrder?': SortOrderSchema.describe('Gets or sets the sort order.'),
  'ShowSidebar?': type('boolean').describe(
    'Gets or sets a value indicating whether [show sidebar].',
  ),
  'Client?': type('string | null').describe('Gets or sets the client.'),
  '+': 'reject',
})
  .describe('Defines the display preferences for any item that supports them (usually Folders).')
  .configure({ ref: 'DisplayPreferencesDto' })

export type DisplayPreferencesDto = typeof DisplayPreferencesDtoSchema.infer

export const DownMixStereoAlgorithmsSchema = type(
  "'None' | 'Dave750' | 'NightmodeDialogue' | 'Rfc7845' | 'Ac4'",
)
  .describe('An enum representing an algorithm to downmix surround sound to stereo.')
  .configure({ ref: 'DownMixStereoAlgorithms' })

export type DownMixStereoAlgorithms = typeof DownMixStereoAlgorithmsSchema.infer

export const EncoderPresetSchema = type(
  "'auto' | 'placebo' | 'veryslow' | 'slower' | 'slow' | 'medium' | 'fast' | 'faster' | 'veryfast' | 'superfast' | 'ultrafast'",
)
  .describe('Enum containing encoder presets.')
  .configure({ ref: 'EncoderPreset' })

export type EncoderPreset = typeof EncoderPresetSchema.infer

export const TonemappingAlgorithmSchema = type(
  "'none' | 'clip' | 'linear' | 'gamma' | 'reinhard' | 'hable' | 'mobius' | 'bt2390'",
)
  .describe('Enum containing tonemapping algorithms.')
  .configure({ ref: 'TonemappingAlgorithm' })

export type TonemappingAlgorithm = typeof TonemappingAlgorithmSchema.infer

export const TonemappingModeSchema = type("'auto' | 'max' | 'rgb' | 'lum' | 'itp'")
  .describe('Enum containing tonemapping modes.')
  .configure({ ref: 'TonemappingMode' })

export type TonemappingMode = typeof TonemappingModeSchema.infer

export const TonemappingRangeSchema = type("'auto' | 'tv' | 'pc'")
  .describe('Enum containing tonemapping ranges.')
  .configure({ ref: 'TonemappingRange' })

export type TonemappingRange = typeof TonemappingRangeSchema.infer

export const HlsAudioSeekStrategySchema = type("'TrimCopiedAudio' | 'TranscodeAudio'")
  .describe(
    'An enum representing the options to seek the input audio stream when\ntranscoding HLS segments.',
  )
  .configure({ ref: 'HlsAudioSeekStrategy' })

export type HlsAudioSeekStrategy = typeof HlsAudioSeekStrategySchema.infer

export const EncodingOptionsSchema = type({
  'EncodingThreadCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the thread count used for encoding.'),
  'TranscodingTempPath?': type('string | null').describe(
    'Gets or sets the temporary transcoding path.',
  ),
  'FallbackFontPath?': type('string | null').describe(
    'Gets or sets the path to the fallback font.',
  ),
  'EnableFallbackFont?': type('boolean').describe(
    'Gets or sets a value indicating whether to use the fallback font.',
  ),
  'EnableAudioVbr?': type('boolean').describe(
    'Gets or sets a value indicating whether audio VBR is enabled.',
  ),
  'DownMixAudioBoost?': type('number').describe(
    'Gets or sets the audio boost applied when downmixing audio.',
  ),
  'DownMixStereoAlgorithm?': DownMixStereoAlgorithmsSchema.describe(
    'Gets or sets the algorithm used for downmixing audio to stereo.',
  ),
  'MaxMuxingQueueSize?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the maximum size of the muxing queue.'),
  'EnableThrottling?': type('boolean').describe(
    'Gets or sets a value indicating whether throttling is enabled.',
  ),
  'ThrottleDelaySeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the delay after which throttling happens.'),
  'EnableSegmentDeletion?': type('boolean').describe(
    'Gets or sets a value indicating whether segment deletion is enabled.',
  ),
  'SegmentKeepSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets seconds for which segments should be kept before being deleted.'),
  'HardwareAccelerationType?': HardwareAccelerationTypeSchema.describe(
    'Gets or sets the hardware acceleration type.',
  ),
  'EncoderAppPath?': type('string | null').describe(
    'Gets or sets the FFmpeg path as set by the user via the UI.',
  ),
  'EncoderAppPathDisplay?': type('string | null').describe(
    'Gets or sets the current FFmpeg path being used by the system and displayed on the transcode page.',
  ),
  'VaapiDevice?': type('string | null').describe('Gets or sets the VA-API device.'),
  'QsvDevice?': type('string | null').describe('Gets or sets the QSV device.'),
  'EnableTonemapping?': type('boolean').describe(
    'Gets or sets a value indicating whether tonemapping is enabled.',
  ),
  'EnableVppTonemapping?': type('boolean').describe(
    'Gets or sets a value indicating whether VPP tonemapping is enabled.',
  ),
  'EnableVideoToolboxTonemapping?': type('boolean').describe(
    'Gets or sets a value indicating whether videotoolbox tonemapping is enabled.',
  ),
  'TonemappingAlgorithm?': TonemappingAlgorithmSchema.describe(
    'Gets or sets the tone-mapping algorithm.',
  ),
  'TonemappingMode?': TonemappingModeSchema.describe('Gets or sets the tone-mapping mode.'),
  'TonemappingRange?': TonemappingRangeSchema.describe('Gets or sets the tone-mapping range.'),
  'TonemappingDesat?': type('number').describe('Gets or sets the tone-mapping desaturation.'),
  'TonemappingPeak?': type('number').describe('Gets or sets the tone-mapping peak.'),
  'TonemappingParam?': type('number').describe('Gets or sets the tone-mapping parameters.'),
  'VppTonemappingBrightness?': type('number').describe(
    'Gets or sets the VPP tone-mapping brightness.',
  ),
  'VppTonemappingContrast?': type('number').describe('Gets or sets the VPP tone-mapping contrast.'),
  'H264Crf?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the H264 CRF.',
  ),
  'H265Crf?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the H265 CRF.',
  ),
  'EncoderPreset?': EncoderPresetSchema.describe('Gets or sets the encoder preset.'),
  'DeinterlaceDoubleRate?': type('boolean').describe(
    'Gets or sets a value indicating whether the framerate is doubled when deinterlacing.',
  ),
  'DeinterlaceMethod?': DeinterlaceMethodSchema.describe('Gets or sets the deinterlace method.'),
  'EnableDecodingColorDepth10Hevc?': type('boolean').describe(
    'Gets or sets a value indicating whether 10bit HEVC decoding is enabled.',
  ),
  'EnableDecodingColorDepth10Vp9?': type('boolean').describe(
    'Gets or sets a value indicating whether 10bit VP9 decoding is enabled.',
  ),
  'EnableDecodingColorDepth10HevcRext?': type('boolean').describe(
    'Gets or sets a value indicating whether 8/10bit HEVC RExt decoding is enabled.',
  ),
  'EnableDecodingColorDepth12HevcRext?': type('boolean').describe(
    'Gets or sets a value indicating whether 12bit HEVC RExt decoding is enabled.',
  ),
  'EnableEnhancedNvdecDecoder?': type('boolean').describe(
    'Gets or sets a value indicating whether the enhanced NVDEC is enabled.',
  ),
  'PreferSystemNativeHwDecoder?': type('boolean').describe(
    'Gets or sets a value indicating whether the system native hardware decoder should be used.',
  ),
  'EnableIntelLowPowerH264HwEncoder?': type('boolean').describe(
    'Gets or sets a value indicating whether the Intel H264 low-power hardware encoder should be used.',
  ),
  'EnableIntelLowPowerHevcHwEncoder?': type('boolean').describe(
    'Gets or sets a value indicating whether the Intel HEVC low-power hardware encoder should be used.',
  ),
  'EnableHardwareEncoding?': type('boolean').describe(
    'Gets or sets a value indicating whether hardware encoding is enabled.',
  ),
  'AllowHevcEncoding?': type('boolean').describe(
    'Gets or sets a value indicating whether HEVC encoding is enabled.',
  ),
  'AllowAv1Encoding?': type('boolean').describe(
    'Gets or sets a value indicating whether AV1 encoding is enabled.',
  ),
  'EnableSubtitleExtraction?': type('boolean').describe(
    'Gets or sets a value indicating whether subtitle extraction is enabled.',
  ),
  'SubtitleExtractionTimeoutMinutes?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the timeout for subtitle extraction in minutes.'),
  'HardwareDecodingCodecs?': type('string[] | null').describe(
    'Gets or sets the codecs hardware encoding is used for.',
  ),
  'AllowOnDemandMetadataBasedKeyframeExtractionForExtensions?': type('string[] | null').describe(
    'Gets or sets the file extensions on-demand metadata based keyframe extraction is enabled for.',
  ),
  'HlsAudioSeekStrategy?': HlsAudioSeekStrategySchema.describe(
    'Gets or sets the method used for audio seeking in HLS.',
  ),
  '+': 'reject',
})
  .describe('Class EncodingOptions.')
  .configure({ ref: 'EncodingOptions' })

export type EncodingOptions = typeof EncodingOptionsSchema.infer

export const EndPointInfoSchema = type({
  'IsLocal?': 'boolean',
  'IsInNetwork?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'EndPointInfo' })

export type EndPointInfo = typeof EndPointInfoSchema.infer

export const ExternalIdMediaTypeSchema = type(
  "'Album' | 'AlbumArtist' | 'Artist' | 'BoxSet' | 'Episode' | 'Movie' | 'OtherArtist' | 'Person' | 'ReleaseGroup' | 'Season' | 'Series' | 'Track' | 'Book' | 'Recording'",
)
  .describe('The specific media type of an MediaBrowser.Model.Providers.ExternalIdInfo.')
  .configure({ ref: 'ExternalIdMediaType' })

export type ExternalIdMediaType = typeof ExternalIdMediaTypeSchema.infer

export const ExternalIdInfoSchema = type({
  'Name?': type('string').describe(
    'Gets or sets the display name of the external id provider (IE: IMDB, MusicBrainz, etc).',
  ),
  'Key?': type('string').describe(
    'Gets or sets the unique key for this id. This key should be unique across all providers.',
  ),
  'Type?': type(ExternalIdMediaTypeSchema)
    .or('null')
    .describe(
      'Gets or sets the specific media type for this id. This is used to distinguish between the different\nexternal id types for providers with multiple ids.\nA null value indicates there is no specific media type associated with the external id, or this is the\ndefault id for the external provider so there is no need to specify a type.',
    ),
  '+': 'reject',
})
  .describe('Represents the external id information for serialization to the client.')
  .configure({ ref: 'ExternalIdInfo' })

export type ExternalIdInfo = typeof ExternalIdInfoSchema.infer

export const FileSystemEntryTypeSchema = type(
  "'File' | 'Directory' | 'NetworkComputer' | 'NetworkShare'",
)
  .describe('Enum FileSystemEntryType.')
  .configure({ ref: 'FileSystemEntryType' })

export type FileSystemEntryType = typeof FileSystemEntryTypeSchema.infer

export const FileSystemEntryInfoSchema = type({
  'Name?': type('string').describe('Gets the name.'),
  'Path?': type('string').describe('Gets the path.'),
  'Type?': FileSystemEntryTypeSchema.describe('Gets the type.'),
  '+': 'reject',
})
  .describe('Class FileSystemEntryInfo.')
  .configure({ ref: 'FileSystemEntryInfo' })

export type FileSystemEntryInfo = typeof FileSystemEntryInfoSchema.infer

export const FolderStorageDtoSchema = type({
  Path: type('string').describe('Gets the path of the folder in question.'),
  'FreeSpace?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Gets the free space of the underlying storage device of the Jellyfin.Api.Models.SystemInfoDtos.FolderStorageDto.Path.',
    ),
  'UsedSpace?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Gets the used space of the underlying storage device of the Jellyfin.Api.Models.SystemInfoDtos.FolderStorageDto.Path.',
    ),
  'StorageType?': type('string | null').describe(
    'Gets the kind of storage device of the Jellyfin.Api.Models.SystemInfoDtos.FolderStorageDto.Path.',
  ),
  'DeviceId?': type('string | null').describe('Gets the Device Identifier.'),
  '+': 'reject',
})
  .describe('Contains information about a specific folder.')
  .configure({ ref: 'FolderStorageDto' })

export type FolderStorageDto = typeof FolderStorageDtoSchema.infer

export const FontFileSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the size.'),
  'DateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the date created.'),
  'DateModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the date modified.'),
  '+': 'reject',
})
  .describe('Class FontFile.')
  .configure({ ref: 'FontFile' })

export type FontFile = typeof FontFileSchema.infer

export const ForceKeepAliveMessageSchema = type({
  'Data?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the data.',
  ),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe(
    'Force keep alive websocket messages. The data is the timeout in seconds after which the\nserver considers the connection lost; clients are expected to answer with a KeepAlive\nmessage and to keep sending one at least every half of that timeout.',
  )
  .configure({ ref: 'ForceKeepAliveMessage' })

export type ForceKeepAliveMessage = typeof ForceKeepAliveMessageSchema.infer

export const ForgotPasswordActionSchema = type(
  "'ContactAdmin' | 'PinCode' | 'InNetworkRequired'",
).configure({ ref: 'ForgotPasswordAction' })

export type ForgotPasswordAction = typeof ForgotPasswordActionSchema.infer

export const ForgotPasswordDtoSchema = type({
  EnteredUsername: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Gets or sets the entered username to have its password reset.'),
  '+': 'reject',
})
  .describe('Forgot Password request body DTO.')
  .configure({ ref: 'ForgotPasswordDto' })

export type ForgotPasswordDto = typeof ForgotPasswordDtoSchema.infer

export const ForgotPasswordPinDtoSchema = type({
  Pin: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Gets or sets the entered pin to have the password reset.'),
  '+': 'reject',
})
  .describe('Forgot Password Pin enter request body DTO.')
  .configure({ ref: 'ForgotPasswordPinDto' })

export type ForgotPasswordPinDto = typeof ForgotPasswordPinDtoSchema.infer

export const ForgotPasswordResultSchema = type({
  'Action?': ForgotPasswordActionSchema.describe('Gets or sets the action.'),
  'PinFile?': type('string | null').describe('Gets or sets the pin file.'),
  'PinExpirationDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the pin expiration date.'),
  '+': 'reject',
}).configure({ ref: 'ForgotPasswordResult' })

export type ForgotPasswordResult = typeof ForgotPasswordResultSchema.infer

export const GeneralCommandSchema = type({
  'Name?': GeneralCommandTypeSchema.describe(
    'This exists simply to identify a set of known commands.',
  ),
  'ControllingUserId?': 'string.uuid',
  'Arguments?': type({ '[string]': 'string' }),
  '+': 'reject',
}).configure({ ref: 'GeneralCommand' })

export type GeneralCommand = typeof GeneralCommandSchema.infer

export const GeneralCommandMessageSchema = type({
  'Data?': type(GeneralCommandSchema).or('null').describe('Gets or sets the data.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('General command websocket message.')
  .configure({ ref: 'GeneralCommandMessage' })

export type GeneralCommandMessage = typeof GeneralCommandMessageSchema.infer

export const ItemSortBySchema = type
  .enumerated(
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
  )
  .describe('These represent sort orders.')
  .configure({ ref: 'ItemSortBy' })

export type ItemSortBy = typeof ItemSortBySchema.infer

export const ItemFieldsSchema = type
  .enumerated(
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
  )
  .describe('Used to control the data that gets attached to DtoBaseItems.')
  .configure({ ref: 'ItemFields' })

export type ItemFields = typeof ItemFieldsSchema.infer

export const GetProgramsDtoSchema = type({
  'ChannelIds?': type('string.uuid[] | null').describe(
    'Gets or sets the channels to return guide information for.',
  ),
  'UserId?': type('string.uuid | null').describe('Gets or sets optional. Filter by user id.'),
  'MinStartDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the minimum premiere start date.'),
  'HasAired?': type('boolean | null').describe(
    'Gets or sets filter by programs that have completed airing, or not.',
  ),
  'IsAiring?': type('boolean | null').describe(
    'Gets or sets filter by programs that are currently airing, or not.',
  ),
  'MaxStartDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the maximum premiere start date.'),
  'MinEndDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the minimum premiere end date.'),
  'MaxEndDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the maximum premiere end date.'),
  'IsMovie?': type('boolean | null').describe('Gets or sets filter for movies.'),
  'IsSeries?': type('boolean | null').describe('Gets or sets filter for series.'),
  'IsNews?': type('boolean | null').describe('Gets or sets filter for news.'),
  'IsKids?': type('boolean | null').describe('Gets or sets filter for kids.'),
  'IsSports?': type('boolean | null').describe('Gets or sets filter for sports.'),
  'StartIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'Gets or sets the record index to start at. All items with a lower index will be dropped from the results.',
  ),
  'Limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the maximum number of records to return.',
  ),
  'SortBy?': type(type(ItemSortBySchema).array())
    .or('null')
    .describe(
      'Gets or sets specify one or more sort orders, comma delimited. Options: Name, StartDate.',
    ),
  'SortOrder?': type(type(SortOrderSchema).array()).or('null').describe('Gets or sets sort order.'),
  'Genres?': type('string[] | null').describe(
    'Gets or sets the genres to return guide information for.',
  ),
  'GenreIds?': type('string.uuid[] | null').describe(
    'Gets or sets the genre ids to return guide information for.',
  ),
  'EnableImages?': type('boolean | null').describe(
    'Gets or sets include image information in output.',
  ),
  'EnableTotalRecordCount?': type('boolean').describe(
    'Gets or sets a value indicating whether retrieve total record count.',
  ),
  'ImageTypeLimit?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the max number of images to return, per image type.'),
  'EnableImageTypes?': type(type(ImageTypeSchema).array())
    .or('null')
    .describe('Gets or sets the image types to include in the output.'),
  'EnableUserData?': type('boolean | null').describe('Gets or sets include user data.'),
  'SeriesTimerId?': type('string | null').describe('Gets or sets filter by series timer id.'),
  'LibrarySeriesId?': type('string.uuid | null').describe(
    'Gets or sets filter by library series id.',
  ),
  'Fields?': type(type(ItemFieldsSchema).array())
    .or('null')
    .describe('Gets or sets specify additional fields of information to return in the output.'),
  '+': 'reject',
})
  .describe('Get programs dto.')
  .configure({ ref: 'GetProgramsDto' })

export type GetProgramsDto = typeof GetProgramsDtoSchema.infer

export const GroupStateTypeSchema = type("'Idle' | 'Waiting' | 'Paused' | 'Playing'")
  .describe('Enum GroupState.')
  .configure({ ref: 'GroupStateType' })

export type GroupStateType = typeof GroupStateTypeSchema.infer

export const GroupInfoDtoSchema = type({
  'GroupId?': type('string.uuid').describe('Gets the group identifier.'),
  'GroupName?': type('string').describe('Gets the group name.'),
  'State?': GroupStateTypeSchema.describe('Gets the group state.'),
  'Participants?': type('string[]').describe('Gets the participants.'),
  'LastUpdatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets the date when this DTO has been created.'),
  '+': 'reject',
})
  .describe('Class GroupInfoDto.')
  .configure({ ref: 'GroupInfoDto' })

export type GroupInfoDto = typeof GroupInfoDtoSchema.infer

export const GroupQueueModeSchema = type("'Queue' | 'QueueNext'")
  .describe('Enum GroupQueueMode.')
  .configure({ ref: 'GroupQueueMode' })

export type GroupQueueMode = typeof GroupQueueModeSchema.infer

export const GroupRepeatModeSchema = type("'RepeatOne' | 'RepeatAll' | 'RepeatNone'")
  .describe('Enum GroupRepeatMode.')
  .configure({ ref: 'GroupRepeatMode' })

export type GroupRepeatMode = typeof GroupRepeatModeSchema.infer

export const GroupShuffleModeSchema = type("'Sorted' | 'Shuffle'")
  .describe('Enum GroupShuffleMode.')
  .configure({ ref: 'GroupShuffleMode' })

export type GroupShuffleMode = typeof GroupShuffleModeSchema.infer

export const PlaybackRequestTypeSchema = type
  .enumerated(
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
  )
  .describe('Enum PlaybackRequestType.')
  .configure({ ref: 'PlaybackRequestType' })

export type PlaybackRequestType = typeof PlaybackRequestTypeSchema.infer

export const GroupStateUpdateSchema = type({
  'State?': GroupStateTypeSchema.describe('Gets the state of the group.'),
  'Reason?': PlaybackRequestTypeSchema.describe('Gets the reason of the state change.'),
  '+': 'reject',
})
  .describe('Class GroupStateUpdate.')
  .configure({ ref: 'GroupStateUpdate' })

export type GroupStateUpdate = typeof GroupStateUpdateSchema.infer

export const GroupUpdateTypeSchema = type(
  "'UserJoined' | 'UserLeft' | 'GroupJoined' | 'GroupLeft' | 'StateUpdate' | 'PlayQueue' | 'NotInGroup' | 'GroupDoesNotExist' | 'LibraryAccessDenied'",
)
  .describe('Enum GroupUpdateType.')
  .configure({ ref: 'GroupUpdateType' })

export type GroupUpdateType = typeof GroupUpdateTypeSchema.infer

export const SyncPlayGroupDoesNotExistUpdateSchema = type({
  'GroupId?': type('string.uuid').describe('Gets the group identifier.'),
  'Data?': type('string').describe('Gets the update data.'),
  'Type?': GroupUpdateTypeSchema.describe('Enum GroupUpdateType.'),
  '+': 'reject',
}).configure({ ref: 'SyncPlayGroupDoesNotExistUpdate' })

export type SyncPlayGroupDoesNotExistUpdate = typeof SyncPlayGroupDoesNotExistUpdateSchema.infer

export const SyncPlayGroupJoinedUpdateSchema = type({
  'GroupId?': type('string.uuid').describe('Gets the group identifier.'),
  'Data?': GroupInfoDtoSchema.describe('Gets the update data.'),
  'Type?': GroupUpdateTypeSchema.describe('Enum GroupUpdateType.'),
  '+': 'reject',
}).configure({ ref: 'SyncPlayGroupJoinedUpdate' })

export type SyncPlayGroupJoinedUpdate = typeof SyncPlayGroupJoinedUpdateSchema.infer

export const SyncPlayGroupLeftUpdateSchema = type({
  'GroupId?': type('string.uuid').describe('Gets the group identifier.'),
  'Data?': type('string').describe('Gets the update data.'),
  'Type?': GroupUpdateTypeSchema.describe('Enum GroupUpdateType.'),
  '+': 'reject',
}).configure({ ref: 'SyncPlayGroupLeftUpdate' })

export type SyncPlayGroupLeftUpdate = typeof SyncPlayGroupLeftUpdateSchema.infer

export const SyncPlayLibraryAccessDeniedUpdateSchema = type({
  'GroupId?': type('string.uuid').describe('Gets the group identifier.'),
  'Data?': type('string').describe('Gets the update data.'),
  'Type?': GroupUpdateTypeSchema.describe('Enum GroupUpdateType.'),
  '+': 'reject',
}).configure({ ref: 'SyncPlayLibraryAccessDeniedUpdate' })

export type SyncPlayLibraryAccessDeniedUpdate = typeof SyncPlayLibraryAccessDeniedUpdateSchema.infer

export const SyncPlayNotInGroupUpdateSchema = type({
  'GroupId?': type('string.uuid').describe('Gets the group identifier.'),
  'Data?': type('string').describe('Gets the update data.'),
  'Type?': GroupUpdateTypeSchema.describe('Enum GroupUpdateType.'),
  '+': 'reject',
}).configure({ ref: 'SyncPlayNotInGroupUpdate' })

export type SyncPlayNotInGroupUpdate = typeof SyncPlayNotInGroupUpdateSchema.infer

export const PlayQueueUpdateReasonSchema = type(
  "'NewPlaylist' | 'SetCurrentItem' | 'RemoveItems' | 'MoveItem' | 'Queue' | 'QueueNext' | 'NextItem' | 'PreviousItem' | 'RepeatMode' | 'ShuffleMode'",
)
  .describe('Enum PlayQueueUpdateReason.')
  .configure({ ref: 'PlayQueueUpdateReason' })

export type PlayQueueUpdateReason = typeof PlayQueueUpdateReasonSchema.infer

export const SyncPlayQueueItemSchema = type({
  'ItemId?': type('string.uuid').describe('Gets the item identifier.'),
  'PlaylistItemId?': type('string.uuid').describe('Gets the playlist identifier of the item.'),
  '+': 'reject',
})
  .describe('Class QueueItem.')
  .configure({ ref: 'SyncPlayQueueItem' })

export type SyncPlayQueueItem = typeof SyncPlayQueueItemSchema.infer

export const PlayQueueUpdateSchema = type({
  'Reason?': PlayQueueUpdateReasonSchema.describe(
    'Gets the request type that originated this update.',
  ),
  'LastUpdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets the UTC time of the last change to the playing queue.'),
  'Playlist?': type(SyncPlayQueueItemSchema).array().describe('Gets the playlist.'),
  'PlayingItemIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets the playing item index in the playlist.'),
  'StartPositionTicks?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets the start position ticks.'),
  'IsPlaying?': type('boolean').describe(
    'Gets a value indicating whether the current item is playing.',
  ),
  'ShuffleMode?': GroupShuffleModeSchema.describe('Gets the shuffle mode.'),
  'RepeatMode?': GroupRepeatModeSchema.describe('Gets the repeat mode.'),
  '+': 'reject',
})
  .describe('Class PlayQueueUpdate.')
  .configure({ ref: 'PlayQueueUpdate' })

export type PlayQueueUpdate = typeof PlayQueueUpdateSchema.infer

export const SyncPlayPlayQueueUpdateSchema = type({
  'GroupId?': type('string.uuid').describe('Gets the group identifier.'),
  'Data?': PlayQueueUpdateSchema.describe('Gets the update data.'),
  'Type?': GroupUpdateTypeSchema.describe('Enum GroupUpdateType.'),
  '+': 'reject',
}).configure({ ref: 'SyncPlayPlayQueueUpdate' })

export type SyncPlayPlayQueueUpdate = typeof SyncPlayPlayQueueUpdateSchema.infer

export const SyncPlayStateUpdateSchema = type({
  'GroupId?': type('string.uuid').describe('Gets the group identifier.'),
  'Data?': GroupStateUpdateSchema.describe('Gets the update data.'),
  'Type?': GroupUpdateTypeSchema.describe('Enum GroupUpdateType.'),
  '+': 'reject',
}).configure({ ref: 'SyncPlayStateUpdate' })

export type SyncPlayStateUpdate = typeof SyncPlayStateUpdateSchema.infer

export const SyncPlayUserJoinedUpdateSchema = type({
  'GroupId?': type('string.uuid').describe('Gets the group identifier.'),
  'Data?': type('string').describe('Gets the update data.'),
  'Type?': GroupUpdateTypeSchema.describe('Enum GroupUpdateType.'),
  '+': 'reject',
}).configure({ ref: 'SyncPlayUserJoinedUpdate' })

export type SyncPlayUserJoinedUpdate = typeof SyncPlayUserJoinedUpdateSchema.infer

export const SyncPlayUserLeftUpdateSchema = type({
  'GroupId?': type('string.uuid').describe('Gets the group identifier.'),
  'Data?': type('string').describe('Gets the update data.'),
  'Type?': GroupUpdateTypeSchema.describe('Enum GroupUpdateType.'),
  '+': 'reject',
}).configure({ ref: 'SyncPlayUserLeftUpdate' })

export type SyncPlayUserLeftUpdate = typeof SyncPlayUserLeftUpdateSchema.infer

export const GroupUpdateSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(SyncPlayGroupDoesNotExistUpdateSchema).and({ Type: "'GroupDoesNotExist'" }),
              ).or(type(SyncPlayGroupJoinedUpdateSchema).and({ Type: "'GroupJoined'" })),
            ).or(type(SyncPlayGroupLeftUpdateSchema).and({ Type: "'GroupLeft'" })),
          ).or(
            type(SyncPlayLibraryAccessDeniedUpdateSchema).and({ Type: "'LibraryAccessDenied'" }),
          ),
        ).or(type(SyncPlayNotInGroupUpdateSchema).and({ Type: "'NotInGroup'" })),
      ).or(type(SyncPlayPlayQueueUpdateSchema).and({ Type: "'PlayQueue'" })),
    ).or(type(SyncPlayStateUpdateSchema).and({ Type: "'StateUpdate'" })),
  ).or(type(SyncPlayUserJoinedUpdateSchema).and({ Type: "'UserJoined'" })),
)
  .or(type(SyncPlayUserLeftUpdateSchema).and({ Type: "'UserLeft'" }))
  .describe('Represents the list of possible group update types')
  .configure({ ref: 'GroupUpdate' })

export type GroupUpdate = typeof GroupUpdateSchema.infer

export const GuideInfoSchema = type({
  'StartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the start date.'),
  'EndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the end date.'),
  '+': 'reject',
}).configure({ ref: 'GuideInfo' })

export type GuideInfo = typeof GuideInfoSchema.infer

export const IPluginSchema = type({
  'Name?': type('string | null').describe('Gets the name of the plugin.'),
  'Description?': type('string | null').describe('Gets the Description.'),
  'Id?': type('string.uuid').describe('Gets the unique id.'),
  'Version?': type('string | null').describe('Gets the plugin version.'),
  'AssemblyFilePath?': type('string | null').describe('Gets the path to the assembly file.'),
  'CanUninstall?': type('boolean').describe(
    'Gets a value indicating whether the plugin can be uninstalled.',
  ),
  'DataFolderPath?': type('string | null').describe(
    'Gets the full path to the data folder, where the plugin can store any miscellaneous files needed.',
  ),
  '+': 'reject',
})
  .describe('Defines the MediaBrowser.Common.Plugins.IPlugin.')
  .configure({ ref: 'IPlugin' })

export type IPlugin = typeof IPluginSchema.infer

export const IgnoreWaitRequestDtoSchema = type({
  'IgnoreWait?': type('boolean').describe(
    'Gets or sets a value indicating whether the client should be ignored.',
  ),
  '+': 'reject',
})
  .describe('Class IgnoreWaitRequestDto.')
  .configure({ ref: 'IgnoreWaitRequestDto' })

export type IgnoreWaitRequestDto = typeof IgnoreWaitRequestDtoSchema.infer

export const ImageFormatSchema = type("'Bmp' | 'Gif' | 'Jpg' | 'Png' | 'Webp' | 'Svg'")
  .describe('Enum ImageOutputFormat.')
  .configure({ ref: 'ImageFormat' })

export type ImageFormat = typeof ImageFormatSchema.infer

export const ImageInfoSchema = type({
  'ImageType?': ImageTypeSchema.describe('Gets or sets the type of the image.'),
  'ImageIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the index of the image.'),
  'ImageTag?': type('string | null').describe('Gets or sets the image tag.'),
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'BlurHash?': type('string | null').describe('Gets or sets the blurhash.'),
  'Height?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the height.',
  ),
  'Width?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the width.',
  ),
  'Size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the size.'),
  '+': 'reject',
})
  .describe('Class ImageInfo.')
  .configure({ ref: 'ImageInfo' })

export type ImageInfo = typeof ImageInfoSchema.infer

export const ImageProviderInfoSchema = type({
  'Name?': type('string').describe('Gets the name.'),
  'SupportedImages?': type(ImageTypeSchema).array().describe('Gets the supported image types.'),
  '+': 'reject',
})
  .describe('Class ImageProviderInfo.')
  .configure({ ref: 'ImageProviderInfo' })

export type ImageProviderInfo = typeof ImageProviderInfoSchema.infer

export const ImageResolutionSchema = type(
  "'MatchSource' | 'P144' | 'P240' | 'P360' | 'P480' | 'P720' | 'P1080' | 'P1440' | 'P2160'",
)
  .describe('Enum ImageResolution.')
  .configure({ ref: 'ImageResolution' })

export type ImageResolution = typeof ImageResolutionSchema.infer

export const ImageSavingConventionSchema = type("'Legacy' | 'Compatible'")
  .describe('The convention used for naming saved images.')
  .configure({ ref: 'ImageSavingConvention' })

export type ImageSavingConvention = typeof ImageSavingConventionSchema.infer

export const InboundKeepAliveMessageSchema = type({
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Keep alive websocket messages.')
  .configure({ ref: 'InboundKeepAliveMessage' })

export type InboundKeepAliveMessage = typeof InboundKeepAliveMessageSchema.infer

export const ScheduledTasksInfoStartMessageSchema = type({
  'Data?': type('string | null').describe('Gets or sets the data.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe(
    'Scheduled tasks info start message.\nData is the timing data encoded as "$initialDelay,$interval" in ms.',
  )
  .configure({ ref: 'ScheduledTasksInfoStartMessage' })

export type ScheduledTasksInfoStartMessage = typeof ScheduledTasksInfoStartMessageSchema.infer

export const ScheduledTasksInfoStopMessageSchema = type({
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Scheduled tasks info stop message.')
  .configure({ ref: 'ScheduledTasksInfoStopMessage' })

export type ScheduledTasksInfoStopMessage = typeof ScheduledTasksInfoStopMessageSchema.infer

export const SessionsStartMessageSchema = type({
  'Data?': type('string | null').describe('Gets or sets the data.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe(
    'Sessions start message.\nData is the timing data encoded as "$initialDelay,$interval" in ms.',
  )
  .configure({ ref: 'SessionsStartMessage' })

export type SessionsStartMessage = typeof SessionsStartMessageSchema.infer

export const SessionsStopMessageSchema = type({
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Sessions stop message.')
  .configure({ ref: 'SessionsStopMessage' })

export type SessionsStopMessage = typeof SessionsStopMessageSchema.infer

export const InboundWebSocketMessageSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(ActivityLogEntryStartMessageSchema).and({
              MessageType: "'ActivityLogEntryStart'",
            }),
          ).or(
            type(ActivityLogEntryStopMessageSchema).and({ MessageType: "'ActivityLogEntryStop'" }),
          ),
        ).or(type(InboundKeepAliveMessageSchema).and({ MessageType: "'KeepAlive'" })),
      ).or(
        type(ScheduledTasksInfoStartMessageSchema).and({
          MessageType: "'ScheduledTasksInfoStart'",
        }),
      ),
    ).or(
      type(ScheduledTasksInfoStopMessageSchema).and({ MessageType: "'ScheduledTasksInfoStop'" }),
    ),
  ).or(type(SessionsStartMessageSchema).and({ MessageType: "'SessionsStart'" })),
)
  .or(type(SessionsStopMessageSchema).and({ MessageType: "'SessionsStop'" }))
  .describe('Represents the list of possible inbound websocket types')
  .configure({ ref: 'InboundWebSocketMessage' })

export type InboundWebSocketMessage = typeof InboundWebSocketMessageSchema.infer

export const VersionInfoSchema = type({
  'version?': type('string').describe('Gets or sets the version.'),
  'VersionNumber?': type('string').describe('Gets the version as a System.Version.'),
  'changelog?': type('string | null').describe('Gets or sets the changelog for this version.'),
  'targetAbi?': type('string | null').describe(
    'Gets or sets the ABI that this version was built against.',
  ),
  'sourceUrl?': type('string | null').describe('Gets or sets the source URL.'),
  'checksum?': type('string | null').describe('Gets or sets a checksum for the binary.'),
  'timestamp?': type('string | null').describe(
    'Gets or sets a timestamp of when the binary was built.',
  ),
  'repositoryName?': type('string').describe('Gets or sets the repository name.'),
  'repositoryUrl?': type('string').describe('Gets or sets the repository url.'),
  '+': 'reject',
})
  .describe('Defines the MediaBrowser.Model.Updates.VersionInfo class.')
  .configure({ ref: 'VersionInfo' })

export type VersionInfo = typeof VersionInfoSchema.infer

export const PackageInfoSchema = type({
  'name?': type('string').describe('Gets or sets the name.'),
  'description?': type('string').describe(
    'Gets or sets a long description of the plugin containing features or helpful explanations.',
  ),
  'overview?': type('string').describe('Gets or sets a short overview of what the plugin does.'),
  'owner?': type('string').describe('Gets or sets the owner.'),
  'category?': type('string').describe('Gets or sets the category.'),
  'guid?': type('string.uuid').describe(
    'Gets or sets the guid of the assembly associated with this plugin.\nThis is used to identify the proper item for automatic updates.',
  ),
  'versions?': type(VersionInfoSchema).array().describe('Gets or sets the versions.'),
  'imageUrl?': type('string | null').describe('Gets or sets the image url for the package.'),
  '+': 'reject',
})
  .describe('Class PackageInfo.')
  .configure({ ref: 'PackageInfo' })

export type PackageInfo = typeof PackageInfoSchema.infer

export const InstallationInfoSchema = type({
  'Guid?': type('string.uuid').describe('Gets or sets the Id.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Version?': type('string | null').describe('Gets or sets the version.'),
  'Changelog?': type('string | null').describe('Gets or sets the changelog for this version.'),
  'SourceUrl?': type('string | null').describe('Gets or sets the source URL.'),
  'Checksum?': type('string | null').describe('Gets or sets a checksum for the binary.'),
  'PackageInfo?': type(PackageInfoSchema)
    .or('null')
    .describe('Gets or sets package information for the installation.'),
  '+': 'reject',
})
  .describe('Class InstallationInfo.')
  .configure({ ref: 'InstallationInfo' })

export type InstallationInfo = typeof InstallationInfoSchema.infer

export const ItemCountsSchema = type({
  'MovieCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the movie count.',
  ),
  'SeriesCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the series count.',
  ),
  'EpisodeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the episode count.',
  ),
  'ArtistCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the artist count.',
  ),
  'ProgramCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the program count.',
  ),
  'TrailerCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the trailer count.',
  ),
  'SongCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the song count.',
  ),
  'AlbumCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the album count.',
  ),
  'MusicVideoCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the music video count.',
  ),
  'BoxSetCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the box set count.',
  ),
  'BookCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the book count.',
  ),
  'ItemCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the item count.',
  ),
  '+': 'reject',
})
  .describe('Class LibrarySummary.')
  .configure({ ref: 'ItemCounts' })

export type ItemCounts = typeof ItemCountsSchema.infer

export const ItemFilterSchema = type(
  "'IsFolder' | 'IsNotFolder' | 'IsUnplayed' | 'IsPlayed' | 'IsFavorite' | 'IsResumable' | 'Likes' | 'Dislikes' | 'IsFavoriteOrLikes'",
)
  .describe('Enum ItemFilter.')
  .configure({ ref: 'ItemFilter' })

export type ItemFilter = typeof ItemFilterSchema.infer

export const JoinGroupRequestDtoSchema = type({
  'GroupId?': type('string.uuid').describe('Gets or sets the group identifier.'),
  '+': 'reject',
})
  .describe('Class JoinGroupRequestDto.')
  .configure({ ref: 'JoinGroupRequestDto' })

export type JoinGroupRequestDto = typeof JoinGroupRequestDtoSchema.infer

export const KeepUntilSchema = type(
  "'UntilDeleted' | 'UntilSpaceNeeded' | 'UntilWatched' | 'UntilDate'",
).configure({ ref: 'KeepUntil' })

export type KeepUntil = typeof KeepUntilSchema.infer

export const LibraryUpdateInfoSchema = type({
  'FoldersAddedTo?': type('string[]').describe('Gets or sets the folders added to.'),
  'FoldersRemovedFrom?': type('string[]').describe('Gets or sets the folders removed from.'),
  'ItemsAdded?': type('string[]').describe('Gets or sets the items added.'),
  'ItemsRemoved?': type('string[]').describe('Gets or sets the items removed.'),
  'ItemsUpdated?': type('string[]').describe('Gets or sets the items updated.'),
  'CollectionFolders?': 'string[]',
  'IsEmpty?': 'boolean',
  '+': 'reject',
})
  .describe('Class LibraryUpdateInfo.')
  .configure({ ref: 'LibraryUpdateInfo' })

export type LibraryUpdateInfo = typeof LibraryUpdateInfoSchema.infer

export const LibraryChangedMessageSchema = type({
  'Data?': type(LibraryUpdateInfoSchema).or('null').describe('Class LibraryUpdateInfo.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Library changed message.')
  .configure({ ref: 'LibraryChangedMessage' })

export type LibraryChangedMessage = typeof LibraryChangedMessageSchema.infer

export const LibraryOptionInfoDtoSchema = type({
  'Name?': type('string | null').describe('Gets or sets name.'),
  'DefaultEnabled?': type('boolean').describe(
    'Gets or sets a value indicating whether default enabled.',
  ),
  '+': 'reject',
})
  .describe('Library option info dto.')
  .configure({ ref: 'LibraryOptionInfoDto' })

export type LibraryOptionInfoDto = typeof LibraryOptionInfoDtoSchema.infer

export const LibraryTypeOptionsDtoSchema = type({
  'Type?': type('string | null').describe('Gets or sets the type.'),
  'MetadataFetchers?': type(LibraryOptionInfoDtoSchema)
    .array()
    .describe('Gets or sets the metadata fetchers.'),
  'ImageFetchers?': type(LibraryOptionInfoDtoSchema)
    .array()
    .describe('Gets or sets the image fetchers.'),
  'SimilarItemProviders?': type(LibraryOptionInfoDtoSchema)
    .array()
    .describe('Gets or sets the similar item providers.'),
  'SupportedImageTypes?': type(ImageTypeSchema)
    .array()
    .describe('Gets or sets the supported image types.'),
  'DefaultImageOptions?': type(ImageOptionSchema)
    .array()
    .describe('Gets or sets the default image options.'),
  '+': 'reject',
})
  .describe('Library type options dto.')
  .configure({ ref: 'LibraryTypeOptionsDto' })

export type LibraryTypeOptionsDto = typeof LibraryTypeOptionsDtoSchema.infer

export const LibraryOptionsResultDtoSchema = type({
  'MetadataSavers?': type(LibraryOptionInfoDtoSchema)
    .array()
    .describe('Gets or sets the metadata savers.'),
  'MetadataReaders?': type(LibraryOptionInfoDtoSchema)
    .array()
    .describe('Gets or sets the metadata readers.'),
  'SubtitleFetchers?': type(LibraryOptionInfoDtoSchema)
    .array()
    .describe('Gets or sets the subtitle fetchers.'),
  'LyricFetchers?': type(LibraryOptionInfoDtoSchema)
    .array()
    .describe('Gets or sets the list of lyric fetchers.'),
  'MediaSegmentProviders?': type(LibraryOptionInfoDtoSchema)
    .array()
    .describe('Gets or sets the list of MediaSegment Providers.'),
  'TypeOptions?': type(LibraryTypeOptionsDtoSchema)
    .array()
    .describe('Gets or sets the type options.'),
  '+': 'reject',
})
  .describe('Library options result dto.')
  .configure({ ref: 'LibraryOptionsResultDto' })

export type LibraryOptionsResultDto = typeof LibraryOptionsResultDtoSchema.infer

export const LibraryStorageDtoSchema = type({
  Id: type('string.uuid').describe('Gets or sets the Library Id.'),
  Name: type('string').describe('Gets or sets the name of the library.'),
  Folders: type(FolderStorageDtoSchema)
    .array()
    .describe('Gets or sets the storage informations about the folders used in a library.'),
  '+': 'reject',
})
  .describe('Contains informations about a libraries storage informations.')
  .configure({ ref: 'LibraryStorageDto' })

export type LibraryStorageDto = typeof LibraryStorageDtoSchema.infer

export const ListingsProviderInfoSchema = type({
  'Id?': 'string | null',
  'Type?': 'string | null',
  'Username?': 'string | null',
  'Password?': 'string | null',
  'ListingsId?': 'string | null',
  'ZipCode?': 'string | null',
  'Country?': 'string | null',
  'Path?': 'string | null',
  'EnabledTuners?': 'string[] | null',
  'EnableAllTuners?': 'boolean',
  'NewsCategories?': 'string[] | null',
  'SportsCategories?': 'string[] | null',
  'KidsCategories?': 'string[] | null',
  'MovieCategories?': 'string[] | null',
  'ChannelMappings?': type(type(NameValuePairSchema).array()).or('null'),
  'MoviePrefix?': 'string | null',
  'PreferredLanguage?': 'string | null',
  'UserAgent?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ListingsProviderInfo' })

export type ListingsProviderInfo = typeof ListingsProviderInfoSchema.infer

export const LiveStreamResponseSchema = type({
  'MediaSource?': MediaSourceInfoSchema,
  '+': 'reject',
}).configure({ ref: 'LiveStreamResponse' })

export type LiveStreamResponse = typeof LiveStreamResponseSchema.infer

export const LiveTvServiceStatusSchema = type("'Ok' | 'Unavailable'")
  .describe('The status of a live TV service.')
  .configure({ ref: 'LiveTvServiceStatus' })

export type LiveTvServiceStatus = typeof LiveTvServiceStatusSchema.infer

export const LiveTvServiceInfoSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'HomePageUrl?': type('string | null').describe('Gets or sets the home page URL.'),
  'Status?': LiveTvServiceStatusSchema.describe('Gets or sets the status.'),
  'StatusMessage?': type('string | null').describe('Gets or sets the status message.'),
  'Version?': type('string | null').describe('Gets or sets the version.'),
  'HasUpdateAvailable?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance has update available.',
  ),
  'IsVisible?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is visible.',
  ),
  'Tuners?': 'string[] | null',
  '+': 'reject',
})
  .describe('Class ServiceInfo.')
  .configure({ ref: 'LiveTvServiceInfo' })

export type LiveTvServiceInfo = typeof LiveTvServiceInfoSchema.infer

export const LiveTvInfoSchema = type({
  'Services?': type(LiveTvServiceInfoSchema).array().describe('Gets or sets the services.'),
  'IsEnabled?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is enabled.',
  ),
  'EnabledUsers?': type('string[]').describe('Gets or sets the enabled users.'),
  '+': 'reject',
}).configure({ ref: 'LiveTvInfo' })

export type LiveTvInfo = typeof LiveTvInfoSchema.infer

export const TunerHostInfoSchema = type({
  'Id?': 'string | null',
  'Url?': 'string | null',
  'Type?': 'string | null',
  'DeviceId?': 'string | null',
  'FriendlyName?': 'string | null',
  'ImportFavoritesOnly?': 'boolean',
  'AllowHWTranscoding?': 'boolean',
  'AllowFmp4TranscodingContainer?': 'boolean',
  'AllowStreamSharing?': 'boolean',
  'FallbackMaxStreamingBitrate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'EnableStreamLooping?': 'boolean',
  'Source?': 'string | null',
  'TunerCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'UserAgent?': 'string | null',
  'IgnoreDts?': 'boolean',
  'ReadAtNativeFramerate?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'TunerHostInfo' })

export type TunerHostInfo = typeof TunerHostInfoSchema.infer

export const LiveTvOptionsSchema = type({
  'GuideDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'RecordingPath?': 'string | null',
  'MovieRecordingPath?': 'string | null',
  'SeriesRecordingPath?': 'string | null',
  'EnableRecordingSubfolders?': 'boolean',
  'EnableOriginalAudioWithEncodedRecordings?': 'boolean',
  'TunerHosts?': type(type(TunerHostInfoSchema).array()).or('null'),
  'ListingProviders?': type(type(ListingsProviderInfoSchema).array()).or('null'),
  'PrePaddingSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PostPaddingSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MediaLocationsCreated?': 'string[] | null',
  'RecordingPostProcessor?': 'string | null',
  'RecordingPostProcessorArguments?': 'string | null',
  'SaveRecordingNFO?': 'boolean',
  'SaveRecordingImages?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'LiveTvOptions' })

export type LiveTvOptions = typeof LiveTvOptionsSchema.infer

export const LocalizationOptionSchema = type({
  'Name?': 'string | null',
  'Value?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'LocalizationOption' })

export type LocalizationOption = typeof LocalizationOptionSchema.infer

export const LogFileSchema = type({
  'DateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the date created.'),
  'DateModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the date modified.'),
  'Size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the size.'),
  Name: type('string').describe('Gets or sets the name.'),
  '+': 'reject',
}).configure({ ref: 'LogFile' })

export type LogFile = typeof LogFileSchema.infer

export const LyricMetadataSchema = type({
  'Artist?': type('string | null').describe('Gets or sets the song artist.'),
  'Album?': type('string | null').describe('Gets or sets the album this song is on.'),
  'Title?': type('string | null').describe('Gets or sets the title of the song.'),
  'Author?': type('string | null').describe('Gets or sets the author of the lyric data.'),
  'Length?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Gets or sets the length of the song in ticks.'),
  'By?': type('string | null').describe('Gets or sets who the LRC file was created by.'),
  'Offset?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Gets or sets the lyric offset compared to audio in ticks.'),
  'Creator?': type('string | null').describe(
    'Gets or sets the software used to create the LRC file.',
  ),
  'Version?': type('string | null').describe('Gets or sets the version of the creator used.'),
  'IsSynced?': type('boolean | null').describe(
    'Gets or sets a value indicating whether this lyric is synced.',
  ),
  '+': 'reject',
})
  .describe('LyricMetadata model.')
  .configure({ ref: 'LyricMetadata' })

export type LyricMetadata = typeof LyricMetadataSchema.infer

export const LyricLineCueSchema = type({
  'Position?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets the start character index of the cue.',
  ),
  'EndPosition?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets the end character index of the cue.',
  ),
  'Start?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets the timestamp the lyric is synced to in ticks.'),
  'End?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Gets the end timestamp the lyric is synced to in ticks.'),
  '+': 'reject',
})
  .describe('LyricLineCue model, holds information about the timing of words within a LyricLine.')
  .configure({ ref: 'LyricLineCue' })

export type LyricLineCue = typeof LyricLineCueSchema.infer

export const LyricLineSchema = type({
  'Text?': type('string').describe('Gets the text of this lyric line.'),
  'Start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Gets the start time in ticks.'),
  'Cues?': type(type(LyricLineCueSchema).array())
    .or('null')
    .describe("Gets the time-aligned cues for the song's lyrics."),
  '+': 'reject',
})
  .describe('Lyric model.')
  .configure({ ref: 'LyricLine' })

export type LyricLine = typeof LyricLineSchema.infer

export const LyricDtoSchema = type({
  'Metadata?': LyricMetadataSchema.describe('Gets or sets Metadata for the lyrics.'),
  'Lyrics?': type(LyricLineSchema)
    .array()
    .describe('Gets or sets a collection of individual lyric lines.'),
  '+': 'reject',
})
  .describe('LyricResponse model.')
  .configure({ ref: 'LyricDto' })

export type LyricDto = typeof LyricDtoSchema.infer

export const MediaPathDtoSchema = type({
  Name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Gets or sets the name of the library.'),
  'Path?': type('string | null').describe('Gets or sets the path to add.'),
  'PathInfo?': type(MediaPathInfoSchema).or('null').describe('Gets or sets the path info.'),
  '+': 'reject',
})
  .describe('Media Path dto.')
  .configure({ ref: 'MediaPathDto' })

export type MediaPathDto = typeof MediaPathDtoSchema.infer

export const MediaSegmentTypeSchema = type(
  "'Unknown' | 'Commercial' | 'Preview' | 'Recap' | 'Outro' | 'Intro'",
)
  .describe(
    'Defines the types of content an individual Jellyfin.Database.Implementations.Entities.MediaSegment represents.',
  )
  .configure({ ref: 'MediaSegmentType' })

export type MediaSegmentType = typeof MediaSegmentTypeSchema.infer

export const MediaSegmentDtoSchema = type({
  'Id?': type('string.uuid').describe('Gets or sets the id of the media segment.'),
  'ItemId?': type('string.uuid').describe('Gets or sets the id of the associated item.'),
  'Type?': MediaSegmentTypeSchema.describe(
    'Gets or sets the type of content this segment defines.',
  ),
  'StartTicks?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the start of the segment.'),
  'EndTicks?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the end of the segment.'),
  '+': 'reject',
})
  .describe("Api model for MediaSegment's.")
  .configure({ ref: 'MediaSegmentDto' })

export type MediaSegmentDto = typeof MediaSegmentDtoSchema.infer

export const MediaSegmentDtoQueryResultSchema = type({
  'Items?': type(MediaSegmentDtoSchema).array().describe('Gets or sets the items.'),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the total number of records available.'),
  'StartIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the index of the first record in Items.',
  ),
  '+': 'reject',
})
  .describe('Query result container.')
  .configure({ ref: 'MediaSegmentDtoQueryResult' })

export type MediaSegmentDtoQueryResult = typeof MediaSegmentDtoQueryResultSchema.infer

export const MediaUpdateInfoPathDtoSchema = type({
  'Path?': type('string | null').describe('Gets or sets media path.'),
  'UpdateType?': type('string | null').describe(
    'Gets or sets media update type.\nCreated, Modified, Deleted.',
  ),
  '+': 'reject',
})
  .describe('The media update info path.')
  .configure({ ref: 'MediaUpdateInfoPathDto' })

export type MediaUpdateInfoPathDto = typeof MediaUpdateInfoPathDtoSchema.infer

export const MediaUpdateInfoDtoSchema = type({
  'Updates?': type(MediaUpdateInfoPathDtoSchema)
    .array()
    .describe('Gets or sets the list of updates.'),
  '+': 'reject',
})
  .describe('Media Update Info Dto.')
  .configure({ ref: 'MediaUpdateInfoDto' })

export type MediaUpdateInfoDto = typeof MediaUpdateInfoDtoSchema.infer

export const MessageCommandSchema = type({
  'Header?': type('string | null').describe('Gets or sets the message header.'),
  Text: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Gets or sets the message text.'),
  'TimeoutMs?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'Gets or sets the timeout in milliseconds after which the message should be dismissed.',
    ),
  '+': 'reject',
})
  .describe('A command to display a message on a client.')
  .configure({ ref: 'MessageCommand' })

export type MessageCommand = typeof MessageCommandSchema.infer

export const MetadataConfigurationSchema = type({
  'UseFileCreationTimeForDateAdded?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'MetadataConfiguration' })

export type MetadataConfiguration = typeof MetadataConfigurationSchema.infer

export const ParentalRatingScoreSchema = type({
  'score?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the score.',
  ),
  'subScore?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the sub score.',
  ),
  '+': 'reject',
})
  .describe('A class representing an parental rating score.')
  .configure({ ref: 'ParentalRatingScore' })

export type ParentalRatingScore = typeof ParentalRatingScoreSchema.infer

export const ParentalRatingSchema = type({
  'Name?': type('string').describe('Gets or sets the name.'),
  'Value?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the value.',
  ),
  'RatingScore?': type(ParentalRatingScoreSchema)
    .or('null')
    .describe('Gets or sets the rating score.'),
  '+': 'reject',
})
  .describe('Class ParentalRating.')
  .configure({ ref: 'ParentalRating' })

export type ParentalRating = typeof ParentalRatingSchema.infer

export const MetadataEditorInfoSchema = type({
  'ParentalRatingOptions?': type(ParentalRatingSchema)
    .array()
    .describe('Gets or sets the parental rating options.'),
  'Countries?': type(CountryInfoSchema).array().describe('Gets or sets the countries.'),
  'Cultures?': type(CultureDtoSchema).array().describe('Gets or sets the cultures.'),
  'ExternalIdInfos?': type(ExternalIdInfoSchema)
    .array()
    .describe('Gets or sets the external id infos.'),
  'ContentType?': type(CollectionTypeSchema).or('null').describe('Gets or sets the content type.'),
  'ContentTypeOptions?': type(NameValuePairSchema)
    .array()
    .describe('Gets or sets the content type options.'),
  '+': 'reject',
})
  .describe('A class representing metadata editor information.')
  .configure({ ref: 'MetadataEditorInfo' })

export type MetadataEditorInfo = typeof MetadataEditorInfoSchema.infer

export const MetadataOptionsSchema = type({
  'ItemType?': 'string | null',
  'DisabledMetadataSavers?': 'string[] | null',
  'LocalMetadataReaderOrder?': 'string[] | null',
  'DisabledMetadataFetchers?': 'string[] | null',
  'MetadataFetcherOrder?': 'string[] | null',
  'DisabledImageFetchers?': 'string[] | null',
  'ImageFetcherOrder?': 'string[] | null',
  '+': 'reject',
})
  .describe('Class MetadataOptions.')
  .configure({ ref: 'MetadataOptions' })

export type MetadataOptions = typeof MetadataOptionsSchema.infer

export const MetadataRefreshModeSchema = type(
  "'None' | 'ValidationOnly' | 'Default' | 'FullRefresh'",
).configure({ ref: 'MetadataRefreshMode' })

export type MetadataRefreshMode = typeof MetadataRefreshModeSchema.infer

export const MovePlaylistItemRequestDtoSchema = type({
  'PlaylistItemId?': type('string.uuid').describe(
    'Gets or sets the playlist identifier of the item.',
  ),
  'NewIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the new position.',
  ),
  '+': 'reject',
})
  .describe('Class MovePlaylistItemRequestDto.')
  .configure({ ref: 'MovePlaylistItemRequestDto' })

export type MovePlaylistItemRequestDto = typeof MovePlaylistItemRequestDtoSchema.infer

export const MovieInfoSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'OriginalTitle?': type('string | null').describe('Gets or sets the original title.'),
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'ProviderIds?': type(type({ '[string]': 'string | null' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'IsAutomated?': 'boolean',
  '+': 'reject',
})
  .describe('The lookup info for movies.')
  .configure({ ref: 'MovieInfo' })

export type MovieInfo = typeof MovieInfoSchema.infer

export const MovieInfoRemoteSearchQuerySchema = type({
  'SearchInfo?': type(MovieInfoSchema).or('null').describe('The lookup info for movies.'),
  'ItemId?': 'string.uuid',
  'SearchProviderName?': type('string | null').describe(
    'Gets or sets the provider name to search within if set.',
  ),
  'IncludeDisabledProviders?': type('boolean').describe(
    'Gets or sets a value indicating whether disabled providers should be included.',
  ),
  '+': 'reject',
}).configure({ ref: 'MovieInfoRemoteSearchQuery' })

export type MovieInfoRemoteSearchQuery = typeof MovieInfoRemoteSearchQuerySchema.infer

export const MusicVideoInfoSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'OriginalTitle?': type('string | null').describe('Gets or sets the original title.'),
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'ProviderIds?': type(type({ '[string]': 'string | null' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'IsAutomated?': 'boolean',
  'Artists?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'MusicVideoInfo' })

export type MusicVideoInfo = typeof MusicVideoInfoSchema.infer

export const MusicVideoInfoRemoteSearchQuerySchema = type({
  'SearchInfo?': type(MusicVideoInfoSchema).or('null'),
  'ItemId?': 'string.uuid',
  'SearchProviderName?': type('string | null').describe(
    'Gets or sets the provider name to search within if set.',
  ),
  'IncludeDisabledProviders?': type('boolean').describe(
    'Gets or sets a value indicating whether disabled providers should be included.',
  ),
  '+': 'reject',
}).configure({ ref: 'MusicVideoInfoRemoteSearchQuery' })

export type MusicVideoInfoRemoteSearchQuery = typeof MusicVideoInfoRemoteSearchQuerySchema.infer

export const NetworkConfigurationSchema = type({
  'BaseUrl?': type('string').describe(
    'Gets or sets a value used to specify the URL prefix that your Jellyfin instance can be accessed at.',
  ),
  'EnableHttps?': type('boolean').describe('Gets or sets a value indicating whether to use HTTPS.'),
  'RequireHttps?': type('boolean').describe(
    'Gets or sets a value indicating whether the server should force connections over HTTPS.',
  ),
  'CertificatePath?': type('string').describe(
    'Gets or sets the filesystem path of an X.509 certificate to use for SSL.',
  ),
  'CertificatePassword?': type('string').describe(
    'Gets or sets the password required to access the X.509 certificate data in the file specified by MediaBrowser.Common.Net.NetworkConfiguration.CertificatePath.',
  ),
  'InternalHttpPort?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the internal HTTP server port.'),
  'InternalHttpsPort?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the internal HTTPS server port.'),
  'PublicHttpPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the public HTTP port.',
  ),
  'PublicHttpsPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the public HTTPS port.',
  ),
  'AutoDiscovery?': type('boolean').describe(
    'Gets or sets a value indicating whether Autodiscovery is enabled.',
  ),
  'EnableUPnP?': type('boolean').describe(
    'Gets or sets a value indicating whether to enable automatic port forwarding.',
  ),
  'EnableIPv4?': type('boolean').describe(
    'Gets or sets a value indicating whether IPv6 is enabled.',
  ),
  'EnableIPv6?': type('boolean').describe(
    'Gets or sets a value indicating whether IPv6 is enabled.',
  ),
  'EnableRemoteAccess?': type('boolean').describe(
    'Gets or sets a value indicating whether access from outside of the LAN is permitted.',
  ),
  'LocalNetworkSubnets?': type('string[]').describe(
    'Gets or sets the subnets that are deemed to make up the LAN.',
  ),
  'LocalNetworkAddresses?': type('string[]').describe(
    'Gets or sets the interface addresses which Jellyfin will bind to. If empty, all interfaces will be used.',
  ),
  'KnownProxies?': type('string[]').describe('Gets or sets the known proxies.'),
  'IgnoreVirtualInterfaces?': type('boolean').describe(
    'Gets or sets a value indicating whether address names that match MediaBrowser.Common.Net.NetworkConfiguration.VirtualInterfaceNames should be ignored for the purposes of binding.',
  ),
  'VirtualInterfaceNames?': type('string[]').describe(
    'Gets or sets a value indicating the interface name prefixes that should be ignored. The list can be comma separated and values are case-insensitive. <seealso cref="P:MediaBrowser.Common.Net.NetworkConfiguration.IgnoreVirtualInterfaces" />.',
  ),
  'EnablePublishedServerUriByRequest?': type('boolean').describe(
    'Gets or sets a value indicating whether the published server uri is based on information in HTTP requests.',
  ),
  'PublishedServerUriBySubnet?': type('string[]').describe(
    'Gets or sets the PublishedServerUriBySubnet\nGets or sets PublishedServerUri to advertise for specific subnets.',
  ),
  'RemoteIPFilter?': type('string[]').describe(
    'Gets or sets the filter for remote IP connectivity. Used in conjunction with <seealso cref="P:MediaBrowser.Common.Net.NetworkConfiguration.IsRemoteIPFilterBlacklist" />.',
  ),
  'IsRemoteIPFilterBlacklist?': type('boolean').describe(
    'Gets or sets a value indicating whether <seealso cref="P:MediaBrowser.Common.Net.NetworkConfiguration.RemoteIPFilter" /> contains a blacklist or a whitelist. Default is a whitelist.',
  ),
  '+': 'reject',
})
  .describe('Defines the MediaBrowser.Common.Net.NetworkConfiguration.')
  .configure({ ref: 'NetworkConfiguration' })

export type NetworkConfiguration = typeof NetworkConfigurationSchema.infer

export const NewGroupRequestDtoSchema = type({
  'GroupName?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Gets or sets the group name.'),
  '+': 'reject',
})
  .describe('Class NewGroupRequestDto.')
  .configure({ ref: 'NewGroupRequestDto' })

export type NewGroupRequestDto = typeof NewGroupRequestDtoSchema.infer

export const NextItemRequestDtoSchema = type({
  'PlaylistItemId?': type('string.uuid').describe('Gets or sets the playing item identifier.'),
  '+': 'reject',
})
  .describe('Class NextItemRequestDto.')
  .configure({ ref: 'NextItemRequestDto' })

export type NextItemRequestDto = typeof NextItemRequestDtoSchema.infer

export const OpenLiveStreamDtoSchema = type({
  'OpenToken?': type('string | null').describe('Gets or sets the open token.'),
  'UserId?': type('string.uuid | null').describe('Gets or sets the user id.'),
  'PlaySessionId?': type('string | null').describe('Gets or sets the play session id.'),
  'MaxStreamingBitrate?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the max streaming bitrate.'),
  'StartTimeTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Gets or sets the start time in ticks.'),
  'AudioStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the audio stream index.'),
  'SubtitleStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the subtitle stream index.'),
  'MaxAudioChannels?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the max audio channels.'),
  'ItemId?': type('string.uuid | null').describe('Gets or sets the item id.'),
  'EnableDirectPlay?': type('boolean | null').describe(
    'Gets or sets a value indicating whether to enable direct play.',
  ),
  'EnableDirectStream?': type('boolean | null').describe(
    'Gets or sets a value indicating whether to enable direct stream.',
  ),
  'AlwaysBurnInSubtitleWhenTranscoding?': type('boolean | null').describe(
    'Gets or sets a value indicating whether always burn in subtitles when transcoding.',
  ),
  'DeviceProfile?': type(DeviceProfileSchema)
    .or('null')
    .describe(
      'A MediaBrowser.Model.Dlna.DeviceProfile represents a set of metadata which determines which content a certain device is able to play.\n\n\nSpecifically, it defines the supported <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.ContainerProfiles">containers</see> and\n<see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.CodecProfiles">codecs</see> (video and/or audio, including codec profiles and levels)\nthe device is able to direct play (without transcoding or remuxing),\nas well as which <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.TranscodingProfiles">containers/codecs to transcode to</see> in case it isn\'t.',
    ),
  'DirectPlayProtocols?': type(MediaProtocolSchema)
    .array()
    .describe('Gets or sets the device play protocols.'),
  '+': 'reject',
})
  .describe('Open live stream dto.')
  .configure({ ref: 'OpenLiveStreamDto' })

export type OpenLiveStreamDto = typeof OpenLiveStreamDtoSchema.infer

export const OutboundKeepAliveMessageSchema = type({
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Keep alive websocket messages.')
  .configure({ ref: 'OutboundKeepAliveMessage' })

export type OutboundKeepAliveMessage = typeof OutboundKeepAliveMessageSchema.infer

export const PlayCommandSchema = type(
  "'PlayNow' | 'PlayNext' | 'PlayLast' | 'PlayInstantMix' | 'PlayShuffle'",
)
  .describe('Enum PlayCommand.')
  .configure({ ref: 'PlayCommand' })

export type PlayCommand = typeof PlayCommandSchema.infer

export const PlayRequestSchema = type({
  'ItemIds?': type('string.uuid[] | null').describe('Gets or sets the item ids.'),
  'StartPositionTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Gets or sets the start position ticks that the first item should be played at.'),
  'PlayCommand?': PlayCommandSchema.describe('Gets or sets the play command.'),
  'ControllingUserId?': type('string.uuid').describe(
    'Gets or sets the controlling user identifier.',
  ),
  'SubtitleStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'AudioStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'MediaSourceId?': 'string | null',
  'StartIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})
  .describe('Class PlayRequest.')
  .configure({ ref: 'PlayRequest' })

export type PlayRequest = typeof PlayRequestSchema.infer

export const PlayMessageSchema = type({
  'Data?': type(PlayRequestSchema).or('null').describe('Class PlayRequest.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Play command websocket message.')
  .configure({ ref: 'PlayMessage' })

export type PlayMessage = typeof PlayMessageSchema.infer

export const PlaystateCommandSchema = type(
  "'Stop' | 'Pause' | 'Unpause' | 'NextTrack' | 'PreviousTrack' | 'Seek' | 'Rewind' | 'FastForward' | 'PlayPause'",
)
  .describe('Enum PlaystateCommand.')
  .configure({ ref: 'PlaystateCommand' })

export type PlaystateCommand = typeof PlaystateCommandSchema.infer

export const PlaystateRequestSchema = type({
  'Command?': PlaystateCommandSchema.describe('Gets or sets the playstate command.'),
  'SeekPositionTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Gets or sets the seek position in ticks.'),
  'ControllingUserId?': type('string | null').describe(
    'Gets or sets the controlling user identifier.',
  ),
  '+': 'reject',
})
  .describe('A request to change the playstate of a session.')
  .configure({ ref: 'PlaystateRequest' })

export type PlaystateRequest = typeof PlaystateRequestSchema.infer

export const PlaystateMessageSchema = type({
  'Data?': type(PlaystateRequestSchema)
    .or('null')
    .describe('A request to change the playstate of a session.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Playstate message.')
  .configure({ ref: 'PlaystateMessage' })

export type PlaystateMessage = typeof PlaystateMessageSchema.infer

export const PluginInstallationCancelledMessageSchema = type({
  'Data?': type(InstallationInfoSchema).or('null').describe('Class InstallationInfo.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Plugin installation cancelled message.')
  .configure({ ref: 'PluginInstallationCancelledMessage' })

export type PluginInstallationCancelledMessage =
  typeof PluginInstallationCancelledMessageSchema.infer

export const PluginInstallationCompletedMessageSchema = type({
  'Data?': type(InstallationInfoSchema).or('null').describe('Class InstallationInfo.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Plugin installation completed message.')
  .configure({ ref: 'PluginInstallationCompletedMessage' })

export type PluginInstallationCompletedMessage =
  typeof PluginInstallationCompletedMessageSchema.infer

export const PluginInstallationFailedMessageSchema = type({
  'Data?': type(InstallationInfoSchema).or('null').describe('Class InstallationInfo.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Plugin installation failed message.')
  .configure({ ref: 'PluginInstallationFailedMessage' })

export type PluginInstallationFailedMessage = typeof PluginInstallationFailedMessageSchema.infer

export const PluginInstallingMessageSchema = type({
  'Data?': type(InstallationInfoSchema).or('null').describe('Class InstallationInfo.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Package installing message.')
  .configure({ ref: 'PluginInstallingMessage' })

export type PluginInstallingMessage = typeof PluginInstallingMessageSchema.infer

export const PluginStatusSchema = type(
  "'Active' | 'Restart' | 'Deleted' | 'Superseded' | 'Superceded' | 'Malfunctioned' | 'NotSupported' | 'Disabled'",
)
  .describe('Plugin load status.')
  .configure({ ref: 'PluginStatus' })

export type PluginStatus = typeof PluginStatusSchema.infer

export const PluginInfoSchema = type({
  'Name?': type('string').describe('Gets or sets the name.'),
  'Version?': type('string').describe('Gets or sets the version.'),
  'ConfigurationFileName?': type('string | null').describe(
    'Gets or sets the name of the configuration file.',
  ),
  'Description?': type('string').describe('Gets or sets the description.'),
  'Id?': type('string.uuid').describe('Gets or sets the unique id.'),
  'CanUninstall?': type('boolean').describe(
    'Gets or sets a value indicating whether the plugin can be uninstalled.',
  ),
  'HasImage?': type('boolean').describe(
    'Gets or sets a value indicating whether this plugin has a valid image.',
  ),
  'Status?': PluginStatusSchema.describe(
    'Gets or sets a value indicating the status of the plugin.',
  ),
  '+': 'reject',
})
  .describe(
    'This is a serializable stub class that is used by the api to provide information about installed plugins.',
  )
  .configure({ ref: 'PluginInfo' })

export type PluginInfo = typeof PluginInfoSchema.infer

export const PluginUninstalledMessageSchema = type({
  'Data?': type(PluginInfoSchema)
    .or('null')
    .describe(
      'This is a serializable stub class that is used by the api to provide information about installed plugins.',
    ),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Plugin uninstalled message.')
  .configure({ ref: 'PluginUninstalledMessage' })

export type PluginUninstalledMessage = typeof PluginUninstalledMessageSchema.infer

export const RefreshProgressMessageSchema = type({
  'Data?': type(type({ '[string]': 'string | null' }))
    .or('null')
    .describe('Gets or sets the data.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Refresh progress message.')
  .configure({ ref: 'RefreshProgressMessage' })

export type RefreshProgressMessage = typeof RefreshProgressMessageSchema.infer

export const RestartRequiredMessageSchema = type({
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Restart required.')
  .configure({ ref: 'RestartRequiredMessage' })

export type RestartRequiredMessage = typeof RestartRequiredMessageSchema.infer

export const TaskCompletionStatusSchema = type("'Completed' | 'Failed' | 'Cancelled' | 'Aborted'")
  .describe('Enum TaskCompletionStatus.')
  .configure({ ref: 'TaskCompletionStatus' })

export type TaskCompletionStatus = typeof TaskCompletionStatusSchema.infer

export const TaskResultSchema = type({
  'StartTimeUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the start time UTC.'),
  'EndTimeUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the end time UTC.'),
  'Status?': TaskCompletionStatusSchema.describe('Gets or sets the status.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Key?': type('string | null').describe('Gets or sets the key.'),
  'Id?': type('string | null').describe('Gets or sets the id.'),
  'ErrorMessage?': type('string | null').describe('Gets or sets the error message.'),
  'LongErrorMessage?': type('string | null').describe('Gets or sets the long error message.'),
  '+': 'reject',
})
  .describe('Class TaskExecutionInfo.')
  .configure({ ref: 'TaskResult' })

export type TaskResult = typeof TaskResultSchema.infer

export const ScheduledTaskEndedMessageSchema = type({
  'Data?': type(TaskResultSchema).or('null').describe('Class TaskExecutionInfo.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Scheduled task ended message.')
  .configure({ ref: 'ScheduledTaskEndedMessage' })

export type ScheduledTaskEndedMessage = typeof ScheduledTaskEndedMessageSchema.infer

export const TaskStateSchema = type("'Idle' | 'Cancelling' | 'Running'")
  .describe('Enum TaskState.')
  .configure({ ref: 'TaskState' })

export type TaskState = typeof TaskStateSchema.infer

export const TaskTriggerInfoTypeSchema = type(
  "'DailyTrigger' | 'WeeklyTrigger' | 'IntervalTrigger' | 'StartupTrigger'",
)
  .describe('Enum TaskTriggerInfoType.')
  .configure({ ref: 'TaskTriggerInfoType' })

export type TaskTriggerInfoType = typeof TaskTriggerInfoTypeSchema.infer

export const TaskTriggerInfoSchema = type({
  'Type?': TaskTriggerInfoTypeSchema.describe('Gets or sets the type.'),
  'TimeOfDayTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Gets or sets the time of day.'),
  'IntervalTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Gets or sets the interval.'),
  'DayOfWeek?': type(DayOfWeekSchema).or('null').describe('Gets or sets the day of week.'),
  'MaxRuntimeTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Gets or sets the maximum runtime ticks.'),
  '+': 'reject',
})
  .describe('Class TaskTriggerInfo.')
  .configure({ ref: 'TaskTriggerInfo' })

export type TaskTriggerInfo = typeof TaskTriggerInfoSchema.infer

export const TaskInfoSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'State?': TaskStateSchema.describe('Gets or sets the state of the task.'),
  'CurrentProgressPercentage?': type('number | null').describe('Gets or sets the progress.'),
  'Id?': type('string | null').describe('Gets or sets the id.'),
  'LastExecutionResult?': type(TaskResultSchema)
    .or('null')
    .describe('Gets or sets the last execution result.'),
  'Triggers?': type(type(TaskTriggerInfoSchema).array())
    .or('null')
    .describe('Gets or sets the triggers.'),
  'Description?': type('string | null').describe('Gets or sets the description.'),
  'Category?': type('string | null').describe('Gets or sets the category.'),
  'IsHidden?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is hidden.',
  ),
  'Key?': type('string | null').describe('Gets or sets the key.'),
  '+': 'reject',
})
  .describe('Class TaskInfo.')
  .configure({ ref: 'TaskInfo' })

export type TaskInfo = typeof TaskInfoSchema.infer

export const ScheduledTasksInfoMessageSchema = type({
  'Data?': type(type(TaskInfoSchema).array()).or('null').describe('Gets or sets the data.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Scheduled tasks info message.')
  .configure({ ref: 'ScheduledTasksInfoMessage' })

export type ScheduledTasksInfoMessage = typeof ScheduledTasksInfoMessageSchema.infer

export const TimerEventInfoSchema = type({
  'Id?': 'string',
  'ProgramId?': 'string.uuid | null',
  '+': 'reject',
}).configure({ ref: 'TimerEventInfo' })

export type TimerEventInfo = typeof TimerEventInfoSchema.infer

export const SeriesTimerCancelledMessageSchema = type({
  'Data?': type(TimerEventInfoSchema).or('null').describe('Gets or sets the data.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Series timer cancelled message.')
  .configure({ ref: 'SeriesTimerCancelledMessage' })

export type SeriesTimerCancelledMessage = typeof SeriesTimerCancelledMessageSchema.infer

export const SeriesTimerCreatedMessageSchema = type({
  'Data?': type(TimerEventInfoSchema).or('null').describe('Gets or sets the data.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Series timer created message.')
  .configure({ ref: 'SeriesTimerCreatedMessage' })

export type SeriesTimerCreatedMessage = typeof SeriesTimerCreatedMessageSchema.infer

export const ServerRestartingMessageSchema = type({
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Server restarting down message.')
  .configure({ ref: 'ServerRestartingMessage' })

export type ServerRestartingMessage = typeof ServerRestartingMessageSchema.infer

export const ServerShuttingDownMessageSchema = type({
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Server shutting down message.')
  .configure({ ref: 'ServerShuttingDownMessage' })

export type ServerShuttingDownMessage = typeof ServerShuttingDownMessageSchema.infer

export const SessionsMessageSchema = type({
  'Data?': type(type(SessionInfoDtoSchema).array()).or('null').describe('Gets or sets the data.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Sessions message.')
  .configure({ ref: 'SessionsMessage' })

export type SessionsMessage = typeof SessionsMessageSchema.infer

export const SendCommandTypeSchema = type("'Unpause' | 'Pause' | 'Stop' | 'Seek'")
  .describe('Enum SendCommandType.')
  .configure({ ref: 'SendCommandType' })

export type SendCommandType = typeof SendCommandTypeSchema.infer

export const SendCommandSchema = type({
  'GroupId?': type('string.uuid').describe('Gets the group identifier.'),
  'PlaylistItemId?': type('string.uuid').describe(
    'Gets the playlist identifier of the playing item.',
  ),
  'When?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the UTC time when to execute the command.'),
  'PositionTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Gets the position ticks.'),
  'Command?': SendCommandTypeSchema.describe('Gets the command.'),
  'EmittedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets the UTC time when this command has been emitted.'),
  '+': 'reject',
})
  .describe('Class SendCommand.')
  .configure({ ref: 'SendCommand' })

export type SendCommand = typeof SendCommandSchema.infer

export const SyncPlayCommandMessageSchema = type({
  'Data?': type(SendCommandSchema).or('null').describe('Class SendCommand.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Sync play command.')
  .configure({ ref: 'SyncPlayCommandMessage' })

export type SyncPlayCommandMessage = typeof SyncPlayCommandMessageSchema.infer

export const TimerCancelledMessageSchema = type({
  'Data?': type(TimerEventInfoSchema).or('null').describe('Gets or sets the data.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Timer cancelled message.')
  .configure({ ref: 'TimerCancelledMessage' })

export type TimerCancelledMessage = typeof TimerCancelledMessageSchema.infer

export const TimerCreatedMessageSchema = type({
  'Data?': type(TimerEventInfoSchema).or('null').describe('Gets or sets the data.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Timer created message.')
  .configure({ ref: 'TimerCreatedMessage' })

export type TimerCreatedMessage = typeof TimerCreatedMessageSchema.infer

export const UserDataChangeInfoSchema = type({
  'UserId?': type('string.uuid').describe('Gets or sets the user id.'),
  UserDataList: type(UserItemDataDtoSchema).array().describe('Gets or sets the user data list.'),
  '+': 'reject',
})
  .describe('Class UserDataChangeInfo.')
  .configure({ ref: 'UserDataChangeInfo' })

export type UserDataChangeInfo = typeof UserDataChangeInfoSchema.infer

export const UserDataChangedMessageSchema = type({
  'Data?': type(UserDataChangeInfoSchema).or('null').describe('Class UserDataChangeInfo.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('User data changed message.')
  .configure({ ref: 'UserDataChangedMessage' })

export type UserDataChangedMessage = typeof UserDataChangedMessageSchema.infer

export const UserDeletedMessageSchema = type({
  'Data?': type('string.uuid').describe('Gets or sets the data.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('User deleted message.')
  .configure({ ref: 'UserDeletedMessage' })

export type UserDeletedMessage = typeof UserDeletedMessageSchema.infer

export const UserUpdatedMessageSchema = type({
  'Data?': type(UserDtoSchema).or('null').describe('Class UserDto.'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('User updated message.')
  .configure({ ref: 'UserUpdatedMessage' })

export type UserUpdatedMessage = typeof UserUpdatedMessageSchema.infer

export const SyncPlayGroupUpdateMessageSchema = type({
  'Data?': GroupUpdateSchema.describe('Group update data'),
  'MessageId?': type('string.uuid').describe('Gets or sets the message id.'),
  'MessageType?': SessionMessageTypeSchema.describe(
    'The different kinds of messages that are used in the WebSocket api.',
  ),
  '+': 'reject',
})
  .describe('Untyped sync play command.')
  .configure({ ref: 'SyncPlayGroupUpdateMessage' })

export type SyncPlayGroupUpdateMessage = typeof SyncPlayGroupUpdateMessageSchema.infer

export const OutboundWebSocketMessageSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(ActivityLogEntryMessageSchema).and({
                                                        MessageType: "'ActivityLogEntry'",
                                                      }),
                                                    ).or(
                                                      type(ForceKeepAliveMessageSchema).and({
                                                        MessageType: "'ForceKeepAlive'",
                                                      }),
                                                    ),
                                                  ).or(
                                                    type(GeneralCommandMessageSchema).and({
                                                      MessageType: "'GeneralCommand'",
                                                    }),
                                                  ),
                                                ).or(
                                                  type(LibraryChangedMessageSchema).and({
                                                    MessageType: "'LibraryChanged'",
                                                  }),
                                                ),
                                              ).or(
                                                type(OutboundKeepAliveMessageSchema).and({
                                                  MessageType: "'KeepAlive'",
                                                }),
                                              ),
                                            ).or(
                                              type(PlayMessageSchema).and({
                                                MessageType: "'Play'",
                                              }),
                                            ),
                                          ).or(
                                            type(PlaystateMessageSchema).and({
                                              MessageType: "'Playstate'",
                                            }),
                                          ),
                                        ).or(
                                          type(PluginInstallationCancelledMessageSchema).and({
                                            MessageType: "'PackageInstallationCancelled'",
                                          }),
                                        ),
                                      ).or(
                                        type(PluginInstallationCompletedMessageSchema).and({
                                          MessageType: "'PackageInstallationCompleted'",
                                        }),
                                      ),
                                    ).or(
                                      type(PluginInstallationFailedMessageSchema).and({
                                        MessageType: "'PackageInstallationFailed'",
                                      }),
                                    ),
                                  ).or(
                                    type(PluginInstallingMessageSchema).and({
                                      MessageType: "'PackageInstalling'",
                                    }),
                                  ),
                                ).or(
                                  type(PluginUninstalledMessageSchema).and({
                                    MessageType: "'PackageUninstalled'",
                                  }),
                                ),
                              ).or(
                                type(RefreshProgressMessageSchema).and({
                                  MessageType: "'RefreshProgress'",
                                }),
                              ),
                            ).or(
                              type(RestartRequiredMessageSchema).and({
                                MessageType: "'RestartRequired'",
                              }),
                            ),
                          ).or(
                            type(ScheduledTaskEndedMessageSchema).and({
                              MessageType: "'ScheduledTaskEnded'",
                            }),
                          ),
                        ).or(
                          type(ScheduledTasksInfoMessageSchema).and({
                            MessageType: "'ScheduledTasksInfo'",
                          }),
                        ),
                      ).or(
                        type(SeriesTimerCancelledMessageSchema).and({
                          MessageType: "'SeriesTimerCancelled'",
                        }),
                      ),
                    ).or(
                      type(SeriesTimerCreatedMessageSchema).and({
                        MessageType: "'SeriesTimerCreated'",
                      }),
                    ),
                  ).or(
                    type(ServerRestartingMessageSchema).and({ MessageType: "'ServerRestarting'" }),
                  ),
                ).or(
                  type(ServerShuttingDownMessageSchema).and({
                    MessageType: "'ServerShuttingDown'",
                  }),
                ),
              ).or(type(SessionsMessageSchema).and({ MessageType: "'Sessions'" })),
            ).or(type(SyncPlayCommandMessageSchema).and({ MessageType: "'SyncPlayCommand'" })),
          ).or(type(TimerCancelledMessageSchema).and({ MessageType: "'TimerCancelled'" })),
        ).or(type(TimerCreatedMessageSchema).and({ MessageType: "'TimerCreated'" })),
      ).or(type(UserDataChangedMessageSchema).and({ MessageType: "'UserDataChanged'" })),
    ).or(type(UserDeletedMessageSchema).and({ MessageType: "'UserDeleted'" })),
  ).or(type(UserUpdatedMessageSchema).and({ MessageType: "'UserUpdated'" })),
)
  .or(type(SyncPlayGroupUpdateMessageSchema).and({ MessageType: "'SyncPlayGroupUpdate'" }))
  .describe('Represents the list of possible outbound websocket types')
  .configure({ ref: 'OutboundWebSocketMessage' })

export type OutboundWebSocketMessage = typeof OutboundWebSocketMessageSchema.infer

export const PathSubstitutionSchema = type({
  'From?': type('string').describe('Gets or sets the value to substitute.'),
  'To?': type('string').describe('Gets or sets the value to substitution with.'),
  '+': 'reject',
})
  .describe('Defines the MediaBrowser.Model.Configuration.PathSubstitution.')
  .configure({ ref: 'PathSubstitution' })

export type PathSubstitution = typeof PathSubstitutionSchema.infer

export const PersonLookupInfoSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'OriginalTitle?': type('string | null').describe('Gets or sets the original title.'),
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'ProviderIds?': type(type({ '[string]': 'string | null' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'IsAutomated?': 'boolean',
  '+': 'reject',
})
  .describe('The lookup info for persons.')
  .configure({ ref: 'PersonLookupInfo' })

export type PersonLookupInfo = typeof PersonLookupInfoSchema.infer

export const PersonLookupInfoRemoteSearchQuerySchema = type({
  'SearchInfo?': type(PersonLookupInfoSchema).or('null').describe('The lookup info for persons.'),
  'ItemId?': 'string.uuid',
  'SearchProviderName?': type('string | null').describe(
    'Gets or sets the provider name to search within if set.',
  ),
  'IncludeDisabledProviders?': type('boolean').describe(
    'Gets or sets a value indicating whether disabled providers should be included.',
  ),
  '+': 'reject',
}).configure({ ref: 'PersonLookupInfoRemoteSearchQuery' })

export type PersonLookupInfoRemoteSearchQuery = typeof PersonLookupInfoRemoteSearchQuerySchema.infer

export const PinRedeemResultSchema = type({
  'Success?': type('boolean').describe(
    'Gets or sets a value indicating whether this MediaBrowser.Model.Users.PinRedeemResult is success.',
  ),
  'UsersReset?': type('string[]').describe('Gets or sets the users reset.'),
  '+': 'reject',
}).configure({ ref: 'PinRedeemResult' })

export type PinRedeemResult = typeof PinRedeemResultSchema.infer

export const PingRequestDtoSchema = type({
  'Ping?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the ping time.'),
  '+': 'reject',
})
  .describe('Class PingRequestDto.')
  .configure({ ref: 'PingRequestDto' })

export type PingRequestDto = typeof PingRequestDtoSchema.infer

export const PlayRequestDtoSchema = type({
  'PlayingQueue?': type('string.uuid[]').describe('Gets or sets the playing queue.'),
  'PlayingItemPosition?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the position of the playing item in the queue.'),
  'StartPositionTicks?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the start position ticks.'),
  '+': 'reject',
})
  .describe('Class PlayRequestDto.')
  .configure({ ref: 'PlayRequestDto' })

export type PlayRequestDto = typeof PlayRequestDtoSchema.infer

export const PlaybackErrorCodeSchema = type(
  "'NotAllowed' | 'NoCompatibleStream' | 'RateLimitExceeded'",
)
  .describe('The playback error code.')
  .configure({ ref: 'PlaybackErrorCode' })

export type PlaybackErrorCode = typeof PlaybackErrorCodeSchema.infer

export const PlaybackInfoDtoSchema = type({
  'UserId?': type('string.uuid | null').describe('Gets or sets the playback userId.'),
  'MaxStreamingBitrate?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the max streaming bitrate.'),
  'StartTimeTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Gets or sets the start time in ticks.'),
  'AudioStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the audio stream index.'),
  'SubtitleStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the subtitle stream index.'),
  'MaxAudioChannels?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the max audio channels.'),
  'MediaSourceId?': type('string | null').describe('Gets or sets the media source id.'),
  'LiveStreamId?': type('string | null').describe('Gets or sets the live stream id.'),
  'DeviceProfile?': type(DeviceProfileSchema)
    .or('null')
    .describe(
      'A MediaBrowser.Model.Dlna.DeviceProfile represents a set of metadata which determines which content a certain device is able to play.\n\n\nSpecifically, it defines the supported <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.ContainerProfiles">containers</see> and\n<see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.CodecProfiles">codecs</see> (video and/or audio, including codec profiles and levels)\nthe device is able to direct play (without transcoding or remuxing),\nas well as which <see cref="P:MediaBrowser.Model.Dlna.DeviceProfile.TranscodingProfiles">containers/codecs to transcode to</see> in case it isn\'t.',
    ),
  'EnableDirectPlay?': type('boolean | null').describe(
    'Gets or sets a value indicating whether to enable direct play.',
  ),
  'EnableDirectStream?': type('boolean | null').describe(
    'Gets or sets a value indicating whether to enable direct stream.',
  ),
  'EnableTranscoding?': type('boolean | null').describe(
    'Gets or sets a value indicating whether to enable transcoding.',
  ),
  'AllowVideoStreamCopy?': type('boolean | null').describe(
    'Gets or sets a value indicating whether to enable video stream copy.',
  ),
  'AllowAudioStreamCopy?': type('boolean | null').describe(
    'Gets or sets a value indicating whether to allow audio stream copy.',
  ),
  'AutoOpenLiveStream?': type('boolean | null').describe(
    'Gets or sets a value indicating whether to auto open the live stream.',
  ),
  'AlwaysBurnInSubtitleWhenTranscoding?': type('boolean | null').describe(
    'Gets or sets a value indicating whether always burn in subtitles when transcoding.',
  ),
  '+': 'reject',
})
  .describe('Playback info dto.')
  .configure({ ref: 'PlaybackInfoDto' })

export type PlaybackInfoDto = typeof PlaybackInfoDtoSchema.infer

export const PlaybackInfoResponseSchema = type({
  'MediaSources?': type(MediaSourceInfoSchema).array().describe('Gets or sets the media sources.'),
  'PlaySessionId?': type('string | null').describe('Gets or sets the play session identifier.'),
  'ErrorCode?': type(PlaybackErrorCodeSchema).or('null').describe('Gets or sets the error code.'),
  '+': 'reject',
})
  .describe('Class PlaybackInfoResponse.')
  .configure({ ref: 'PlaybackInfoResponse' })

export type PlaybackInfoResponse = typeof PlaybackInfoResponseSchema.infer

export const PlaybackProgressInfoSchema = type({
  'CanSeek?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance can seek.',
  ),
  'Item?': type(BaseItemDtoSchema).or('null').describe('Gets or sets the item.'),
  'ItemId?': type('string.uuid').describe('Gets or sets the item identifier.'),
  'SessionId?': type('string | null').describe('Gets or sets the session id.'),
  'MediaSourceId?': type('string | null').describe('Gets or sets the media version identifier.'),
  'AudioStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the index of the audio stream.'),
  'SubtitleStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the index of the subtitle stream.'),
  'IsPaused?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is paused.',
  ),
  'IsMuted?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is muted.',
  ),
  'PositionTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Gets or sets the position ticks.'),
  'PlaybackStartTimeTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'VolumeLevel?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the volume level.'),
  'Brightness?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'AspectRatio?': 'string | null',
  'PlayMethod?': PlayMethodSchema.describe('Gets or sets the play method.'),
  'LiveStreamId?': type('string | null').describe('Gets or sets the live stream identifier.'),
  'PlaySessionId?': type('string | null').describe('Gets or sets the play session identifier.'),
  'RepeatMode?': RepeatModeSchema.describe('Gets or sets the repeat mode.'),
  'PlaybackOrder?': PlaybackOrderSchema.describe('Gets or sets the playback order.'),
  'NowPlayingQueue?': type(type(QueueItemSchema).array()).or('null'),
  'PlaylistItemId?': 'string | null',
  '+': 'reject',
})
  .describe('Class PlaybackProgressInfo.')
  .configure({ ref: 'PlaybackProgressInfo' })

export type PlaybackProgressInfo = typeof PlaybackProgressInfoSchema.infer

export const PlaybackStartInfoSchema = type({
  'CanSeek?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance can seek.',
  ),
  'Item?': type(BaseItemDtoSchema).or('null').describe('Gets or sets the item.'),
  'ItemId?': type('string.uuid').describe('Gets or sets the item identifier.'),
  'SessionId?': type('string | null').describe('Gets or sets the session id.'),
  'MediaSourceId?': type('string | null').describe('Gets or sets the media version identifier.'),
  'AudioStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the index of the audio stream.'),
  'SubtitleStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the index of the subtitle stream.'),
  'IsPaused?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is paused.',
  ),
  'IsMuted?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is muted.',
  ),
  'PositionTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Gets or sets the position ticks.'),
  'PlaybackStartTimeTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'VolumeLevel?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the volume level.'),
  'Brightness?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'AspectRatio?': 'string | null',
  'PlayMethod?': PlayMethodSchema.describe('Gets or sets the play method.'),
  'LiveStreamId?': type('string | null').describe('Gets or sets the live stream identifier.'),
  'PlaySessionId?': type('string | null').describe('Gets or sets the play session identifier.'),
  'RepeatMode?': RepeatModeSchema.describe('Gets or sets the repeat mode.'),
  'PlaybackOrder?': PlaybackOrderSchema.describe('Gets or sets the playback order.'),
  'NowPlayingQueue?': type(type(QueueItemSchema).array()).or('null'),
  'PlaylistItemId?': 'string | null',
  '+': 'reject',
})
  .describe('Class PlaybackStartInfo.')
  .configure({ ref: 'PlaybackStartInfo' })

export type PlaybackStartInfo = typeof PlaybackStartInfoSchema.infer

export const PlaybackStopInfoSchema = type({
  'Item?': type(BaseItemDtoSchema).or('null').describe('Gets or sets the item.'),
  'ItemId?': type('string.uuid').describe('Gets or sets the item identifier.'),
  'SessionId?': type('string | null').describe('Gets or sets the session id.'),
  'MediaSourceId?': type('string | null').describe('Gets or sets the media version identifier.'),
  'PositionTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Gets or sets the position ticks.'),
  'LiveStreamId?': type('string | null').describe('Gets or sets the live stream identifier.'),
  'PlaySessionId?': type('string | null').describe('Gets or sets the play session identifier.'),
  'Failed?': type('boolean').describe(
    'Gets or sets a value indicating whether this MediaBrowser.Model.Session.PlaybackStopInfo is failed.',
  ),
  'NextMediaType?': 'string | null',
  'PlaylistItemId?': 'string | null',
  'NowPlayingQueue?': type(type(QueueItemSchema).array()).or('null'),
  '+': 'reject',
})
  .describe('Class PlaybackStopInfo.')
  .configure({ ref: 'PlaybackStopInfo' })

export type PlaybackStopInfo = typeof PlaybackStopInfoSchema.infer

export const PlaylistCreationResultSchema = type({ 'Id?': 'string', '+': 'reject' }).configure({
  ref: 'PlaylistCreationResult',
})

export type PlaylistCreationResult = typeof PlaylistCreationResultSchema.infer

export const PlaylistDtoSchema = type({
  'OpenAccess?': type('boolean').describe(
    'Gets or sets a value indicating whether the playlist is publicly readable.',
  ),
  Shares: type(PlaylistUserPermissionsSchema)
    .array()
    .describe('Gets or sets the share permissions.'),
  ItemIds: type('string.uuid[]').describe('Gets or sets the item ids.'),
  '+': 'reject',
})
  .describe('DTO for playlists.')
  .configure({ ref: 'PlaylistDto' })

export type PlaylistDto = typeof PlaylistDtoSchema.infer

export const PreviousItemRequestDtoSchema = type({
  'PlaylistItemId?': type('string.uuid').describe('Gets or sets the playing item identifier.'),
  '+': 'reject',
})
  .describe('Class PreviousItemRequestDto.')
  .configure({ ref: 'PreviousItemRequestDto' })

export type PreviousItemRequestDto = typeof PreviousItemRequestDtoSchema.infer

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

export const ProcessPriorityClassSchema = type(
  "'Normal' | 'Idle' | 'High' | 'RealTime' | 'BelowNormal' | 'AboveNormal'",
).configure({ ref: 'ProcessPriorityClass' })

export type ProcessPriorityClass = typeof ProcessPriorityClassSchema.infer

export const PublicSystemInfoSchema = type({
  'LocalAddress?': type('string | null').describe('Gets or sets the local address.'),
  'ServerName?': type('string | null').describe('Gets or sets the name of the server.'),
  'Version?': type('string | null').describe('Gets or sets the server version.'),
  'ProductName?': type('string | null').describe(
    'Gets or sets the product name. This is the AssemblyProduct name.',
  ),
  'OperatingSystem?': type('string | null').describe('Gets or sets the operating system.'),
  'Id?': type('string | null').describe('Gets or sets the id.'),
  'StartupWizardCompleted?': type('boolean | null').describe(
    'Gets or sets a value indicating whether the startup wizard is completed.',
  ),
  '+': 'reject',
}).configure({ ref: 'PublicSystemInfo' })

export type PublicSystemInfo = typeof PublicSystemInfoSchema.infer

export const QueryFiltersSchema = type({
  'Genres?': type(type(NameGuidPairSchema).array()).or('null'),
  'Tags?': 'string[] | null',
  'AudioLanguages?': type(type(NameValuePairSchema).array()).or('null'),
  'SubtitleLanguages?': type(type(NameValuePairSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'QueryFilters' })

export type QueryFilters = typeof QueryFiltersSchema.infer

export const QueryFiltersLegacySchema = type({
  'Genres?': 'string[] | null',
  'Tags?': 'string[] | null',
  'OfficialRatings?': 'string[] | null',
  'Years?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  '+': 'reject',
}).configure({ ref: 'QueryFiltersLegacy' })

export type QueryFiltersLegacy = typeof QueryFiltersLegacySchema.infer

export const QueueRequestDtoSchema = type({
  'ItemIds?': type('string.uuid[]').describe('Gets or sets the items to enqueue.'),
  'Mode?': GroupQueueModeSchema.describe('Enum GroupQueueMode.'),
  '+': 'reject',
})
  .describe('Class QueueRequestDto.')
  .configure({ ref: 'QueueRequestDto' })

export type QueueRequestDto = typeof QueueRequestDtoSchema.infer

export const QuickConnectDtoSchema = type({
  Secret: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Gets or sets the quick connect secret.'),
  '+': 'reject',
})
  .describe('The quick connect request body.')
  .configure({ ref: 'QuickConnectDto' })

export type QuickConnectDto = typeof QuickConnectDtoSchema.infer

export const QuickConnectResultSchema = type({
  'Authenticated?': type('boolean').describe(
    'Gets or sets a value indicating whether this request is authorized.',
  ),
  'Secret?': type('string').describe(
    'Gets the secret value used to uniquely identify this request. Can be used to retrieve authentication information.',
  ),
  'Code?': type('string').describe(
    'Gets the user facing code used so the user can quickly differentiate this request from others.',
  ),
  'DeviceId?': type('string').describe('Gets the requesting device id.'),
  'DeviceName?': type('string').describe('Gets the requesting device name.'),
  'AppName?': type('string').describe('Gets the requesting app name.'),
  'AppVersion?': type('string').describe('Gets the requesting app version.'),
  'DateAdded?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the DateTime that this request was created.'),
  '+': 'reject',
})
  .describe('Stores the state of an quick connect request.')
  .configure({ ref: 'QuickConnectResult' })

export type QuickConnectResult = typeof QuickConnectResultSchema.infer

export const RatingTypeSchema = type("'Score' | 'Likes'")
  .describe('The type of a community rating.')
  .configure({ ref: 'RatingType' })

export type RatingType = typeof RatingTypeSchema.infer

export const ReadyRequestDtoSchema = type({
  'When?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets when the request has been made by the client.'),
  'PositionTicks?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the position ticks.'),
  'IsPlaying?': type('boolean').describe(
    'Gets or sets a value indicating whether the client playback is unpaused.',
  ),
  'PlaylistItemId?': type('string.uuid').describe(
    'Gets or sets the playlist item identifier of the playing item.',
  ),
  '+': 'reject',
})
  .describe('Class ReadyRequest.')
  .configure({ ref: 'ReadyRequestDto' })

export type ReadyRequestDto = typeof ReadyRequestDtoSchema.infer

export const RecommendationTypeSchema = type(
  "'SimilarToRecentlyPlayed' | 'SimilarToLikedItem' | 'HasDirectorFromRecentlyPlayed' | 'HasActorFromRecentlyPlayed' | 'HasLikedDirector' | 'HasLikedActor'",
).configure({ ref: 'RecommendationType' })

export type RecommendationType = typeof RecommendationTypeSchema.infer

export const RecommendationDtoSchema = type({
  'Items?': type(type(BaseItemDtoSchema).array()).or('null'),
  'RecommendationType?': RecommendationTypeSchema,
  'BaselineItemName?': 'string | null',
  'CategoryId?': 'string.uuid',
  '+': 'reject',
}).configure({ ref: 'RecommendationDto' })

export type RecommendationDto = typeof RecommendationDtoSchema.infer

export const RecordingStatusSchema = type(
  "'New' | 'InProgress' | 'Completed' | 'Cancelled' | 'ConflictedOk' | 'ConflictedNotOk' | 'Error'",
).configure({ ref: 'RecordingStatus' })

export type RecordingStatus = typeof RecordingStatusSchema.infer

export const RemoteImageInfoSchema = type({
  'ProviderName?': type('string | null').describe('Gets or sets the name of the provider.'),
  'Url?': type('string | null').describe('Gets or sets the URL.'),
  'ThumbnailUrl?': type('string | null').describe(
    'Gets or sets a url used for previewing a smaller version.',
  ),
  'Height?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the height.',
  ),
  'Width?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the width.',
  ),
  'CommunityRating?': type('number | null').describe('Gets or sets the community rating.'),
  'VoteCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the vote count.'),
  'Language?': type('string | null').describe('Gets or sets the language.'),
  'Type?': ImageTypeSchema.describe('Gets or sets the type.'),
  'RatingType?': RatingTypeSchema.describe('Gets or sets the type of the rating.'),
  '+': 'reject',
})
  .describe('Class RemoteImageInfo.')
  .configure({ ref: 'RemoteImageInfo' })

export type RemoteImageInfo = typeof RemoteImageInfoSchema.infer

export const RemoteImageResultSchema = type({
  'Images?': type(type(RemoteImageInfoSchema).array())
    .or('null')
    .describe('Gets or sets the images.'),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the total record count.'),
  'Providers?': type('string[] | null').describe('Gets or sets the providers.'),
  '+': 'reject',
})
  .describe('Class RemoteImageResult.')
  .configure({ ref: 'RemoteImageResult' })

export type RemoteImageResult = typeof RemoteImageResultSchema.infer

export const RemoteLyricInfoDtoSchema = type({
  Id: type('string').describe('Gets or sets the id for the lyric.'),
  ProviderName: type('string').describe('Gets the provider name.'),
  Lyrics: LyricDtoSchema.describe('Gets the lyrics.'),
  '+': 'reject',
})
  .describe('The remote lyric info dto.')
  .configure({ ref: 'RemoteLyricInfoDto' })

export type RemoteLyricInfoDto = typeof RemoteLyricInfoDtoSchema.infer

export const RemoteSearchResultSchema = scope({
  RemoteSearchResultSchema: {
    'Name?': ['string | null', '@', 'Gets or sets the name.'],
    'ProviderIds?': [{ '[string]': 'string' }, '@', 'Gets or sets the provider ids.'],
    'ProductionYear?': [
      'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      '@',
      'Gets or sets the year.',
    ],
    'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    'IndexNumberEnd?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    'PremiereDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'ImageUrl?': 'string | null',
    'SearchProviderName?': 'string | null',
    'Overview?': 'string | null',
    'AlbumArtist?': 'RemoteSearchResultSchema | null',
    'Artists?': 'RemoteSearchResultSchema[]',
    '+': 'reject',
  },
})
  .export()
  .RemoteSearchResultSchema.configure({ ref: 'RemoteSearchResult' })

export type RemoteSearchResult = typeof RemoteSearchResultSchema.infer

export const RemoteSubtitleInfoSchema = type({
  'ThreeLetterISOLanguageName?': 'string | null',
  'Id?': 'string | null',
  'ProviderName?': 'string | null',
  'Name?': 'string | null',
  'Format?': 'string | null',
  'Author?': 'string | null',
  'Comment?': 'string | null',
  'DateCreated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'CommunityRating?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'FrameRate?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'DownloadCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'IsHashMatch?': 'boolean | null',
  'AiTranslated?': 'boolean | null',
  'MachineTranslated?': 'boolean | null',
  'Forced?': 'boolean | null',
  'HearingImpaired?': 'boolean | null',
  '+': 'reject',
}).configure({ ref: 'RemoteSubtitleInfo' })

export type RemoteSubtitleInfo = typeof RemoteSubtitleInfoSchema.infer

export const RemoveFromPlaylistRequestDtoSchema = type({
  'PlaylistItemIds?': type('string.uuid[]').describe(
    'Gets or sets the playlist identifiers of the items. Ignored when clearing the playlist.',
  ),
  'ClearPlaylist?': type('boolean').describe(
    'Gets or sets a value indicating whether the entire playlist should be cleared.',
  ),
  'ClearPlayingItem?': type('boolean').describe(
    'Gets or sets a value indicating whether the playing item should be removed as well. Used only when clearing the playlist.',
  ),
  '+': 'reject',
})
  .describe('Class RemoveFromPlaylistRequestDto.')
  .configure({ ref: 'RemoveFromPlaylistRequestDto' })

export type RemoveFromPlaylistRequestDto = typeof RemoveFromPlaylistRequestDtoSchema.infer

export const RepositoryInfoSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Url?': type('string | null').describe('Gets or sets the URL.'),
  'Enabled?': type('boolean').describe(
    'Gets or sets a value indicating whether the repository is enabled.',
  ),
  '+': 'reject',
})
  .describe('Class RepositoryInfo.')
  .configure({ ref: 'RepositoryInfo' })

export type RepositoryInfo = typeof RepositoryInfoSchema.infer

export const SearchHintSchema = type({
  'ItemId?': type('string.uuid').describe('Gets or sets the item id.'),
  'Id?': type('string.uuid').describe('Gets or sets the item id.'),
  'Name?': type('string').describe('Gets or sets the name.'),
  'MatchedTerm?': type('string | null').describe('Gets or sets the matched term.'),
  'IndexNumber?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the index number.'),
  'ProductionYear?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the production year.'),
  'ParentIndexNumber?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the parent index number.'),
  'PrimaryImageTag?': type('string | null').describe('Gets or sets the image tag.'),
  'ThumbImageTag?': type('string | null').describe('Gets or sets the thumb image tag.'),
  'ThumbImageItemId?': type('string | null').describe(
    'Gets or sets the thumb image item identifier.',
  ),
  'BackdropImageTag?': type('string | null').describe('Gets or sets the backdrop image tag.'),
  'BackdropImageItemId?': type('string | null').describe(
    'Gets or sets the backdrop image item identifier.',
  ),
  'Type?': BaseItemKindSchema.describe('The base item kind.'),
  'IsFolder?': type('boolean | null').describe(
    'Gets or sets a value indicating whether this instance is folder.',
  ),
  'RunTimeTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Gets or sets the run time ticks.'),
  'MediaType?': MediaTypeSchema.describe('Media types.'),
  'StartDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the start date.'),
  'EndDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the end date.'),
  'Series?': type('string | null').describe('Gets or sets the series.'),
  'Status?': type('string | null').describe('Gets or sets the status.'),
  'Album?': type('string | null').describe('Gets or sets the album.'),
  'AlbumId?': type('string.uuid | null').describe('Gets or sets the album id.'),
  'AlbumArtist?': type('string | null').describe('Gets or sets the album artist.'),
  'Artists?': type('string[]').describe('Gets or sets the artists.'),
  'SongCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the song count.'),
  'EpisodeCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the episode count.'),
  'ChannelId?': type('string.uuid | null').describe('Gets or sets the channel identifier.'),
  'ChannelName?': type('string | null').describe('Gets or sets the name of the channel.'),
  'PrimaryImageAspectRatio?': type('number | null').describe(
    'Gets or sets the primary image aspect ratio.',
  ),
  '+': 'reject',
})
  .describe('Class SearchHintResult.')
  .configure({ ref: 'SearchHint' })

export type SearchHint = typeof SearchHintSchema.infer

export const SearchHintResultSchema = type({
  'SearchHints?': type(SearchHintSchema).array().describe('Gets the search hints.'),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets the total record count.'),
  '+': 'reject',
})
  .describe('Class SearchHintResult.')
  .configure({ ref: 'SearchHintResult' })

export type SearchHintResult = typeof SearchHintResultSchema.infer

export const SeekRequestDtoSchema = type({
  'PositionTicks?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the position ticks.'),
  '+': 'reject',
})
  .describe('Class SeekRequestDto.')
  .configure({ ref: 'SeekRequestDto' })

export type SeekRequestDto = typeof SeekRequestDtoSchema.infer

export const SeriesInfoSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'OriginalTitle?': type('string | null').describe('Gets or sets the original title.'),
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'ProviderIds?': type(type({ '[string]': 'string | null' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'IsAutomated?': 'boolean',
  '+': 'reject',
})
  .describe('The lookup info for series.')
  .configure({ ref: 'SeriesInfo' })

export type SeriesInfo = typeof SeriesInfoSchema.infer

export const SeriesInfoRemoteSearchQuerySchema = type({
  'SearchInfo?': type(SeriesInfoSchema).or('null').describe('The lookup info for series.'),
  'ItemId?': 'string.uuid',
  'SearchProviderName?': type('string | null').describe(
    'Gets or sets the provider name to search within if set.',
  ),
  'IncludeDisabledProviders?': type('boolean').describe(
    'Gets or sets a value indicating whether disabled providers should be included.',
  ),
  '+': 'reject',
}).configure({ ref: 'SeriesInfoRemoteSearchQuery' })

export type SeriesInfoRemoteSearchQuery = typeof SeriesInfoRemoteSearchQuerySchema.infer

export const SeriesStatusSchema = type("'Continuing' | 'Ended' | 'Unreleased'")
  .describe('The status of a series.')
  .configure({ ref: 'SeriesStatus' })

export type SeriesStatus = typeof SeriesStatusSchema.infer

export const SeriesTimerInfoDtoSchema = type({
  'Id?': type('string | null').describe('Gets or sets the Id of the recording.'),
  'Type?': 'string | null',
  'ServerId?': type('string | null').describe('Gets or sets the server identifier.'),
  'ExternalId?': type('string | null').describe('Gets or sets the external identifier.'),
  'ChannelId?': type('string.uuid').describe('Gets or sets the channel id of the recording.'),
  'ExternalChannelId?': type('string | null').describe(
    'Gets or sets the external channel identifier.',
  ),
  'ChannelName?': type('string | null').describe('Gets or sets the channel name of the recording.'),
  'ChannelPrimaryImageTag?': 'string | null',
  'ProgramId?': type('string | null').describe('Gets or sets the program identifier.'),
  'ExternalProgramId?': type('string | null').describe(
    'Gets or sets the external program identifier.',
  ),
  'Name?': type('string | null').describe('Gets or sets the name of the recording.'),
  'Overview?': type('string | null').describe('Gets or sets the description of the recording.'),
  'StartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the start date of the recording, in UTC.'),
  'EndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the end date of the recording, in UTC.'),
  'ServiceName?': type('string | null').describe('Gets or sets the name of the service.'),
  'Priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the priority.',
  ),
  'PrePaddingSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the pre padding seconds.'),
  'PostPaddingSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the post padding seconds.'),
  'IsPrePaddingRequired?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is pre padding required.',
  ),
  'ParentBackdropItemId?': type('string | null').describe(
    'Gets or sets the Id of the Parent that has a backdrop if the item does not have one.',
  ),
  'ParentBackdropImageTags?': type('string[] | null').describe(
    'Gets or sets the parent backdrop image tags.',
  ),
  'IsPostPaddingRequired?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is post padding required.',
  ),
  'KeepUntil?': KeepUntilSchema,
  'RecordAnyTime?': type('boolean').describe(
    'Gets or sets a value indicating whether [record any time].',
  ),
  'SkipEpisodesInLibrary?': 'boolean',
  'RecordAnyChannel?': type('boolean').describe(
    'Gets or sets a value indicating whether [record any channel].',
  ),
  'KeepUpTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'RecordNewOnly?': type('boolean').describe(
    'Gets or sets a value indicating whether [record new only].',
  ),
  'Days?': type(type(DayOfWeekSchema).array()).or('null').describe('Gets or sets the days.'),
  'DayPattern?': type(DayPatternSchema).or('null').describe('Gets or sets the day pattern.'),
  'ImageTags?': type(type({ '[string]': 'string | null' }))
    .or('null')
    .describe('Gets or sets the image tags.'),
  'ParentThumbItemId?': type('string | null').describe('Gets or sets the parent thumb item id.'),
  'ParentThumbImageTag?': type('string | null').describe(
    'Gets or sets the parent thumb image tag.',
  ),
  'ParentPrimaryImageItemId?': type('string.uuid | null').describe(
    'Gets or sets the parent primary image item identifier.',
  ),
  'ParentPrimaryImageTag?': type('string | null').describe(
    'Gets or sets the parent primary image tag.',
  ),
  '+': 'reject',
})
  .describe('Class SeriesTimerInfoDto.')
  .configure({ ref: 'SeriesTimerInfoDto' })

export type SeriesTimerInfoDto = typeof SeriesTimerInfoDtoSchema.infer

export const SeriesTimerInfoDtoQueryResultSchema = type({
  'Items?': type(SeriesTimerInfoDtoSchema).array().describe('Gets or sets the items.'),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the total number of records available.'),
  'StartIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the index of the first record in Items.',
  ),
  '+': 'reject',
})
  .describe('Query result container.')
  .configure({ ref: 'SeriesTimerInfoDtoQueryResult' })

export type SeriesTimerInfoDtoQueryResult = typeof SeriesTimerInfoDtoQueryResultSchema.infer

export const TrickplayScanBehaviorSchema = type("'Blocking' | 'NonBlocking'")
  .describe('Enum TrickplayScanBehavior.')
  .configure({ ref: 'TrickplayScanBehavior' })

export type TrickplayScanBehavior = typeof TrickplayScanBehaviorSchema.infer

export const TrickplayOptionsSchema = type({
  'EnableHwAcceleration?': type('boolean').describe(
    'Gets or sets a value indicating whether or not to use HW acceleration.',
  ),
  'EnableHwEncoding?': type('boolean').describe(
    'Gets or sets a value indicating whether or not to use HW accelerated MJPEG encoding.',
  ),
  'EnableKeyFrameOnlyExtraction?': type('boolean').describe(
    'Gets or sets a value indicating whether to only extract key frames.\nSignificantly faster, but is not compatible with all decoders and/or video files.',
  ),
  'ScanBehavior?': TrickplayScanBehaviorSchema.describe(
    'Gets or sets the behavior used by trickplay provider on library scan/update.',
  ),
  'ProcessPriority?': ProcessPriorityClassSchema.describe(
    'Gets or sets the process priority for the ffmpeg process.',
  ),
  'Interval?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the interval, in ms, between each new trickplay image.',
  ),
  'WidthResolutions?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('Gets or sets the target width resolutions, in px, to generates preview images for.'),
  'TileWidth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets number of tile images to allow in X dimension.',
  ),
  'TileHeight?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets number of tile images to allow in Y dimension.',
  ),
  'Qscale?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the ffmpeg output quality level.',
  ),
  'JpegQuality?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the jpeg quality to use for image tiles.',
  ),
  'ProcessThreads?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the number of threads to be used by ffmpeg.',
  ),
  '+': 'reject',
})
  .describe('Class TrickplayOptions.')
  .configure({ ref: 'TrickplayOptions' })

export type TrickplayOptions = typeof TrickplayOptionsSchema.infer

export const ServerConfigurationSchema = type({
  'LogFileRetentionDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the number of days we should retain log files.'),
  'IsStartupWizardCompleted?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is first run.',
  ),
  'CachePath?': type('string | null').describe('Gets or sets the cache path.'),
  'PreviousVersion?': type('string | null').describe(
    'Gets or sets the last known version that was ran using the configuration.',
  ),
  'PreviousVersionStr?': type('string | null').describe(
    "Gets or sets the stringified PreviousVersion to be stored/loaded,\nbecause System.Version itself isn't xml-serializable.",
  ),
  'EnableMetrics?': type('boolean').describe(
    'Gets or sets a value indicating whether to enable prometheus metrics exporting.',
  ),
  'EnableNormalizedItemByNameIds?': 'boolean',
  'IsPortAuthorized?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is port authorized.',
  ),
  'QuickConnectAvailable?': type('boolean').describe(
    'Gets or sets a value indicating whether quick connect is available for use on this server.',
  ),
  'EnableCaseSensitiveItemIds?': type('boolean').describe(
    'Gets or sets a value indicating whether [enable case-sensitive item ids].',
  ),
  'DisableLiveTvChannelUserDataName?': 'boolean',
  'MetadataPath?': type('string').describe('Gets or sets the metadata path.'),
  'PreferredMetadataLanguage?': type('string').describe(
    'Gets or sets the preferred metadata language.',
  ),
  'MetadataCountryCode?': type('string').describe('Gets or sets the metadata country code.'),
  'SortReplaceCharacters?': type('string[]').describe(
    "Gets or sets characters to be replaced with a ' ' in strings to create a sort name.",
  ),
  'SortRemoveCharacters?': type('string[]').describe(
    'Gets or sets characters to be removed from strings to create a sort name.',
  ),
  'SortRemoveWords?': type('string[]').describe(
    'Gets or sets words to be removed from strings to create a sort name.',
  ),
  'MinResumePct?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the minimum percentage of an item that must be played in order for playstate to be updated.',
  ),
  'MaxResumePct?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the maximum percentage of an item that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
  ),
  'MinResumeDurationSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Gets or sets the minimum duration that an item must have in order to be eligible for playstate updates..',
  ),
  'MinAudiobookResume?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Gets or sets the minimum minutes of a book that must be played in order for playstate to be updated.',
  ),
  'MaxAudiobookResume?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Gets or sets the remaining minutes of a book that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
  ),
  'InactiveSessionThreshold?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Gets or sets the threshold in minutes after a inactive session gets closed automatically.\nIf set to 0 the check for inactive sessions gets disabled.',
  ),
  'LibraryMonitorDelay?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Gets or sets the delay in seconds that we will wait after a file system change to try and discover what has been added/removed\nSome delay is necessary with some items because their creation is not atomic.  It involves the creation of several\ndifferent directories and files.',
  ),
  'LibraryUpdateDuration?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Gets or sets the duration in seconds that we will wait after a library updated event before executing the library changed notification.',
  ),
  'CacheSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the maximum amount of items to cache.',
  ),
  'ImageSavingConvention?': ImageSavingConventionSchema.describe(
    'Gets or sets the image saving convention.',
  ),
  'MetadataOptions?': type(MetadataOptionsSchema).array(),
  'SkipDeserializationForBasicTypes?': 'boolean',
  'ServerName?': 'string',
  'UICulture?': 'string',
  'SaveMetadataHidden?': 'boolean',
  'ContentTypes?': type(NameValuePairSchema).array(),
  'RemoteClientBitrateLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'EnableFolderView?': 'boolean',
  'EnableGroupingMoviesIntoCollections?': 'boolean',
  'EnableGroupingShowsIntoCollections?': 'boolean',
  'DisplaySpecialsWithinSeasons?': 'boolean',
  'CodecsUsed?': 'string[]',
  'PluginRepositories?': type(RepositoryInfoSchema).array(),
  'EnableExternalContentInSuggestions?': 'boolean',
  'ImageExtractionTimeoutMs?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PathSubstitutions?': type(PathSubstitutionSchema).array(),
  'EnableSlowResponseWarning?': type('boolean').describe(
    'Gets or sets a value indicating whether slow server responses should be logged as a warning.',
  ),
  'SlowResponseThresholdMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the threshold for the slow response time warning in ms.'),
  'CorsHosts?': type('string[]').describe('Gets or sets the cors hosts.'),
  'ActivityLogRetentionDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the number of days we should retain activity logs.'),
  'LibraryScanFanoutConcurrency?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the how the library scan fans out.'),
  'LibraryMetadataRefreshConcurrency?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the how many metadata refreshes can run concurrently.'),
  'AllowClientLogUpload?': type('boolean').describe(
    'Gets or sets a value indicating whether clients should be allowed to upload logs.',
  ),
  'DummyChapterDuration?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Gets or sets the dummy chapter duration in seconds, use 0 (zero) or less to disable generation altogether.',
  ),
  'ChapterImageResolution?': ImageResolutionSchema.describe(
    'Gets or sets the chapter image resolution.',
  ),
  'ParallelImageEncodingLimit?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the limit for parallel image encoding.'),
  'CastReceiverApplications?': type(CastReceiverApplicationSchema)
    .array()
    .describe('Gets or sets the list of cast receiver applications.'),
  'TrickplayOptions?': TrickplayOptionsSchema.describe('Gets or sets the trickplay options.'),
  'EnableLegacyAuthorization?': type('boolean').describe(
    'Gets or sets a value indicating whether old authorization methods are allowed.',
  ),
  '+': 'reject',
})
  .describe('Represents the server configuration.')
  .configure({ ref: 'ServerConfiguration' })

export type ServerConfiguration = typeof ServerConfigurationSchema.infer

export const ServerDiscoveryInfoSchema = type({
  'Address?': type('string').describe('Gets the address.'),
  'Id?': type('string').describe('Gets the server identifier.'),
  'Name?': type('string').describe('Gets the name.'),
  'EndpointAddress?': type('string | null').describe('Gets the endpoint address.'),
  '+': 'reject',
})
  .describe('The server discovery info model.')
  .configure({ ref: 'ServerDiscoveryInfo' })

export type ServerDiscoveryInfo = typeof ServerDiscoveryInfoSchema.infer

export const SetChannelMappingDtoSchema = type({
  ProviderId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Gets or sets the provider id.'),
  TunerChannelId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Gets or sets the tuner channel id.'),
  ProviderChannelId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Gets or sets the provider channel id.'),
  '+': 'reject',
})
  .describe('Set channel mapping dto.')
  .configure({ ref: 'SetChannelMappingDto' })

export type SetChannelMappingDto = typeof SetChannelMappingDtoSchema.infer

export const SetPlaylistItemRequestDtoSchema = type({
  'PlaylistItemId?': type('string.uuid').describe(
    'Gets or sets the playlist identifier of the playing item.',
  ),
  '+': 'reject',
})
  .describe('Class SetPlaylistItemRequestDto.')
  .configure({ ref: 'SetPlaylistItemRequestDto' })

export type SetPlaylistItemRequestDto = typeof SetPlaylistItemRequestDtoSchema.infer

export const SetRepeatModeRequestDtoSchema = type({
  'Mode?': GroupRepeatModeSchema.describe('Enum GroupRepeatMode.'),
  '+': 'reject',
})
  .describe('Class SetRepeatModeRequestDto.')
  .configure({ ref: 'SetRepeatModeRequestDto' })

export type SetRepeatModeRequestDto = typeof SetRepeatModeRequestDtoSchema.infer

export const SetShuffleModeRequestDtoSchema = type({
  'Mode?': GroupShuffleModeSchema.describe('Enum GroupShuffleMode.'),
  '+': 'reject',
})
  .describe('Class SetShuffleModeRequestDto.')
  .configure({ ref: 'SetShuffleModeRequestDto' })

export type SetShuffleModeRequestDto = typeof SetShuffleModeRequestDtoSchema.infer

export const SpecialViewOptionDtoSchema = type({
  'Name?': type('string | null').describe('Gets or sets view option name.'),
  'Id?': type('string | null').describe('Gets or sets view option id.'),
  '+': 'reject',
})
  .describe('Special view option dto.')
  .configure({ ref: 'SpecialViewOptionDto' })

export type SpecialViewOptionDto = typeof SpecialViewOptionDtoSchema.infer

export const StartupConfigurationDtoSchema = type({
  'ServerName?': type('string | null').describe('Gets or sets the server name.'),
  'UICulture?': type('string | null').describe('Gets or sets UI language culture.'),
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'PreferredMetadataLanguage?': type('string | null').describe(
    'Gets or sets the preferred language for the metadata.',
  ),
  '+': 'reject',
})
  .describe('The startup configuration DTO.')
  .configure({ ref: 'StartupConfigurationDto' })

export type StartupConfigurationDto = typeof StartupConfigurationDtoSchema.infer

export const StartupRemoteAccessDtoSchema = type({
  EnableRemoteAccess: type('boolean').describe(
    'Gets or sets a value indicating whether enable remote access.',
  ),
  '+': 'reject',
})
  .describe('Startup remote access dto.')
  .configure({ ref: 'StartupRemoteAccessDto' })

export type StartupRemoteAccessDto = typeof StartupRemoteAccessDtoSchema.infer

export const StartupUserDtoSchema = type({
  'Name?': type('string | null').describe('Gets or sets the username.'),
  'Password?': type('string | null').describe("Gets or sets the user's password."),
  '+': 'reject',
})
  .describe('The startup user DTO.')
  .configure({ ref: 'StartupUserDto' })

export type StartupUserDto = typeof StartupUserDtoSchema.infer

export const SystemInfoSchema = type({
  'LocalAddress?': type('string | null').describe('Gets or sets the local address.'),
  'ServerName?': type('string | null').describe('Gets or sets the name of the server.'),
  'Version?': type('string | null').describe('Gets or sets the server version.'),
  'ProductName?': type('string | null').describe(
    'Gets or sets the product name. This is the AssemblyProduct name.',
  ),
  'OperatingSystem?': type('string | null').describe('Gets or sets the operating system.'),
  'Id?': type('string | null').describe('Gets or sets the id.'),
  'StartupWizardCompleted?': type('boolean | null').describe(
    'Gets or sets a value indicating whether the startup wizard is completed.',
  ),
  'OperatingSystemDisplayName?': type('string | null').describe(
    'Gets or sets the display name of the operating system.',
  ),
  'PackageName?': type('string | null').describe('Gets or sets the package name.'),
  'HasPendingRestart?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance has pending restart.',
  ),
  'IsShuttingDown?': 'boolean',
  'SupportsLibraryMonitor?': type('boolean').describe(
    'Gets or sets a value indicating whether [supports library monitor].',
  ),
  'WebSocketPortNumber?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the web socket port number.'),
  'CompletedInstallations?': type(type(InstallationInfoSchema).array())
    .or('null')
    .describe('Gets or sets the completed installations.'),
  'CanSelfRestart?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance can self restart.',
  ),
  'CanLaunchWebBrowser?': 'boolean',
  'ProgramDataPath?': type('string | null').describe('Gets or sets the program data path.'),
  'WebPath?': type('string | null').describe('Gets or sets the web UI resources path.'),
  'ItemsByNamePath?': type('string | null').describe('Gets or sets the items by name path.'),
  'CachePath?': type('string | null').describe('Gets or sets the cache path.'),
  'LogPath?': type('string | null').describe('Gets or sets the log path.'),
  'InternalMetadataPath?': type('string | null').describe(
    'Gets or sets the internal metadata path.',
  ),
  'TranscodingTempPath?': type('string | null').describe('Gets or sets the transcode path.'),
  'CastReceiverApplications?': type(type(CastReceiverApplicationSchema).array())
    .or('null')
    .describe('Gets or sets the list of cast receiver applications.'),
  'HasUpdateAvailable?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance has update available.',
  ),
  'EncoderLocation?': 'string | null',
  'SystemArchitecture?': 'string | null',
  '+': 'reject',
})
  .describe('Class SystemInfo.')
  .configure({ ref: 'SystemInfo' })

export type SystemInfo = typeof SystemInfoSchema.infer

export const SystemStorageDtoSchema = type({
  ProgramDataFolder: FolderStorageDtoSchema.describe(
    'Gets or sets the Storage information of the program data folder.',
  ),
  WebFolder: FolderStorageDtoSchema.describe(
    'Gets or sets the Storage information of the web UI resources folder.',
  ),
  ImageCacheFolder: FolderStorageDtoSchema.describe(
    'Gets or sets the Storage information of the folder where images are cached.',
  ),
  CacheFolder: FolderStorageDtoSchema.describe(
    'Gets or sets the Storage information of the cache folder.',
  ),
  LogFolder: FolderStorageDtoSchema.describe(
    'Gets or sets the Storage information of the folder where logfiles are saved to.',
  ),
  InternalMetadataFolder: FolderStorageDtoSchema.describe(
    'Gets or sets the Storage information of the folder where metadata is stored.',
  ),
  TranscodingTempFolder: FolderStorageDtoSchema.describe(
    'Gets or sets the Storage information of the transcoding cache.',
  ),
  Libraries: type(LibraryStorageDtoSchema)
    .array()
    .describe('Gets or sets the storage informations of all libraries.'),
  '+': 'reject',
})
  .describe('Contains informations about the systems storage.')
  .configure({ ref: 'SystemStorageDto' })

export type SystemStorageDto = typeof SystemStorageDtoSchema.infer

export const TimerInfoDtoSchema = type({
  'Id?': type('string | null').describe('Gets or sets the Id of the recording.'),
  'Type?': 'string | null',
  'ServerId?': type('string | null').describe('Gets or sets the server identifier.'),
  'ExternalId?': type('string | null').describe('Gets or sets the external identifier.'),
  'ChannelId?': type('string.uuid').describe('Gets or sets the channel id of the recording.'),
  'ExternalChannelId?': type('string | null').describe(
    'Gets or sets the external channel identifier.',
  ),
  'ChannelName?': type('string | null').describe('Gets or sets the channel name of the recording.'),
  'ChannelPrimaryImageTag?': 'string | null',
  'ProgramId?': type('string | null').describe('Gets or sets the program identifier.'),
  'ExternalProgramId?': type('string | null').describe(
    'Gets or sets the external program identifier.',
  ),
  'Name?': type('string | null').describe('Gets or sets the name of the recording.'),
  'Overview?': type('string | null').describe('Gets or sets the description of the recording.'),
  'StartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the start date of the recording, in UTC.'),
  'EndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the end date of the recording, in UTC.'),
  'ServiceName?': type('string | null').describe('Gets or sets the name of the service.'),
  'Priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the priority.',
  ),
  'PrePaddingSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the pre padding seconds.'),
  'PostPaddingSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the post padding seconds.'),
  'IsPrePaddingRequired?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is pre padding required.',
  ),
  'ParentBackdropItemId?': type('string | null').describe(
    'Gets or sets the Id of the Parent that has a backdrop if the item does not have one.',
  ),
  'ParentBackdropImageTags?': type('string[] | null').describe(
    'Gets or sets the parent backdrop image tags.',
  ),
  'IsPostPaddingRequired?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is post padding required.',
  ),
  'KeepUntil?': KeepUntilSchema,
  'Status?': RecordingStatusSchema.describe('Gets or sets the status.'),
  'SeriesTimerId?': type('string | null').describe('Gets or sets the series timer identifier.'),
  'ExternalSeriesTimerId?': type('string | null').describe(
    'Gets or sets the external series timer identifier.',
  ),
  'RunTimeTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Gets or sets the run time ticks.'),
  'ProgramInfo?': type(BaseItemDtoSchema)
    .or('null')
    .describe('Gets or sets the program information.'),
  '+': 'reject',
}).configure({ ref: 'TimerInfoDto' })

export type TimerInfoDto = typeof TimerInfoDtoSchema.infer

export const TimerInfoDtoQueryResultSchema = type({
  'Items?': type(TimerInfoDtoSchema).array().describe('Gets or sets the items.'),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the total number of records available.'),
  'StartIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the index of the first record in Items.',
  ),
  '+': 'reject',
})
  .describe('Query result container.')
  .configure({ ref: 'TimerInfoDtoQueryResult' })

export type TimerInfoDtoQueryResult = typeof TimerInfoDtoQueryResultSchema.infer

export const TrailerInfoSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'OriginalTitle?': type('string | null').describe('Gets or sets the original title.'),
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'ProviderIds?': type(type({ '[string]': 'string | null' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'IsAutomated?': 'boolean',
  '+': 'reject',
})
  .describe('The lookup info for trailers.')
  .configure({ ref: 'TrailerInfo' })

export type TrailerInfo = typeof TrailerInfoSchema.infer

export const TrailerInfoRemoteSearchQuerySchema = type({
  'SearchInfo?': type(TrailerInfoSchema).or('null').describe('The lookup info for trailers.'),
  'ItemId?': 'string.uuid',
  'SearchProviderName?': type('string | null').describe(
    'Gets or sets the provider name to search within if set.',
  ),
  'IncludeDisabledProviders?': type('boolean').describe(
    'Gets or sets a value indicating whether disabled providers should be included.',
  ),
  '+': 'reject',
}).configure({ ref: 'TrailerInfoRemoteSearchQuery' })

export type TrailerInfoRemoteSearchQuery = typeof TrailerInfoRemoteSearchQuerySchema.infer

export const UpdateLibraryOptionsDtoSchema = type({
  'Id?': type('string.uuid').describe('Gets or sets the library item id.'),
  'LibraryOptions?': type(LibraryOptionsSchema)
    .or('null')
    .describe('Gets or sets library options.'),
  '+': 'reject',
})
  .describe('Update library options dto.')
  .configure({ ref: 'UpdateLibraryOptionsDto' })

export type UpdateLibraryOptionsDto = typeof UpdateLibraryOptionsDtoSchema.infer

export const UpdateMediaPathRequestDtoSchema = type({
  Name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Gets or sets the library name.'),
  PathInfo: MediaPathInfoSchema.describe('Gets or sets library folder path information.'),
  '+': 'reject',
})
  .describe('Update library options dto.')
  .configure({ ref: 'UpdateMediaPathRequestDto' })

export type UpdateMediaPathRequestDto = typeof UpdateMediaPathRequestDtoSchema.infer

export const UpdatePlaylistDtoSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name of the new playlist.'),
  'Ids?': type('string.uuid[] | null').describe('Gets or sets item ids of the playlist.'),
  'Users?': type(type(PlaylistUserPermissionsSchema).array())
    .or('null')
    .describe('Gets or sets the playlist users.'),
  'IsPublic?': type('boolean | null').describe(
    'Gets or sets a value indicating whether the playlist is public.',
  ),
  '+': 'reject',
})
  .describe(
    'Update existing playlist dto. Fields set to `null` will not be updated and keep their current values.',
  )
  .configure({ ref: 'UpdatePlaylistDto' })

export type UpdatePlaylistDto = typeof UpdatePlaylistDtoSchema.infer

export const UpdatePlaylistUserDtoSchema = type({
  'CanEdit?': type('boolean | null').describe(
    'Gets or sets a value indicating whether the user can edit the playlist.',
  ),
  '+': 'reject',
})
  .describe(
    'Update existing playlist user dto. Fields set to `null` will not be updated and keep their current values.',
  )
  .configure({ ref: 'UpdatePlaylistUserDto' })

export type UpdatePlaylistUserDto = typeof UpdatePlaylistUserDtoSchema.infer

export const UpdateUserItemDataDtoSchema = type({
  'Rating?': type('number | null').describe('Gets or sets the rating.'),
  'PlayedPercentage?': type('number | null').describe('Gets or sets the played percentage.'),
  'UnplayedItemCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the unplayed item count.'),
  'PlaybackPositionTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Gets or sets the playback position ticks.'),
  'PlayCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the play count.'),
  'IsFavorite?': type('boolean | null').describe(
    'Gets or sets a value indicating whether this instance is favorite.',
  ),
  'Likes?': type('boolean | null').describe(
    'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UpdateUserItemDataDto is likes.',
  ),
  'LastPlayedDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the last played date.'),
  'Played?': type('boolean | null').describe(
    'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is played.',
  ),
  'Key?': type('string | null').describe('Gets or sets the key.'),
  'ItemId?': type('string | null').describe('Gets or sets the item identifier.'),
  '+': 'reject',
})
  .describe('This is used by the api to get information about a item user data.')
  .configure({ ref: 'UpdateUserItemDataDto' })

export type UpdateUserItemDataDto = typeof UpdateUserItemDataDtoSchema.infer

export const UpdateUserPasswordSchema = type({
  'CurrentPassword?': type('string | null').describe(
    'Gets or sets the current sha1-hashed password.',
  ),
  'CurrentPw?': type('string | null').describe('Gets or sets the current plain text password.'),
  'NewPw?': type('string | null').describe('Gets or sets the new plain text password.'),
  'ResetPassword?': type('boolean').describe(
    'Gets or sets a value indicating whether to reset the password.',
  ),
  '+': 'reject',
})
  .describe('The update user password request body.')
  .configure({ ref: 'UpdateUserPassword' })

export type UpdateUserPassword = typeof UpdateUserPasswordSchema.infer

export const UploadSubtitleDtoSchema = type({
  Language: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Gets or sets the subtitle language.'),
  Format: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Gets or sets the subtitle format.'),
  IsForced: type('boolean').describe(
    'Gets or sets a value indicating whether the subtitle is forced.',
  ),
  IsHearingImpaired: type('boolean').describe(
    'Gets or sets a value indicating whether the subtitle is for hearing impaired.',
  ),
  Data: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Gets or sets the subtitle data.'),
  '+': 'reject',
})
  .describe('Upload subtitles dto.')
  .configure({ ref: 'UploadSubtitleDto' })

export type UploadSubtitleDto = typeof UploadSubtitleDtoSchema.infer

export const UtcTimeResponseSchema = type({
  'RequestReceptionTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets the UTC time when request has been received.'),
  'ResponseTransmissionTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets the UTC time when response has been sent.'),
  '+': 'reject',
})
  .describe('Class UtcTimeResponse.')
  .configure({ ref: 'UtcTimeResponse' })

export type UtcTimeResponse = typeof UtcTimeResponseSchema.infer

export const ValidatePathDtoSchema = type({
  'ValidateWritable?': type('boolean').describe(
    'Gets or sets a value indicating whether validate if path is writable.',
  ),
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'IsFile?': type('boolean | null').describe('Gets or sets is path file.'),
  '+': 'reject',
})
  .describe('Validate path object.')
  .configure({ ref: 'ValidatePathDto' })

export type ValidatePathDto = typeof ValidatePathDtoSchema.infer

export const VirtualFolderInfoSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Locations?': type('string[] | null').describe('Gets or sets the locations.'),
  'CollectionType?': type(CollectionTypeOptionsSchema)
    .or('null')
    .describe('Gets or sets the type of the collection.'),
  'LibraryOptions?': type(LibraryOptionsSchema).or('null'),
  'ItemId?': type('string | null').describe('Gets or sets the item identifier.'),
  'PrimaryImageItemId?': type('string | null').describe(
    'Gets or sets the primary image item identifier.',
  ),
  'RefreshProgress?': 'number | null',
  'RefreshStatus?': 'string | null',
  '+': 'reject',
})
  .describe("Used to hold information about a user's list of configured virtual folders.")
  .configure({ ref: 'VirtualFolderInfo' })

export type VirtualFolderInfo = typeof VirtualFolderInfoSchema.infer

export const WebSocketMessageSchema = type(InboundWebSocketMessageSchema)
  .or(OutboundWebSocketMessageSchema)
  .describe('Represents the possible websocket types')
  .configure({ ref: 'WebSocketMessage' })

export type WebSocketMessage = typeof WebSocketMessageSchema.infer

export const XbmcMetadataOptionsSchema = type({
  'UserId?': 'string | null',
  'ReleaseDateFormat?': 'string',
  'SaveImagePathsInNfo?': 'boolean',
  'EnablePathSubstitution?': 'boolean',
  'EnableExtraThumbsDuplication?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'XbmcMetadataOptions' })

export type XbmcMetadataOptions = typeof XbmcMetadataOptionsSchema.infer

export const CustomAuthenticationSecurityScheme = {
  type: 'apiKey',
  description: 'API key header parameter',
  name: 'Authorization',
  in: 'header',
}
