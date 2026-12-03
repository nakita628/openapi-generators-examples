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
  DayOfWeek: DynamicDayOfWeekSchema,
  EndHour: type('number').describe('Gets or sets the end hour.'),
  Id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the id of this instance.',
  ),
  StartHour: type('number').describe('Gets or sets the start hour.'),
  UserId: type('string.uuid').describe('Gets or sets the id of the associated user.'),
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
  'Date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the date.'),
  'Id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the identifier.'),
  'ItemId?': type('string | null').describe('Gets or sets the item identifier.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Overview?': type('string | null').describe('Gets or sets the overview.'),
  'Severity?': LogLevelSchema,
  'ShortOverview?': type('string | null').describe('Gets or sets the short overview.'),
  'Type?': type('string | null').describe('Gets or sets the type.'),
  'UserId?': type('string.uuid').describe('Gets or sets the user identifier.'),
  'UserPrimaryImageTag?': type('string | null').describe(
    'Gets or sets the user primary image tag.',
  ),
  '+': 'reject',
}).configure({ ref: 'ActivityLogEntry' })

export type ActivityLogEntry = typeof ActivityLogEntrySchema.infer

export const ActivityLogEntryQueryResultSchema = type({
  'Items?': type(type(ActivityLogEntrySchema).array())
    .or('null')
    .describe('Gets or sets the items.'),
  'StartIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first record in Items.',
  ),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of records available.'),
  '+': 'reject',
}).configure({ ref: 'ActivityLogEntryQueryResult' })

export type ActivityLogEntryQueryResult = typeof ActivityLogEntryQueryResultSchema.infer

export const MediaPathInfoSchema = type({
  'NetworkPath?': 'string | null',
  'Path?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'MediaPathInfo' })

export type MediaPathInfo = typeof MediaPathInfoSchema.infer

export const ImageTypeSchema = type(
  "'Primary' | 'Art' | 'Backdrop' | 'Banner' | 'Logo' | 'Thumb' | 'Disc' | 'Box' | 'Screenshot' | 'Menu' | 'Chapter' | 'BoxRear' | 'Profile'",
)
  .describe('Enum ImageType.')
  .configure({ ref: 'ImageType' })

export type ImageType = typeof ImageTypeSchema.infer

export const ImageOptionSchema = type({
  'Limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the limit.',
  ),
  'MinWidth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the minimum width.',
  ),
  'Type?': ImageTypeSchema,
  '+': 'reject',
}).configure({ ref: 'ImageOption' })

export type ImageOption = typeof ImageOptionSchema.infer

export const TypeOptionsSchema = type({
  'ImageFetcherOrder?': 'string[] | null',
  'ImageFetchers?': 'string[] | null',
  'ImageOptions?': type(type(ImageOptionSchema).array()).or('null'),
  'MetadataFetcherOrder?': 'string[] | null',
  'MetadataFetchers?': 'string[] | null',
  'Type?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TypeOptions' })

export type TypeOptions = typeof TypeOptionsSchema.infer

export const LibraryOptionsSchema = type({
  'AutomaticRefreshIntervalDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'DisabledLocalMetadataReaders?': 'string[] | null',
  'DisabledSubtitleFetchers?': 'string[] | null',
  'EnableAutomaticSeriesGrouping?': 'boolean',
  'EnableChapterImageExtraction?': 'boolean',
  'EnableEmbeddedEpisodeInfos?': 'boolean',
  'EnableEmbeddedTitles?': 'boolean',
  'EnableInternetProviders?': 'boolean',
  'EnablePhotos?': 'boolean',
  'EnableRealtimeMonitor?': 'boolean',
  'ExtractChapterImagesDuringLibraryScan?': 'boolean',
  'LocalMetadataReaderOrder?': 'string[] | null',
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'MetadataSavers?': 'string[] | null',
  'PathInfos?': type(type(MediaPathInfoSchema).array()).or('null'),
  'PreferredMetadataLanguage?': type('string | null').describe(
    'Gets or sets the preferred metadata language.',
  ),
  'RequirePerfectSubtitleMatch?': 'boolean',
  'SaveLocalMetadata?': 'boolean',
  'SaveSubtitlesWithMedia?': 'boolean',
  'SeasonZeroDisplayName?': 'string | null',
  'SkipSubtitlesIfAudioTrackMatches?': 'boolean',
  'SkipSubtitlesIfEmbeddedSubtitlesPresent?': 'boolean',
  'SubtitleDownloadLanguages?': 'string[] | null',
  'SubtitleFetcherOrder?': 'string[] | null',
  'TypeOptions?': type(type(TypeOptionsSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'LibraryOptions' })

export type LibraryOptions = typeof LibraryOptionsSchema.infer

export const AddVirtualFolderDtoSchema = type({
  'LibraryOptions?': LibraryOptionsSchema,
  '+': 'reject',
})
  .describe('Add virtual folder dto.')
  .configure({ ref: 'AddVirtualFolderDto' })

export type AddVirtualFolderDto = typeof AddVirtualFolderDtoSchema.infer

export const SongInfoSchema = type({
  'Album?': 'string | null',
  'AlbumArtists?': 'string[] | null',
  'Artists?': 'string[] | null',
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'IsAutomated?': 'boolean',
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'ProviderIds?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  '+': 'reject',
}).configure({ ref: 'SongInfo' })

export type SongInfo = typeof SongInfoSchema.infer

export const AlbumInfoSchema = type({
  'AlbumArtists?': type('string[] | null').describe('Gets or sets the album artist.'),
  'ArtistProviderIds?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Gets or sets the artist provider ids.'),
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'IsAutomated?': 'boolean',
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'ProviderIds?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'SongInfos?': type(type(SongInfoSchema).array()).or('null'),
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  '+': 'reject',
}).configure({ ref: 'AlbumInfo' })

export type AlbumInfo = typeof AlbumInfoSchema.infer

export const AlbumInfoRemoteSearchQuerySchema = type({
  'IncludeDisabledProviders?': type('boolean').describe(
    'Gets or sets a value indicating whether disabled providers should be included.',
  ),
  'ItemId?': 'string.uuid',
  'SearchInfo?': AlbumInfoSchema,
  'SearchProviderName?': type('string | null').describe(
    'Will only search within the given provider when set.',
  ),
  '+': 'reject',
}).configure({ ref: 'AlbumInfoRemoteSearchQuery' })

export type AlbumInfoRemoteSearchQuery = typeof AlbumInfoRemoteSearchQuerySchema.infer

export const DayOfWeekSchema = type(
  "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday'",
).configure({ ref: 'DayOfWeek' })

export type DayOfWeek = typeof DayOfWeekSchema.infer

export const NameGuidPairSchema = type({
  'Id?': 'string.uuid',
  'Name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'NameGuidPair' })

export type NameGuidPair = typeof NameGuidPairSchema.infer

export const ProgramAudioSchema = type(
  "'Mono' | 'Stereo' | 'Dolby' | 'DolbyDigital' | 'Thx' | 'Atmos'",
).configure({ ref: 'ProgramAudio' })

export type ProgramAudio = typeof ProgramAudioSchema.infer

export const ChannelTypeSchema = type("'TV' | 'Radio'")
  .describe('Enum ChannelType.')
  .configure({ ref: 'ChannelType' })

export type ChannelType = typeof ChannelTypeSchema.infer

export const ChapterInfoSchema = type({
  'ImageDateModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ImagePath?': type('string | null').describe('Gets or sets the image path.'),
  'ImageTag?': 'string | null',
  'Name?': type('string | null').describe('Gets or sets the name.'),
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
  .describe('Class ChapterInfo.')
  .configure({ ref: 'ChapterInfo' })

export type ChapterInfo = typeof ChapterInfoSchema.infer

export const ExternalUrlSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Url?': type('string | null').describe('Gets or sets the type of the item.'),
  '+': 'reject',
}).configure({ ref: 'ExternalUrl' })

export type ExternalUrl = typeof ExternalUrlSchema.infer

export const ImageOrientationSchema = type(
  "'TopLeft' | 'TopRight' | 'BottomRight' | 'BottomLeft' | 'LeftTop' | 'RightTop' | 'RightBottom' | 'LeftBottom'",
).configure({ ref: 'ImageOrientation' })

export type ImageOrientation = typeof ImageOrientationSchema.infer

export const IsoTypeSchema = type("'Dvd' | 'BluRay'")
  .describe('Enum IsoType.')
  .configure({ ref: 'IsoType' })

export type IsoType = typeof IsoTypeSchema.infer

export const LocationTypeSchema = type("'FileSystem' | 'Remote' | 'Virtual' | 'Offline'")
  .describe('Enum LocationType.')
  .configure({ ref: 'LocationType' })

export type LocationType = typeof LocationTypeSchema.infer

export const MetadataFieldSchema = type(
  "'Cast' | 'Genres' | 'ProductionLocations' | 'Studios' | 'Tags' | 'Name' | 'Overview' | 'Runtime' | 'OfficialRating'",
)
  .describe('Enum MetadataFields.')
  .configure({ ref: 'MetadataField' })

export type MetadataField = typeof MetadataFieldSchema.infer

export const MediaProtocolSchema = type(
  "'File' | 'Http' | 'Rtmp' | 'Rtsp' | 'Udp' | 'Rtp' | 'Ftp'",
).configure({ ref: 'MediaProtocol' })

export type MediaProtocol = typeof MediaProtocolSchema.infer

export const MediaAttachmentSchema = type({
  'Codec?': type('string | null').describe('Gets or sets the codec.'),
  'CodecTag?': type('string | null').describe('Gets or sets the codec tag.'),
  'Comment?': type('string | null').describe('Gets or sets the comment.'),
  'DeliveryUrl?': type('string | null').describe('Gets or sets the delivery URL.'),
  'FileName?': type('string | null').describe('Gets or sets the filename.'),
  'Index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the index.',
  ),
  'MimeType?': type('string | null').describe('Gets or sets the MIME type.'),
  '+': 'reject',
})
  .describe('Class MediaAttachment.')
  .configure({ ref: 'MediaAttachment' })

export type MediaAttachment = typeof MediaAttachmentSchema.infer

export const SubtitleDeliveryMethodSchema = type(
  "'Encode' | 'Embed' | 'External' | 'Hls'",
).configure({ ref: 'SubtitleDeliveryMethod' })

export type SubtitleDeliveryMethod = typeof SubtitleDeliveryMethodSchema.infer

export const MediaStreamTypeSchema = type("'Audio' | 'Video' | 'Subtitle' | 'EmbeddedImage'")
  .describe('Enum MediaStreamType.')
  .configure({ ref: 'MediaStreamType' })

export type MediaStreamType = typeof MediaStreamTypeSchema.infer

export const MediaStreamSchema = type({
  'AspectRatio?': type('string | null').describe('Gets or sets the aspect ratio.'),
  'AverageFrameRate?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe('Gets or sets the average frame rate.'),
  'BitDepth?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the bit depth.',
  ),
  'BitRate?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the bit rate.',
  ),
  'ChannelLayout?': type('string | null').describe('Gets or sets the channel layout.'),
  'Channels?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the channels.',
  ),
  'Codec?': type('string | null').describe('Gets or sets the codec.'),
  'CodecTag?': type('string | null').describe('Gets or sets the codec tag.'),
  'CodecTimeBase?': type('string | null').describe('Gets or sets the codec time base.'),
  'ColorPrimaries?': type('string | null').describe('Gets or sets the color primaries.'),
  'ColorRange?': type('string | null').describe('Gets or sets the color range.'),
  'ColorSpace?': type('string | null').describe('Gets or sets the color space.'),
  'ColorTransfer?': type('string | null').describe('Gets or sets the color transfer.'),
  'Comment?': type('string | null').describe('Gets or sets the comment.'),
  'DeliveryMethod?': SubtitleDeliveryMethodSchema,
  'DeliveryUrl?': type('string | null').describe('Gets or sets the delivery URL.'),
  'DisplayTitle?': 'string | null',
  'Height?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the height.',
  ),
  'Index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the index.',
  ),
  'IsAVC?': 'boolean | null',
  'IsAnamorphic?': type('boolean | null').describe(
    'Gets a value indicating whether this instance is anamorphic.',
  ),
  'IsDefault?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is default.',
  ),
  'IsExternal?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is external.',
  ),
  'IsExternalUrl?': type('boolean | null').describe(
    'Gets or sets a value indicating whether this instance is external URL.',
  ),
  'IsForced?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is forced.',
  ),
  'IsInterlaced?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is interlaced.',
  ),
  'IsTextSubtitleStream?': 'boolean',
  'Language?': type('string | null').describe('Gets or sets the language.'),
  'Level?': type('number | null').describe('Gets or sets the level.'),
  'NalLengthSize?': 'string | null',
  'PacketLength?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the length of the packet.'),
  'Path?': type('string | null').describe('Gets or sets the filename.'),
  'PixelFormat?': type('string | null').describe('Gets or sets the pixel format.'),
  'Profile?': type('string | null').describe('Gets or sets the profile.'),
  'RealFrameRate?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe('Gets or sets the real frame rate.'),
  'RefFrames?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the reference frames.'),
  'SampleRate?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the sample rate.'),
  'Score?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the score.',
  ),
  'SupportsExternalStream?': type('boolean').describe(
    'Gets or sets a value indicating whether [supports external stream].',
  ),
  'TimeBase?': type('string | null').describe('Gets or sets the time base.'),
  'Title?': type('string | null').describe('Gets or sets the title.'),
  'Type?': MediaStreamTypeSchema,
  'VideoRange?': type('string | null').describe('Gets or sets the video range.'),
  'Width?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the width.',
  ),
  'localizedDefault?': 'string | null',
  'localizedForced?': 'string | null',
  'localizedUndefined?': 'string | null',
  '+': 'reject',
})
  .describe('Class MediaStream.')
  .configure({ ref: 'MediaStream' })

export type MediaStream = typeof MediaStreamSchema.infer

export const TransportStreamTimestampSchema = type("'None' | 'Zero' | 'Valid'").configure({
  ref: 'TransportStreamTimestamp',
})

export type TransportStreamTimestamp = typeof TransportStreamTimestampSchema.infer

export const MediaSourceTypeSchema = type("'Default' | 'Grouping' | 'Placeholder'").configure({
  ref: 'MediaSourceType',
})

export type MediaSourceType = typeof MediaSourceTypeSchema.infer

export const Video3DFormatSchema = type(
  "'HalfSideBySide' | 'FullSideBySide' | 'FullTopAndBottom' | 'HalfTopAndBottom' | 'MVC'",
).configure({ ref: 'Video3DFormat' })

export type Video3DFormat = typeof Video3DFormatSchema.infer

export const VideoTypeSchema = type("'VideoFile' | 'Iso' | 'Dvd' | 'BluRay'")
  .describe('Enum VideoType.')
  .configure({ ref: 'VideoType' })

export type VideoType = typeof VideoTypeSchema.infer

export const MediaSourceInfoSchema = type({
  'AnalyzeDurationMs?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'Bitrate?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'BufferMs?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'Container?': 'string | null',
  'DefaultAudioStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'DefaultSubtitleStreamIndex?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'ETag?': 'string | null',
  'EncoderPath?': 'string | null',
  'EncoderProtocol?': MediaProtocolSchema,
  'Formats?': 'string[] | null',
  'GenPtsInput?': 'boolean',
  'Id?': 'string | null',
  'IgnoreDts?': 'boolean',
  'IgnoreIndex?': 'boolean',
  'IsInfiniteStream?': 'boolean',
  'IsRemote?': type('boolean').describe('Differentiate internet url vs local network.'),
  'IsoType?': IsoTypeSchema,
  'LiveStreamId?': 'string | null',
  'MediaAttachments?': type(type(MediaAttachmentSchema).array()).or('null'),
  'MediaStreams?': type(type(MediaStreamSchema).array()).or('null'),
  'Name?': 'string | null',
  'OpenToken?': 'string | null',
  'Path?': 'string | null',
  'Protocol?': MediaProtocolSchema,
  'ReadAtNativeFramerate?': 'boolean',
  'RequiredHttpHeaders?': type(type({ '[string]': 'string' })).or('null'),
  'RequiresClosing?': 'boolean',
  'RequiresLooping?': 'boolean',
  'RequiresOpening?': 'boolean',
  'RunTimeTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'Size?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'SupportsDirectPlay?': 'boolean',
  'SupportsDirectStream?': 'boolean',
  'SupportsProbing?': 'boolean',
  'SupportsTranscoding?': 'boolean',
  'Timestamp?': TransportStreamTimestampSchema,
  'TranscodingContainer?': 'string | null',
  'TranscodingSubProtocol?': 'string | null',
  'TranscodingUrl?': 'string | null',
  'Type?': MediaSourceTypeSchema,
  'Video3DFormat?': Video3DFormatSchema,
  'VideoType?': VideoTypeSchema,
  '+': 'reject',
}).configure({ ref: 'MediaSourceInfo' })

export type MediaSourceInfo = typeof MediaSourceInfoSchema.infer

export const BaseItemPersonSchema = type({
  'Id?': type('string | null').describe('Gets or sets the identifier.'),
  'ImageBlurHashes?': type(
    type({
      'Art?': type({ '[string]': 'string' }),
      'Backdrop?': type({ '[string]': 'string' }),
      'Banner?': type({ '[string]': 'string' }),
      'Box?': type({ '[string]': 'string' }),
      'BoxRear?': type({ '[string]': 'string' }),
      'Chapter?': type({ '[string]': 'string' }),
      'Disc?': type({ '[string]': 'string' }),
      'Logo?': type({ '[string]': 'string' }),
      'Menu?': type({ '[string]': 'string' }),
      'Primary?': type({ '[string]': 'string' }),
      'Profile?': type({ '[string]': 'string' }),
      'Screenshot?': type({ '[string]': 'string' }),
      'Thumb?': type({ '[string]': 'string' }),
    }),
  )
    .or('null')
    .describe('Gets or sets the primary image blurhash.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'PrimaryImageTag?': type('string | null').describe('Gets or sets the primary image tag.'),
  'Role?': type('string | null').describe('Gets or sets the role.'),
  'Type?': type('string | null').describe('Gets or sets the type.'),
  '+': 'reject',
})
  .describe('This is used by the api to get information about a Person within a BaseItem.')
  .configure({ ref: 'BaseItemPerson' })

export type BaseItemPerson = typeof BaseItemPersonSchema.infer

export const PlayAccessSchema = type("'Full' | 'None'").configure({ ref: 'PlayAccess' })

export type PlayAccess = typeof PlayAccessSchema.infer

export const MediaUrlSchema = type({
  'Name?': 'string | null',
  'Url?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'MediaUrl' })

export type MediaUrl = typeof MediaUrlSchema.infer

export const UserItemDataDtoSchema = type({
  'IsFavorite?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is favorite.',
  ),
  'ItemId?': type('string | null').describe('Gets or sets the item identifier.'),
  'Key?': type('string | null').describe('Gets or sets the key.'),
  'LastPlayedDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the last played date.'),
  'Likes?': type('boolean | null').describe(
    'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is likes.',
  ),
  'PlayCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the play count.',
  ),
  'PlaybackPositionTicks?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the playback position ticks.'),
  'Played?': type('boolean').describe(
    'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is played.',
  ),
  'PlayedPercentage?': type('number | null').describe('Gets or sets the played percentage.'),
  'Rating?': type('number | null').describe('Gets or sets the rating.'),
  'UnplayedItemCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the unplayed item count.'),
  '+': 'reject',
})
  .describe('Class UserItemDataDto.')
  .configure({ ref: 'UserItemDataDto' })

export type UserItemDataDto = typeof UserItemDataDtoSchema.infer

export const BaseItemDtoSchema = scope({
  DayOfWeekSchema: DayOfWeekSchema,
  NameGuidPairSchema: NameGuidPairSchema,
  ProgramAudioSchema: ProgramAudioSchema,
  ChannelTypeSchema: ChannelTypeSchema,
  ChapterInfoSchema: ChapterInfoSchema,
  ExternalUrlSchema: ExternalUrlSchema,
  ImageOrientationSchema: ImageOrientationSchema,
  IsoTypeSchema: IsoTypeSchema,
  LocationTypeSchema: LocationTypeSchema,
  MetadataFieldSchema: MetadataFieldSchema,
  MediaSourceInfoSchema: MediaSourceInfoSchema,
  MediaStreamSchema: MediaStreamSchema,
  BaseItemPersonSchema: BaseItemPersonSchema,
  PlayAccessSchema: PlayAccessSchema,
  MediaUrlSchema: MediaUrlSchema,
  UserItemDataDtoSchema: UserItemDataDtoSchema,
  Video3DFormatSchema: Video3DFormatSchema,
  VideoTypeSchema: VideoTypeSchema,
  BaseItemDtoSchema: [
    {
      'AirDays?': ['DayOfWeekSchema[] | null', '@', 'Gets or sets the air days.'],
      'AirTime?': ['string | null', '@', 'Gets or sets the air time.'],
      'AirsAfterSeasonNumber?':
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      'AirsBeforeEpisodeNumber?':
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      'AirsBeforeSeasonNumber?':
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      'Album?': ['string | null', '@', 'Gets or sets the album.'],
      'AlbumArtist?': ['string | null', '@', 'Gets or sets the album artist.'],
      'AlbumArtists?': ['NameGuidPairSchema[] | null', '@', 'Gets or sets the album artists.'],
      'AlbumCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the album count.',
      ],
      'AlbumId?': ['string.uuid | null', '@', 'Gets or sets the album id.'],
      'AlbumPrimaryImageTag?': ['string | null', '@', 'Gets or sets the album image tag.'],
      'Altitude?': 'number | null',
      'Aperture?': 'number | null',
      'ArtistCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      'ArtistItems?': ['NameGuidPairSchema[] | null', '@', 'Gets or sets the artist items.'],
      'Artists?': ['string[] | null', '@', 'Gets or sets the artists.'],
      'AspectRatio?': ['string | null', '@', 'Gets or sets the aspect ratio.'],
      'Audio?': 'ProgramAudioSchema',
      'BackdropImageTags?': ['string[] | null', '@', 'Gets or sets the backdrop image tags.'],
      'CameraMake?': 'string | null',
      'CameraModel?': 'string | null',
      'CanDelete?': 'boolean | null',
      'CanDownload?': 'boolean | null',
      'ChannelId?': ['string.uuid | null', '@', 'Gets or sets the channel identifier.'],
      'ChannelName?': 'string | null',
      'ChannelNumber?': 'string | null',
      'ChannelPrimaryImageTag?': [
        'string | null',
        '@',
        'Gets or sets the channel primary image tag.',
      ],
      'ChannelType?': 'ChannelTypeSchema',
      'Chapters?': ['ChapterInfoSchema[] | null', '@', 'Gets or sets the chapters.'],
      'ChildCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the child count.',
      ],
      'CollectionType?': ['string | null', '@', 'Gets or sets the type of the collection.'],
      'CommunityRating?': type(
        type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      )
        .or('null')
        .describe('Gets or sets the community rating.'),
      'CompletionPercentage?': ['number | null', '@', 'Gets or sets the completion percentage.'],
      'Container?': 'string | null',
      'CriticRating?': type(
        type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      )
        .or('null')
        .describe('Gets or sets the critic rating.'),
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
      'CurrentProgram?': 'BaseItemDtoSchema',
      'CustomRating?': ['string | null', '@', 'Gets or sets the custom rating.'],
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
      'DisplayOrder?': ['string | null', '@', 'Gets or sets the display order.'],
      'DisplayPreferencesId?': ['string | null', '@', 'Gets or sets the display preferences id.'],
      'EnableMediaSourceDisplay?': 'boolean | null',
      'EndDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Gets or sets the end date.'),
      'EpisodeCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the episode count.',
      ],
      'EpisodeTitle?': ['string | null', '@', 'Gets or sets the episode title.'],
      'Etag?': ['string | null', '@', 'Gets or sets the etag.'],
      'ExposureTime?': 'number | null',
      'ExternalUrls?': ['ExternalUrlSchema[] | null', '@', 'Gets or sets the external urls.'],
      'ExtraType?': 'string | null',
      'FocalLength?': 'number | null',
      'ForcedSortName?': 'string | null',
      'GenreItems?': 'NameGuidPairSchema[] | null',
      'Genres?': ['string[] | null', '@', 'Gets or sets the genres.'],
      'HasSubtitles?': 'boolean | null',
      'Height?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      'Id?': ['string.uuid', '@', 'Gets or sets the id.'],
      'ImageBlurHashes?': [
        [
          {
            'Art?': { '[string]': 'string' },
            'Backdrop?': { '[string]': 'string' },
            'Banner?': { '[string]': 'string' },
            'Box?': { '[string]': 'string' },
            'BoxRear?': { '[string]': 'string' },
            'Chapter?': { '[string]': 'string' },
            'Disc?': { '[string]': 'string' },
            'Logo?': { '[string]': 'string' },
            'Menu?': { '[string]': 'string' },
            'Primary?': { '[string]': 'string' },
            'Profile?': { '[string]': 'string' },
            'Screenshot?': { '[string]': 'string' },
            'Thumb?': { '[string]': 'string' },
          },
          '|',
          'null',
        ],
        '@',
        'Gets or sets the blurhashes for the image tags.\r\nMaps image type to dictionary mapping image tag to blurhash value.',
      ],
      'ImageOrientation?': 'ImageOrientationSchema',
      'ImageTags?': [[{ '[string]': 'string' }, '|', 'null'], '@', 'Gets or sets the image tags.'],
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
      'IsFolder?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is folder.',
      ],
      'IsHD?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is HD.',
      ],
      'IsKids?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is kids.',
      ],
      'IsLive?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is live.',
      ],
      'IsMovie?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is movie.',
      ],
      'IsNews?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is news.',
      ],
      'IsPlaceHolder?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is place holder.',
      ],
      'IsPremiere?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is premiere.',
      ],
      'IsRepeat?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is repeat.',
      ],
      'IsSeries?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is series.',
      ],
      'IsSports?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether this instance is sports.',
      ],
      'IsoSpeedRating?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      'IsoType?': 'IsoTypeSchema',
      'Latitude?': 'number | null',
      'LocalTrailerCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the local trailer count.',
      ],
      'LocationType?': 'LocationTypeSchema',
      'LockData?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether [enable internet providers].',
      ],
      'LockedFields?': ['MetadataFieldSchema[] | null', '@', 'Gets or sets the locked fields.'],
      'Longitude?': 'number | null',
      'MediaSourceCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      'MediaSources?': ['MediaSourceInfoSchema[] | null', '@', 'Gets or sets the media versions.'],
      'MediaStreams?': ['MediaStreamSchema[] | null', '@', 'Gets or sets the media streams.'],
      'MediaType?': ['string | null', '@', 'Gets or sets the type of the media.'],
      'MovieCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the movie count.',
      ],
      'MusicVideoCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the music video count.',
      ],
      'Name?': ['string | null', '@', 'Gets or sets the name.'],
      'Number?': ['string | null', '@', 'Gets or sets the number.'],
      'OfficialRating?': ['string | null', '@', 'Gets or sets the official rating.'],
      'OriginalTitle?': 'string | null',
      'Overview?': ['string | null', '@', 'Gets or sets the overview.'],
      'ParentArtImageTag?': ['string | null', '@', 'Gets or sets the parent art image tag.'],
      'ParentArtItemId?': [
        'string | null',
        '@',
        'If the item does not have a art, this will hold the Id of the Parent that has one.',
      ],
      'ParentBackdropImageTags?': [
        'string[] | null',
        '@',
        'Gets or sets the parent backdrop image tags.',
      ],
      'ParentBackdropItemId?': [
        'string | null',
        '@',
        'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
      ],
      'ParentId?': ['string.uuid | null', '@', 'Gets or sets the parent id.'],
      'ParentIndexNumber?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the parent index number.',
      ],
      'ParentLogoImageTag?': ['string | null', '@', 'Gets or sets the parent logo image tag.'],
      'ParentLogoItemId?': [
        'string | null',
        '@',
        'If the item does not have a logo, this will hold the Id of the Parent that has one.',
      ],
      'ParentPrimaryImageItemId?': [
        'string | null',
        '@',
        'Gets or sets the parent primary image item identifier.',
      ],
      'ParentPrimaryImageTag?': [
        'string | null',
        '@',
        'Gets or sets the parent primary image tag.',
      ],
      'ParentThumbImageTag?': ['string | null', '@', 'Gets or sets the parent thumb image tag.'],
      'ParentThumbItemId?': ['string | null', '@', 'Gets or sets the parent thumb item id.'],
      'PartCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the part count.',
      ],
      'Path?': ['string | null', '@', 'Gets or sets the path.'],
      'People?': ['BaseItemPersonSchema[] | null', '@', 'Gets or sets the people.'],
      'PlayAccess?': 'PlayAccessSchema',
      'PlaylistItemId?': ['string | null', '@', 'Gets or sets the playlist item identifier.'],
      'PreferredMetadataCountryCode?': 'string | null',
      'PreferredMetadataLanguage?': 'string | null',
      'PremiereDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Gets or sets the premiere date.'),
      'PrimaryImageAspectRatio?': [
        'number | null',
        '@',
        'Gets or sets the primary image aspect ratio, after image enhancements.',
      ],
      'ProductionLocations?': 'string[] | null',
      'ProductionYear?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the production year.',
      ],
      'ProgramCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      'ProgramId?': ['string | null', '@', 'Gets or sets the program identifier.'],
      'ProviderIds?': [
        [{ '[string]': 'string' }, '|', 'null'],
        '@',
        'Gets or sets the provider ids.',
      ],
      'RecursiveItemCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the recursive item count.',
      ],
      'RemoteTrailers?': ['MediaUrlSchema[] | null', '@', 'Gets or sets the trailer urls.'],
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
      'ScreenshotImageTags?': ['string[] | null', '@', 'Gets or sets the screenshot image tags.'],
      'SeasonId?': ['string.uuid | null', '@', 'Gets or sets the season identifier.'],
      'SeasonName?': ['string | null', '@', 'Gets or sets the name of the season.'],
      'SeriesCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the series count.',
      ],
      'SeriesId?': ['string.uuid | null', '@', 'Gets or sets the series id.'],
      'SeriesName?': ['string | null', '@', 'Gets or sets the name of the series.'],
      'SeriesPrimaryImageTag?': [
        'string | null',
        '@',
        'Gets or sets the series primary image tag.',
      ],
      'SeriesStudio?': ['string | null', '@', 'Gets or sets the series studio.'],
      'SeriesThumbImageTag?': ['string | null', '@', 'Gets or sets the series thumb image tag.'],
      'SeriesTimerId?': ['string | null', '@', 'Gets or sets the series timer identifier.'],
      'ServerId?': ['string | null', '@', 'Gets or sets the server identifier.'],
      'ShutterSpeed?': 'number | null',
      'Software?': 'string | null',
      'SongCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the song count.',
      ],
      'SortName?': ['string | null', '@', 'Gets or sets the name of the sort.'],
      'SourceType?': ['string | null', '@', 'Gets or sets the type of the source.'],
      'SpecialFeatureCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the special feature count.',
      ],
      'StartDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The start date of the recording, in UTC.'),
      'Status?': ['string | null', '@', 'Gets or sets the status.'],
      'Studios?': ['NameGuidPairSchema[] | null', '@', 'Gets or sets the studios.'],
      'SupportsSync?': [
        'boolean | null',
        '@',
        'Gets or sets a value indicating whether [supports synchronize].',
      ],
      'Taglines?': ['string[] | null', '@', 'Gets or sets the taglines.'],
      'Tags?': ['string[] | null', '@', 'Gets or sets the tags.'],
      'TimerId?': ['string | null', '@', 'Gets or sets the timer identifier.'],
      'TrailerCount?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        '@',
        'Gets or sets the trailer count.',
      ],
      'Type?': ['string | null', '@', 'Gets or sets the type.'],
      'UserData?': 'UserItemDataDtoSchema',
      'Video3DFormat?': 'Video3DFormatSchema',
      'VideoType?': 'VideoTypeSchema',
      'Width?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      '+': 'reject',
    },
    '@',
    'This is strictly used as a data transfer object from the api layer.\r\nThis holds information about a BaseItem in a format that is convenient for the client.',
  ],
})
  .export()
  .BaseItemDtoSchema.configure({ ref: 'BaseItemDto' })

export type BaseItemDto = typeof BaseItemDtoSchema.infer

export const ThemeMediaResultSchema = type({
  'Items?': type(type(BaseItemDtoSchema).array()).or('null').describe('Gets or sets the items.'),
  'OwnerId?': type('string.uuid').describe('Gets or sets the owner id.'),
  'StartIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first record in Items.',
  ),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of records available.'),
  '+': 'reject',
})
  .describe('Class ThemeMediaResult.')
  .configure({ ref: 'ThemeMediaResult' })

export type ThemeMediaResult = typeof ThemeMediaResultSchema.infer

export const AllThemeMediaResultSchema = type({
  'SoundtrackSongsResult?': ThemeMediaResultSchema,
  'ThemeSongsResult?': ThemeMediaResultSchema,
  'ThemeVideosResult?': ThemeMediaResultSchema,
  '+': 'reject',
}).configure({ ref: 'AllThemeMediaResult' })

export type AllThemeMediaResult = typeof AllThemeMediaResultSchema.infer

export const ArchitectureSchema = type("'X86' | 'X64' | 'Arm' | 'Arm64' | 'Wasm'").configure({
  ref: 'Architecture',
})

export type Architecture = typeof ArchitectureSchema.infer

export const ArtistInfoSchema = type({
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'IsAutomated?': 'boolean',
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'ProviderIds?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'SongInfos?': type(type(SongInfoSchema).array()).or('null'),
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  '+': 'reject',
}).configure({ ref: 'ArtistInfo' })

export type ArtistInfo = typeof ArtistInfoSchema.infer

export const ArtistInfoRemoteSearchQuerySchema = type({
  'IncludeDisabledProviders?': type('boolean').describe(
    'Gets or sets a value indicating whether disabled providers should be included.',
  ),
  'ItemId?': 'string.uuid',
  'SearchInfo?': ArtistInfoSchema,
  'SearchProviderName?': type('string | null').describe(
    'Will only search within the given provider when set.',
  ),
  '+': 'reject',
}).configure({ ref: 'ArtistInfoRemoteSearchQuery' })

export type ArtistInfoRemoteSearchQuery = typeof ArtistInfoRemoteSearchQuerySchema.infer

export const AuthenticateUserByNameSchema = type({
  'Password?': type('string | null').describe('Gets or sets the sha1-hashed password.'),
  'Pw?': type('string | null').describe('Gets or sets the plain text password.'),
  'Username?': type('string | null').describe('Gets or sets the username.'),
  '+': 'reject',
})
  .describe('The authenticate user by name request body.')
  .configure({ ref: 'AuthenticateUserByName' })

export type AuthenticateUserByName = typeof AuthenticateUserByNameSchema.infer

export const AuthenticationInfoSchema = type({
  'AccessToken?': type('string | null').describe('Gets or sets the access token.'),
  'AppName?': type('string | null').describe('Gets or sets the name of the application.'),
  'AppVersion?': type('string | null').describe('Gets or sets the application version.'),
  'DateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the date created.'),
  'DateLastActivity?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'DateRevoked?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the date revoked.'),
  'DeviceId?': type('string | null').describe('Gets or sets the device identifier.'),
  'DeviceName?': type('string | null').describe('Gets or sets the name of the device.'),
  'Id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the identifier.'),
  'IsActive?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is active.',
  ),
  'UserId?': type('string.uuid').describe('Gets or sets the user identifier.'),
  'UserName?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'AuthenticationInfo' })

export type AuthenticationInfo = typeof AuthenticationInfoSchema.infer

export const AuthenticationInfoQueryResultSchema = type({
  'Items?': type(type(AuthenticationInfoSchema).array())
    .or('null')
    .describe('Gets or sets the items.'),
  'StartIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first record in Items.',
  ),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of records available.'),
  '+': 'reject',
}).configure({ ref: 'AuthenticationInfoQueryResult' })

export type AuthenticationInfoQueryResult = typeof AuthenticationInfoQueryResultSchema.infer

export const SessionUserInfoSchema = type({
  'UserId?': type('string.uuid').describe('Gets or sets the user identifier.'),
  'UserName?': type('string | null').describe('Gets or sets the name of the user.'),
  '+': 'reject',
})
  .describe('Class SessionUserInfo.')
  .configure({ ref: 'SessionUserInfo' })

export type SessionUserInfo = typeof SessionUserInfoSchema.infer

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
  )
  .configure({ ref: 'ProfileConditionValue' })

export type ProfileConditionValue = typeof ProfileConditionValueSchema.infer

export const ProfileConditionSchema = type({
  'Condition?': ProfileConditionTypeSchema,
  'IsRequired?': 'boolean',
  'Property?': ProfileConditionValueSchema,
  'Value?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ProfileCondition' })

export type ProfileCondition = typeof ProfileConditionSchema.infer

export const CodecTypeSchema = type("'Video' | 'VideoAudio' | 'Audio'").configure({
  ref: 'CodecType',
})

export type CodecType = typeof CodecTypeSchema.infer

export const CodecProfileSchema = type({
  'ApplyConditions?': type(type(ProfileConditionSchema).array()).or('null'),
  'Codec?': 'string | null',
  'Conditions?': type(type(ProfileConditionSchema).array()).or('null'),
  'Container?': 'string | null',
  'Type?': CodecTypeSchema,
  '+': 'reject',
}).configure({ ref: 'CodecProfile' })

export type CodecProfile = typeof CodecProfileSchema.infer

export const DlnaProfileTypeSchema = type("'Audio' | 'Video' | 'Photo'").configure({
  ref: 'DlnaProfileType',
})

export type DlnaProfileType = typeof DlnaProfileTypeSchema.infer

export const ContainerProfileSchema = type({
  'Conditions?': type(type(ProfileConditionSchema).array()).or('null'),
  'Container?': 'string | null',
  'Type?': DlnaProfileTypeSchema,
  '+': 'reject',
}).configure({ ref: 'ContainerProfile' })

export type ContainerProfile = typeof ContainerProfileSchema.infer

export const DirectPlayProfileSchema = type({
  'AudioCodec?': 'string | null',
  'Container?': 'string | null',
  'Type?': DlnaProfileTypeSchema,
  'VideoCodec?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'DirectPlayProfile' })

export type DirectPlayProfile = typeof DirectPlayProfileSchema.infer

export const HeaderMatchTypeSchema = type("'Equals' | 'Regex' | 'Substring'").configure({
  ref: 'HeaderMatchType',
})

export type HeaderMatchType = typeof HeaderMatchTypeSchema.infer

export const HttpHeaderInfoSchema = type({
  'Match?': HeaderMatchTypeSchema,
  'Name?': 'string | null',
  'Value?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'HttpHeaderInfo' })

export type HttpHeaderInfo = typeof HttpHeaderInfoSchema.infer

export const DeviceIdentificationSchema = type({
  'FriendlyName?': type('string | null').describe('Gets or sets the name of the friendly.'),
  'Headers?': type(type(HttpHeaderInfoSchema).array())
    .or('null')
    .describe('Gets or sets the headers.'),
  'Manufacturer?': type('string | null').describe('Gets or sets the manufacturer.'),
  'ManufacturerUrl?': type('string | null').describe('Gets or sets the manufacturer URL.'),
  'ModelDescription?': type('string | null').describe('Gets or sets the model description.'),
  'ModelName?': type('string | null').describe('Gets or sets the name of the model.'),
  'ModelNumber?': type('string | null').describe('Gets or sets the model number.'),
  'ModelUrl?': type('string | null').describe('Gets or sets the model URL.'),
  'SerialNumber?': type('string | null').describe('Gets or sets the serial number.'),
  '+': 'reject',
}).configure({ ref: 'DeviceIdentification' })

export type DeviceIdentification = typeof DeviceIdentificationSchema.infer

export const ResponseProfileSchema = type({
  'AudioCodec?': 'string | null',
  'Conditions?': type(type(ProfileConditionSchema).array()).or('null'),
  'Container?': 'string | null',
  'MimeType?': 'string | null',
  'OrgPn?': 'string | null',
  'Type?': DlnaProfileTypeSchema,
  'VideoCodec?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ResponseProfile' })

export type ResponseProfile = typeof ResponseProfileSchema.infer

export const SubtitleProfileSchema = type({
  'Container?': 'string | null',
  'DidlMode?': 'string | null',
  'Format?': 'string | null',
  'Language?': 'string | null',
  'Method?': SubtitleDeliveryMethodSchema,
  '+': 'reject',
}).configure({ ref: 'SubtitleProfile' })

export type SubtitleProfile = typeof SubtitleProfileSchema.infer

export const EncodingContextSchema = type("'Streaming' | 'Static'").configure({
  ref: 'EncodingContext',
})

export type EncodingContext = typeof EncodingContextSchema.infer

export const TranscodeSeekInfoSchema = type("'Auto' | 'Bytes'").configure({
  ref: 'TranscodeSeekInfo',
})

export type TranscodeSeekInfo = typeof TranscodeSeekInfoSchema.infer

export const TranscodingProfileSchema = type({
  'AudioCodec?': 'string | null',
  'BreakOnNonKeyFrames?': 'boolean',
  'Container?': 'string | null',
  'Context?': EncodingContextSchema,
  'CopyTimestamps?': 'boolean',
  'EnableMpegtsM2TsMode?': 'boolean',
  'EnableSubtitlesInManifest?': 'boolean',
  'EstimateContentLength?': 'boolean',
  'MaxAudioChannels?': 'string | null',
  'MinSegments?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Protocol?': 'string | null',
  'SegmentLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'TranscodeSeekInfo?': TranscodeSeekInfoSchema,
  'Type?': DlnaProfileTypeSchema,
  'VideoCodec?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TranscodingProfile' })

export type TranscodingProfile = typeof TranscodingProfileSchema.infer

export const XmlAttributeSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name of the attribute.'),
  'Value?': type('string | null').describe('Gets or sets the value of the attribute.'),
  '+': 'reject',
})
  .describe('Defines the MediaBrowser.Model.Dlna.XmlAttribute.')
  .configure({ ref: 'XmlAttribute' })

export type XmlAttribute = typeof XmlAttributeSchema.infer

export const DeviceProfileSchema = type({
  'AlbumArtPn?': type('string | null').describe('Gets or sets the AlbumArtPn.'),
  'CodecProfiles?': type(type(CodecProfileSchema).array())
    .or('null')
    .describe('Gets or sets the CodecProfiles.'),
  'ContainerProfiles?': type(type(ContainerProfileSchema).array())
    .or('null')
    .describe('Gets or sets the ContainerProfiles.'),
  'DirectPlayProfiles?': type(type(DirectPlayProfileSchema).array())
    .or('null')
    .describe('Gets or sets the direct play profiles.'),
  'EnableAlbumArtInDidl?': type('boolean').describe(
    'Gets or sets a value indicating whether EnableAlbumArtInDidl.',
  ),
  'EnableMSMediaReceiverRegistrar?': type('boolean').describe(
    'Gets or sets a value indicating whether EnableMSMediaReceiverRegistrar.',
  ),
  'EnableSingleAlbumArtLimit?': type('boolean').describe(
    'Gets or sets a value indicating whether EnableSingleAlbumArtLimit.',
  ),
  'EnableSingleSubtitleLimit?': type('boolean').describe(
    'Gets or sets a value indicating whether EnableSingleSubtitleLimit.',
  ),
  'FriendlyName?': type('string | null').describe('Gets or sets the FriendlyName.'),
  'Id?': type('string | null').describe('Gets or sets the Id.'),
  'Identification?': DeviceIdentificationSchema,
  'IgnoreTranscodeByteRangeRequests?': type('boolean').describe(
    'Gets or sets a value indicating whether IgnoreTranscodeByteRangeRequests.',
  ),
  'Manufacturer?': type('string | null').describe('Gets or sets the Manufacturer.'),
  'ManufacturerUrl?': type('string | null').describe('Gets or sets the ManufacturerUrl.'),
  'MaxAlbumArtHeight?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the MaxAlbumArtHeight.'),
  'MaxAlbumArtWidth?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the MaxAlbumArtWidth.'),
  'MaxIconHeight?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the MaxIconHeight.'),
  'MaxIconWidth?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the MaxIconWidth.'),
  'MaxStaticBitrate?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the MaxStaticBitrate.'),
  'MaxStaticMusicBitrate?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the MaxStaticMusicBitrate.'),
  'MaxStreamingBitrate?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the MaxStreamingBitrate.'),
  'ModelDescription?': type('string | null').describe('Gets or sets the ModelDescription.'),
  'ModelName?': type('string | null').describe('Gets or sets the ModelName.'),
  'ModelNumber?': type('string | null').describe('Gets or sets the ModelNumber.'),
  'ModelUrl?': type('string | null').describe('Gets or sets the ModelUrl.'),
  'MusicStreamingTranscodingBitrate?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the MusicStreamingTranscodingBitrate.'),
  'Name?': type('string | null').describe('Gets or sets the Name.'),
  'ProtocolInfo?': type('string | null').describe('Gets or sets the ProtocolInfo.'),
  'RequiresPlainFolders?': type('boolean').describe(
    'Gets or sets a value indicating whether RequiresPlainFolders.',
  ),
  'RequiresPlainVideoItems?': type('boolean').describe(
    'Gets or sets a value indicating whether RequiresPlainVideoItems.',
  ),
  'ResponseProfiles?': type(type(ResponseProfileSchema).array())
    .or('null')
    .describe('Gets or sets the ResponseProfiles.'),
  'SerialNumber?': type('string | null').describe('Gets or sets the SerialNumber.'),
  'SonyAggregationFlags?': type('string | null').describe(
    'Gets or sets the content of the aggregationFlags element in the urn:schemas-sonycom:av namespace.',
  ),
  'SubtitleProfiles?': type(type(SubtitleProfileSchema).array())
    .or('null')
    .describe('Gets or sets the SubtitleProfiles.'),
  'SupportedMediaTypes?': type('string | null').describe('Gets or sets the SupportedMediaTypes.'),
  'TimelineOffsetSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the TimelineOffsetSeconds.'),
  'TranscodingProfiles?': type(type(TranscodingProfileSchema).array())
    .or('null')
    .describe('Gets or sets the transcoding profiles.'),
  'UserId?': type('string | null').describe('Gets or sets the UserId.'),
  'XmlRootAttributes?': type(type(XmlAttributeSchema).array())
    .or('null')
    .describe('Gets or sets the XmlRootAttributes.'),
  '+': 'reject',
})
  .describe('Defines the MediaBrowser.Model.Dlna.DeviceProfile.')
  .configure({ ref: 'DeviceProfile' })

export type DeviceProfile = typeof DeviceProfileSchema.infer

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
  )
  .describe('This exists simply to identify a set of known commands.')
  .configure({ ref: 'GeneralCommandType' })

export type GeneralCommandType = typeof GeneralCommandTypeSchema.infer

export const ClientCapabilitiesSchema = type({
  'AppStoreUrl?': 'string | null',
  'DeviceProfile?': DeviceProfileSchema,
  'IconUrl?': 'string | null',
  'MessageCallbackUrl?': 'string | null',
  'PlayableMediaTypes?': 'string[] | null',
  'SupportedCommands?': type(type(GeneralCommandTypeSchema).array()).or('null'),
  'SupportsContentUploading?': 'boolean',
  'SupportsMediaControl?': 'boolean',
  'SupportsPersistentIdentifier?': 'boolean',
  'SupportsSync?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'ClientCapabilities' })

export type ClientCapabilities = typeof ClientCapabilitiesSchema.infer

export const BaseItemSchema = type({
  'Container?': 'string | null',
  'DateLastSaved?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ExtraIds?': 'string.uuid[] | null',
  'Height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'IsHD?': 'boolean',
  'IsShortcut?': 'boolean',
  'RemoteTrailers?': type(type(MediaUrlSchema).array())
    .or('null')
    .describe('Gets or sets the remote trailers.'),
  'ShortcutPath?': 'string | null',
  'Size?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'SupportsExternalTransfer?': 'boolean',
  'Width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})
  .describe('Class BaseItem.')
  .configure({ ref: 'BaseItem' })

export type BaseItem = typeof BaseItemSchema.infer

export const QueueItemSchema = type({
  'Id?': 'string.uuid',
  'PlaylistItemId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'QueueItem' })

export type QueueItem = typeof QueueItemSchema.infer

export const PlayMethodSchema = type("'Transcode' | 'DirectStream' | 'DirectPlay'").configure({
  ref: 'PlayMethod',
})

export type PlayMethod = typeof PlayMethodSchema.infer

export const RepeatModeSchema = type("'RepeatNone' | 'RepeatAll' | 'RepeatOne'").configure({
  ref: 'RepeatMode',
})

export type RepeatMode = typeof RepeatModeSchema.infer

export const PlayerStateInfoSchema = type({
  'AudioStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the index of the now playing audio stream.'),
  'CanSeek?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance can seek.',
  ),
  'IsMuted?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is muted.',
  ),
  'IsPaused?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is paused.',
  ),
  'MediaSourceId?': type('string | null').describe(
    'Gets or sets the now playing media version identifier.',
  ),
  'PlayMethod?': PlayMethodSchema,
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
  'RepeatMode?': RepeatModeSchema,
  'SubtitleStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the index of the now playing subtitle stream.'),
  'VolumeLevel?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the volume level.'),
  '+': 'reject',
}).configure({ ref: 'PlayerStateInfo' })

export type PlayerStateInfo = typeof PlayerStateInfoSchema.infer

export const TranscodeReasonSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'TranscodeReason' })

export type TranscodeReason = typeof TranscodeReasonSchema.infer

export const TranscodingInfoSchema = type({
  'AudioChannels?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'AudioCodec?': 'string | null',
  'Bitrate?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'CompletionPercentage?': 'number | null',
  'Container?': 'string | null',
  'Framerate?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'Height?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'IsAudioDirect?': 'boolean',
  'IsVideoDirect?': 'boolean',
  'TranscodeReasons?': type(type(TranscodeReasonSchema).array()).or('null'),
  'VideoCodec?': 'string | null',
  'Width?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
}).configure({ ref: 'TranscodingInfo' })

export type TranscodingInfo = typeof TranscodingInfoSchema.infer

export const SessionInfoSchema = type({
  'AdditionalUsers?': type(type(SessionUserInfoSchema).array()).or('null'),
  'ApplicationVersion?': type('string | null').describe('Gets or sets the application version.'),
  'Capabilities?': ClientCapabilitiesSchema,
  'Client?': type('string | null').describe('Gets or sets the type of the client.'),
  'DeviceId?': type('string | null').describe('Gets or sets the device id.'),
  'DeviceName?': type('string | null').describe('Gets or sets the name of the device.'),
  'DeviceType?': type('string | null').describe('Gets or sets the type of the device.'),
  'FullNowPlayingItem?': BaseItemSchema,
  'HasCustomDeviceName?': 'boolean',
  'Id?': type('string | null').describe('Gets or sets the id.'),
  'IsActive?': type('boolean').describe('Gets a value indicating whether this instance is active.'),
  'LastActivityDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the last activity date.'),
  'LastPlaybackCheckIn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the last playback check in.'),
  'NowPlayingItem?': BaseItemDtoSchema,
  'NowPlayingQueue?': type(type(QueueItemSchema).array()).or('null'),
  'NowViewingItem?': BaseItemDtoSchema,
  'PlayState?': PlayerStateInfoSchema,
  'PlayableMediaTypes?': type('string[] | null').describe('Gets or sets the playable media types.'),
  'PlaylistItemId?': 'string | null',
  'RemoteEndPoint?': type('string | null').describe('Gets or sets the remote end point.'),
  'ServerId?': 'string | null',
  'SupportedCommands?': type(type(GeneralCommandTypeSchema).array())
    .or('null')
    .describe('Gets or sets the supported commands.'),
  'SupportsMediaControl?': 'boolean',
  'SupportsRemoteControl?': 'boolean',
  'TranscodingInfo?': TranscodingInfoSchema,
  'UserId?': type('string.uuid').describe('Gets or sets the user id.'),
  'UserName?': type('string | null').describe('Gets or sets the username.'),
  'UserPrimaryImageTag?': 'string | null',
  '+': 'reject',
})
  .describe('Class SessionInfo.')
  .configure({ ref: 'SessionInfo' })

export type SessionInfo = typeof SessionInfoSchema.infer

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
  'DisplayCollectionsView?': 'boolean',
  'DisplayMissingEpisodes?': 'boolean',
  'EnableLocalPassword?': 'boolean',
  'EnableNextEpisodeAutoPlay?': 'boolean',
  'GroupedFolders?': 'string[] | null',
  'HidePlayedInLatest?': 'boolean',
  'LatestItemsExcludes?': 'string[] | null',
  'MyMediaExcludes?': 'string[] | null',
  'OrderedViews?': 'string[] | null',
  'PlayDefaultAudioTrack?': type('boolean').describe(
    'Gets or sets a value indicating whether [play default audio track].',
  ),
  'RememberAudioSelections?': 'boolean',
  'RememberSubtitleSelections?': 'boolean',
  'SubtitleLanguagePreference?': type('string | null').describe(
    'Gets or sets the subtitle language preference.',
  ),
  'SubtitleMode?': SubtitlePlaybackModeSchema,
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
  'AccessSchedules?': type(type(AccessScheduleSchema).array()).or('null'),
  'AuthenticationProviderId?': 'string | null',
  'BlockUnratedItems?': type(type(UnratedItemSchema).array()).or('null'),
  'BlockedChannels?': 'string.uuid[] | null',
  'BlockedMediaFolders?': 'string.uuid[] | null',
  'BlockedTags?': 'string[] | null',
  'EnableAllChannels?': 'boolean',
  'EnableAllDevices?': 'boolean',
  'EnableAllFolders?': 'boolean',
  'EnableAudioPlaybackTranscoding?': 'boolean',
  'EnableContentDeletion?': 'boolean',
  'EnableContentDeletionFromFolders?': 'string[] | null',
  'EnableContentDownloading?': 'boolean',
  'EnableLiveTvAccess?': 'boolean',
  'EnableLiveTvManagement?': 'boolean',
  'EnableMediaConversion?': 'boolean',
  'EnableMediaPlayback?': 'boolean',
  'EnablePlaybackRemuxing?': 'boolean',
  'EnablePublicSharing?': 'boolean',
  'EnableRemoteAccess?': 'boolean',
  'EnableRemoteControlOfOtherUsers?': 'boolean',
  'EnableSharedDeviceControl?': 'boolean',
  'EnableSyncTranscoding?': type('boolean').describe(
    'Gets or sets a value indicating whether [enable synchronize].',
  ),
  'EnableUserPreferenceAccess?': 'boolean',
  'EnableVideoPlaybackTranscoding?': 'boolean',
  'EnabledChannels?': 'string.uuid[] | null',
  'EnabledDevices?': 'string[] | null',
  'EnabledFolders?': 'string.uuid[] | null',
  'ForceRemoteSourceTranscoding?': 'boolean',
  'InvalidLoginAttemptCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'IsAdministrator?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is administrator.',
  ),
  'IsDisabled?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is disabled.',
  ),
  'IsHidden?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is hidden.',
  ),
  'LoginAttemptsBeforeLockout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MaxActiveSessions?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MaxParentalRating?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the max parental rating.'),
  'PasswordResetProviderId?': 'string | null',
  'RemoteClientBitrateLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'SyncPlayAccess?': SyncPlayUserAccessTypeSchema,
  '+': 'reject',
}).configure({ ref: 'UserPolicy' })

export type UserPolicy = typeof UserPolicySchema.infer

export const UserDtoSchema = type({
  'Configuration?': UserConfigurationSchema,
  'EnableAutoLogin?': type('boolean | null').describe(
    'Gets or sets whether async login is enabled or not.',
  ),
  'HasConfiguredEasyPassword?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance has configured easy password.',
  ),
  'HasConfiguredPassword?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance has configured password.',
  ),
  'HasPassword?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance has password.',
  ),
  'Id?': type('string.uuid').describe('Gets or sets the id.'),
  'LastActivityDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the last activity date.'),
  'LastLoginDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the last login date.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Policy?': UserPolicySchema,
  'PrimaryImageAspectRatio?': type('number | null').describe(
    'Gets or sets the primary image aspect ratio.',
  ),
  'PrimaryImageTag?': type('string | null').describe('Gets or sets the primary image tag.'),
  'ServerId?': type('string | null').describe('Gets or sets the server identifier.'),
  'ServerName?': type('string | null').describe(
    'Gets or sets the name of the server.\r\nThis is not used by the server and is for client-side usage only.',
  ),
  '+': 'reject',
})
  .describe('Class UserDto.')
  .configure({ ref: 'UserDto' })

export type UserDto = typeof UserDtoSchema.infer

export const AuthenticationResultSchema = type({
  'AccessToken?': 'string | null',
  'ServerId?': 'string | null',
  'SessionInfo?': SessionInfoSchema,
  'User?': UserDtoSchema,
  '+': 'reject',
}).configure({ ref: 'AuthenticationResult' })

export type AuthenticationResult = typeof AuthenticationResultSchema.infer

export const BaseItemDtoQueryResultSchema = type({
  'Items?': type(type(BaseItemDtoSchema).array()).or('null').describe('Gets or sets the items.'),
  'StartIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first record in Items.',
  ),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of records available.'),
  '+': 'reject',
}).configure({ ref: 'BaseItemDtoQueryResult' })

export type BaseItemDtoQueryResult = typeof BaseItemDtoQueryResultSchema.infer

export const BasePluginConfigurationSchema = type({ '+': 'reject' })
  .describe('Class BasePluginConfiguration.')
  .configure({ ref: 'BasePluginConfiguration' })

export type BasePluginConfiguration = typeof BasePluginConfigurationSchema.infer

export const BookInfoSchema = type({
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'IsAutomated?': 'boolean',
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'ProviderIds?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'SeriesName?': 'string | null',
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  '+': 'reject',
}).configure({ ref: 'BookInfo' })

export type BookInfo = typeof BookInfoSchema.infer

export const BookInfoRemoteSearchQuerySchema = type({
  'IncludeDisabledProviders?': type('boolean').describe(
    'Gets or sets a value indicating whether disabled providers should be included.',
  ),
  'ItemId?': 'string.uuid',
  'SearchInfo?': BookInfoSchema,
  'SearchProviderName?': type('string | null').describe(
    'Will only search within the given provider when set.',
  ),
  '+': 'reject',
}).configure({ ref: 'BookInfoRemoteSearchQuery' })

export type BookInfoRemoteSearchQuery = typeof BookInfoRemoteSearchQuerySchema.infer

export const BoxSetInfoSchema = type({
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'IsAutomated?': 'boolean',
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'ProviderIds?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  '+': 'reject',
}).configure({ ref: 'BoxSetInfo' })

export type BoxSetInfo = typeof BoxSetInfoSchema.infer

export const BoxSetInfoRemoteSearchQuerySchema = type({
  'IncludeDisabledProviders?': type('boolean').describe(
    'Gets or sets a value indicating whether disabled providers should be included.',
  ),
  'ItemId?': 'string.uuid',
  'SearchInfo?': BoxSetInfoSchema,
  'SearchProviderName?': type('string | null').describe(
    'Will only search within the given provider when set.',
  ),
  '+': 'reject',
}).configure({ ref: 'BoxSetInfoRemoteSearchQuery' })

export type BoxSetInfoRemoteSearchQuery = typeof BoxSetInfoRemoteSearchQuerySchema.infer

export const BrandingOptionsSchema = type({
  'CustomCss?': type('string | null').describe('Gets or sets the custom CSS.'),
  'LoginDisclaimer?': type('string | null').describe('Gets or sets the login disclaimer.'),
  '+': 'reject',
}).configure({ ref: 'BrandingOptions' })

export type BrandingOptions = typeof BrandingOptionsSchema.infer

export const BufferRequestDtoSchema = type({
  'IsPlaying?': type('boolean').describe(
    'Gets or sets a value indicating whether the client playback is unpaused.',
  ),
  'PlaylistItemId?': type('string.uuid').describe(
    'Gets or sets the playlist item identifier of the playing item.',
  ),
  'PositionTicks?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the position ticks.'),
  'When?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets when the request has been made by the client.'),
  '+': 'reject',
})
  .describe('Class BufferRequestDto.')
  .configure({ ref: 'BufferRequestDto' })

export type BufferRequestDto = typeof BufferRequestDtoSchema.infer

export const ChannelMediaContentTypeSchema = type(
  "'Clip' | 'Podcast' | 'Trailer' | 'Movie' | 'Episode' | 'Song' | 'MovieExtra' | 'TvExtra'",
).configure({ ref: 'ChannelMediaContentType' })

export type ChannelMediaContentType = typeof ChannelMediaContentTypeSchema.infer

export const ChannelItemSortFieldSchema = type(
  "'Name' | 'CommunityRating' | 'PremiereDate' | 'DateCreated' | 'Runtime' | 'PlayCount' | 'CommunityPlayCount'",
).configure({ ref: 'ChannelItemSortField' })

export type ChannelItemSortField = typeof ChannelItemSortFieldSchema.infer

export const ChannelMediaTypeSchema = type("'Audio' | 'Video' | 'Photo'").configure({
  ref: 'ChannelMediaType',
})

export type ChannelMediaType = typeof ChannelMediaTypeSchema.infer

export const ChannelFeaturesSchema = type({
  'AutoRefreshLevels?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the automatic refresh levels.'),
  'CanFilter?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance can filter.',
  ),
  'CanSearch?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance can search.',
  ),
  'ContentTypes?': type(type(ChannelMediaContentTypeSchema).array())
    .or('null')
    .describe('Gets or sets the content types.'),
  'DefaultSortFields?': type(type(ChannelItemSortFieldSchema).array())
    .or('null')
    .describe('Gets or sets the default sort orders.'),
  'Id?': type('string | null').describe('Gets or sets the identifier.'),
  'MaxPageSize?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Represents the maximum number of records the channel allows retrieving at a time.'),
  'MediaTypes?': type(type(ChannelMediaTypeSchema).array())
    .or('null')
    .describe('Gets or sets the media types.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'SupportsContentDownloading?': type('boolean').describe(
    'Gets or sets a value indicating whether [supports content downloading].',
  ),
  'SupportsLatestMedia?': type('boolean').describe(
    'Gets or sets a value indicating whether [supports latest media].',
  ),
  'SupportsSortOrderToggle?': type('boolean').describe(
    'Indicates if a sort ascending/descending toggle is supported or not.',
  ),
  '+': 'reject',
}).configure({ ref: 'ChannelFeatures' })

export type ChannelFeatures = typeof ChannelFeaturesSchema.infer

export const NameValuePairSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Value?': type('string | null').describe('Gets or sets the value.'),
  '+': 'reject',
}).configure({ ref: 'NameValuePair' })

export type NameValuePair = typeof NameValuePairSchema.infer

export const NameIdPairSchema = type({
  'Id?': type('string | null').describe('Gets or sets the identifier.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  '+': 'reject',
}).configure({ ref: 'NameIdPair' })

export type NameIdPair = typeof NameIdPairSchema.infer

export const TunerChannelMappingSchema = type({
  'Id?': 'string | null',
  'Name?': 'string | null',
  'ProviderChannelId?': 'string | null',
  'ProviderChannelName?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TunerChannelMapping' })

export type TunerChannelMapping = typeof TunerChannelMappingSchema.infer

export const ChannelMappingOptionsDtoSchema = type({
  'Mappings?': type(type(NameValuePairSchema).array())
    .or('null')
    .describe('Gets or sets list of mappings.'),
  'ProviderChannels?': type(type(NameIdPairSchema).array())
    .or('null')
    .describe('Gets or sets list of provider channels.'),
  'ProviderName?': type('string | null').describe('Gets or sets provider name.'),
  'TunerChannels?': type(type(TunerChannelMappingSchema).array())
    .or('null')
    .describe('Gets or sets list of tuner channels.'),
  '+': 'reject',
})
  .describe('Channel mapping options dto.')
  .configure({ ref: 'ChannelMappingOptionsDto' })

export type ChannelMappingOptionsDto = typeof ChannelMappingOptionsDtoSchema.infer

export const ClientCapabilitiesDtoSchema = type({
  'AppStoreUrl?': type('string | null').describe('Gets or sets the app store url.'),
  'DeviceProfile?': DeviceProfileSchema,
  'IconUrl?': type('string | null').describe('Gets or sets the icon url.'),
  'MessageCallbackUrl?': type('string | null').describe('Gets or sets the message callback url.'),
  'PlayableMediaTypes?': type('string[] | null').describe(
    'Gets or sets the list of playable media types.',
  ),
  'SupportedCommands?': type(type(GeneralCommandTypeSchema).array())
    .or('null')
    .describe('Gets or sets the list of supported commands.'),
  'SupportsContentUploading?': type('boolean').describe(
    'Gets or sets a value indicating whether session supports content uploading.',
  ),
  'SupportsMediaControl?': type('boolean').describe(
    'Gets or sets a value indicating whether session supports media control.',
  ),
  'SupportsPersistentIdentifier?': type('boolean').describe(
    'Gets or sets a value indicating whether session supports a persistent identifier.',
  ),
  'SupportsSync?': type('boolean').describe(
    'Gets or sets a value indicating whether session supports sync.',
  ),
  '+': 'reject',
})
  .describe('Client capabilities dto.')
  .configure({ ref: 'ClientCapabilitiesDto' })

export type ClientCapabilitiesDto = typeof ClientCapabilitiesDtoSchema.infer

export const CollectionCreationResultSchema = type({
  'Id?': 'string.uuid',
  '+': 'reject',
}).configure({ ref: 'CollectionCreationResult' })

export type CollectionCreationResult = typeof CollectionCreationResultSchema.infer

export const ConfigurationPageTypeSchema = type("'PluginConfiguration' | 'None'")
  .describe('Enum ConfigurationPageType.')
  .configure({ ref: 'ConfigurationPageType' })

export type ConfigurationPageType = typeof ConfigurationPageTypeSchema.infer

export const ConfigurationPageInfoSchema = type({
  'ConfigurationPageType?': ConfigurationPageTypeSchema,
  'DisplayName?': type('string | null').describe('Gets or sets the display name.'),
  'EnableInMainMenu?': type('boolean').describe(
    'Gets or sets a value indicating whether the configurations page is enabled in the main menu.',
  ),
  'MenuIcon?': type('string | null').describe('Gets or sets the menu icon.'),
  'MenuSection?': type('string | null').describe('Gets or sets the menu section.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'PluginId?': type('string.uuid | null').describe('Gets or sets the plugin id.'),
  '+': 'reject',
})
  .describe('The configuration page info.')
  .configure({ ref: 'ConfigurationPageInfo' })

export type ConfigurationPageInfo = typeof ConfigurationPageInfoSchema.infer

export const ControlResponseSchema = type({
  'Headers?': type(type({ '[string]': 'string' })).or('null'),
  'IsSuccessful?': 'boolean',
  'Xml?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ControlResponse' })

export type ControlResponse = typeof ControlResponseSchema.infer

export const CountryInfoSchema = type({
  'DisplayName?': type('string | null').describe('Gets or sets the display name.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'ThreeLetterISORegionName?': type('string | null').describe(
    'Gets or sets the name of the three letter ISO region.',
  ),
  'TwoLetterISORegionName?': type('string | null').describe(
    'Gets or sets the name of the two letter ISO region.',
  ),
  '+': 'reject',
})
  .describe('Class CountryInfo.')
  .configure({ ref: 'CountryInfo' })

export type CountryInfo = typeof CountryInfoSchema.infer

export const CreatePlaylistDtoSchema = type({
  'Ids?': type('string.uuid[] | null').describe('Gets or sets item ids to add to the playlist.'),
  'MediaType?': type('string | null').describe('Gets or sets the media type.'),
  'Name?': type('string | null').describe('Gets or sets the name of the new playlist.'),
  'UserId?': type('string.uuid | null').describe('Gets or sets the user id.'),
  '+': 'reject',
})
  .describe('Create new playlist dto.')
  .configure({ ref: 'CreatePlaylistDto' })

export type CreatePlaylistDto = typeof CreatePlaylistDtoSchema.infer

export const CreateUserByNameSchema = type({
  'Name?': type('string | null').describe('Gets or sets the username.'),
  'Password?': type('string | null').describe('Gets or sets the password.'),
  '+': 'reject',
})
  .describe('The create user by name request body.')
  .configure({ ref: 'CreateUserByName' })

export type CreateUserByName = typeof CreateUserByNameSchema.infer

export const CultureDtoSchema = type({
  'DisplayName?': type('string | null').describe('Gets or sets the display name.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'ThreeLetterISOLanguageName?': type('string | null').describe(
    'Gets or sets the name of the three letter ISO language.',
  ),
  'ThreeLetterISOLanguageNames?': 'string[] | null',
  'TwoLetterISOLanguageName?': type('string | null').describe(
    'Gets or sets the name of the two letter ISO language.',
  ),
  '+': 'reject',
})
  .describe('Class CultureDto.')
  .configure({ ref: 'CultureDto' })

export type CultureDto = typeof CultureDtoSchema.infer

export const DayPatternSchema = type("'Daily' | 'Weekdays' | 'Weekends'").configure({
  ref: 'DayPattern',
})

export type DayPattern = typeof DayPatternSchema.infer

export const DefaultDirectoryBrowserInfoDtoSchema = type({
  'Path?': type('string | null').describe('Gets or sets the path.'),
  '+': 'reject',
})
  .describe('Default directory browser info.')
  .configure({ ref: 'DefaultDirectoryBrowserInfoDto' })

export type DefaultDirectoryBrowserInfoDto = typeof DefaultDirectoryBrowserInfoDtoSchema.infer

export const DeviceInfoSchema = type({
  'AppName?': type('string | null').describe('Gets or sets the name of the application.'),
  'AppVersion?': type('string | null').describe('Gets or sets the application version.'),
  'Capabilities?': ClientCapabilitiesSchema,
  'DateLastActivity?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the date last modified.'),
  'IconUrl?': 'string | null',
  'Id?': type('string | null').describe('Gets or sets the identifier.'),
  'LastUserId?': type('string.uuid').describe('Gets or sets the last user identifier.'),
  'LastUserName?': type('string | null').describe('Gets or sets the last name of the user.'),
  'Name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'DeviceInfo' })

export type DeviceInfo = typeof DeviceInfoSchema.infer

export const DeviceInfoQueryResultSchema = type({
  'Items?': type(type(DeviceInfoSchema).array()).or('null').describe('Gets or sets the items.'),
  'StartIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first record in Items.',
  ),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of records available.'),
  '+': 'reject',
}).configure({ ref: 'DeviceInfoQueryResult' })

export type DeviceInfoQueryResult = typeof DeviceInfoQueryResultSchema.infer

export const DeviceOptionsSchema = type({
  'CustomName?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'DeviceOptions' })

export type DeviceOptions = typeof DeviceOptionsSchema.infer

export const DeviceProfileTypeSchema = type("'System' | 'User'").configure({
  ref: 'DeviceProfileType',
})

export type DeviceProfileType = typeof DeviceProfileTypeSchema.infer

export const DeviceProfileInfoSchema = type({
  'Id?': type('string | null').describe('Gets or sets the identifier.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Type?': DeviceProfileTypeSchema,
  '+': 'reject',
}).configure({ ref: 'DeviceProfileInfo' })

export type DeviceProfileInfo = typeof DeviceProfileInfoSchema.infer

export const ScrollDirectionSchema = type("'Horizontal' | 'Vertical'")
  .describe('An enum representing the axis that should be scrolled.')
  .configure({ ref: 'ScrollDirection' })

export type ScrollDirection = typeof ScrollDirectionSchema.infer

export const SortOrderSchema = type("'Ascending' | 'Descending'")
  .describe('An enum representing the sorting order.')
  .configure({ ref: 'SortOrder' })

export type SortOrder = typeof SortOrderSchema.infer

export const DisplayPreferencesDtoSchema = type({
  'Client?': type('string | null').describe('Gets or sets the client.'),
  'CustomPrefs?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Gets or sets the custom prefs.'),
  'Id?': type('string | null').describe('Gets or sets the user id.'),
  'IndexBy?': type('string | null').describe('Gets or sets the index by.'),
  'PrimaryImageHeight?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the height of the primary image.'),
  'PrimaryImageWidth?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the width of the primary image.'),
  'RememberIndexing?': type('boolean').describe(
    'Gets or sets a value indicating whether [remember indexing].',
  ),
  'RememberSorting?': type('boolean').describe(
    'Gets or sets a value indicating whether [remember sorting].',
  ),
  'ScrollDirection?': ScrollDirectionSchema,
  'ShowBackdrop?': type('boolean').describe(
    'Gets or sets a value indicating whether to show backdrops on this item.',
  ),
  'ShowSidebar?': type('boolean').describe(
    'Gets or sets a value indicating whether [show sidebar].',
  ),
  'SortBy?': type('string | null').describe('Gets or sets the sort by.'),
  'SortOrder?': SortOrderSchema,
  'ViewType?': type('string | null').describe('Gets or sets the type of the view.'),
  '+': 'reject',
})
  .describe('Defines the display preferences for any item that supports them (usually Folders).')
  .configure({ ref: 'DisplayPreferencesDto' })

export type DisplayPreferencesDto = typeof DisplayPreferencesDtoSchema.infer

export const EndPointInfoSchema = type({
  'IsInNetwork?': 'boolean',
  'IsLocal?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'EndPointInfo' })

export type EndPointInfo = typeof EndPointInfoSchema.infer

export const ExternalIdMediaTypeSchema = type(
  "'Album' | 'AlbumArtist' | 'Artist' | 'BoxSet' | 'Episode' | 'Movie' | 'OtherArtist' | 'Person' | 'ReleaseGroup' | 'Season' | 'Series' | 'Track'",
)
  .describe('The specific media type of an MediaBrowser.Model.Providers.ExternalIdInfo.')
  .configure({ ref: 'ExternalIdMediaType' })

export type ExternalIdMediaType = typeof ExternalIdMediaTypeSchema.infer

export const ExternalIdInfoSchema = type({
  'Key?': type('string | null').describe(
    'Gets or sets the unique key for this id. This key should be unique across all providers.',
  ),
  'Name?': type('string | null').describe(
    'Gets or sets the display name of the external id provider (IE: IMDB, MusicBrainz, etc).',
  ),
  'Type?': ExternalIdMediaTypeSchema,
  'UrlFormatString?': type('string | null').describe('Gets or sets the URL format string.'),
  '+': 'reject',
})
  .describe('Represents the external id information for serialization to the client.')
  .configure({ ref: 'ExternalIdInfo' })

export type ExternalIdInfo = typeof ExternalIdInfoSchema.infer

export const FFmpegLocationSchema = type("'NotFound' | 'SetByArgument' | 'Custom' | 'System'")
  .describe('Enum describing the location of the FFmpeg tool.')
  .configure({ ref: 'FFmpegLocation' })

export type FFmpegLocation = typeof FFmpegLocationSchema.infer

export const FileSystemEntryTypeSchema = type(
  "'File' | 'Directory' | 'NetworkComputer' | 'NetworkShare'",
)
  .describe('Enum FileSystemEntryType.')
  .configure({ ref: 'FileSystemEntryType' })

export type FileSystemEntryType = typeof FileSystemEntryTypeSchema.infer

export const FileSystemEntryInfoSchema = type({
  'Name?': type('string | null').describe('Gets the name.'),
  'Path?': type('string | null').describe('Gets the path.'),
  'Type?': FileSystemEntryTypeSchema,
  '+': 'reject',
})
  .describe('Class FileSystemEntryInfo.')
  .configure({ ref: 'FileSystemEntryInfo' })

export type FileSystemEntryInfo = typeof FileSystemEntryInfoSchema.infer

export const FontFileSchema = type({
  'DateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the date created.'),
  'DateModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the date modified.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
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
  .describe('Class FontFile.')
  .configure({ ref: 'FontFile' })

export type FontFile = typeof FontFileSchema.infer

export const ForgotPasswordActionSchema = type(
  "'ContactAdmin' | 'PinCode' | 'InNetworkRequired'",
).configure({ ref: 'ForgotPasswordAction' })

export type ForgotPasswordAction = typeof ForgotPasswordActionSchema.infer

export const ForgotPasswordDtoSchema = type({
  EnteredUsername: type('string').describe(
    'Gets or sets the entered username to have its password reset.',
  ),
  '+': 'reject',
})
  .describe('Forgot Password request body DTO.')
  .configure({ ref: 'ForgotPasswordDto' })

export type ForgotPasswordDto = typeof ForgotPasswordDtoSchema.infer

export const ForgotPasswordResultSchema = type({
  'Action?': ForgotPasswordActionSchema,
  'PinExpirationDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the pin expiration date.'),
  'PinFile?': type('string | null').describe('Gets or sets the pin file.'),
  '+': 'reject',
}).configure({ ref: 'ForgotPasswordResult' })

export type ForgotPasswordResult = typeof ForgotPasswordResultSchema.infer

export const GeneralCommandSchema = type({
  'Arguments?': type(type({ '[string]': 'string' })).or('null'),
  'ControllingUserId?': 'string.uuid',
  'Name?': GeneralCommandTypeSchema,
  '+': 'reject',
}).configure({ ref: 'GeneralCommand' })

export type GeneralCommand = typeof GeneralCommandSchema.infer

export const ItemFieldsSchema = type
  .enumerated(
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
  )
  .describe('Used to control the data that gets attached to DtoBaseItems.')
  .configure({ ref: 'ItemFields' })

export type ItemFields = typeof ItemFieldsSchema.infer

export const GetProgramsDtoSchema = type({
  'ChannelIds?': type('string.uuid[] | null').describe(
    'Gets or sets the channels to return guide information for.',
  ),
  'EnableImageTypes?': type(type(ImageTypeSchema).array())
    .or('null')
    .describe('Gets or sets the image types to include in the output.\r\nOptional.'),
  'EnableImages?': type('boolean | null').describe(
    'Gets or sets include image information in output.\r\nOptional.',
  ),
  'EnableTotalRecordCount?': type('boolean').describe(
    'Gets or sets a value indicating whether retrieve total record count.',
  ),
  'EnableUserData?': type('boolean | null').describe(
    'Gets or sets include user data.\r\nOptional.',
  ),
  'Fields?': type(type(ItemFieldsSchema).array())
    .or('null')
    .describe(
      'Gets or sets specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.\r\nOptional.',
    ),
  'GenreIds?': type('string.uuid[] | null').describe(
    'Gets or sets the genre ids to return guide information for.',
  ),
  'Genres?': type('string[] | null').describe(
    'Gets or sets the genres to return guide information for.',
  ),
  'HasAired?': type('boolean | null').describe(
    'Gets or sets filter by programs that have completed airing, or not.\r\nOptional.',
  ),
  'ImageTypeLimit?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the max number of images to return, per image type.\r\nOptional.'),
  'IsAiring?': type('boolean | null').describe(
    'Gets or sets filter by programs that are currently airing, or not.\r\nOptional.',
  ),
  'IsKids?': type('boolean | null').describe('Gets or sets filter for kids.\r\nOptional.'),
  'IsMovie?': type('boolean | null').describe('Gets or sets filter for movies.\r\nOptional.'),
  'IsNews?': type('boolean | null').describe('Gets or sets filter for news.\r\nOptional.'),
  'IsSeries?': type('boolean | null').describe('Gets or sets filter for series.\r\nOptional.'),
  'IsSports?': type('boolean | null').describe('Gets or sets filter for sports.\r\nOptional.'),
  'LibrarySeriesId?': type('string.uuid').describe(
    'Gets or sets filter by library series id.\r\nOptional.',
  ),
  'Limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the maximum number of records to return.\r\nOptional.',
  ),
  'MaxEndDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the maximum premiere end date.\r\nOptional.'),
  'MaxStartDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the maximum premiere start date.\r\nOptional.'),
  'MinEndDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the minimum premiere end date.\r\nOptional.'),
  'MinStartDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the minimum premiere start date.\r\nOptional.'),
  'SeriesTimerId?': type('string | null').describe(
    'Gets or sets filter by series timer id.\r\nOptional.',
  ),
  'SortBy?': type('string | null').describe(
    'Gets or sets specify one or more sort orders, comma delimited. Options: Name, StartDate.\r\nOptional.',
  ),
  'SortOrder?': type('string | null').describe('Gets or sets sort Order - Ascending,Descending.'),
  'StartIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'Gets or sets the record index to start at. All items with a lower index will be dropped from the results.\r\nOptional.',
  ),
  'UserId?': type('string.uuid').describe('Gets or sets optional. Filter by user id.'),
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
  'GroupName?': type('string | null').describe('Gets the group name.'),
  'LastUpdatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets the date when this DTO has been created.'),
  'Participants?': type('string[] | null').describe('Gets the participants.'),
  'State?': GroupStateTypeSchema,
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

export const GroupUpdateTypeSchema = type(
  "'UserJoined' | 'UserLeft' | 'GroupJoined' | 'GroupLeft' | 'StateUpdate' | 'PlayQueue' | 'NotInGroup' | 'GroupDoesNotExist' | 'CreateGroupDenied' | 'JoinGroupDenied' | 'LibraryAccessDenied'",
)
  .describe('Enum GroupUpdateType.')
  .configure({ ref: 'GroupUpdateType' })

export type GroupUpdateType = typeof GroupUpdateTypeSchema.infer

export const GuideInfoSchema = type({
  'EndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the end date.'),
  'StartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the start date.'),
  '+': 'reject',
}).configure({ ref: 'GuideInfo' })

export type GuideInfo = typeof GuideInfoSchema.infer

export const VersionSchema = type({
  'Build?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Major?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MajorRevision?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Minor?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MinorRevision?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Revision?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'Version' })

export type Version = typeof VersionSchema.infer

export const IPluginSchema = type({
  'AssemblyFilePath?': type('string | null').describe('Gets the path to the assembly file.'),
  'CanUninstall?': type('boolean').describe(
    'Gets a value indicating whether the plugin can be uninstalled.',
  ),
  'DataFolderPath?': type('string | null').describe(
    'Gets the full path to the data folder, where the plugin can store any miscellaneous files needed.',
  ),
  'Description?': type('string | null').describe('Gets the Description.'),
  'Id?': type('string.uuid').describe('Gets the unique id.'),
  'Name?': type('string | null').describe('Gets the name of the plugin.'),
  'Version?': VersionSchema,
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

export const ImageByNameInfoSchema = type({
  'Context?': type('string | null').describe('Gets or sets the context.'),
  'FileLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the length of the file.'),
  'Format?': type('string | null').describe('Gets or sets the format.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Theme?': type('string | null').describe('Gets or sets the theme.'),
  '+': 'reject',
}).configure({ ref: 'ImageByNameInfo' })

export type ImageByNameInfo = typeof ImageByNameInfoSchema.infer

export const ImageFormatSchema = type("'Bmp' | 'Gif' | 'Jpg' | 'Png' | 'Webp'")
  .describe('Enum ImageOutputFormat.')
  .configure({ ref: 'ImageFormat' })

export type ImageFormat = typeof ImageFormatSchema.infer

export const ImageInfoSchema = type({
  'BlurHash?': type('string | null').describe('Gets or sets the blurhash.'),
  'Height?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the height.',
  ),
  'ImageIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the index of the image.'),
  'ImageTag?': type('string | null').describe('Gets or sets the image tag.'),
  'ImageType?': ImageTypeSchema,
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'Size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the size.'),
  'Width?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the width.',
  ),
  '+': 'reject',
})
  .describe('Class ImageInfo.')
  .configure({ ref: 'ImageInfo' })

export type ImageInfo = typeof ImageInfoSchema.infer

export const ImageProviderInfoSchema = type({
  'Name?': type('string | null').describe('Gets the name.'),
  'SupportedImages?': type(type(ImageTypeSchema).array())
    .or('null')
    .describe('Gets the supported image types.'),
  '+': 'reject',
})
  .describe('Class ImageProviderInfo.')
  .configure({ ref: 'ImageProviderInfo' })

export type ImageProviderInfo = typeof ImageProviderInfoSchema.infer

export const ImageSavingConventionSchema = type("'Legacy' | 'Compatible'").configure({
  ref: 'ImageSavingConvention',
})

export type ImageSavingConvention = typeof ImageSavingConventionSchema.infer

export const InstallationInfoSchema = type({
  'Changelog?': type('string | null').describe('Gets or sets the changelog for this version.'),
  'Checksum?': type('string | null').describe('Gets or sets a checksum for the binary.'),
  'Guid?': type('string.uuid').describe('Gets or sets the Id.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'SourceUrl?': type('string | null').describe('Gets or sets the source URL.'),
  'Version?': VersionSchema,
  '+': 'reject',
})
  .describe('Class InstallationInfo.')
  .configure({ ref: 'InstallationInfo' })

export type InstallationInfo = typeof InstallationInfoSchema.infer

export const ItemCountsSchema = type({
  'AlbumCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the album count.',
  ),
  'ArtistCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the artist count.',
  ),
  'BookCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the book count.',
  ),
  'BoxSetCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the box set count.',
  ),
  'EpisodeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the episode count.',
  ),
  'ItemCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the item count.',
  ),
  'MovieCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the movie count.',
  ),
  'MusicVideoCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the music video count.',
  ),
  'ProgramCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the program count.',
  ),
  'SeriesCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the series count.',
  ),
  'SongCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the song count.',
  ),
  'TrailerCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the trailer count.',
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

export const LibraryOptionInfoDtoSchema = type({
  'DefaultEnabled?': type('boolean').describe(
    'Gets or sets a value indicating whether default enabled.',
  ),
  'Name?': type('string | null').describe('Gets or sets name.'),
  '+': 'reject',
})
  .describe('Library option info dto.')
  .configure({ ref: 'LibraryOptionInfoDto' })

export type LibraryOptionInfoDto = typeof LibraryOptionInfoDtoSchema.infer

export const LibraryTypeOptionsDtoSchema = type({
  'DefaultImageOptions?': type(type(ImageOptionSchema).array())
    .or('null')
    .describe('Gets or sets the default image options.'),
  'ImageFetchers?': type(type(LibraryOptionInfoDtoSchema).array())
    .or('null')
    .describe('Gets or sets the image fetchers.'),
  'MetadataFetchers?': type(type(LibraryOptionInfoDtoSchema).array())
    .or('null')
    .describe('Gets or sets the metadata fetchers.'),
  'SupportedImageTypes?': type(type(ImageTypeSchema).array())
    .or('null')
    .describe('Gets or sets the supported image types.'),
  'Type?': type('string | null').describe('Gets or sets the type.'),
  '+': 'reject',
})
  .describe('Library type options dto.')
  .configure({ ref: 'LibraryTypeOptionsDto' })

export type LibraryTypeOptionsDto = typeof LibraryTypeOptionsDtoSchema.infer

export const LibraryOptionsResultDtoSchema = type({
  'MetadataReaders?': type(type(LibraryOptionInfoDtoSchema).array())
    .or('null')
    .describe('Gets or sets the metadata readers.'),
  'MetadataSavers?': type(type(LibraryOptionInfoDtoSchema).array())
    .or('null')
    .describe('Gets or sets the metadata savers.'),
  'SubtitleFetchers?': type(type(LibraryOptionInfoDtoSchema).array())
    .or('null')
    .describe('Gets or sets the subtitle fetchers.'),
  'TypeOptions?': type(type(LibraryTypeOptionsDtoSchema).array())
    .or('null')
    .describe('Gets or sets the type options.'),
  '+': 'reject',
})
  .describe('Library options result dto.')
  .configure({ ref: 'LibraryOptionsResultDto' })

export type LibraryOptionsResultDto = typeof LibraryOptionsResultDtoSchema.infer

export const LibraryUpdateInfoSchema = type({
  'CollectionFolders?': 'string[] | null',
  'FoldersAddedTo?': type('string[] | null').describe('Gets or sets the folders added to.'),
  'FoldersRemovedFrom?': type('string[] | null').describe('Gets or sets the folders removed from.'),
  'IsEmpty?': 'boolean',
  'ItemsAdded?': type('string[] | null').describe('Gets or sets the items added.'),
  'ItemsRemoved?': type('string[] | null').describe('Gets or sets the items removed.'),
  'ItemsUpdated?': type('string[] | null').describe('Gets or sets the items updated.'),
  '+': 'reject',
})
  .describe('Class LibraryUpdateInfo.')
  .configure({ ref: 'LibraryUpdateInfo' })

export type LibraryUpdateInfo = typeof LibraryUpdateInfoSchema.infer

export const ListingsProviderInfoSchema = type({
  'ChannelMappings?': type(type(NameValuePairSchema).array()).or('null'),
  'Country?': 'string | null',
  'EnableAllTuners?': 'boolean',
  'EnabledTuners?': 'string[] | null',
  'Id?': 'string | null',
  'KidsCategories?': 'string[] | null',
  'ListingsId?': 'string | null',
  'MovieCategories?': 'string[] | null',
  'MoviePrefix?': 'string | null',
  'NewsCategories?': 'string[] | null',
  'Password?': 'string | null',
  'Path?': 'string | null',
  'PreferredLanguage?': 'string | null',
  'SportsCategories?': 'string[] | null',
  'Type?': 'string | null',
  'UserAgent?': 'string | null',
  'Username?': 'string | null',
  'ZipCode?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ListingsProviderInfo' })

export type ListingsProviderInfo = typeof ListingsProviderInfoSchema.infer

export const LiveStreamResponseSchema = type({
  'MediaSource?': MediaSourceInfoSchema,
  '+': 'reject',
}).configure({ ref: 'LiveStreamResponse' })

export type LiveStreamResponse = typeof LiveStreamResponseSchema.infer

export const LiveTvServiceStatusSchema = type("'Ok' | 'Unavailable'").configure({
  ref: 'LiveTvServiceStatus',
})

export type LiveTvServiceStatus = typeof LiveTvServiceStatusSchema.infer

export const LiveTvServiceInfoSchema = type({
  'HasUpdateAvailable?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance has update available.',
  ),
  'HomePageUrl?': type('string | null').describe('Gets or sets the home page URL.'),
  'IsVisible?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is visible.',
  ),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Status?': LiveTvServiceStatusSchema,
  'StatusMessage?': type('string | null').describe('Gets or sets the status message.'),
  'Tuners?': 'string[] | null',
  'Version?': type('string | null').describe('Gets or sets the version.'),
  '+': 'reject',
})
  .describe('Class ServiceInfo.')
  .configure({ ref: 'LiveTvServiceInfo' })

export type LiveTvServiceInfo = typeof LiveTvServiceInfoSchema.infer

export const LiveTvInfoSchema = type({
  'EnabledUsers?': type('string[] | null').describe('Gets or sets the enabled users.'),
  'IsEnabled?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is enabled.',
  ),
  'Services?': type(type(LiveTvServiceInfoSchema).array())
    .or('null')
    .describe('Gets or sets the services.'),
  '+': 'reject',
}).configure({ ref: 'LiveTvInfo' })

export type LiveTvInfo = typeof LiveTvInfoSchema.infer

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
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the size.'),
  '+': 'reject',
}).configure({ ref: 'LogFile' })

export type LogFile = typeof LogFileSchema.infer

export const MediaEncoderPathDtoSchema = type({
  'Path?': type('string | null').describe('Gets or sets media encoder path.'),
  'PathType?': type('string | null').describe('Gets or sets media encoder path type.'),
  '+': 'reject',
})
  .describe('Media Encoder Path Dto.')
  .configure({ ref: 'MediaEncoderPathDto' })

export type MediaEncoderPathDto = typeof MediaEncoderPathDtoSchema.infer

export const MediaPathDtoSchema = type({
  Name: type('string').describe('Gets or sets the name of the library.'),
  'Path?': type('string | null').describe('Gets or sets the path to add.'),
  'PathInfo?': MediaPathInfoSchema,
  '+': 'reject',
})
  .describe('Media Path dto.')
  .configure({ ref: 'MediaPathDto' })

export type MediaPathDto = typeof MediaPathDtoSchema.infer

export const MediaUpdateInfoDtoSchema = type({
  'Path?': type('string | null').describe('Gets or sets media path.'),
  'UpdateType?': type('string | null').describe(
    'Gets or sets media update type.\r\nCreated, Modified, Deleted.',
  ),
  '+': 'reject',
})
  .describe('Media Update Info Dto.')
  .configure({ ref: 'MediaUpdateInfoDto' })

export type MediaUpdateInfoDto = typeof MediaUpdateInfoDtoSchema.infer

export const ParentalRatingSchema = type({
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the value.',
  ),
  '+': 'reject',
})
  .describe('Class ParentalRating.')
  .configure({ ref: 'ParentalRating' })

export type ParentalRating = typeof ParentalRatingSchema.infer

export const MetadataEditorInfoSchema = type({
  'ContentType?': 'string | null',
  'ContentTypeOptions?': type(type(NameValuePairSchema).array()).or('null'),
  'Countries?': type(type(CountryInfoSchema).array()).or('null'),
  'Cultures?': type(type(CultureDtoSchema).array()).or('null'),
  'ExternalIdInfos?': type(type(ExternalIdInfoSchema).array()).or('null'),
  'ParentalRatingOptions?': type(type(ParentalRatingSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'MetadataEditorInfo' })

export type MetadataEditorInfo = typeof MetadataEditorInfoSchema.infer

export const MetadataOptionsSchema = type({
  'DisabledImageFetchers?': 'string[] | null',
  'DisabledMetadataFetchers?': 'string[] | null',
  'DisabledMetadataSavers?': 'string[] | null',
  'ImageFetcherOrder?': 'string[] | null',
  'ItemType?': 'string | null',
  'LocalMetadataReaderOrder?': 'string[] | null',
  'MetadataFetcherOrder?': 'string[] | null',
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
  'NewIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the new position.',
  ),
  'PlaylistItemId?': type('string.uuid').describe(
    'Gets or sets the playlist identifier of the item.',
  ),
  '+': 'reject',
})
  .describe('Class MovePlaylistItemRequestDto.')
  .configure({ ref: 'MovePlaylistItemRequestDto' })

export type MovePlaylistItemRequestDto = typeof MovePlaylistItemRequestDtoSchema.infer

export const MovieInfoSchema = type({
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'IsAutomated?': 'boolean',
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'ProviderIds?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  '+': 'reject',
}).configure({ ref: 'MovieInfo' })

export type MovieInfo = typeof MovieInfoSchema.infer

export const MovieInfoRemoteSearchQuerySchema = type({
  'IncludeDisabledProviders?': type('boolean').describe(
    'Gets or sets a value indicating whether disabled providers should be included.',
  ),
  'ItemId?': 'string.uuid',
  'SearchInfo?': MovieInfoSchema,
  'SearchProviderName?': type('string | null').describe(
    'Will only search within the given provider when set.',
  ),
  '+': 'reject',
}).configure({ ref: 'MovieInfoRemoteSearchQuery' })

export type MovieInfoRemoteSearchQuery = typeof MovieInfoRemoteSearchQuerySchema.infer

export const MusicVideoInfoSchema = type({
  'Artists?': 'string[] | null',
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'IsAutomated?': 'boolean',
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'ProviderIds?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  '+': 'reject',
}).configure({ ref: 'MusicVideoInfo' })

export type MusicVideoInfo = typeof MusicVideoInfoSchema.infer

export const MusicVideoInfoRemoteSearchQuerySchema = type({
  'IncludeDisabledProviders?': type('boolean').describe(
    'Gets or sets a value indicating whether disabled providers should be included.',
  ),
  'ItemId?': 'string.uuid',
  'SearchInfo?': MusicVideoInfoSchema,
  'SearchProviderName?': type('string | null').describe(
    'Will only search within the given provider when set.',
  ),
  '+': 'reject',
}).configure({ ref: 'MusicVideoInfoRemoteSearchQuery' })

export type MusicVideoInfoRemoteSearchQuery = typeof MusicVideoInfoRemoteSearchQuerySchema.infer

export const NewGroupRequestDtoSchema = type({
  'GroupName?': type('string | null').describe('Gets or sets the group name.'),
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

export const NotificationLevelSchema = type("'Normal' | 'Warning' | 'Error'").configure({
  ref: 'NotificationLevel',
})

export type NotificationLevel = typeof NotificationLevelSchema.infer

export const NotificationDtoSchema = type({
  'Date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the notification date.'),
  'Description?': type('string | null').describe(
    "Gets or sets the notification's description. Defaults to an empty string.",
  ),
  'Id?': type('string | null').describe(
    'Gets or sets the notification ID. Defaults to an empty string.',
  ),
  'IsRead?': type('boolean').describe(
    'Gets or sets a value indicating whether the notification has been read. Defaults to false.',
  ),
  'Level?': NotificationLevelSchema,
  'Name?': type('string | null').describe(
    "Gets or sets the notification's name. Defaults to an empty string.",
  ),
  'Url?': type('string | null').describe(
    "Gets or sets the notification's URL. Defaults to an empty string.",
  ),
  'UserId?': type('string | null').describe(
    "Gets or sets the notification's user ID. Defaults to an empty string.",
  ),
  '+': 'reject',
})
  .describe('The notification DTO.')
  .configure({ ref: 'NotificationDto' })

export type NotificationDto = typeof NotificationDtoSchema.infer

export const NotificationResultDtoSchema = type({
  'Notifications?': type(type(NotificationDtoSchema).array())
    .or('null')
    .describe('Gets or sets the current page of notifications.'),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the total number of notifications.'),
  '+': 'reject',
})
  .describe('A list of notifications with the total record count for pagination.')
  .configure({ ref: 'NotificationResultDto' })

export type NotificationResultDto = typeof NotificationResultDtoSchema.infer

export const NotificationTypeInfoSchema = type({
  'Category?': 'string | null',
  'Enabled?': 'boolean',
  'IsBasedOnUserEvent?': 'boolean',
  'Name?': 'string | null',
  'Type?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'NotificationTypeInfo' })

export type NotificationTypeInfo = typeof NotificationTypeInfoSchema.infer

export const NotificationsSummaryDtoSchema = type({
  'MaxUnreadNotificationLevel?': NotificationLevelSchema,
  'UnreadCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the number of unread notifications.',
  ),
  '+': 'reject',
})
  .describe('The notification summary DTO.')
  .configure({ ref: 'NotificationsSummaryDto' })

export type NotificationsSummaryDto = typeof NotificationsSummaryDtoSchema.infer

export const ObjectGroupUpdateSchema = type({
  'Data?': type('unknown | null').describe('Gets the update data.'),
  'GroupId?': type('string.uuid').describe('Gets the group identifier.'),
  'Type?': GroupUpdateTypeSchema,
  '+': 'reject',
})
  .describe('Class GroupUpdate.')
  .configure({ ref: 'ObjectGroupUpdate' })

export type ObjectGroupUpdate = typeof ObjectGroupUpdateSchema.infer

export const OpenLiveStreamDtoSchema = type({
  'AudioStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the audio stream index.'),
  'DeviceProfile?': DeviceProfileSchema,
  'DirectPlayProtocols?': type(type(MediaProtocolSchema).array())
    .or('null')
    .describe('Gets or sets the device play protocols.'),
  'EnableDirectPlay?': type('boolean | null').describe(
    'Gets or sets a value indicating whether to enable direct play.',
  ),
  'EnableDirectStream?': type('boolean | null').describe(
    'Gets or sets a value indicating whether to enale direct stream.',
  ),
  'ItemId?': type('string.uuid | null').describe('Gets or sets the item id.'),
  'MaxAudioChannels?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the max audio channels.'),
  'MaxStreamingBitrate?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the max streaming bitrate.'),
  'OpenToken?': type('string | null').describe('Gets or sets the open token.'),
  'PlaySessionId?': type('string | null').describe('Gets or sets the play session id.'),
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
  'SubtitleStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the subtitle stream index.'),
  'UserId?': type('string.uuid | null').describe('Gets or sets the user id.'),
  '+': 'reject',
})
  .describe('Open live stream dto.')
  .configure({ ref: 'OpenLiveStreamDto' })

export type OpenLiveStreamDto = typeof OpenLiveStreamDtoSchema.infer

export const VersionInfoSchema = type({
  'VersionNumber?': VersionSchema,
  'changelog?': type('string | null').describe('Gets or sets the changelog for this version.'),
  'checksum?': type('string | null').describe('Gets or sets a checksum for the binary.'),
  'repositoryName?': type('string | null').describe('Gets or sets the repository name.'),
  'repositoryUrl?': type('string | null').describe('Gets or sets the repository url.'),
  'sourceUrl?': type('string | null').describe('Gets or sets the source URL.'),
  'targetAbi?': type('string | null').describe(
    'Gets or sets the ABI that this version was built against.',
  ),
  'timestamp?': type('string | null').describe(
    'Gets or sets a timestamp of when the binary was built.',
  ),
  'version?': type('string | null').describe('Gets or sets the version.'),
  '+': 'reject',
})
  .describe('Defines the MediaBrowser.Model.Updates.VersionInfo class.')
  .configure({ ref: 'VersionInfo' })

export type VersionInfo = typeof VersionInfoSchema.infer

export const PackageInfoSchema = type({
  'category?': type('string | null').describe('Gets or sets the category.'),
  'description?': type('string | null').describe(
    'Gets or sets a long description of the plugin containing features or helpful explanations.',
  ),
  'guid?': type('string | null').describe(
    'Gets or sets the guid of the assembly associated with this plugin.\r\nThis is used to identify the proper item for automatic updates.',
  ),
  'imageUrl?': type('string | null').describe('Gets or sets the image url for the package.'),
  'name?': type('string | null').describe('Gets or sets the name.'),
  'overview?': type('string | null').describe(
    'Gets or sets a short overview of what the plugin does.',
  ),
  'owner?': type('string | null').describe('Gets or sets the owner.'),
  'versions?': type(type(VersionInfoSchema).array())
    .or('null')
    .describe('Gets or sets the versions.'),
  '+': 'reject',
})
  .describe('Class PackageInfo.')
  .configure({ ref: 'PackageInfo' })

export type PackageInfo = typeof PackageInfoSchema.infer

export const PathSubstitutionSchema = type({
  'From?': type('string | null').describe('Gets or sets the value to substitute.'),
  'To?': type('string | null').describe('Gets or sets the value to substitution with.'),
  '+': 'reject',
})
  .describe('Defines the MediaBrowser.Model.Configuration.PathSubstitution.')
  .configure({ ref: 'PathSubstitution' })

export type PathSubstitution = typeof PathSubstitutionSchema.infer

export const PersonLookupInfoSchema = type({
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'IsAutomated?': 'boolean',
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'ProviderIds?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  '+': 'reject',
}).configure({ ref: 'PersonLookupInfo' })

export type PersonLookupInfo = typeof PersonLookupInfoSchema.infer

export const PersonLookupInfoRemoteSearchQuerySchema = type({
  'IncludeDisabledProviders?': type('boolean').describe(
    'Gets or sets a value indicating whether disabled providers should be included.',
  ),
  'ItemId?': 'string.uuid',
  'SearchInfo?': PersonLookupInfoSchema,
  'SearchProviderName?': type('string | null').describe(
    'Will only search within the given provider when set.',
  ),
  '+': 'reject',
}).configure({ ref: 'PersonLookupInfoRemoteSearchQuery' })

export type PersonLookupInfoRemoteSearchQuery = typeof PersonLookupInfoRemoteSearchQuerySchema.infer

export const PinRedeemResultSchema = type({
  'Success?': type('boolean').describe(
    'Gets or sets a value indicating whether this MediaBrowser.Model.Users.PinRedeemResult is success.',
  ),
  'UsersReset?': type('string[] | null').describe('Gets or sets the users reset.'),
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

export const PlayCommandSchema = type(
  "'PlayNow' | 'PlayNext' | 'PlayLast' | 'PlayInstantMix' | 'PlayShuffle'",
)
  .describe('Enum PlayCommand.')
  .configure({ ref: 'PlayCommand' })

export type PlayCommand = typeof PlayCommandSchema.infer

export const PlayRequestSchema = type({
  'AudioStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'ControllingUserId?': type('string.uuid').describe(
    'Gets or sets the controlling user identifier.',
  ),
  'ItemIds?': type('string.uuid[] | null').describe('Gets or sets the item ids.'),
  'MediaSourceId?': 'string | null',
  'PlayCommand?': PlayCommandSchema,
  'StartIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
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
  'SubtitleStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})
  .describe('Class PlayRequest.')
  .configure({ ref: 'PlayRequest' })

export type PlayRequest = typeof PlayRequestSchema.infer

export const PlayRequestDtoSchema = type({
  'PlayingItemPosition?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the position of the playing item in the queue.'),
  'PlayingQueue?': type('string.uuid[] | null').describe('Gets or sets the playing queue.'),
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
).configure({ ref: 'PlaybackErrorCode' })

export type PlaybackErrorCode = typeof PlaybackErrorCodeSchema.infer

export const PlaybackInfoDtoSchema = type({
  'AllowAudioStreamCopy?': type('boolean | null').describe(
    'Gets or sets a value indicating whether to allow audio stream copy.',
  ),
  'AllowVideoStreamCopy?': type('boolean | null').describe(
    'Gets or sets a value indicating whether to enable video stream copy.',
  ),
  'AudioStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the audio stream index.'),
  'AutoOpenLiveStream?': type('boolean | null').describe(
    'Gets or sets a value indicating whether to auto open the live stream.',
  ),
  'DeviceProfile?': DeviceProfileSchema,
  'EnableDirectPlay?': type('boolean | null').describe(
    'Gets or sets a value indicating whether to enable direct play.',
  ),
  'EnableDirectStream?': type('boolean | null').describe(
    'Gets or sets a value indicating whether to enable direct stream.',
  ),
  'EnableTranscoding?': type('boolean | null').describe(
    'Gets or sets a value indicating whether to enable transcoding.',
  ),
  'LiveStreamId?': type('string | null').describe('Gets or sets the live stream id.'),
  'MaxAudioChannels?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the max audio channels.'),
  'MaxStreamingBitrate?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the max streaming bitrate.'),
  'MediaSourceId?': type('string | null').describe('Gets or sets the media source id.'),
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
  'SubtitleStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the subtitle stream index.'),
  'UserId?': type('string.uuid | null').describe('Gets or sets the playback userId.'),
  '+': 'reject',
})
  .describe('Plabyback info dto.')
  .configure({ ref: 'PlaybackInfoDto' })

export type PlaybackInfoDto = typeof PlaybackInfoDtoSchema.infer

export const PlaybackInfoResponseSchema = type({
  'ErrorCode?': PlaybackErrorCodeSchema,
  'MediaSources?': type(type(MediaSourceInfoSchema).array())
    .or('null')
    .describe('Gets or sets the media sources.'),
  'PlaySessionId?': type('string | null').describe('Gets or sets the play session identifier.'),
  '+': 'reject',
})
  .describe('Class PlaybackInfoResponse.')
  .configure({ ref: 'PlaybackInfoResponse' })

export type PlaybackInfoResponse = typeof PlaybackInfoResponseSchema.infer

export const PlaybackProgressInfoSchema = type({
  'AspectRatio?': 'string | null',
  'AudioStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the index of the audio stream.'),
  'Brightness?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'CanSeek?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance can seek.',
  ),
  'IsMuted?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is muted.',
  ),
  'IsPaused?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is paused.',
  ),
  'Item?': BaseItemDtoSchema,
  'ItemId?': type('string.uuid').describe('Gets or sets the item identifier.'),
  'LiveStreamId?': type('string | null').describe('Gets or sets the live stream identifier.'),
  'MediaSourceId?': type('string | null').describe('Gets or sets the media version identifier.'),
  'NowPlayingQueue?': type(type(QueueItemSchema).array()).or('null'),
  'PlayMethod?': PlayMethodSchema,
  'PlaySessionId?': type('string | null').describe('Gets or sets the play session identifier.'),
  'PlaybackStartTimeTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'PlaylistItemId?': 'string | null',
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
  'RepeatMode?': RepeatModeSchema,
  'SessionId?': type('string | null').describe('Gets or sets the session id.'),
  'SubtitleStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the index of the subtitle stream.'),
  'VolumeLevel?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the volume level.'),
  '+': 'reject',
})
  .describe('Class PlaybackProgressInfo.')
  .configure({ ref: 'PlaybackProgressInfo' })

export type PlaybackProgressInfo = typeof PlaybackProgressInfoSchema.infer

export const PlaybackStartInfoSchema = type({
  'AspectRatio?': 'string | null',
  'AudioStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the index of the audio stream.'),
  'Brightness?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'CanSeek?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance can seek.',
  ),
  'IsMuted?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is muted.',
  ),
  'IsPaused?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is paused.',
  ),
  'Item?': BaseItemDtoSchema,
  'ItemId?': type('string.uuid').describe('Gets or sets the item identifier.'),
  'LiveStreamId?': type('string | null').describe('Gets or sets the live stream identifier.'),
  'MediaSourceId?': type('string | null').describe('Gets or sets the media version identifier.'),
  'NowPlayingQueue?': type(type(QueueItemSchema).array()).or('null'),
  'PlayMethod?': PlayMethodSchema,
  'PlaySessionId?': type('string | null').describe('Gets or sets the play session identifier.'),
  'PlaybackStartTimeTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'PlaylistItemId?': 'string | null',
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
  'RepeatMode?': RepeatModeSchema,
  'SessionId?': type('string | null').describe('Gets or sets the session id.'),
  'SubtitleStreamIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the index of the subtitle stream.'),
  'VolumeLevel?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the volume level.'),
  '+': 'reject',
})
  .describe('Class PlaybackStartInfo.')
  .configure({ ref: 'PlaybackStartInfo' })

export type PlaybackStartInfo = typeof PlaybackStartInfoSchema.infer

export const PlaybackStopInfoSchema = type({
  'Failed?': type('boolean').describe(
    'Gets or sets a value indicating whether this MediaBrowser.Model.Session.PlaybackStopInfo is failed.',
  ),
  'Item?': BaseItemDtoSchema,
  'ItemId?': type('string.uuid').describe('Gets or sets the item identifier.'),
  'LiveStreamId?': type('string | null').describe('Gets or sets the live stream identifier.'),
  'MediaSourceId?': type('string | null').describe('Gets or sets the media version identifier.'),
  'NextMediaType?': 'string | null',
  'NowPlayingQueue?': type(type(QueueItemSchema).array()).or('null'),
  'PlaySessionId?': type('string | null').describe('Gets or sets the play session identifier.'),
  'PlaylistItemId?': 'string | null',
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
  'SessionId?': type('string | null').describe('Gets or sets the session id.'),
  '+': 'reject',
})
  .describe('Class PlaybackStopInfo.')
  .configure({ ref: 'PlaybackStopInfo' })

export type PlaybackStopInfo = typeof PlaybackStopInfoSchema.infer

export const PlaylistCreationResultSchema = type({
  'Id?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'PlaylistCreationResult' })

export type PlaylistCreationResult = typeof PlaylistCreationResultSchema.infer

export const PlaystateCommandSchema = type(
  "'Stop' | 'Pause' | 'Unpause' | 'NextTrack' | 'PreviousTrack' | 'Seek' | 'Rewind' | 'FastForward' | 'PlayPause'",
)
  .describe('Enum PlaystateCommand.')
  .configure({ ref: 'PlaystateCommand' })

export type PlaystateCommand = typeof PlaystateCommandSchema.infer

export const PlaystateRequestSchema = type({
  'Command?': PlaystateCommandSchema,
  'ControllingUserId?': type('string | null').describe(
    'Gets or sets the controlling user identifier.',
  ),
  'SeekPositionTicks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'PlaystateRequest' })

export type PlaystateRequest = typeof PlaystateRequestSchema.infer

export const PluginStatusSchema = type(
  "'Active' | 'Restart' | 'Deleted' | 'Superceded' | 'Malfunctioned' | 'NotSupported' | 'Disabled'",
)
  .describe('Plugin load status.')
  .configure({ ref: 'PluginStatus' })

export type PluginStatus = typeof PluginStatusSchema.infer

export const PluginInfoSchema = type({
  'CanUninstall?': type('boolean').describe(
    'Gets or sets a value indicating whether the plugin can be uninstalled.',
  ),
  'ConfigurationFileName?': type('string | null').describe(
    'Gets or sets the name of the configuration file.',
  ),
  'Description?': type('string | null').describe('Gets or sets the description.'),
  'HasImage?': type('boolean').describe(
    'Gets or sets a value indicating whether this plugin has a valid image.',
  ),
  'Id?': type('string.uuid').describe('Gets or sets the unique id.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Status?': PluginStatusSchema,
  'Version?': VersionSchema,
  '+': 'reject',
})
  .describe(
    'This is a serializable stub class that is used by the api to provide information about installed plugins.',
  )
  .configure({ ref: 'PluginInfo' })

export type PluginInfo = typeof PluginInfoSchema.infer

export const PluginSecurityInfoSchema = type({
  'IsMbSupporter?': type('boolean').describe(
    'Gets or sets a value indicating whether is mb supporter.',
  ),
  'SupporterKey?': type('string | null').describe('Gets or sets the supporter key.'),
  '+': 'reject',
})
  .describe('Plugin security info.')
  .configure({ ref: 'PluginSecurityInfo' })

export type PluginSecurityInfo = typeof PluginSecurityInfoSchema.infer

export const PreviousItemRequestDtoSchema = type({
  'PlaylistItemId?': type('string.uuid').describe('Gets or sets the playing item identifier.'),
  '+': 'reject',
})
  .describe('Class PreviousItemRequestDto.')
  .configure({ ref: 'PreviousItemRequestDto' })

export type PreviousItemRequestDto = typeof PreviousItemRequestDtoSchema.infer

export const ProblemDetailsSchema = type({
  'detail?': 'string | null',
  'instance?': 'string | null',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'title?': 'string | null',
  'type?': 'string | null',
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
        type('unknown').allows(value),
    ),
  )
  .configure({ ref: 'ProblemDetails' })

export type ProblemDetails = typeof ProblemDetailsSchema.infer

export const PublicSystemInfoSchema = type({
  'Id?': type('string | null').describe('Gets or sets the id.'),
  'LocalAddress?': type('string | null').describe('Gets or sets the local address.'),
  'OperatingSystem?': type('string | null').describe('Gets or sets the operating system.'),
  'ProductName?': type('string | null').describe(
    'Gets or sets the product name. This is the AssemblyProduct name.',
  ),
  'ServerName?': type('string | null').describe('Gets or sets the name of the server.'),
  'StartupWizardCompleted?': type('boolean | null').describe(
    'Gets or sets a value indicating whether the startup wizard is completed.',
  ),
  'Version?': type('string | null').describe('Gets or sets the server version.'),
  '+': 'reject',
}).configure({ ref: 'PublicSystemInfo' })

export type PublicSystemInfo = typeof PublicSystemInfoSchema.infer

export const QueryFiltersSchema = type({
  'Genres?': type(type(NameGuidPairSchema).array()).or('null'),
  'Tags?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'QueryFilters' })

export type QueryFilters = typeof QueryFiltersSchema.infer

export const QueryFiltersLegacySchema = type({
  'Genres?': 'string[] | null',
  'OfficialRatings?': 'string[] | null',
  'Tags?': 'string[] | null',
  'Years?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  '+': 'reject',
}).configure({ ref: 'QueryFiltersLegacy' })

export type QueryFiltersLegacy = typeof QueryFiltersLegacySchema.infer

export const QueueRequestDtoSchema = type({
  'ItemIds?': type('string.uuid[] | null').describe('Gets or sets the items to enqueue.'),
  'Mode?': GroupQueueModeSchema,
  '+': 'reject',
})
  .describe('Class QueueRequestDto.')
  .configure({ ref: 'QueueRequestDto' })

export type QueueRequestDto = typeof QueueRequestDtoSchema.infer

export const QuickConnectDtoSchema = type({
  Token: type('string').describe('Gets or sets the quick connect token.'),
  '+': 'reject',
})
  .describe('The quick connect request body.')
  .configure({ ref: 'QuickConnectDto' })

export type QuickConnectDto = typeof QuickConnectDtoSchema.infer

export const QuickConnectResultSchema = type({
  'Authenticated?': type('boolean').describe(
    'Gets a value indicating whether this request is authorized.',
  ),
  'Authentication?': type('string | null').describe('Gets or sets the private access token.'),
  'Code?': type('string | null').describe(
    'Gets or sets the user facing code used so the user can quickly differentiate this request from others.',
  ),
  'DateAdded?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Gets or sets the DateTime that this request was created.'),
  'Error?': type('string | null').describe('Gets or sets an error message.'),
  'Secret?': type('string | null').describe(
    'Gets or sets the secret value used to uniquely identify this request. Can be used to retrieve authentication information.',
  ),
  '+': 'reject',
})
  .describe('Stores the result of an incoming quick connect request.')
  .configure({ ref: 'QuickConnectResult' })

export type QuickConnectResult = typeof QuickConnectResultSchema.infer

export const QuickConnectStateSchema = type("'Unavailable' | 'Available' | 'Active'")
  .describe('Quick connect state.')
  .configure({ ref: 'QuickConnectState' })

export type QuickConnectState = typeof QuickConnectStateSchema.infer

export const RatingTypeSchema = type("'Score' | 'Likes'").configure({ ref: 'RatingType' })

export type RatingType = typeof RatingTypeSchema.infer

export const ReadyRequestDtoSchema = type({
  'IsPlaying?': type('boolean').describe(
    'Gets or sets a value indicating whether the client playback is unpaused.',
  ),
  'PlaylistItemId?': type('string.uuid').describe(
    'Gets or sets the playlist item identifier of the playing item.',
  ),
  'PositionTicks?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the position ticks.'),
  'When?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets when the request has been made by the client.'),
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
  'BaselineItemName?': 'string | null',
  'CategoryId?': 'string.uuid',
  'Items?': type(type(BaseItemDtoSchema).array()).or('null'),
  'RecommendationType?': RecommendationTypeSchema,
  '+': 'reject',
}).configure({ ref: 'RecommendationDto' })

export type RecommendationDto = typeof RecommendationDtoSchema.infer

export const RecordingStatusSchema = type(
  "'New' | 'InProgress' | 'Completed' | 'Cancelled' | 'ConflictedOk' | 'ConflictedNotOk' | 'Error'",
).configure({ ref: 'RecordingStatus' })

export type RecordingStatus = typeof RecordingStatusSchema.infer

export const RemoteImageInfoSchema = type({
  'CommunityRating?': type('number | null').describe('Gets or sets the community rating.'),
  'Height?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the height.',
  ),
  'Language?': type('string | null').describe('Gets or sets the language.'),
  'ProviderName?': type('string | null').describe('Gets or sets the name of the provider.'),
  'RatingType?': RatingTypeSchema,
  'ThumbnailUrl?': type('string | null').describe(
    'Gets a url used for previewing a smaller version.',
  ),
  'Type?': ImageTypeSchema,
  'Url?': type('string | null').describe('Gets or sets the URL.'),
  'VoteCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the vote count.'),
  'Width?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the width.',
  ),
  '+': 'reject',
})
  .describe('Class RemoteImageInfo.')
  .configure({ ref: 'RemoteImageInfo' })

export type RemoteImageInfo = typeof RemoteImageInfoSchema.infer

export const RemoteImageResultSchema = type({
  'Images?': type(type(RemoteImageInfoSchema).array())
    .or('null')
    .describe('Gets or sets the images.'),
  'Providers?': type('string[] | null').describe('Gets or sets the providers.'),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the total record count.'),
  '+': 'reject',
})
  .describe('Class RemoteImageResult.')
  .configure({ ref: 'RemoteImageResult' })

export type RemoteImageResult = typeof RemoteImageResultSchema.infer

export const RemoteSearchResultSchema = scope({
  RemoteSearchResultSchema: {
    'AlbumArtist?': 'RemoteSearchResultSchema',
    'Artists?': 'RemoteSearchResultSchema[] | null',
    'ImageUrl?': 'string | null',
    'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    'IndexNumberEnd?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    'Name?': ['string | null', '@', 'Gets or sets the name.'],
    'Overview?': 'string | null',
    'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    'PremiereDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'ProductionYear?': [
      'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      '@',
      'Gets or sets the year.',
    ],
    'ProviderIds?': [
      [{ '[string]': 'string' }, '|', 'null'],
      '@',
      'Gets or sets the provider ids.',
    ],
    'SearchProviderName?': 'string | null',
    '+': 'reject',
  },
})
  .export()
  .RemoteSearchResultSchema.configure({ ref: 'RemoteSearchResult' })

export type RemoteSearchResult = typeof RemoteSearchResultSchema.infer

export const RemoteSubtitleInfoSchema = type({
  'Author?': 'string | null',
  'Comment?': 'string | null',
  'CommunityRating?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'DateCreated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'DownloadCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'Format?': 'string | null',
  'Id?': 'string | null',
  'IsHashMatch?': 'boolean | null',
  'Name?': 'string | null',
  'ProviderName?': 'string | null',
  'ThreeLetterISOLanguageName?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'RemoteSubtitleInfo' })

export type RemoteSubtitleInfo = typeof RemoteSubtitleInfoSchema.infer

export const RemoveFromPlaylistRequestDtoSchema = type({
  'PlaylistItemIds?': type('string.uuid[] | null').describe(
    'Gets or sets the playlist identifiers ot the items.',
  ),
  '+': 'reject',
})
  .describe('Class RemoveFromPlaylistRequestDto.')
  .configure({ ref: 'RemoveFromPlaylistRequestDto' })

export type RemoveFromPlaylistRequestDto = typeof RemoveFromPlaylistRequestDtoSchema.infer

export const RepositoryInfoSchema = type({
  'Enabled?': type('boolean').describe(
    'Gets or sets a value indicating whether the repository is enabled.',
  ),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'Url?': type('string | null').describe('Gets or sets the URL.'),
  '+': 'reject',
})
  .describe('Class RepositoryInfo.')
  .configure({ ref: 'RepositoryInfo' })

export type RepositoryInfo = typeof RepositoryInfoSchema.infer

export const SearchHintSchema = type({
  'Album?': type('string | null').describe('Gets or sets the album.'),
  'AlbumArtist?': type('string | null').describe('Gets or sets the album artist.'),
  'AlbumId?': 'string.uuid',
  'Artists?': type('string[] | null').describe('Gets or sets the artists.'),
  'BackdropImageItemId?': type('string | null').describe(
    'Gets or sets the backdrop image item identifier.',
  ),
  'BackdropImageTag?': type('string | null').describe('Gets or sets the backdrop image tag.'),
  'ChannelId?': type('string.uuid').describe('Gets or sets the channel identifier.'),
  'ChannelName?': type('string | null').describe('Gets or sets the name of the channel.'),
  'EndDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'EpisodeCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the episode count.'),
  'Id?': 'string.uuid',
  'IndexNumber?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the index number.'),
  'IsFolder?': 'boolean | null',
  'ItemId?': type('string.uuid').describe('Gets or sets the item id.'),
  'MatchedTerm?': type('string | null').describe('Gets or sets the matched term.'),
  'MediaType?': type('string | null').describe('Gets or sets the type of the media.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'ParentIndexNumber?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the parent index number.'),
  'PrimaryImageAspectRatio?': type('number | null').describe(
    'Gets or sets the primary image aspect ratio.',
  ),
  'PrimaryImageTag?': type('string | null').describe('Gets or sets the image tag.'),
  'ProductionYear?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the production year.'),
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
  'Series?': type('string | null').describe('Gets or sets the series.'),
  'SongCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the song count.'),
  'StartDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'Status?': 'string | null',
  'ThumbImageItemId?': type('string | null').describe(
    'Gets or sets the thumb image item identifier.',
  ),
  'ThumbImageTag?': type('string | null').describe('Gets or sets the thumb image tag.'),
  'Type?': type('string | null').describe('Gets or sets the type.'),
  '+': 'reject',
})
  .describe('Class SearchHintResult.')
  .configure({ ref: 'SearchHint' })

export type SearchHint = typeof SearchHintSchema.infer

export const SearchHintResultSchema = type({
  'SearchHints?': type(type(SearchHintSchema).array())
    .or('null')
    .describe('Gets or sets the search hints.'),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the total record count.'),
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

export const SendCommandTypeSchema = type("'Unpause' | 'Pause' | 'Stop' | 'Seek'")
  .describe('Enum SendCommandType.')
  .configure({ ref: 'SendCommandType' })

export type SendCommandType = typeof SendCommandTypeSchema.infer

export const SendCommandSchema = type({
  'Command?': SendCommandTypeSchema,
  'EmittedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets the UTC time when this command has been emitted.'),
  'GroupId?': type('string.uuid').describe('Gets the group identifier.'),
  'PlaylistItemId?': type('string.uuid').describe(
    'Gets the playlist identifier of the playing item.',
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
    .describe('Gets the position ticks.'),
  'When?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the UTC time when to execute the command.'),
  '+': 'reject',
})
  .describe('Class SendCommand.')
  .configure({ ref: 'SendCommand' })

export type SendCommand = typeof SendCommandSchema.infer

export const SeriesInfoSchema = type({
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'IsAutomated?': 'boolean',
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'ProviderIds?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  '+': 'reject',
}).configure({ ref: 'SeriesInfo' })

export type SeriesInfo = typeof SeriesInfoSchema.infer

export const SeriesInfoRemoteSearchQuerySchema = type({
  'IncludeDisabledProviders?': type('boolean').describe(
    'Gets or sets a value indicating whether disabled providers should be included.',
  ),
  'ItemId?': 'string.uuid',
  'SearchInfo?': SeriesInfoSchema,
  'SearchProviderName?': type('string | null').describe(
    'Will only search within the given provider when set.',
  ),
  '+': 'reject',
}).configure({ ref: 'SeriesInfoRemoteSearchQuery' })

export type SeriesInfoRemoteSearchQuery = typeof SeriesInfoRemoteSearchQuerySchema.infer

export const SeriesStatusSchema = type("'Continuing' | 'Ended'")
  .describe('Enum SeriesStatus.')
  .configure({ ref: 'SeriesStatus' })

export type SeriesStatus = typeof SeriesStatusSchema.infer

export const SeriesTimerInfoDtoSchema = type({
  'ChannelId?': type('string.uuid').describe('ChannelId of the recording.'),
  'ChannelName?': type('string | null').describe('ChannelName of the recording.'),
  'ChannelPrimaryImageTag?': 'string | null',
  'DayPattern?': DayPatternSchema,
  'Days?': type(type(DayOfWeekSchema).array()).or('null').describe('Gets or sets the days.'),
  'EndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end date of the recording, in UTC.'),
  'ExternalChannelId?': type('string | null').describe(
    'Gets or sets the external channel identifier.',
  ),
  'ExternalId?': type('string | null').describe('Gets or sets the external identifier.'),
  'ExternalProgramId?': type('string | null').describe(
    'Gets or sets the external program identifier.',
  ),
  'Id?': type('string | null').describe('Id of the recording.'),
  'ImageTags?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Gets or sets the image tags.'),
  'IsPostPaddingRequired?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is post padding required.',
  ),
  'IsPrePaddingRequired?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is pre padding required.',
  ),
  'KeepUntil?': KeepUntilSchema,
  'KeepUpTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Name?': type('string | null').describe('Name of the recording.'),
  'Overview?': type('string | null').describe('Description of the recording.'),
  'ParentBackdropImageTags?': type('string[] | null').describe(
    'Gets or sets the parent backdrop image tags.',
  ),
  'ParentBackdropItemId?': type('string | null').describe(
    'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
  ),
  'ParentPrimaryImageItemId?': type('string | null').describe(
    'Gets or sets the parent primary image item identifier.',
  ),
  'ParentPrimaryImageTag?': type('string | null').describe(
    'Gets or sets the parent primary image tag.',
  ),
  'ParentThumbImageTag?': type('string | null').describe(
    'Gets or sets the parent thumb image tag.',
  ),
  'ParentThumbItemId?': type('string | null').describe('Gets or sets the parent thumb item id.'),
  'PostPaddingSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the post padding seconds.'),
  'PrePaddingSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the pre padding seconds.'),
  'Priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the priority.',
  ),
  'ProgramId?': type('string | null').describe('Gets or sets the program identifier.'),
  'RecordAnyChannel?': type('boolean').describe(
    'Gets or sets a value indicating whether [record any channel].',
  ),
  'RecordAnyTime?': type('boolean').describe(
    'Gets or sets a value indicating whether [record any time].',
  ),
  'RecordNewOnly?': type('boolean').describe(
    'Gets or sets a value indicating whether [record new only].',
  ),
  'ServerId?': type('string | null').describe('Gets or sets the server identifier.'),
  'ServiceName?': type('string | null').describe('Gets or sets the name of the service.'),
  'SkipEpisodesInLibrary?': 'boolean',
  'StartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date of the recording, in UTC.'),
  'Type?': 'string | null',
  '+': 'reject',
})
  .describe('Class SeriesTimerInfoDto.')
  .configure({ ref: 'SeriesTimerInfoDto' })

export type SeriesTimerInfoDto = typeof SeriesTimerInfoDtoSchema.infer

export const SeriesTimerInfoDtoQueryResultSchema = type({
  'Items?': type(type(SeriesTimerInfoDtoSchema).array())
    .or('null')
    .describe('Gets or sets the items.'),
  'StartIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first record in Items.',
  ),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of records available.'),
  '+': 'reject',
}).configure({ ref: 'SeriesTimerInfoDtoQueryResult' })

export type SeriesTimerInfoDtoQueryResult = typeof SeriesTimerInfoDtoQueryResultSchema.infer

export const ServerConfigurationSchema = type({
  'ActivityLogRetentionDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Gets or sets the number of days we should retain activity logs.'),
  'AutoDiscovery?': type('boolean').describe(
    'Gets or sets a value indicating whether Autodiscovery is enabled.',
  ),
  'AutoDiscoveryTracing?': type('boolean').describe(
    'Gets or sets a value indicating whether Autodiscovery tracing is enabled.',
  ),
  'BaseUrl?': 'string | null',
  'CachePath?': type('string | null').describe('Gets or sets the cache path.'),
  'CertificatePassword?': type('string | null').describe(
    'Gets or sets the password required to access the X.509 certificate data in the file specified by MediaBrowser.Model.Configuration.ServerConfiguration.CertificatePath.',
  ),
  'CertificatePath?': type('string | null').describe(
    'Gets or sets the filesystem path of an X.509 certificate to use for SSL.',
  ),
  'CodecsUsed?': 'string[] | null',
  'ContentTypes?': type(type(NameValuePairSchema).array()).or('null'),
  'CorsHosts?': type('string[] | null').describe('Gets or sets the cors hosts.'),
  'DisableLiveTvChannelUserDataName?': 'boolean',
  'DisablePluginImages?': type('boolean').describe(
    'Gets or sets a value indicating whether plugin image should be disabled.',
  ),
  'DisplaySpecialsWithinSeasons?': 'boolean',
  'EnableCaseSensitiveItemIds?': type('boolean').describe(
    'Gets or sets a value indicating whether [enable case sensitive item ids].',
  ),
  'EnableDashboardResponseCaching?': type('boolean').describe(
    'Gets or sets a value indicating whether [enable dashboard response caching].\r\nAllows potential contributors without visual studio to modify production dashboard code and test changes.',
  ),
  'EnableExternalContentInSuggestions?': 'boolean',
  'EnableFolderView?': 'boolean',
  'EnableGroupingIntoCollections?': 'boolean',
  'EnableHttps?': type('boolean').describe('Gets or sets a value indicating whether to use HTTPS.'),
  'EnableIPV4?': type('boolean').describe(
    'Gets or sets a value indicating whether IPV4 capability is enabled.',
  ),
  'EnableIPV6?': type('boolean').describe(
    'Gets or sets a value indicating whether IPV6 capability is enabled.',
  ),
  'EnableMetrics?': type('boolean').describe(
    'Gets or sets a value indicating whether to enable prometheus metrics exporting.',
  ),
  'EnableMultiSocketBinding?': type('boolean').describe(
    'Gets a value indicating whether multi-socket binding is available.',
  ),
  'EnableNewOmdbSupport?': 'boolean',
  'EnableNormalizedItemByNameIds?': 'boolean',
  'EnableRemoteAccess?': type('boolean').describe(
    'Gets or sets a value indicating whether access outside of the LAN is permitted.',
  ),
  'EnableSSDPTracing?': type('boolean').describe(
    'Gets or sets a value indicating whether detailed ssdp logs are sent to the console/log.\r\n"Emby.Dlna": "Debug" must be set in logging.default.json for this property to work.',
  ),
  'EnableSimpleArtistDetection?': 'boolean',
  'EnableSlowResponseWarning?': type('boolean').describe(
    'Gets or sets a value indicating whether slow server responses should be logged as a warning.',
  ),
  'EnableUPnP?': type('boolean').describe(
    'Gets or sets a value indicating whether to enable automatic port forwarding.',
  ),
  'GatewayMonitorPeriod?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the time (in seconds) between the pings of SSDP gateway monitor.'),
  'HDHomerunPortRange?': type('string | null').describe(
    'Gets or sets the ports that HDHomerun uses.',
  ),
  'HttpServerPortNumber?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the HTTP server port number.'),
  'HttpsPortNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the HTTPS server port number.',
  ),
  'IgnoreVirtualInterfaces?': type('boolean').describe(
    'Gets or sets a value indicating whether address names that match MediaBrowser.Model.Configuration.ServerConfiguration.VirtualInterfaceNames should be Ignore for the purposes of binding.',
  ),
  'ImageExtractionTimeoutMs?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ImageSavingConvention?': ImageSavingConventionSchema,
  'IsPortAuthorized?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is port authorized.',
  ),
  'IsRemoteIPFilterBlacklist?': type('boolean').describe(
    'Gets or sets a value indicating whether <seealso cref="P:MediaBrowser.Model.Configuration.ServerConfiguration.RemoteIPFilter" /> contains a blacklist or a whitelist. Default is a whitelist.',
  ),
  'IsStartupWizardCompleted?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is first run.',
  ),
  'KnownProxies?': type('string[] | null').describe('Gets or sets the known proxies.'),
  'LibraryMetadataRefreshConcurrency?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the how many metadata refreshes can run concurrently.'),
  'LibraryMonitorDelay?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Gets or sets the delay in seconds that we will wait after a file system change to try and discover what has been added/removed\r\nSome delay is necessary with some items because their creation is not atomic.  It involves the creation of several\r\ndifferent directories and files.',
  ),
  'LibraryScanFanoutConcurrency?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the how the library scan fans out.'),
  'LocalNetworkAddresses?': type('string[] | null').describe(
    'Gets or sets the interface addresses which Jellyfin will bind to. If empty, all interfaces will be used.',
  ),
  'LocalNetworkSubnets?': type('string[] | null').describe(
    'Gets or sets the subnets that are deemed to make up the LAN.',
  ),
  'LogFileRetentionDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the number of days we should retain log files.'),
  'MaxAudiobookResume?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Gets or sets the remaining minutes of a book that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
  ),
  'MaxResumePct?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the maximum percentage of an item that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
  ),
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'MetadataNetworkPath?': 'string | null',
  'MetadataOptions?': type(type(MetadataOptionsSchema).array()).or('null'),
  'MetadataPath?': type('string | null').describe('Gets or sets the metadata path.'),
  'MinAudiobookResume?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Gets or sets the minimum minutes of a book that must be played in order for playstate to be updated.',
  ),
  'MinResumeDurationSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Gets or sets the minimum duration that an item must have in order to be eligible for playstate updates..',
  ),
  'MinResumePct?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the minimum percentage of an item that must be played in order for playstate to be updated.',
  ),
  'PathSubstitutions?': type(type(PathSubstitutionSchema).array()).or('null'),
  'PluginRepositories?': type(type(RepositoryInfoSchema).array()).or('null'),
  'PreferredMetadataLanguage?': type('string | null').describe(
    'Gets or sets the preferred metadata language.',
  ),
  'PreviousVersion?': VersionSchema,
  'PreviousVersionStr?': type('string | null').describe(
    "Gets or sets the stringified PreviousVersion to be stored/loaded,\r\nbecause System.Version itself isn't xml-serializable.",
  ),
  'PublicHttpsPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the public HTTPS port.',
  ),
  'PublicPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the public mapped port.',
  ),
  'PublishedServerUriBySubnet?': type('string[] | null').describe(
    'Gets or sets PublishedServerUri to advertise for specific subnets.',
  ),
  'QuickConnectAvailable?': type('boolean').describe(
    'Gets or sets a value indicating whether quick connect is available for use on this server.',
  ),
  'RemoteClientBitrateLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'RemoteIPFilter?': type('string[] | null').describe(
    'Gets or sets the filter for remote IP connectivity. Used in conjuntion with <seealso cref="P:MediaBrowser.Model.Configuration.ServerConfiguration.IsRemoteIPFilterBlacklist" />.',
  ),
  'RemoveOldPlugins?': type('boolean').describe(
    'Gets or sets a value indicating whether older plugins should automatically be deleted from the plugin folder.',
  ),
  'RequireHttps?': type('boolean').describe(
    'Gets or sets a value indicating whether the server should force connections over HTTPS.',
  ),
  'SSDPTracingFilter?': type('string | null').describe(
    'Gets or sets a value indicating whether an IP address is to be used to filter the detailed ssdp logs that are being sent to the console/log.\r\nIf the setting "Emby.Dlna": "Debug" msut be set in logging.default.json for this property to work.',
  ),
  'SaveMetadataHidden?': 'boolean',
  'ServerName?': 'string | null',
  'SkipDeserializationForBasicTypes?': 'boolean',
  'SlowResponseThresholdMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Gets or sets the threshold for the slow response time warning in ms.'),
  'SortRemoveCharacters?': type('string[] | null').describe(
    'Gets or sets characters to be removed from strings to create a sort name.',
  ),
  'SortRemoveWords?': type('string[] | null').describe(
    'Gets or sets words to be removed from strings to create a sort name.',
  ),
  'SortReplaceCharacters?': type('string[] | null').describe(
    "Gets or sets characters to be replaced with a ' ' in strings to create a sort name.",
  ),
  'TrustAllIP6Interfaces?': type('boolean').describe(
    'Gets or sets a value indicating whether all IPv6 interfaces should be treated as on the internal network.\r\nDepending on the address range implemented ULA ranges might not be used.',
  ),
  'UDPPortRange?': type('string | null').describe('Gets or sets client udp port range.'),
  'UDPSendCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the number of times SSDP UDP messages are sent.',
  ),
  'UDPSendDelay?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the delay between each groups of SSDP messages (in ms).',
  ),
  'UICulture?': 'string | null',
  'UPnPCreateHttpPortMap?': type('boolean').describe(
    'Gets or sets a value indicating whether the http port should be mapped as part of UPnP automatic port forwarding.',
  ),
  'UninstalledPlugins?': 'string[] | null',
  'VirtualInterfaceNames?': type('string | null').describe(
    'Gets or sets a value indicating the interfaces that should be ignored. The list can be comma separated. <seealso cref="P:MediaBrowser.Model.Configuration.ServerConfiguration.IgnoreVirtualInterfaces" />.',
  ),
  '+': 'reject',
})
  .describe('Represents the server configuration.')
  .configure({ ref: 'ServerConfiguration' })

export type ServerConfiguration = typeof ServerConfigurationSchema.infer

export const SetChannelMappingDtoSchema = type({
  ProviderChannelId: type('string').describe('Gets or sets the provider channel id.'),
  ProviderId: type('string').describe('Gets or sets the provider id.'),
  TunerChannelId: type('string').describe('Gets or sets the tuner channel id.'),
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

export const SetRepeatModeRequestDtoSchema = type({ 'Mode?': GroupRepeatModeSchema, '+': 'reject' })
  .describe('Class SetRepeatModeRequestDto.')
  .configure({ ref: 'SetRepeatModeRequestDto' })

export type SetRepeatModeRequestDto = typeof SetRepeatModeRequestDtoSchema.infer

export const SetShuffleModeRequestDtoSchema = type({
  'Mode?': GroupShuffleModeSchema,
  '+': 'reject',
})
  .describe('Class SetShuffleModeRequestDto.')
  .configure({ ref: 'SetShuffleModeRequestDto' })

export type SetShuffleModeRequestDto = typeof SetShuffleModeRequestDtoSchema.infer

export const SpecialViewOptionDtoSchema = type({
  'Id?': type('string | null').describe('Gets or sets view option id.'),
  'Name?': type('string | null').describe('Gets or sets view option name.'),
  '+': 'reject',
})
  .describe('Special view option dto.')
  .configure({ ref: 'SpecialViewOptionDto' })

export type SpecialViewOptionDto = typeof SpecialViewOptionDtoSchema.infer

export const StartupConfigurationDtoSchema = type({
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'PreferredMetadataLanguage?': type('string | null').describe(
    'Gets or sets the preferred language for the metadata.',
  ),
  'UICulture?': type('string | null').describe('Gets or sets UI language culture.'),
  '+': 'reject',
})
  .describe('The startup configuration DTO.')
  .configure({ ref: 'StartupConfigurationDto' })

export type StartupConfigurationDto = typeof StartupConfigurationDtoSchema.infer

export const StartupRemoteAccessDtoSchema = type({
  EnableAutomaticPortMapping: type('boolean').describe(
    'Gets or sets a value indicating whether enable automatic port mapping.',
  ),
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
  'CachePath?': type('string | null').describe('Gets or sets the cache path.'),
  'CanLaunchWebBrowser?': 'boolean',
  'CanSelfRestart?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance can self restart.',
  ),
  'CompletedInstallations?': type(type(InstallationInfoSchema).array())
    .or('null')
    .describe('Gets or sets the completed installations.'),
  'EncoderLocation?': FFmpegLocationSchema,
  'HasPendingRestart?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance has pending restart.',
  ),
  'HasUpdateAvailable?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance has update available.',
  ),
  'Id?': type('string | null').describe('Gets or sets the id.'),
  'InternalMetadataPath?': type('string | null').describe(
    'Gets or sets the internal metadata path.',
  ),
  'IsShuttingDown?': 'boolean',
  'ItemsByNamePath?': type('string | null').describe('Gets or sets the items by name path.'),
  'LocalAddress?': type('string | null').describe('Gets or sets the local address.'),
  'LogPath?': type('string | null').describe('Gets or sets the log path.'),
  'OperatingSystem?': type('string | null').describe('Gets or sets the operating system.'),
  'OperatingSystemDisplayName?': type('string | null').describe(
    'Gets or sets the display name of the operating system.',
  ),
  'PackageName?': type('string | null').describe('Get or sets the package name.'),
  'ProductName?': type('string | null').describe(
    'Gets or sets the product name. This is the AssemblyProduct name.',
  ),
  'ProgramDataPath?': type('string | null').describe('Gets or sets the program data path.'),
  'ServerName?': type('string | null').describe('Gets or sets the name of the server.'),
  'StartupWizardCompleted?': type('boolean | null').describe(
    'Gets or sets a value indicating whether the startup wizard is completed.',
  ),
  'SupportsLibraryMonitor?': type('boolean').describe(
    'Gets or sets a value indicating whether [supports library monitor].',
  ),
  'SystemArchitecture?': ArchitectureSchema,
  'TranscodingTempPath?': type('string | null').describe('Gets or sets the transcode path.'),
  'Version?': type('string | null').describe('Gets or sets the server version.'),
  'WebPath?': type('string | null').describe('Gets or sets the web UI resources path.'),
  'WebSocketPortNumber?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the web socket port number.'),
  '+': 'reject',
})
  .describe('Class SystemInfo.')
  .configure({ ref: 'SystemInfo' })

export type SystemInfo = typeof SystemInfoSchema.infer

export const TaskCompletionStatusSchema = type("'Completed' | 'Failed' | 'Cancelled' | 'Aborted'")
  .describe('Enum TaskCompletionStatus.')
  .configure({ ref: 'TaskCompletionStatus' })

export type TaskCompletionStatus = typeof TaskCompletionStatusSchema.infer

export const TaskResultSchema = type({
  'EndTimeUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the end time UTC.'),
  'ErrorMessage?': type('string | null').describe('Gets or sets the error message.'),
  'Id?': type('string | null').describe('Gets or sets the id.'),
  'Key?': type('string | null').describe('Gets or sets the key.'),
  'LongErrorMessage?': type('string | null').describe('Gets or sets the long error message.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'StartTimeUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the start time UTC.'),
  'Status?': TaskCompletionStatusSchema,
  '+': 'reject',
})
  .describe('Class TaskExecutionInfo.')
  .configure({ ref: 'TaskResult' })

export type TaskResult = typeof TaskResultSchema.infer

export const TaskStateSchema = type("'Idle' | 'Cancelling' | 'Running'")
  .describe('Enum TaskState.')
  .configure({ ref: 'TaskState' })

export type TaskState = typeof TaskStateSchema.infer

export const TaskTriggerInfoSchema = type({
  'DayOfWeek?': DayOfWeekSchema,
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
  'Type?': type('string | null').describe('Gets or sets the type.'),
  '+': 'reject',
})
  .describe('Class TaskTriggerInfo.')
  .configure({ ref: 'TaskTriggerInfo' })

export type TaskTriggerInfo = typeof TaskTriggerInfoSchema.infer

export const TaskInfoSchema = type({
  'Category?': type('string | null').describe('Gets or sets the category.'),
  'CurrentProgressPercentage?': type('number | null').describe('Gets or sets the progress.'),
  'Description?': type('string | null').describe('Gets or sets the description.'),
  'Id?': type('string | null').describe('Gets or sets the id.'),
  'IsHidden?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is hidden.',
  ),
  'Key?': type('string | null').describe('Gets or sets the key.'),
  'LastExecutionResult?': TaskResultSchema,
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'State?': TaskStateSchema,
  'Triggers?': type(type(TaskTriggerInfoSchema).array())
    .or('null')
    .describe('Gets or sets the triggers.'),
  '+': 'reject',
})
  .describe('Class TaskInfo.')
  .configure({ ref: 'TaskInfo' })

export type TaskInfo = typeof TaskInfoSchema.infer

export const TimerEventInfoSchema = type({
  'Id?': 'string | null',
  'ProgramId?': 'string.uuid | null',
  '+': 'reject',
}).configure({ ref: 'TimerEventInfo' })

export type TimerEventInfo = typeof TimerEventInfoSchema.infer

export const TimerInfoDtoSchema = type({
  'ChannelId?': type('string.uuid').describe('ChannelId of the recording.'),
  'ChannelName?': type('string | null').describe('ChannelName of the recording.'),
  'ChannelPrimaryImageTag?': 'string | null',
  'EndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end date of the recording, in UTC.'),
  'ExternalChannelId?': type('string | null').describe(
    'Gets or sets the external channel identifier.',
  ),
  'ExternalId?': type('string | null').describe('Gets or sets the external identifier.'),
  'ExternalProgramId?': type('string | null').describe(
    'Gets or sets the external program identifier.',
  ),
  'ExternalSeriesTimerId?': type('string | null').describe(
    'Gets or sets the external series timer identifier.',
  ),
  'Id?': type('string | null').describe('Id of the recording.'),
  'IsPostPaddingRequired?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is post padding required.',
  ),
  'IsPrePaddingRequired?': type('boolean').describe(
    'Gets or sets a value indicating whether this instance is pre padding required.',
  ),
  'KeepUntil?': KeepUntilSchema,
  'Name?': type('string | null').describe('Name of the recording.'),
  'Overview?': type('string | null').describe('Description of the recording.'),
  'ParentBackdropImageTags?': type('string[] | null').describe(
    'Gets or sets the parent backdrop image tags.',
  ),
  'ParentBackdropItemId?': type('string | null').describe(
    'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
  ),
  'PostPaddingSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the post padding seconds.'),
  'PrePaddingSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Gets or sets the pre padding seconds.'),
  'Priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the priority.',
  ),
  'ProgramId?': type('string | null').describe('Gets or sets the program identifier.'),
  'ProgramInfo?': BaseItemDtoSchema,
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
  'SeriesTimerId?': type('string | null').describe('Gets or sets the series timer identifier.'),
  'ServerId?': type('string | null').describe('Gets or sets the server identifier.'),
  'ServiceName?': type('string | null').describe('Gets or sets the name of the service.'),
  'StartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date of the recording, in UTC.'),
  'Status?': RecordingStatusSchema,
  'Type?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TimerInfoDto' })

export type TimerInfoDto = typeof TimerInfoDtoSchema.infer

export const TimerInfoDtoQueryResultSchema = type({
  'Items?': type(type(TimerInfoDtoSchema).array()).or('null').describe('Gets or sets the items.'),
  'StartIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first record in Items.',
  ),
  'TotalRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of records available.'),
  '+': 'reject',
}).configure({ ref: 'TimerInfoDtoQueryResult' })

export type TimerInfoDtoQueryResult = typeof TimerInfoDtoQueryResultSchema.infer

export const TrailerInfoSchema = type({
  'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'IsAutomated?': 'boolean',
  'MetadataCountryCode?': type('string | null').describe('Gets or sets the metadata country code.'),
  'MetadataLanguage?': type('string | null').describe('Gets or sets the metadata language.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
  'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'PremiereDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'ProviderIds?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Gets or sets the provider ids.'),
  'Year?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Gets or sets the year.',
  ),
  '+': 'reject',
}).configure({ ref: 'TrailerInfo' })

export type TrailerInfo = typeof TrailerInfoSchema.infer

export const TrailerInfoRemoteSearchQuerySchema = type({
  'IncludeDisabledProviders?': type('boolean').describe(
    'Gets or sets a value indicating whether disabled providers should be included.',
  ),
  'ItemId?': 'string.uuid',
  'SearchInfo?': TrailerInfoSchema,
  'SearchProviderName?': type('string | null').describe(
    'Will only search within the given provider when set.',
  ),
  '+': 'reject',
}).configure({ ref: 'TrailerInfoRemoteSearchQuery' })

export type TrailerInfoRemoteSearchQuery = typeof TrailerInfoRemoteSearchQuerySchema.infer

export const TunerHostInfoSchema = type({
  'AllowHWTranscoding?': 'boolean',
  'DeviceId?': 'string | null',
  'EnableStreamLooping?': 'boolean',
  'FriendlyName?': 'string | null',
  'Id?': 'string | null',
  'ImportFavoritesOnly?': 'boolean',
  'Source?': 'string | null',
  'TunerCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Type?': 'string | null',
  'Url?': 'string | null',
  'UserAgent?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TunerHostInfo' })

export type TunerHostInfo = typeof TunerHostInfoSchema.infer

export const UpdateLibraryOptionsDtoSchema = type({
  'Id?': type('string.uuid').describe('Gets or sets the library item id.'),
  'LibraryOptions?': LibraryOptionsSchema,
  '+': 'reject',
})
  .describe('Update library options dto.')
  .configure({ ref: 'UpdateLibraryOptionsDto' })

export type UpdateLibraryOptionsDto = typeof UpdateLibraryOptionsDtoSchema.infer

export const UpdateUserEasyPasswordSchema = type({
  'NewPassword?': type('string | null').describe('Gets or sets the new sha1-hashed password.'),
  'NewPw?': type('string | null').describe('Gets or sets the new password.'),
  'ResetPassword?': type('boolean').describe(
    'Gets or sets a value indicating whether to reset the password.',
  ),
  '+': 'reject',
})
  .describe('The update user easy password request body.')
  .configure({ ref: 'UpdateUserEasyPassword' })

export type UpdateUserEasyPassword = typeof UpdateUserEasyPasswordSchema.infer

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
  Data: type('string').describe('Gets or sets the subtitle data.'),
  Format: type('string').describe('Gets or sets the subtitle format.'),
  IsForced: type('boolean').describe(
    'Gets or sets a value indicating whether the subtitle is forced.',
  ),
  Language: type('string').describe('Gets or sets the subtitle language.'),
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
  'IsFile?': type('boolean | null').describe('Gets or sets is path file.'),
  'Path?': type('string | null').describe('Gets or sets the path.'),
  'ValidateWritable?': type('boolean').describe(
    'Gets or sets a value indicating whether validate if path is writable.',
  ),
  '+': 'reject',
})
  .describe('Validate path object.')
  .configure({ ref: 'ValidatePathDto' })

export type ValidatePathDto = typeof ValidatePathDtoSchema.infer

export const VirtualFolderInfoSchema = type({
  'CollectionType?': type('string | null').describe('Gets or sets the type of the collection.'),
  'ItemId?': type('string | null').describe('Gets or sets the item identifier.'),
  'LibraryOptions?': LibraryOptionsSchema,
  'Locations?': type('string[] | null').describe('Gets or sets the locations.'),
  'Name?': type('string | null').describe('Gets or sets the name.'),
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

export const WakeOnLanInfoSchema = type({
  'MacAddress?': type('string | null').describe('Gets the MAC address of the device.'),
  'Port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the wake-on-LAN port.',
  ),
  '+': 'reject',
})
  .describe('Provides the MAC address and port for wake-on-LAN functionality.')
  .configure({ ref: 'WakeOnLanInfo' })

export type WakeOnLanInfo = typeof WakeOnLanInfoSchema.infer

export const CustomAuthenticationSecurityScheme = {
  description: 'API key header parameter',
  in: 'header',
  name: 'X-Emby-Authorization',
  type: 'apiKey',
}
