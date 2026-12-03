import { defineHandler } from 'hono/factory'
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

export type DynamicDayOfWeek = z.infer<typeof DynamicDayOfWeekSchema>

export const AccessScheduleSchema = z
  .strictObject({
    DayOfWeek: DynamicDayOfWeekSchema,
    EndHour: z.number().meta({ description: 'Gets or sets the end hour.' }),
    Id: z.int32().meta({ description: 'Gets or sets the id of this instance.', readOnly: true }),
    StartHour: z.number().meta({ description: 'Gets or sets the start hour.' }),
    UserId: z
      .uuid()
      .meta({ description: 'Gets or sets the id of the associated user.', readOnly: true }),
  })
  .meta({ description: "An entity representing a user's access schedule." })

export type AccessSchedule = z.infer<typeof AccessScheduleSchema>

export const LogLevelSchema = z.enum([
  'Trace',
  'Debug',
  'Information',
  'Warning',
  'Error',
  'Critical',
  'None',
])

export type LogLevel = z.infer<typeof LogLevelSchema>

export const ActivityLogEntrySchema = z.strictObject({
  Date: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Gets or sets the date.' })
    .exactOptional(),
  Id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Gets or sets the identifier.' })
    .exactOptional(),
  ItemId: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the item identifier.' })
    .exactOptional(),
  Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
  Overview: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the overview.' })
    .exactOptional(),
  Severity: LogLevelSchema.exactOptional(),
  ShortOverview: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the short overview.' })
    .exactOptional(),
  Type: z.string().nullable().meta({ description: 'Gets or sets the type.' }).exactOptional(),
  UserId: z.uuid().meta({ description: 'Gets or sets the user identifier.' }).exactOptional(),
  UserPrimaryImageTag: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the user primary image tag.', deprecated: true })
    .exactOptional(),
})

export type ActivityLogEntry = z.infer<typeof ActivityLogEntrySchema>

export const ActivityLogEntryQueryResultSchema = z.strictObject({
  Items: z
    .array(ActivityLogEntrySchema)
    .nullable()
    .meta({ description: 'Gets or sets the items.' })
    .exactOptional(),
  StartIndex: z
    .int32()
    .meta({ description: 'The index of the first record in Items.' })
    .exactOptional(),
  TotalRecordCount: z
    .int32()
    .meta({ description: 'The total number of records available.' })
    .exactOptional(),
})

export type ActivityLogEntryQueryResult = z.infer<typeof ActivityLogEntryQueryResultSchema>

export const MediaPathInfoSchema = z.strictObject({
  NetworkPath: z.string().nullable().exactOptional(),
  Path: z.string().nullable().exactOptional(),
})

export type MediaPathInfo = z.infer<typeof MediaPathInfoSchema>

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

export type ImageType = z.infer<typeof ImageTypeSchema>

export const ImageOptionSchema = z.strictObject({
  Limit: z.int32().meta({ description: 'Gets or sets the limit.' }).exactOptional(),
  MinWidth: z.int32().meta({ description: 'Gets or sets the minimum width.' }).exactOptional(),
  Type: ImageTypeSchema.exactOptional(),
})

export type ImageOption = z.infer<typeof ImageOptionSchema>

export const TypeOptionsSchema = z.strictObject({
  ImageFetcherOrder: z.array(z.string()).nullable().exactOptional(),
  ImageFetchers: z.array(z.string()).nullable().exactOptional(),
  ImageOptions: z.array(ImageOptionSchema).nullable().exactOptional(),
  MetadataFetcherOrder: z.array(z.string()).nullable().exactOptional(),
  MetadataFetchers: z.array(z.string()).nullable().exactOptional(),
  Type: z.string().nullable().exactOptional(),
})

export type TypeOptions = z.infer<typeof TypeOptionsSchema>

export const LibraryOptionsSchema = z.strictObject({
  AutomaticRefreshIntervalDays: z.int32().exactOptional(),
  DisabledLocalMetadataReaders: z.array(z.string()).nullable().exactOptional(),
  DisabledSubtitleFetchers: z.array(z.string()).nullable().exactOptional(),
  EnableAutomaticSeriesGrouping: z.boolean().exactOptional(),
  EnableChapterImageExtraction: z.boolean().exactOptional(),
  EnableEmbeddedEpisodeInfos: z.boolean().exactOptional(),
  EnableEmbeddedTitles: z.boolean().exactOptional(),
  EnableInternetProviders: z.boolean().exactOptional(),
  EnablePhotos: z.boolean().exactOptional(),
  EnableRealtimeMonitor: z.boolean().exactOptional(),
  ExtractChapterImagesDuringLibraryScan: z.boolean().exactOptional(),
  LocalMetadataReaderOrder: z.array(z.string()).nullable().exactOptional(),
  MetadataCountryCode: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata country code.' })
    .exactOptional(),
  MetadataSavers: z.array(z.string()).nullable().exactOptional(),
  PathInfos: z.array(MediaPathInfoSchema).nullable().exactOptional(),
  PreferredMetadataLanguage: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the preferred metadata language.' })
    .exactOptional(),
  RequirePerfectSubtitleMatch: z.boolean().exactOptional(),
  SaveLocalMetadata: z.boolean().exactOptional(),
  SaveSubtitlesWithMedia: z.boolean().exactOptional(),
  SeasonZeroDisplayName: z.string().nullable().exactOptional(),
  SkipSubtitlesIfAudioTrackMatches: z.boolean().exactOptional(),
  SkipSubtitlesIfEmbeddedSubtitlesPresent: z.boolean().exactOptional(),
  SubtitleDownloadLanguages: z.array(z.string()).nullable().exactOptional(),
  SubtitleFetcherOrder: z.array(z.string()).nullable().exactOptional(),
  TypeOptions: z.array(TypeOptionsSchema).nullable().exactOptional(),
})

export type LibraryOptions = z.infer<typeof LibraryOptionsSchema>

export const AddVirtualFolderDtoSchema = z
  .strictObject({ LibraryOptions: LibraryOptionsSchema.exactOptional() })
  .meta({ description: 'Add virtual folder dto.' })

export type AddVirtualFolderDto = z.infer<typeof AddVirtualFolderDtoSchema>

export const SongInfoSchema = z.strictObject({
  Album: z.string().nullable().exactOptional(),
  AlbumArtists: z.array(z.string()).nullable().exactOptional(),
  Artists: z.array(z.string()).nullable().exactOptional(),
  IndexNumber: z.int32().nullable().exactOptional(),
  IsAutomated: z.boolean().exactOptional(),
  MetadataCountryCode: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata country code.' })
    .exactOptional(),
  MetadataLanguage: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata language.' })
    .exactOptional(),
  Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
  ParentIndexNumber: z.int32().nullable().exactOptional(),
  Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
  PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  ProviderIds: z
    .record(z.string(), z.string())
    .nullable()
    .meta({ description: 'Gets or sets the provider ids.' })
    .exactOptional(),
  Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
})

export type SongInfo = z.infer<typeof SongInfoSchema>

export const AlbumInfoSchema = z.strictObject({
  AlbumArtists: z
    .array(z.string())
    .nullable()
    .meta({ description: 'Gets or sets the album artist.' })
    .exactOptional(),
  ArtistProviderIds: z
    .record(z.string(), z.string())
    .nullable()
    .meta({ description: 'Gets or sets the artist provider ids.' })
    .exactOptional(),
  IndexNumber: z.int32().nullable().exactOptional(),
  IsAutomated: z.boolean().exactOptional(),
  MetadataCountryCode: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata country code.' })
    .exactOptional(),
  MetadataLanguage: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata language.' })
    .exactOptional(),
  Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
  ParentIndexNumber: z.int32().nullable().exactOptional(),
  Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
  PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  ProviderIds: z
    .record(z.string(), z.string())
    .nullable()
    .meta({ description: 'Gets or sets the provider ids.' })
    .exactOptional(),
  SongInfos: z.array(SongInfoSchema).nullable().exactOptional(),
  Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
})

export type AlbumInfo = z.infer<typeof AlbumInfoSchema>

export const AlbumInfoRemoteSearchQuerySchema = z.strictObject({
  IncludeDisabledProviders: z
    .boolean()
    .meta({
      description: 'Gets or sets a value indicating whether disabled providers should be included.',
    })
    .exactOptional(),
  ItemId: z.uuid().exactOptional(),
  SearchInfo: AlbumInfoSchema.exactOptional(),
  SearchProviderName: z
    .string()
    .nullable()
    .meta({ description: 'Will only search within the given provider when set.' })
    .exactOptional(),
})

export type AlbumInfoRemoteSearchQuery = z.infer<typeof AlbumInfoRemoteSearchQuerySchema>

export const DayOfWeekSchema = z.enum([
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
])

export type DayOfWeek = z.infer<typeof DayOfWeekSchema>

export const NameGuidPairSchema = z.strictObject({
  Id: z.uuid().exactOptional(),
  Name: z.string().nullable().exactOptional(),
})

export type NameGuidPair = z.infer<typeof NameGuidPairSchema>

export const ProgramAudioSchema = z.enum([
  'Mono',
  'Stereo',
  'Dolby',
  'DolbyDigital',
  'Thx',
  'Atmos',
])

export type ProgramAudio = z.infer<typeof ProgramAudioSchema>

export const ChannelTypeSchema = z.enum(['TV', 'Radio']).meta({ description: 'Enum ChannelType.' })

export type ChannelType = z.infer<typeof ChannelTypeSchema>

export const ChapterInfoSchema = z
  .strictObject({
    ImageDateModified: z.iso.datetime({ offset: true }).exactOptional(),
    ImagePath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the image path.' })
      .exactOptional(),
    ImageTag: z.string().nullable().exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    StartPositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the start position ticks.' })
      .exactOptional(),
  })
  .meta({ description: 'Class ChapterInfo.' })

export type ChapterInfo = z.infer<typeof ChapterInfoSchema>

export const ExternalUrlSchema = z.strictObject({
  Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
  Url: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the type of the item.' })
    .exactOptional(),
})

export type ExternalUrl = z.infer<typeof ExternalUrlSchema>

export const ImageOrientationSchema = z.enum([
  'TopLeft',
  'TopRight',
  'BottomRight',
  'BottomLeft',
  'LeftTop',
  'RightTop',
  'RightBottom',
  'LeftBottom',
])

export type ImageOrientation = z.infer<typeof ImageOrientationSchema>

export const IsoTypeSchema = z.enum(['Dvd', 'BluRay']).meta({ description: 'Enum IsoType.' })

export type IsoType = z.infer<typeof IsoTypeSchema>

export const LocationTypeSchema = z
  .enum(['FileSystem', 'Remote', 'Virtual', 'Offline'])
  .meta({ description: 'Enum LocationType.' })

export type LocationType = z.infer<typeof LocationTypeSchema>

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

export type MetadataField = z.infer<typeof MetadataFieldSchema>

export const MediaProtocolSchema = z.enum(['File', 'Http', 'Rtmp', 'Rtsp', 'Udp', 'Rtp', 'Ftp'])

export type MediaProtocol = z.infer<typeof MediaProtocolSchema>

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
    DeliveryUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the delivery URL.' })
      .exactOptional(),
    FileName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the filename.' })
      .exactOptional(),
    Index: z.int32().meta({ description: 'Gets or sets the index.' }).exactOptional(),
    MimeType: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the MIME type.' })
      .exactOptional(),
  })
  .meta({ description: 'Class MediaAttachment.' })

export type MediaAttachment = z.infer<typeof MediaAttachmentSchema>

export const SubtitleDeliveryMethodSchema = z.enum(['Encode', 'Embed', 'External', 'Hls'])

export type SubtitleDeliveryMethod = z.infer<typeof SubtitleDeliveryMethodSchema>

export const MediaStreamTypeSchema = z
  .enum(['Audio', 'Video', 'Subtitle', 'EmbeddedImage'])
  .meta({ description: 'Enum MediaStreamType.' })

export type MediaStreamType = z.infer<typeof MediaStreamTypeSchema>

export const MediaStreamSchema = z
  .strictObject({
    AspectRatio: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the aspect ratio.' })
      .exactOptional(),
    AverageFrameRate: z
      .float32()
      .nullable()
      .meta({ description: 'Gets or sets the average frame rate.' })
      .exactOptional(),
    BitDepth: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the bit depth.' })
      .exactOptional(),
    BitRate: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the bit rate.' })
      .exactOptional(),
    ChannelLayout: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the channel layout.' })
      .exactOptional(),
    Channels: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the channels.' })
      .exactOptional(),
    Codec: z.string().nullable().meta({ description: 'Gets or sets the codec.' }).exactOptional(),
    CodecTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the codec tag.' })
      .exactOptional(),
    CodecTimeBase: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the codec time base.' })
      .exactOptional(),
    ColorPrimaries: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the color primaries.' })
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
    Comment: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the comment.' })
      .exactOptional(),
    DeliveryMethod: SubtitleDeliveryMethodSchema.exactOptional(),
    DeliveryUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the delivery URL.' })
      .exactOptional(),
    DisplayTitle: z.string().nullable().meta({ readOnly: true }).exactOptional(),
    Height: z.int32().nullable().meta({ description: 'Gets or sets the height.' }).exactOptional(),
    Index: z.int32().meta({ description: 'Gets or sets the index.' }).exactOptional(),
    IsAVC: z.boolean().nullable().exactOptional(),
    IsAnamorphic: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets a value indicating whether this instance is anamorphic.' })
      .exactOptional(),
    IsDefault: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is default.' })
      .exactOptional(),
    IsExternal: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is external.' })
      .exactOptional(),
    IsExternalUrl: z
      .boolean()
      .nullable()
      .meta({
        description: 'Gets or sets a value indicating whether this instance is external URL.',
      })
      .exactOptional(),
    IsForced: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is forced.' })
      .exactOptional(),
    IsInterlaced: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is interlaced.' })
      .exactOptional(),
    IsTextSubtitleStream: z.boolean().meta({ readOnly: true }).exactOptional(),
    Language: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the language.' })
      .exactOptional(),
    Level: z.number().nullable().meta({ description: 'Gets or sets the level.' }).exactOptional(),
    NalLengthSize: z.string().nullable().exactOptional(),
    PacketLength: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the length of the packet.' })
      .exactOptional(),
    Path: z.string().nullable().meta({ description: 'Gets or sets the filename.' }).exactOptional(),
    PixelFormat: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the pixel format.' })
      .exactOptional(),
    Profile: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the profile.' })
      .exactOptional(),
    RealFrameRate: z
      .float32()
      .nullable()
      .meta({ description: 'Gets or sets the real frame rate.' })
      .exactOptional(),
    RefFrames: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the reference frames.' })
      .exactOptional(),
    SampleRate: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the sample rate.' })
      .exactOptional(),
    Score: z.int32().nullable().meta({ description: 'Gets or sets the score.' }).exactOptional(),
    SupportsExternalStream: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [supports external stream].' })
      .exactOptional(),
    TimeBase: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the time base.' })
      .exactOptional(),
    Title: z.string().nullable().meta({ description: 'Gets or sets the title.' }).exactOptional(),
    Type: MediaStreamTypeSchema.exactOptional(),
    VideoRange: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the video range.', readOnly: true })
      .exactOptional(),
    Width: z.int32().nullable().meta({ description: 'Gets or sets the width.' }).exactOptional(),
    localizedDefault: z.string().nullable().exactOptional(),
    localizedForced: z.string().nullable().exactOptional(),
    localizedUndefined: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'Class MediaStream.' })

export type MediaStream = z.infer<typeof MediaStreamSchema>

export const TransportStreamTimestampSchema = z.enum(['None', 'Zero', 'Valid'])

export type TransportStreamTimestamp = z.infer<typeof TransportStreamTimestampSchema>

export const MediaSourceTypeSchema = z.enum(['Default', 'Grouping', 'Placeholder'])

export type MediaSourceType = z.infer<typeof MediaSourceTypeSchema>

export const Video3DFormatSchema = z.enum([
  'HalfSideBySide',
  'FullSideBySide',
  'FullTopAndBottom',
  'HalfTopAndBottom',
  'MVC',
])

export type Video3DFormat = z.infer<typeof Video3DFormatSchema>

export const VideoTypeSchema = z
  .enum(['VideoFile', 'Iso', 'Dvd', 'BluRay'])
  .meta({ description: 'Enum VideoType.' })

export type VideoType = z.infer<typeof VideoTypeSchema>

export const MediaSourceInfoSchema = z.strictObject({
  AnalyzeDurationMs: z.int32().nullable().exactOptional(),
  Bitrate: z.int32().nullable().exactOptional(),
  BufferMs: z.int32().nullable().exactOptional(),
  Container: z.string().nullable().exactOptional(),
  DefaultAudioStreamIndex: z.int32().nullable().exactOptional(),
  DefaultSubtitleStreamIndex: z.int32().nullable().exactOptional(),
  ETag: z.string().nullable().exactOptional(),
  EncoderPath: z.string().nullable().exactOptional(),
  EncoderProtocol: MediaProtocolSchema.exactOptional(),
  Formats: z.array(z.string()).nullable().exactOptional(),
  GenPtsInput: z.boolean().exactOptional(),
  Id: z.string().nullable().exactOptional(),
  IgnoreDts: z.boolean().exactOptional(),
  IgnoreIndex: z.boolean().exactOptional(),
  IsInfiniteStream: z.boolean().exactOptional(),
  IsRemote: z
    .boolean()
    .meta({ description: 'Differentiate internet url vs local network.' })
    .exactOptional(),
  IsoType: IsoTypeSchema.exactOptional(),
  LiveStreamId: z.string().nullable().exactOptional(),
  MediaAttachments: z.array(MediaAttachmentSchema).nullable().exactOptional(),
  MediaStreams: z.array(MediaStreamSchema).nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  OpenToken: z.string().nullable().exactOptional(),
  Path: z.string().nullable().exactOptional(),
  Protocol: MediaProtocolSchema.exactOptional(),
  ReadAtNativeFramerate: z.boolean().exactOptional(),
  RequiredHttpHeaders: z.record(z.string(), z.string()).nullable().exactOptional(),
  RequiresClosing: z.boolean().exactOptional(),
  RequiresLooping: z.boolean().exactOptional(),
  RequiresOpening: z.boolean().exactOptional(),
  RunTimeTicks: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  Size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  SupportsDirectPlay: z.boolean().exactOptional(),
  SupportsDirectStream: z.boolean().exactOptional(),
  SupportsProbing: z.boolean().exactOptional(),
  SupportsTranscoding: z.boolean().exactOptional(),
  Timestamp: TransportStreamTimestampSchema.exactOptional(),
  TranscodingContainer: z.string().nullable().exactOptional(),
  TranscodingSubProtocol: z.string().nullable().exactOptional(),
  TranscodingUrl: z.string().nullable().exactOptional(),
  Type: MediaSourceTypeSchema.exactOptional(),
  Video3DFormat: Video3DFormatSchema.exactOptional(),
  VideoType: VideoTypeSchema.exactOptional(),
})

export type MediaSourceInfo = z.infer<typeof MediaSourceInfoSchema>

export const BaseItemPersonSchema = z
  .strictObject({
    Id: z.string().nullable().meta({ description: 'Gets or sets the identifier.' }).exactOptional(),
    ImageBlurHashes: z
      .object({
        Art: z.record(z.string(), z.string()).exactOptional(),
        Backdrop: z.record(z.string(), z.string()).exactOptional(),
        Banner: z.record(z.string(), z.string()).exactOptional(),
        Box: z.record(z.string(), z.string()).exactOptional(),
        BoxRear: z.record(z.string(), z.string()).exactOptional(),
        Chapter: z.record(z.string(), z.string()).exactOptional(),
        Disc: z.record(z.string(), z.string()).exactOptional(),
        Logo: z.record(z.string(), z.string()).exactOptional(),
        Menu: z.record(z.string(), z.string()).exactOptional(),
        Primary: z.record(z.string(), z.string()).exactOptional(),
        Profile: z.record(z.string(), z.string()).exactOptional(),
        Screenshot: z.record(z.string(), z.string()).exactOptional(),
        Thumb: z.record(z.string(), z.string()).exactOptional(),
      })
      .nullable()
      .meta({ description: 'Gets or sets the primary image blurhash.' })
      .exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    PrimaryImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the primary image tag.' })
      .exactOptional(),
    Role: z.string().nullable().meta({ description: 'Gets or sets the role.' }).exactOptional(),
    Type: z.string().nullable().meta({ description: 'Gets or sets the type.' }).exactOptional(),
  })
  .meta({
    description: 'This is used by the api to get information about a Person within a BaseItem.',
  })

export type BaseItemPerson = z.infer<typeof BaseItemPersonSchema>

export const PlayAccessSchema = z.enum(['Full', 'None'])

export type PlayAccess = z.infer<typeof PlayAccessSchema>

export const MediaUrlSchema = z.strictObject({
  Name: z.string().nullable().exactOptional(),
  Url: z.string().nullable().exactOptional(),
})

export type MediaUrl = z.infer<typeof MediaUrlSchema>

export const UserItemDataDtoSchema = z
  .strictObject({
    IsFavorite: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is favorite.' })
      .exactOptional(),
    ItemId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the item identifier.' })
      .exactOptional(),
    Key: z.string().nullable().meta({ description: 'Gets or sets the key.' }).exactOptional(),
    LastPlayedDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the last played date.' })
      .exactOptional(),
    Likes: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is likes.',
      })
      .exactOptional(),
    PlayCount: z.int32().meta({ description: 'Gets or sets the play count.' }).exactOptional(),
    PlaybackPositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the playback position ticks.' })
      .exactOptional(),
    Played: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Dto.UserItemDataDto is played.',
      })
      .exactOptional(),
    PlayedPercentage: z
      .number()
      .nullable()
      .meta({ description: 'Gets or sets the played percentage.' })
      .exactOptional(),
    Rating: z.number().nullable().meta({ description: 'Gets or sets the rating.' }).exactOptional(),
    UnplayedItemCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the unplayed item count.' })
      .exactOptional(),
  })
  .meta({ description: 'Class UserItemDataDto.' })

export type UserItemDataDto = z.infer<typeof UserItemDataDtoSchema>

type BaseItemDtoType = {
  AirDays?: z.infer<typeof DayOfWeekSchema>[] | null
  AirTime?: string | null
  AirsAfterSeasonNumber?: number | null
  AirsBeforeEpisodeNumber?: number | null
  AirsBeforeSeasonNumber?: number | null
  Album?: string | null
  AlbumArtist?: string | null
  AlbumArtists?: z.infer<typeof NameGuidPairSchema>[] | null
  AlbumCount?: number | null
  AlbumId?: string | null
  AlbumPrimaryImageTag?: string | null
  Altitude?: number | null
  Aperture?: number | null
  ArtistCount?: number | null
  ArtistItems?: z.infer<typeof NameGuidPairSchema>[] | null
  Artists?: string[] | null
  AspectRatio?: string | null
  Audio?: z.infer<typeof ProgramAudioSchema>
  BackdropImageTags?: string[] | null
  CameraMake?: string | null
  CameraModel?: string | null
  CanDelete?: boolean | null
  CanDownload?: boolean | null
  ChannelId?: string | null
  ChannelName?: string | null
  ChannelNumber?: string | null
  ChannelPrimaryImageTag?: string | null
  ChannelType?: z.infer<typeof ChannelTypeSchema>
  Chapters?: z.infer<typeof ChapterInfoSchema>[] | null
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
  ExternalUrls?: z.infer<typeof ExternalUrlSchema>[] | null
  ExtraType?: string | null
  FocalLength?: number | null
  ForcedSortName?: string | null
  GenreItems?: z.infer<typeof NameGuidPairSchema>[] | null
  Genres?: string[] | null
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
  ImageOrientation?: z.infer<typeof ImageOrientationSchema>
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
  IsoType?: z.infer<typeof IsoTypeSchema>
  Latitude?: number | null
  LocalTrailerCount?: number | null
  LocationType?: z.infer<typeof LocationTypeSchema>
  LockData?: boolean | null
  LockedFields?: z.infer<typeof MetadataFieldSchema>[] | null
  Longitude?: number | null
  MediaSourceCount?: number | null
  MediaSources?: z.infer<typeof MediaSourceInfoSchema>[] | null
  MediaStreams?: z.infer<typeof MediaStreamSchema>[] | null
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
  ParentBackdropImageTags?: string[] | null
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
  People?: z.infer<typeof BaseItemPersonSchema>[] | null
  PlayAccess?: z.infer<typeof PlayAccessSchema>
  PlaylistItemId?: string | null
  PreferredMetadataCountryCode?: string | null
  PreferredMetadataLanguage?: string | null
  PremiereDate?: string | null
  PrimaryImageAspectRatio?: number | null
  ProductionLocations?: string[] | null
  ProductionYear?: number | null
  ProgramCount?: number | null
  ProgramId?: string | null
  ProviderIds?: { [key: string]: string } | null
  RecursiveItemCount?: number | null
  RemoteTrailers?: z.infer<typeof MediaUrlSchema>[] | null
  RunTimeTicks?: number | null
  ScreenshotImageTags?: string[] | null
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
  Studios?: z.infer<typeof NameGuidPairSchema>[] | null
  SupportsSync?: boolean | null
  Taglines?: string[] | null
  Tags?: string[] | null
  TimerId?: string | null
  TrailerCount?: number | null
  Type?: string | null
  UserData?: z.infer<typeof UserItemDataDtoSchema>
  Video3DFormat?: z.infer<typeof Video3DFormatSchema>
  VideoType?: z.infer<typeof VideoTypeSchema>
  Width?: number | null
}

export const BaseItemDtoSchema: z.ZodType<BaseItemDtoType> = z
  .strictObject({
    AirDays: z
      .array(DayOfWeekSchema)
      .nullable()
      .meta({ description: 'Gets or sets the air days.' })
      .exactOptional(),
    AirTime: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the air time.' })
      .exactOptional(),
    AirsAfterSeasonNumber: z.int32().nullable().exactOptional(),
    AirsBeforeEpisodeNumber: z.int32().nullable().exactOptional(),
    AirsBeforeSeasonNumber: z.int32().nullable().exactOptional(),
    Album: z.string().nullable().meta({ description: 'Gets or sets the album.' }).exactOptional(),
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
    AlbumCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the album count.' })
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
    Altitude: z.number().nullable().exactOptional(),
    Aperture: z.number().nullable().exactOptional(),
    ArtistCount: z.int32().nullable().exactOptional(),
    ArtistItems: z
      .array(NameGuidPairSchema)
      .nullable()
      .meta({ description: 'Gets or sets the artist items.' })
      .exactOptional(),
    Artists: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the artists.' })
      .exactOptional(),
    AspectRatio: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the aspect ratio.' })
      .exactOptional(),
    Audio: ProgramAudioSchema.exactOptional(),
    BackdropImageTags: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the backdrop image tags.' })
      .exactOptional(),
    CameraMake: z.string().nullable().exactOptional(),
    CameraModel: z.string().nullable().exactOptional(),
    CanDelete: z.boolean().nullable().exactOptional(),
    CanDownload: z.boolean().nullable().exactOptional(),
    ChannelId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the channel identifier.' })
      .exactOptional(),
    ChannelName: z.string().nullable().exactOptional(),
    ChannelNumber: z.string().nullable().exactOptional(),
    ChannelPrimaryImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the channel primary image tag.' })
      .exactOptional(),
    ChannelType: ChannelTypeSchema.exactOptional(),
    Chapters: z
      .array(ChapterInfoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the chapters.' })
      .exactOptional(),
    ChildCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the child count.' })
      .exactOptional(),
    CollectionType: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the type of the collection.' })
      .exactOptional(),
    CommunityRating: z
      .float32()
      .nullable()
      .meta({ description: 'Gets or sets the community rating.' })
      .exactOptional(),
    CompletionPercentage: z
      .number()
      .nullable()
      .meta({ description: 'Gets or sets the completion percentage.' })
      .exactOptional(),
    Container: z.string().nullable().exactOptional(),
    CriticRating: z
      .float32()
      .nullable()
      .meta({ description: 'Gets or sets the critic rating.' })
      .exactOptional(),
    CumulativeRunTimeTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the cumulative run time ticks.' })
      .exactOptional(),
    CurrentProgram: z.lazy(() => BaseItemDtoSchema).exactOptional(),
    CustomRating: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the custom rating.' })
      .exactOptional(),
    DateCreated: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the date created.' })
      .exactOptional(),
    DateLastMediaAdded: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    DisplayOrder: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the display order.' })
      .exactOptional(),
    DisplayPreferencesId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the display preferences id.' })
      .exactOptional(),
    EnableMediaSourceDisplay: z.boolean().nullable().exactOptional(),
    EndDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the end date.' })
      .exactOptional(),
    EpisodeCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the episode count.' })
      .exactOptional(),
    EpisodeTitle: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the episode title.' })
      .exactOptional(),
    Etag: z.string().nullable().meta({ description: 'Gets or sets the etag.' }).exactOptional(),
    ExposureTime: z.number().nullable().exactOptional(),
    ExternalUrls: z
      .array(ExternalUrlSchema)
      .nullable()
      .meta({ description: 'Gets or sets the external urls.' })
      .exactOptional(),
    ExtraType: z.string().nullable().exactOptional(),
    FocalLength: z.number().nullable().exactOptional(),
    ForcedSortName: z.string().nullable().exactOptional(),
    GenreItems: z.array(NameGuidPairSchema).nullable().exactOptional(),
    Genres: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the genres.' })
      .exactOptional(),
    HasSubtitles: z.boolean().nullable().exactOptional(),
    Height: z.int32().nullable().exactOptional(),
    Id: z.uuid().meta({ description: 'Gets or sets the id.' }).exactOptional(),
    ImageBlurHashes: z
      .object({
        Art: z.record(z.string(), z.string()).exactOptional(),
        Backdrop: z.record(z.string(), z.string()).exactOptional(),
        Banner: z.record(z.string(), z.string()).exactOptional(),
        Box: z.record(z.string(), z.string()).exactOptional(),
        BoxRear: z.record(z.string(), z.string()).exactOptional(),
        Chapter: z.record(z.string(), z.string()).exactOptional(),
        Disc: z.record(z.string(), z.string()).exactOptional(),
        Logo: z.record(z.string(), z.string()).exactOptional(),
        Menu: z.record(z.string(), z.string()).exactOptional(),
        Primary: z.record(z.string(), z.string()).exactOptional(),
        Profile: z.record(z.string(), z.string()).exactOptional(),
        Screenshot: z.record(z.string(), z.string()).exactOptional(),
        Thumb: z.record(z.string(), z.string()).exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'Gets or sets the blurhashes for the image tags.\r\nMaps image type to dictionary mapping image tag to blurhash value.',
      })
      .exactOptional(),
    ImageOrientation: ImageOrientationSchema.exactOptional(),
    ImageTags: z
      .record(z.string(), z.string())
      .nullable()
      .meta({ description: 'Gets or sets the image tags.' })
      .exactOptional(),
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
    IsFolder: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is folder.' })
      .exactOptional(),
    IsHD: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is HD.' })
      .exactOptional(),
    IsKids: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is kids.' })
      .exactOptional(),
    IsLive: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is live.' })
      .exactOptional(),
    IsMovie: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is movie.' })
      .exactOptional(),
    IsNews: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is news.' })
      .exactOptional(),
    IsPlaceHolder: z
      .boolean()
      .nullable()
      .meta({
        description: 'Gets or sets a value indicating whether this instance is place holder.',
      })
      .exactOptional(),
    IsPremiere: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is premiere.' })
      .exactOptional(),
    IsRepeat: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is repeat.' })
      .exactOptional(),
    IsSeries: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is series.' })
      .exactOptional(),
    IsSports: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether this instance is sports.' })
      .exactOptional(),
    IsoSpeedRating: z.int32().nullable().exactOptional(),
    IsoType: IsoTypeSchema.exactOptional(),
    Latitude: z.number().nullable().exactOptional(),
    LocalTrailerCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the local trailer count.' })
      .exactOptional(),
    LocationType: LocationTypeSchema.exactOptional(),
    LockData: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether [enable internet providers].' })
      .exactOptional(),
    LockedFields: z
      .array(MetadataFieldSchema)
      .nullable()
      .meta({ description: 'Gets or sets the locked fields.' })
      .exactOptional(),
    Longitude: z.number().nullable().exactOptional(),
    MediaSourceCount: z.int32().nullable().exactOptional(),
    MediaSources: z
      .array(MediaSourceInfoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the media versions.' })
      .exactOptional(),
    MediaStreams: z
      .array(MediaStreamSchema)
      .nullable()
      .meta({ description: 'Gets or sets the media streams.' })
      .exactOptional(),
    MediaType: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the type of the media.' })
      .exactOptional(),
    MovieCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the movie count.' })
      .exactOptional(),
    MusicVideoCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the music video count.' })
      .exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Number: z.string().nullable().meta({ description: 'Gets or sets the number.' }).exactOptional(),
    OfficialRating: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the official rating.' })
      .exactOptional(),
    OriginalTitle: z.string().nullable().exactOptional(),
    Overview: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the overview.' })
      .exactOptional(),
    ParentArtImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the parent art image tag.' })
      .exactOptional(),
    ParentArtItemId: z
      .string()
      .nullable()
      .meta({
        description:
          'If the item does not have a art, this will hold the Id of the Parent that has one.',
      })
      .exactOptional(),
    ParentBackdropImageTags: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the parent backdrop image tags.' })
      .exactOptional(),
    ParentBackdropItemId: z
      .string()
      .nullable()
      .meta({
        description:
          'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
      })
      .exactOptional(),
    ParentId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the parent id.' })
      .exactOptional(),
    ParentIndexNumber: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the parent index number.' })
      .exactOptional(),
    ParentLogoImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the parent logo image tag.' })
      .exactOptional(),
    ParentLogoItemId: z
      .string()
      .nullable()
      .meta({
        description:
          'If the item does not have a logo, this will hold the Id of the Parent that has one.',
      })
      .exactOptional(),
    ParentPrimaryImageItemId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the parent primary image item identifier.' })
      .exactOptional(),
    ParentPrimaryImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the parent primary image tag.' })
      .exactOptional(),
    ParentThumbImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the parent thumb image tag.' })
      .exactOptional(),
    ParentThumbItemId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the parent thumb item id.' })
      .exactOptional(),
    PartCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the part count.' })
      .exactOptional(),
    Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
    People: z
      .array(BaseItemPersonSchema)
      .nullable()
      .meta({ description: 'Gets or sets the people.' })
      .exactOptional(),
    PlayAccess: PlayAccessSchema.exactOptional(),
    PlaylistItemId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the playlist item identifier.' })
      .exactOptional(),
    PreferredMetadataCountryCode: z.string().nullable().exactOptional(),
    PreferredMetadataLanguage: z.string().nullable().exactOptional(),
    PremiereDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the premiere date.' })
      .exactOptional(),
    PrimaryImageAspectRatio: z
      .number()
      .nullable()
      .meta({
        description: 'Gets or sets the primary image aspect ratio, after image enhancements.',
      })
      .exactOptional(),
    ProductionLocations: z.array(z.string()).nullable().exactOptional(),
    ProductionYear: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the production year.' })
      .exactOptional(),
    ProgramCount: z.int32().nullable().exactOptional(),
    ProgramId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the program identifier.' })
      .exactOptional(),
    ProviderIds: z
      .record(z.string(), z.string())
      .nullable()
      .meta({ description: 'Gets or sets the provider ids.' })
      .exactOptional(),
    RecursiveItemCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the recursive item count.' })
      .exactOptional(),
    RemoteTrailers: z
      .array(MediaUrlSchema)
      .nullable()
      .meta({ description: 'Gets or sets the trailer urls.' })
      .exactOptional(),
    RunTimeTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the run time ticks.' })
      .exactOptional(),
    ScreenshotImageTags: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the screenshot image tags.' })
      .exactOptional(),
    SeasonId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the season identifier.' })
      .exactOptional(),
    SeasonName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the season.' })
      .exactOptional(),
    SeriesCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the series count.' })
      .exactOptional(),
    SeriesId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the series id.' })
      .exactOptional(),
    SeriesName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the series.' })
      .exactOptional(),
    SeriesPrimaryImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the series primary image tag.' })
      .exactOptional(),
    SeriesStudio: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the series studio.' })
      .exactOptional(),
    SeriesThumbImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the series thumb image tag.' })
      .exactOptional(),
    SeriesTimerId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the series timer identifier.' })
      .exactOptional(),
    ServerId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the server identifier.' })
      .exactOptional(),
    ShutterSpeed: z.number().nullable().exactOptional(),
    Software: z.string().nullable().exactOptional(),
    SongCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the song count.' })
      .exactOptional(),
    SortName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the sort.' })
      .exactOptional(),
    SourceType: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the type of the source.' })
      .exactOptional(),
    SpecialFeatureCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the special feature count.' })
      .exactOptional(),
    StartDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The start date of the recording, in UTC.' })
      .exactOptional(),
    Status: z.string().nullable().meta({ description: 'Gets or sets the status.' }).exactOptional(),
    Studios: z
      .array(NameGuidPairSchema)
      .nullable()
      .meta({ description: 'Gets or sets the studios.' })
      .exactOptional(),
    SupportsSync: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether [supports synchronize].' })
      .exactOptional(),
    Taglines: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the taglines.' })
      .exactOptional(),
    Tags: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the tags.' })
      .exactOptional(),
    TimerId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the timer identifier.' })
      .exactOptional(),
    TrailerCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the trailer count.' })
      .exactOptional(),
    Type: z.string().nullable().meta({ description: 'Gets or sets the type.' }).exactOptional(),
    UserData: UserItemDataDtoSchema.exactOptional(),
    Video3DFormat: Video3DFormatSchema.exactOptional(),
    VideoType: VideoTypeSchema.exactOptional(),
    Width: z.int32().nullable().exactOptional(),
  })
  .meta({
    description:
      'This is strictly used as a data transfer object from the api layer.\r\nThis holds information about a BaseItem in a format that is convenient for the client.',
  })

export type BaseItemDto = z.infer<typeof BaseItemDtoSchema>

export const ThemeMediaResultSchema = z
  .strictObject({
    Items: z
      .array(BaseItemDtoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the items.' })
      .exactOptional(),
    OwnerId: z.uuid().meta({ description: 'Gets or sets the owner id.' }).exactOptional(),
    StartIndex: z
      .int32()
      .meta({ description: 'The index of the first record in Items.' })
      .exactOptional(),
    TotalRecordCount: z
      .int32()
      .meta({ description: 'The total number of records available.' })
      .exactOptional(),
  })
  .meta({ description: 'Class ThemeMediaResult.' })

export type ThemeMediaResult = z.infer<typeof ThemeMediaResultSchema>

export const AllThemeMediaResultSchema = z.strictObject({
  SoundtrackSongsResult: ThemeMediaResultSchema.exactOptional(),
  ThemeSongsResult: ThemeMediaResultSchema.exactOptional(),
  ThemeVideosResult: ThemeMediaResultSchema.exactOptional(),
})

export type AllThemeMediaResult = z.infer<typeof AllThemeMediaResultSchema>

export const ArchitectureSchema = z.enum(['X86', 'X64', 'Arm', 'Arm64', 'Wasm'])

export type Architecture = z.infer<typeof ArchitectureSchema>

export const ArtistInfoSchema = z.strictObject({
  IndexNumber: z.int32().nullable().exactOptional(),
  IsAutomated: z.boolean().exactOptional(),
  MetadataCountryCode: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata country code.' })
    .exactOptional(),
  MetadataLanguage: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata language.' })
    .exactOptional(),
  Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
  ParentIndexNumber: z.int32().nullable().exactOptional(),
  Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
  PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  ProviderIds: z
    .record(z.string(), z.string())
    .nullable()
    .meta({ description: 'Gets or sets the provider ids.' })
    .exactOptional(),
  SongInfos: z.array(SongInfoSchema).nullable().exactOptional(),
  Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
})

export type ArtistInfo = z.infer<typeof ArtistInfoSchema>

export const ArtistInfoRemoteSearchQuerySchema = z.strictObject({
  IncludeDisabledProviders: z
    .boolean()
    .meta({
      description: 'Gets or sets a value indicating whether disabled providers should be included.',
    })
    .exactOptional(),
  ItemId: z.uuid().exactOptional(),
  SearchInfo: ArtistInfoSchema.exactOptional(),
  SearchProviderName: z
    .string()
    .nullable()
    .meta({ description: 'Will only search within the given provider when set.' })
    .exactOptional(),
})

export type ArtistInfoRemoteSearchQuery = z.infer<typeof ArtistInfoRemoteSearchQuerySchema>

export const AuthenticateUserByNameSchema = z
  .strictObject({
    Password: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the sha1-hashed password.' })
      .exactOptional(),
    Pw: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the plain text password.' })
      .exactOptional(),
    Username: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the username.' })
      .exactOptional(),
  })
  .meta({ description: 'The authenticate user by name request body.' })

export type AuthenticateUserByName = z.infer<typeof AuthenticateUserByNameSchema>

export const AuthenticationInfoSchema = z.strictObject({
  AccessToken: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the access token.' })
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
  DateCreated: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Gets or sets the date created.' })
    .exactOptional(),
  DateLastActivity: z.iso.datetime({ offset: true }).exactOptional(),
  DateRevoked: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Gets or sets the date revoked.' })
    .exactOptional(),
  DeviceId: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the device identifier.' })
    .exactOptional(),
  DeviceName: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the name of the device.' })
    .exactOptional(),
  Id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Gets or sets the identifier.' })
    .exactOptional(),
  IsActive: z
    .boolean()
    .meta({ description: 'Gets or sets a value indicating whether this instance is active.' })
    .exactOptional(),
  UserId: z.uuid().meta({ description: 'Gets or sets the user identifier.' }).exactOptional(),
  UserName: z.string().nullable().exactOptional(),
})

export type AuthenticationInfo = z.infer<typeof AuthenticationInfoSchema>

export const AuthenticationInfoQueryResultSchema = z.strictObject({
  Items: z
    .array(AuthenticationInfoSchema)
    .nullable()
    .meta({ description: 'Gets or sets the items.' })
    .exactOptional(),
  StartIndex: z
    .int32()
    .meta({ description: 'The index of the first record in Items.' })
    .exactOptional(),
  TotalRecordCount: z
    .int32()
    .meta({ description: 'The total number of records available.' })
    .exactOptional(),
})

export type AuthenticationInfoQueryResult = z.infer<typeof AuthenticationInfoQueryResultSchema>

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

export type SessionUserInfo = z.infer<typeof SessionUserInfoSchema>

export const ProfileConditionTypeSchema = z.enum([
  'Equals',
  'NotEquals',
  'LessThanEqual',
  'GreaterThanEqual',
  'EqualsAny',
])

export type ProfileConditionType = z.infer<typeof ProfileConditionTypeSchema>

export const ProfileConditionValueSchema = z.enum([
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
])

export type ProfileConditionValue = z.infer<typeof ProfileConditionValueSchema>

export const ProfileConditionSchema = z.strictObject({
  Condition: ProfileConditionTypeSchema.exactOptional(),
  IsRequired: z.boolean().exactOptional(),
  Property: ProfileConditionValueSchema.exactOptional(),
  Value: z.string().nullable().exactOptional(),
})

export type ProfileCondition = z.infer<typeof ProfileConditionSchema>

export const CodecTypeSchema = z.enum(['Video', 'VideoAudio', 'Audio'])

export type CodecType = z.infer<typeof CodecTypeSchema>

export const CodecProfileSchema = z.strictObject({
  ApplyConditions: z.array(ProfileConditionSchema).nullable().exactOptional(),
  Codec: z.string().nullable().exactOptional(),
  Conditions: z.array(ProfileConditionSchema).nullable().exactOptional(),
  Container: z.string().nullable().exactOptional(),
  Type: CodecTypeSchema.exactOptional(),
})

export type CodecProfile = z.infer<typeof CodecProfileSchema>

export const DlnaProfileTypeSchema = z.enum(['Audio', 'Video', 'Photo'])

export type DlnaProfileType = z.infer<typeof DlnaProfileTypeSchema>

export const ContainerProfileSchema = z.strictObject({
  Conditions: z.array(ProfileConditionSchema).nullable().exactOptional(),
  Container: z.string().nullable().exactOptional(),
  Type: DlnaProfileTypeSchema.exactOptional(),
})

export type ContainerProfile = z.infer<typeof ContainerProfileSchema>

export const DirectPlayProfileSchema = z.strictObject({
  AudioCodec: z.string().nullable().exactOptional(),
  Container: z.string().nullable().exactOptional(),
  Type: DlnaProfileTypeSchema.exactOptional(),
  VideoCodec: z.string().nullable().exactOptional(),
})

export type DirectPlayProfile = z.infer<typeof DirectPlayProfileSchema>

export const HeaderMatchTypeSchema = z.enum(['Equals', 'Regex', 'Substring'])

export type HeaderMatchType = z.infer<typeof HeaderMatchTypeSchema>

export const HttpHeaderInfoSchema = z.strictObject({
  Match: HeaderMatchTypeSchema.exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Value: z.string().nullable().exactOptional(),
})

export type HttpHeaderInfo = z.infer<typeof HttpHeaderInfoSchema>

export const DeviceIdentificationSchema = z.strictObject({
  FriendlyName: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the name of the friendly.' })
    .exactOptional(),
  Headers: z
    .array(HttpHeaderInfoSchema)
    .nullable()
    .meta({ description: 'Gets or sets the headers.' })
    .exactOptional(),
  Manufacturer: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the manufacturer.' })
    .exactOptional(),
  ManufacturerUrl: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the manufacturer URL.' })
    .exactOptional(),
  ModelDescription: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the model description.' })
    .exactOptional(),
  ModelName: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the name of the model.' })
    .exactOptional(),
  ModelNumber: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the model number.' })
    .exactOptional(),
  ModelUrl: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the model URL.' })
    .exactOptional(),
  SerialNumber: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the serial number.' })
    .exactOptional(),
})

export type DeviceIdentification = z.infer<typeof DeviceIdentificationSchema>

export const ResponseProfileSchema = z.strictObject({
  AudioCodec: z.string().nullable().exactOptional(),
  Conditions: z.array(ProfileConditionSchema).nullable().exactOptional(),
  Container: z.string().nullable().exactOptional(),
  MimeType: z.string().nullable().exactOptional(),
  OrgPn: z.string().nullable().exactOptional(),
  Type: DlnaProfileTypeSchema.exactOptional(),
  VideoCodec: z.string().nullable().exactOptional(),
})

export type ResponseProfile = z.infer<typeof ResponseProfileSchema>

export const SubtitleProfileSchema = z.strictObject({
  Container: z.string().nullable().exactOptional(),
  DidlMode: z.string().nullable().exactOptional(),
  Format: z.string().nullable().exactOptional(),
  Language: z.string().nullable().exactOptional(),
  Method: SubtitleDeliveryMethodSchema.exactOptional(),
})

export type SubtitleProfile = z.infer<typeof SubtitleProfileSchema>

export const EncodingContextSchema = z.enum(['Streaming', 'Static'])

export type EncodingContext = z.infer<typeof EncodingContextSchema>

export const TranscodeSeekInfoSchema = z.enum(['Auto', 'Bytes'])

export type TranscodeSeekInfo = z.infer<typeof TranscodeSeekInfoSchema>

export const TranscodingProfileSchema = z.strictObject({
  AudioCodec: z.string().nullable().exactOptional(),
  BreakOnNonKeyFrames: z.boolean().exactOptional(),
  Container: z.string().nullable().exactOptional(),
  Context: EncodingContextSchema.exactOptional(),
  CopyTimestamps: z.boolean().exactOptional(),
  EnableMpegtsM2TsMode: z.boolean().exactOptional(),
  EnableSubtitlesInManifest: z.boolean().exactOptional(),
  EstimateContentLength: z.boolean().exactOptional(),
  MaxAudioChannels: z.string().nullable().exactOptional(),
  MinSegments: z.int32().exactOptional(),
  Protocol: z.string().nullable().exactOptional(),
  SegmentLength: z.int32().exactOptional(),
  TranscodeSeekInfo: TranscodeSeekInfoSchema.exactOptional(),
  Type: DlnaProfileTypeSchema.exactOptional(),
  VideoCodec: z.string().nullable().exactOptional(),
})

export type TranscodingProfile = z.infer<typeof TranscodingProfileSchema>

export const XmlAttributeSchema = z
  .strictObject({
    Name: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the attribute.' })
      .exactOptional(),
    Value: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the value of the attribute.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines the MediaBrowser.Model.Dlna.XmlAttribute.' })

export type XmlAttribute = z.infer<typeof XmlAttributeSchema>

export const DeviceProfileSchema = z
  .strictObject({
    AlbumArtPn: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the AlbumArtPn.' })
      .exactOptional(),
    CodecProfiles: z
      .array(CodecProfileSchema)
      .nullable()
      .meta({ description: 'Gets or sets the CodecProfiles.' })
      .exactOptional(),
    ContainerProfiles: z
      .array(ContainerProfileSchema)
      .nullable()
      .meta({ description: 'Gets or sets the ContainerProfiles.' })
      .exactOptional(),
    DirectPlayProfiles: z
      .array(DirectPlayProfileSchema)
      .nullable()
      .meta({ description: 'Gets or sets the direct play profiles.' })
      .exactOptional(),
    EnableAlbumArtInDidl: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether EnableAlbumArtInDidl.' })
      .exactOptional(),
    EnableMSMediaReceiverRegistrar: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether EnableMSMediaReceiverRegistrar.',
      })
      .exactOptional(),
    EnableSingleAlbumArtLimit: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether EnableSingleAlbumArtLimit.' })
      .exactOptional(),
    EnableSingleSubtitleLimit: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether EnableSingleSubtitleLimit.' })
      .exactOptional(),
    FriendlyName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the FriendlyName.' })
      .exactOptional(),
    Id: z.string().nullable().meta({ description: 'Gets or sets the Id.' }).exactOptional(),
    Identification: DeviceIdentificationSchema.exactOptional(),
    IgnoreTranscodeByteRangeRequests: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether IgnoreTranscodeByteRangeRequests.',
      })
      .exactOptional(),
    Manufacturer: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the Manufacturer.' })
      .exactOptional(),
    ManufacturerUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the ManufacturerUrl.' })
      .exactOptional(),
    MaxAlbumArtHeight: z
      .int32()
      .meta({ description: 'Gets or sets the MaxAlbumArtHeight.' })
      .exactOptional(),
    MaxAlbumArtWidth: z
      .int32()
      .meta({ description: 'Gets or sets the MaxAlbumArtWidth.' })
      .exactOptional(),
    MaxIconHeight: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the MaxIconHeight.' })
      .exactOptional(),
    MaxIconWidth: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the MaxIconWidth.' })
      .exactOptional(),
    MaxStaticBitrate: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the MaxStaticBitrate.' })
      .exactOptional(),
    MaxStaticMusicBitrate: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the MaxStaticMusicBitrate.' })
      .exactOptional(),
    MaxStreamingBitrate: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the MaxStreamingBitrate.' })
      .exactOptional(),
    ModelDescription: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the ModelDescription.' })
      .exactOptional(),
    ModelName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the ModelName.' })
      .exactOptional(),
    ModelNumber: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the ModelNumber.' })
      .exactOptional(),
    ModelUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the ModelUrl.' })
      .exactOptional(),
    MusicStreamingTranscodingBitrate: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the MusicStreamingTranscodingBitrate.' })
      .exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the Name.' }).exactOptional(),
    ProtocolInfo: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the ProtocolInfo.' })
      .exactOptional(),
    RequiresPlainFolders: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether RequiresPlainFolders.' })
      .exactOptional(),
    RequiresPlainVideoItems: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether RequiresPlainVideoItems.' })
      .exactOptional(),
    ResponseProfiles: z
      .array(ResponseProfileSchema)
      .nullable()
      .meta({ description: 'Gets or sets the ResponseProfiles.' })
      .exactOptional(),
    SerialNumber: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the SerialNumber.' })
      .exactOptional(),
    SonyAggregationFlags: z
      .string()
      .nullable()
      .meta({
        description:
          'Gets or sets the content of the aggregationFlags element in the urn:schemas-sonycom:av namespace.',
      })
      .exactOptional(),
    SubtitleProfiles: z
      .array(SubtitleProfileSchema)
      .nullable()
      .meta({ description: 'Gets or sets the SubtitleProfiles.' })
      .exactOptional(),
    SupportedMediaTypes: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the SupportedMediaTypes.' })
      .exactOptional(),
    TimelineOffsetSeconds: z
      .int32()
      .meta({ description: 'Gets or sets the TimelineOffsetSeconds.' })
      .exactOptional(),
    TranscodingProfiles: z
      .array(TranscodingProfileSchema)
      .nullable()
      .meta({ description: 'Gets or sets the transcoding profiles.' })
      .exactOptional(),
    UserId: z.string().nullable().meta({ description: 'Gets or sets the UserId.' }).exactOptional(),
    XmlRootAttributes: z
      .array(XmlAttributeSchema)
      .nullable()
      .meta({ description: 'Gets or sets the XmlRootAttributes.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines the MediaBrowser.Model.Dlna.DeviceProfile.' })

export type DeviceProfile = z.infer<typeof DeviceProfileSchema>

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
  ])
  .meta({ description: 'This exists simply to identify a set of known commands.' })

export type GeneralCommandType = z.infer<typeof GeneralCommandTypeSchema>

export const ClientCapabilitiesSchema = z.strictObject({
  AppStoreUrl: z.string().nullable().exactOptional(),
  DeviceProfile: DeviceProfileSchema.exactOptional(),
  IconUrl: z.string().nullable().exactOptional(),
  MessageCallbackUrl: z.string().nullable().exactOptional(),
  PlayableMediaTypes: z.array(z.string()).nullable().exactOptional(),
  SupportedCommands: z.array(GeneralCommandTypeSchema).nullable().exactOptional(),
  SupportsContentUploading: z.boolean().exactOptional(),
  SupportsMediaControl: z.boolean().exactOptional(),
  SupportsPersistentIdentifier: z.boolean().exactOptional(),
  SupportsSync: z.boolean().exactOptional(),
})

export type ClientCapabilities = z.infer<typeof ClientCapabilitiesSchema>

export const BaseItemSchema = z
  .strictObject({
    Container: z.string().nullable().exactOptional(),
    DateLastSaved: z.iso.datetime({ offset: true }).exactOptional(),
    ExtraIds: z.array(z.uuid()).nullable().exactOptional(),
    Height: z.int32().exactOptional(),
    IsHD: z.boolean().meta({ readOnly: true }).exactOptional(),
    IsShortcut: z.boolean().exactOptional(),
    RemoteTrailers: z
      .array(MediaUrlSchema)
      .nullable()
      .meta({ description: 'Gets or sets the remote trailers.' })
      .exactOptional(),
    ShortcutPath: z.string().nullable().exactOptional(),
    Size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    SupportsExternalTransfer: z.boolean().meta({ readOnly: true }).exactOptional(),
    Width: z.int32().exactOptional(),
  })
  .meta({ description: 'Class BaseItem.' })

export type BaseItem = z.infer<typeof BaseItemSchema>

export const QueueItemSchema = z.strictObject({
  Id: z.uuid().exactOptional(),
  PlaylistItemId: z.string().nullable().exactOptional(),
})

export type QueueItem = z.infer<typeof QueueItemSchema>

export const PlayMethodSchema = z.enum(['Transcode', 'DirectStream', 'DirectPlay'])

export type PlayMethod = z.infer<typeof PlayMethodSchema>

export const RepeatModeSchema = z.enum(['RepeatNone', 'RepeatAll', 'RepeatOne'])

export type RepeatMode = z.infer<typeof RepeatModeSchema>

export const PlayerStateInfoSchema = z.strictObject({
  AudioStreamIndex: z
    .int32()
    .nullable()
    .meta({ description: 'Gets or sets the index of the now playing audio stream.' })
    .exactOptional(),
  CanSeek: z
    .boolean()
    .meta({ description: 'Gets or sets a value indicating whether this instance can seek.' })
    .exactOptional(),
  IsMuted: z
    .boolean()
    .meta({ description: 'Gets or sets a value indicating whether this instance is muted.' })
    .exactOptional(),
  IsPaused: z
    .boolean()
    .meta({ description: 'Gets or sets a value indicating whether this instance is paused.' })
    .exactOptional(),
  MediaSourceId: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the now playing media version identifier.' })
    .exactOptional(),
  PlayMethod: PlayMethodSchema.exactOptional(),
  PositionTicks: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Gets or sets the now playing position ticks.' })
    .exactOptional(),
  RepeatMode: RepeatModeSchema.exactOptional(),
  SubtitleStreamIndex: z
    .int32()
    .nullable()
    .meta({ description: 'Gets or sets the index of the now playing subtitle stream.' })
    .exactOptional(),
  VolumeLevel: z
    .int32()
    .nullable()
    .meta({ description: 'Gets or sets the volume level.' })
    .exactOptional(),
})

export type PlayerStateInfo = z.infer<typeof PlayerStateInfoSchema>

export const TranscodeReasonSchema = z.enum([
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
])

export type TranscodeReason = z.infer<typeof TranscodeReasonSchema>

export const TranscodingInfoSchema = z.strictObject({
  AudioChannels: z.int32().nullable().exactOptional(),
  AudioCodec: z.string().nullable().exactOptional(),
  Bitrate: z.int32().nullable().exactOptional(),
  CompletionPercentage: z.number().nullable().exactOptional(),
  Container: z.string().nullable().exactOptional(),
  Framerate: z.float32().nullable().exactOptional(),
  Height: z.int32().nullable().exactOptional(),
  IsAudioDirect: z.boolean().exactOptional(),
  IsVideoDirect: z.boolean().exactOptional(),
  TranscodeReasons: z.array(TranscodeReasonSchema).nullable().exactOptional(),
  VideoCodec: z.string().nullable().exactOptional(),
  Width: z.int32().nullable().exactOptional(),
})

export type TranscodingInfo = z.infer<typeof TranscodingInfoSchema>

export const SessionInfoSchema = z
  .strictObject({
    AdditionalUsers: z.array(SessionUserInfoSchema).nullable().exactOptional(),
    ApplicationVersion: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the application version.' })
      .exactOptional(),
    Capabilities: ClientCapabilitiesSchema.exactOptional(),
    Client: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the type of the client.' })
      .exactOptional(),
    DeviceId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the device id.' })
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
    FullNowPlayingItem: BaseItemSchema.exactOptional(),
    HasCustomDeviceName: z.boolean().exactOptional(),
    Id: z.string().nullable().meta({ description: 'Gets or sets the id.' }).exactOptional(),
    IsActive: z
      .boolean()
      .meta({
        description: 'Gets a value indicating whether this instance is active.',
        readOnly: true,
      })
      .exactOptional(),
    LastActivityDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the last activity date.' })
      .exactOptional(),
    LastPlaybackCheckIn: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the last playback check in.' })
      .exactOptional(),
    NowPlayingItem: BaseItemDtoSchema.exactOptional(),
    NowPlayingQueue: z.array(QueueItemSchema).nullable().exactOptional(),
    NowViewingItem: BaseItemDtoSchema.exactOptional(),
    PlayState: PlayerStateInfoSchema.exactOptional(),
    PlayableMediaTypes: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the playable media types.', readOnly: true })
      .exactOptional(),
    PlaylistItemId: z.string().nullable().exactOptional(),
    RemoteEndPoint: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the remote end point.' })
      .exactOptional(),
    ServerId: z.string().nullable().exactOptional(),
    SupportedCommands: z
      .array(GeneralCommandTypeSchema)
      .nullable()
      .meta({ description: 'Gets or sets the supported commands.', readOnly: true })
      .exactOptional(),
    SupportsMediaControl: z.boolean().meta({ readOnly: true }).exactOptional(),
    SupportsRemoteControl: z.boolean().meta({ readOnly: true }).exactOptional(),
    TranscodingInfo: TranscodingInfoSchema.exactOptional(),
    UserId: z.uuid().meta({ description: 'Gets or sets the user id.' }).exactOptional(),
    UserName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the username.' })
      .exactOptional(),
    UserPrimaryImageTag: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'Class SessionInfo.' })

export type SessionInfo = z.infer<typeof SessionInfoSchema>

export const SubtitlePlaybackModeSchema = z
  .enum(['Default', 'Always', 'OnlyForced', 'None', 'Smart'])
  .meta({ description: 'An enum representing a subtitle playback mode.' })

export type SubtitlePlaybackMode = z.infer<typeof SubtitlePlaybackModeSchema>

export const UserConfigurationSchema = z
  .strictObject({
    AudioLanguagePreference: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the audio language preference.' })
      .exactOptional(),
    DisplayCollectionsView: z.boolean().exactOptional(),
    DisplayMissingEpisodes: z.boolean().exactOptional(),
    EnableLocalPassword: z.boolean().exactOptional(),
    EnableNextEpisodeAutoPlay: z.boolean().exactOptional(),
    GroupedFolders: z.array(z.string()).nullable().exactOptional(),
    HidePlayedInLatest: z.boolean().exactOptional(),
    LatestItemsExcludes: z.array(z.string()).nullable().exactOptional(),
    MyMediaExcludes: z.array(z.string()).nullable().exactOptional(),
    OrderedViews: z.array(z.string()).nullable().exactOptional(),
    PlayDefaultAudioTrack: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [play default audio track].' })
      .exactOptional(),
    RememberAudioSelections: z.boolean().exactOptional(),
    RememberSubtitleSelections: z.boolean().exactOptional(),
    SubtitleLanguagePreference: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the subtitle language preference.' })
      .exactOptional(),
    SubtitleMode: SubtitlePlaybackModeSchema.exactOptional(),
  })
  .meta({ description: 'Class UserConfiguration.' })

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

export type UnratedItem = z.infer<typeof UnratedItemSchema>

export const SyncPlayUserAccessTypeSchema = z
  .enum(['CreateAndJoinGroups', 'JoinGroups', 'None'])
  .meta({ description: 'Enum SyncPlayUserAccessType.' })

export type SyncPlayUserAccessType = z.infer<typeof SyncPlayUserAccessTypeSchema>

export const UserPolicySchema = z.strictObject({
  AccessSchedules: z.array(AccessScheduleSchema).nullable().exactOptional(),
  AuthenticationProviderId: z.string().nullable().exactOptional(),
  BlockUnratedItems: z.array(UnratedItemSchema).nullable().exactOptional(),
  BlockedChannels: z.array(z.uuid()).nullable().exactOptional(),
  BlockedMediaFolders: z.array(z.uuid()).nullable().exactOptional(),
  BlockedTags: z.array(z.string()).nullable().exactOptional(),
  EnableAllChannels: z.boolean().exactOptional(),
  EnableAllDevices: z.boolean().exactOptional(),
  EnableAllFolders: z.boolean().exactOptional(),
  EnableAudioPlaybackTranscoding: z.boolean().exactOptional(),
  EnableContentDeletion: z.boolean().exactOptional(),
  EnableContentDeletionFromFolders: z.array(z.string()).nullable().exactOptional(),
  EnableContentDownloading: z.boolean().exactOptional(),
  EnableLiveTvAccess: z.boolean().exactOptional(),
  EnableLiveTvManagement: z.boolean().exactOptional(),
  EnableMediaConversion: z.boolean().exactOptional(),
  EnableMediaPlayback: z.boolean().exactOptional(),
  EnablePlaybackRemuxing: z.boolean().exactOptional(),
  EnablePublicSharing: z.boolean().exactOptional(),
  EnableRemoteAccess: z.boolean().exactOptional(),
  EnableRemoteControlOfOtherUsers: z.boolean().exactOptional(),
  EnableSharedDeviceControl: z.boolean().exactOptional(),
  EnableSyncTranscoding: z
    .boolean()
    .meta({ description: 'Gets or sets a value indicating whether [enable synchronize].' })
    .exactOptional(),
  EnableUserPreferenceAccess: z.boolean().exactOptional(),
  EnableVideoPlaybackTranscoding: z.boolean().exactOptional(),
  EnabledChannels: z.array(z.uuid()).nullable().exactOptional(),
  EnabledDevices: z.array(z.string()).nullable().exactOptional(),
  EnabledFolders: z.array(z.uuid()).nullable().exactOptional(),
  ForceRemoteSourceTranscoding: z.boolean().exactOptional(),
  InvalidLoginAttemptCount: z.int32().exactOptional(),
  IsAdministrator: z
    .boolean()
    .meta({
      description: 'Gets or sets a value indicating whether this instance is administrator.',
    })
    .exactOptional(),
  IsDisabled: z
    .boolean()
    .meta({ description: 'Gets or sets a value indicating whether this instance is disabled.' })
    .exactOptional(),
  IsHidden: z
    .boolean()
    .meta({ description: 'Gets or sets a value indicating whether this instance is hidden.' })
    .exactOptional(),
  LoginAttemptsBeforeLockout: z.int32().exactOptional(),
  MaxActiveSessions: z.int32().exactOptional(),
  MaxParentalRating: z
    .int32()
    .nullable()
    .meta({ description: 'Gets or sets the max parental rating.' })
    .exactOptional(),
  PasswordResetProviderId: z.string().nullable().exactOptional(),
  RemoteClientBitrateLimit: z.int32().exactOptional(),
  SyncPlayAccess: SyncPlayUserAccessTypeSchema.exactOptional(),
})

export type UserPolicy = z.infer<typeof UserPolicySchema>

export const UserDtoSchema = z
  .strictObject({
    Configuration: UserConfigurationSchema.exactOptional(),
    EnableAutoLogin: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets whether async login is enabled or not.' })
      .exactOptional(),
    HasConfiguredEasyPassword: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether this instance has configured easy password.',
      })
      .exactOptional(),
    HasConfiguredPassword: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether this instance has configured password.',
      })
      .exactOptional(),
    HasPassword: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance has password.' })
      .exactOptional(),
    Id: z.uuid().meta({ description: 'Gets or sets the id.' }).exactOptional(),
    LastActivityDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the last activity date.' })
      .exactOptional(),
    LastLoginDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the last login date.' })
      .exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Policy: UserPolicySchema.exactOptional(),
    PrimaryImageAspectRatio: z
      .number()
      .nullable()
      .meta({ description: 'Gets or sets the primary image aspect ratio.' })
      .exactOptional(),
    PrimaryImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the primary image tag.' })
      .exactOptional(),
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
          'Gets or sets the name of the server.\r\nThis is not used by the server and is for client-side usage only.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Class UserDto.' })

export type UserDto = z.infer<typeof UserDtoSchema>

export const AuthenticationResultSchema = z.strictObject({
  AccessToken: z.string().nullable().exactOptional(),
  ServerId: z.string().nullable().exactOptional(),
  SessionInfo: SessionInfoSchema.exactOptional(),
  User: UserDtoSchema.exactOptional(),
})

export type AuthenticationResult = z.infer<typeof AuthenticationResultSchema>

export const BaseItemDtoQueryResultSchema = z.strictObject({
  Items: z
    .array(BaseItemDtoSchema)
    .nullable()
    .meta({ description: 'Gets or sets the items.' })
    .exactOptional(),
  StartIndex: z
    .int32()
    .meta({ description: 'The index of the first record in Items.' })
    .exactOptional(),
  TotalRecordCount: z
    .int32()
    .meta({ description: 'The total number of records available.' })
    .exactOptional(),
})

export type BaseItemDtoQueryResult = z.infer<typeof BaseItemDtoQueryResultSchema>

export const BasePluginConfigurationSchema = z
  .strictObject({})
  .meta({ description: 'Class BasePluginConfiguration.' })

export type BasePluginConfiguration = z.infer<typeof BasePluginConfigurationSchema>

export const BookInfoSchema = z.strictObject({
  IndexNumber: z.int32().nullable().exactOptional(),
  IsAutomated: z.boolean().exactOptional(),
  MetadataCountryCode: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata country code.' })
    .exactOptional(),
  MetadataLanguage: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata language.' })
    .exactOptional(),
  Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
  ParentIndexNumber: z.int32().nullable().exactOptional(),
  Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
  PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  ProviderIds: z
    .record(z.string(), z.string())
    .nullable()
    .meta({ description: 'Gets or sets the provider ids.' })
    .exactOptional(),
  SeriesName: z.string().nullable().exactOptional(),
  Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
})

export type BookInfo = z.infer<typeof BookInfoSchema>

export const BookInfoRemoteSearchQuerySchema = z.strictObject({
  IncludeDisabledProviders: z
    .boolean()
    .meta({
      description: 'Gets or sets a value indicating whether disabled providers should be included.',
    })
    .exactOptional(),
  ItemId: z.uuid().exactOptional(),
  SearchInfo: BookInfoSchema.exactOptional(),
  SearchProviderName: z
    .string()
    .nullable()
    .meta({ description: 'Will only search within the given provider when set.' })
    .exactOptional(),
})

export type BookInfoRemoteSearchQuery = z.infer<typeof BookInfoRemoteSearchQuerySchema>

export const BoxSetInfoSchema = z.strictObject({
  IndexNumber: z.int32().nullable().exactOptional(),
  IsAutomated: z.boolean().exactOptional(),
  MetadataCountryCode: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata country code.' })
    .exactOptional(),
  MetadataLanguage: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata language.' })
    .exactOptional(),
  Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
  ParentIndexNumber: z.int32().nullable().exactOptional(),
  Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
  PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  ProviderIds: z
    .record(z.string(), z.string())
    .nullable()
    .meta({ description: 'Gets or sets the provider ids.' })
    .exactOptional(),
  Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
})

export type BoxSetInfo = z.infer<typeof BoxSetInfoSchema>

export const BoxSetInfoRemoteSearchQuerySchema = z.strictObject({
  IncludeDisabledProviders: z
    .boolean()
    .meta({
      description: 'Gets or sets a value indicating whether disabled providers should be included.',
    })
    .exactOptional(),
  ItemId: z.uuid().exactOptional(),
  SearchInfo: BoxSetInfoSchema.exactOptional(),
  SearchProviderName: z
    .string()
    .nullable()
    .meta({ description: 'Will only search within the given provider when set.' })
    .exactOptional(),
})

export type BoxSetInfoRemoteSearchQuery = z.infer<typeof BoxSetInfoRemoteSearchQuerySchema>

export const BrandingOptionsSchema = z.strictObject({
  CustomCss: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the custom CSS.' })
    .exactOptional(),
  LoginDisclaimer: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the login disclaimer.' })
    .exactOptional(),
})

export type BrandingOptions = z.infer<typeof BrandingOptionsSchema>

export const BufferRequestDtoSchema = z
  .strictObject({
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
    PositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the position ticks.' })
      .exactOptional(),
    When: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets when the request has been made by the client.' })
      .exactOptional(),
  })
  .meta({ description: 'Class BufferRequestDto.' })

export type BufferRequestDto = z.infer<typeof BufferRequestDtoSchema>

export const ChannelMediaContentTypeSchema = z.enum([
  'Clip',
  'Podcast',
  'Trailer',
  'Movie',
  'Episode',
  'Song',
  'MovieExtra',
  'TvExtra',
])

export type ChannelMediaContentType = z.infer<typeof ChannelMediaContentTypeSchema>

export const ChannelItemSortFieldSchema = z.enum([
  'Name',
  'CommunityRating',
  'PremiereDate',
  'DateCreated',
  'Runtime',
  'PlayCount',
  'CommunityPlayCount',
])

export type ChannelItemSortField = z.infer<typeof ChannelItemSortFieldSchema>

export const ChannelMediaTypeSchema = z.enum(['Audio', 'Video', 'Photo'])

export type ChannelMediaType = z.infer<typeof ChannelMediaTypeSchema>

export const ChannelFeaturesSchema = z.strictObject({
  AutoRefreshLevels: z
    .int32()
    .nullable()
    .meta({ description: 'Gets or sets the automatic refresh levels.' })
    .exactOptional(),
  CanFilter: z
    .boolean()
    .meta({ description: 'Gets or sets a value indicating whether this instance can filter.' })
    .exactOptional(),
  CanSearch: z
    .boolean()
    .meta({ description: 'Gets or sets a value indicating whether this instance can search.' })
    .exactOptional(),
  ContentTypes: z
    .array(ChannelMediaContentTypeSchema)
    .nullable()
    .meta({ description: 'Gets or sets the content types.' })
    .exactOptional(),
  DefaultSortFields: z
    .array(ChannelItemSortFieldSchema)
    .nullable()
    .meta({ description: 'Gets or sets the default sort orders.' })
    .exactOptional(),
  Id: z.string().nullable().meta({ description: 'Gets or sets the identifier.' }).exactOptional(),
  MaxPageSize: z
    .int32()
    .nullable()
    .meta({
      description:
        'Represents the maximum number of records the channel allows retrieving at a time.',
    })
    .exactOptional(),
  MediaTypes: z
    .array(ChannelMediaTypeSchema)
    .nullable()
    .meta({ description: 'Gets or sets the media types.' })
    .exactOptional(),
  Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
  SupportsContentDownloading: z
    .boolean()
    .meta({
      description: 'Gets or sets a value indicating whether [supports content downloading].',
    })
    .exactOptional(),
  SupportsLatestMedia: z
    .boolean()
    .meta({ description: 'Gets or sets a value indicating whether [supports latest media].' })
    .exactOptional(),
  SupportsSortOrderToggle: z
    .boolean()
    .meta({ description: 'Indicates if a sort ascending/descending toggle is supported or not.' })
    .exactOptional(),
})

export type ChannelFeatures = z.infer<typeof ChannelFeaturesSchema>

export const NameValuePairSchema = z.strictObject({
  Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
  Value: z.string().nullable().meta({ description: 'Gets or sets the value.' }).exactOptional(),
})

export type NameValuePair = z.infer<typeof NameValuePairSchema>

export const NameIdPairSchema = z.strictObject({
  Id: z.string().nullable().meta({ description: 'Gets or sets the identifier.' }).exactOptional(),
  Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
})

export type NameIdPair = z.infer<typeof NameIdPairSchema>

export const TunerChannelMappingSchema = z.strictObject({
  Id: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  ProviderChannelId: z.string().nullable().exactOptional(),
  ProviderChannelName: z.string().nullable().exactOptional(),
})

export type TunerChannelMapping = z.infer<typeof TunerChannelMappingSchema>

export const ChannelMappingOptionsDtoSchema = z
  .strictObject({
    Mappings: z
      .array(NameValuePairSchema)
      .nullable()
      .meta({ description: 'Gets or sets list of mappings.' })
      .exactOptional(),
    ProviderChannels: z
      .array(NameIdPairSchema)
      .nullable()
      .meta({ description: 'Gets or sets list of provider channels.' })
      .exactOptional(),
    ProviderName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets provider name.' })
      .exactOptional(),
    TunerChannels: z
      .array(TunerChannelMappingSchema)
      .nullable()
      .meta({ description: 'Gets or sets list of tuner channels.' })
      .exactOptional(),
  })
  .meta({ description: 'Channel mapping options dto.' })

export type ChannelMappingOptionsDto = z.infer<typeof ChannelMappingOptionsDtoSchema>

export const ClientCapabilitiesDtoSchema = z
  .strictObject({
    AppStoreUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the app store url.' })
      .exactOptional(),
    DeviceProfile: DeviceProfileSchema.exactOptional(),
    IconUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the icon url.' })
      .exactOptional(),
    MessageCallbackUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the message callback url.' })
      .exactOptional(),
    PlayableMediaTypes: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the list of playable media types.' })
      .exactOptional(),
    SupportedCommands: z
      .array(GeneralCommandTypeSchema)
      .nullable()
      .meta({ description: 'Gets or sets the list of supported commands.' })
      .exactOptional(),
    SupportsContentUploading: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether session supports content uploading.',
      })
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
    SupportsSync: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether session supports sync.' })
      .exactOptional(),
  })
  .meta({ description: 'Client capabilities dto.' })

export type ClientCapabilitiesDto = z.infer<typeof ClientCapabilitiesDtoSchema>

export const CollectionCreationResultSchema = z.strictObject({ Id: z.uuid().exactOptional() })

export type CollectionCreationResult = z.infer<typeof CollectionCreationResultSchema>

export const ConfigurationPageTypeSchema = z
  .enum(['PluginConfiguration', 'None'])
  .meta({ description: 'Enum ConfigurationPageType.' })

export type ConfigurationPageType = z.infer<typeof ConfigurationPageTypeSchema>

export const ConfigurationPageInfoSchema = z
  .strictObject({
    ConfigurationPageType: ConfigurationPageTypeSchema.exactOptional(),
    DisplayName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the display name.' })
      .exactOptional(),
    EnableInMainMenu: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the configurations page is enabled in the main menu.',
      })
      .exactOptional(),
    MenuIcon: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the menu icon.' })
      .exactOptional(),
    MenuSection: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the menu section.' })
      .exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    PluginId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the plugin id.' })
      .exactOptional(),
  })
  .meta({ description: 'The configuration page info.' })

export type ConfigurationPageInfo = z.infer<typeof ConfigurationPageInfoSchema>

export const ControlResponseSchema = z.strictObject({
  Headers: z.record(z.string(), z.string()).nullable().meta({ readOnly: true }).exactOptional(),
  IsSuccessful: z.boolean().exactOptional(),
  Xml: z.string().nullable().exactOptional(),
})

export type ControlResponse = z.infer<typeof ControlResponseSchema>

export const CountryInfoSchema = z
  .strictObject({
    DisplayName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the display name.' })
      .exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    ThreeLetterISORegionName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the three letter ISO region.' })
      .exactOptional(),
    TwoLetterISORegionName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the two letter ISO region.' })
      .exactOptional(),
  })
  .meta({ description: 'Class CountryInfo.' })

export type CountryInfo = z.infer<typeof CountryInfoSchema>

export const CreatePlaylistDtoSchema = z
  .strictObject({
    Ids: z
      .array(z.uuid())
      .nullable()
      .meta({ description: 'Gets or sets item ids to add to the playlist.' })
      .exactOptional(),
    MediaType: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the media type.' })
      .exactOptional(),
    Name: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the new playlist.' })
      .exactOptional(),
    UserId: z.uuid().nullable().meta({ description: 'Gets or sets the user id.' }).exactOptional(),
  })
  .meta({ description: 'Create new playlist dto.' })

export type CreatePlaylistDto = z.infer<typeof CreatePlaylistDtoSchema>

export const CreateUserByNameSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the username.' }).exactOptional(),
    Password: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the password.' })
      .exactOptional(),
  })
  .meta({ description: 'The create user by name request body.' })

export type CreateUserByName = z.infer<typeof CreateUserByNameSchema>

export const CultureDtoSchema = z
  .strictObject({
    DisplayName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the display name.' })
      .exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    ThreeLetterISOLanguageName: z
      .string()
      .nullable()
      .meta({
        description: 'Gets or sets the name of the three letter ISO language.',
        readOnly: true,
      })
      .exactOptional(),
    ThreeLetterISOLanguageNames: z.array(z.string()).nullable().exactOptional(),
    TwoLetterISOLanguageName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the two letter ISO language.' })
      .exactOptional(),
  })
  .meta({ description: 'Class CultureDto.' })

export type CultureDto = z.infer<typeof CultureDtoSchema>

export const DayPatternSchema = z.enum(['Daily', 'Weekdays', 'Weekends'])

export type DayPattern = z.infer<typeof DayPatternSchema>

export const DefaultDirectoryBrowserInfoDtoSchema = z
  .strictObject({
    Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
  })
  .meta({ description: 'Default directory browser info.' })

export type DefaultDirectoryBrowserInfoDto = z.infer<typeof DefaultDirectoryBrowserInfoDtoSchema>

export const DeviceInfoSchema = z.strictObject({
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
  Capabilities: ClientCapabilitiesSchema.exactOptional(),
  DateLastActivity: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Gets or sets the date last modified.' })
    .exactOptional(),
  IconUrl: z.string().nullable().exactOptional(),
  Id: z.string().nullable().meta({ description: 'Gets or sets the identifier.' }).exactOptional(),
  LastUserId: z
    .uuid()
    .meta({ description: 'Gets or sets the last user identifier.' })
    .exactOptional(),
  LastUserName: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the last name of the user.' })
    .exactOptional(),
  Name: z.string().nullable().exactOptional(),
})

export type DeviceInfo = z.infer<typeof DeviceInfoSchema>

export const DeviceInfoQueryResultSchema = z.strictObject({
  Items: z
    .array(DeviceInfoSchema)
    .nullable()
    .meta({ description: 'Gets or sets the items.' })
    .exactOptional(),
  StartIndex: z
    .int32()
    .meta({ description: 'The index of the first record in Items.' })
    .exactOptional(),
  TotalRecordCount: z
    .int32()
    .meta({ description: 'The total number of records available.' })
    .exactOptional(),
})

export type DeviceInfoQueryResult = z.infer<typeof DeviceInfoQueryResultSchema>

export const DeviceOptionsSchema = z.strictObject({
  CustomName: z.string().nullable().exactOptional(),
})

export type DeviceOptions = z.infer<typeof DeviceOptionsSchema>

export const DeviceProfileTypeSchema = z.enum(['System', 'User'])

export type DeviceProfileType = z.infer<typeof DeviceProfileTypeSchema>

export const DeviceProfileInfoSchema = z.strictObject({
  Id: z.string().nullable().meta({ description: 'Gets or sets the identifier.' }).exactOptional(),
  Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
  Type: DeviceProfileTypeSchema.exactOptional(),
})

export type DeviceProfileInfo = z.infer<typeof DeviceProfileInfoSchema>

export const ScrollDirectionSchema = z
  .enum(['Horizontal', 'Vertical'])
  .meta({ description: 'An enum representing the axis that should be scrolled.' })

export type ScrollDirection = z.infer<typeof ScrollDirectionSchema>

export const SortOrderSchema = z
  .enum(['Ascending', 'Descending'])
  .meta({ description: 'An enum representing the sorting order.' })

export type SortOrder = z.infer<typeof SortOrderSchema>

export const DisplayPreferencesDtoSchema = z
  .strictObject({
    Client: z.string().nullable().meta({ description: 'Gets or sets the client.' }).exactOptional(),
    CustomPrefs: z
      .record(z.string(), z.string())
      .nullable()
      .meta({ description: 'Gets or sets the custom prefs.' })
      .exactOptional(),
    Id: z.string().nullable().meta({ description: 'Gets or sets the user id.' }).exactOptional(),
    IndexBy: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the index by.' })
      .exactOptional(),
    PrimaryImageHeight: z
      .int32()
      .meta({ description: 'Gets or sets the height of the primary image.' })
      .exactOptional(),
    PrimaryImageWidth: z
      .int32()
      .meta({ description: 'Gets or sets the width of the primary image.' })
      .exactOptional(),
    RememberIndexing: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [remember indexing].' })
      .exactOptional(),
    RememberSorting: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [remember sorting].' })
      .exactOptional(),
    ScrollDirection: ScrollDirectionSchema.exactOptional(),
    ShowBackdrop: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether to show backdrops on this item.',
      })
      .exactOptional(),
    ShowSidebar: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [show sidebar].' })
      .exactOptional(),
    SortBy: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the sort by.' })
      .exactOptional(),
    SortOrder: SortOrderSchema.exactOptional(),
    ViewType: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the type of the view.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines the display preferences for any item that supports them (usually Folders).',
  })

export type DisplayPreferencesDto = z.infer<typeof DisplayPreferencesDtoSchema>

export const EndPointInfoSchema = z.strictObject({
  IsInNetwork: z.boolean().exactOptional(),
  IsLocal: z.boolean().exactOptional(),
})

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
  ])
  .meta({
    description: 'The specific media type of an MediaBrowser.Model.Providers.ExternalIdInfo.',
  })

export type ExternalIdMediaType = z.infer<typeof ExternalIdMediaTypeSchema>

export const ExternalIdInfoSchema = z
  .strictObject({
    Key: z
      .string()
      .nullable()
      .meta({
        description:
          'Gets or sets the unique key for this id. This key should be unique across all providers.',
      })
      .exactOptional(),
    Name: z
      .string()
      .nullable()
      .meta({
        description:
          'Gets or sets the display name of the external id provider (IE: IMDB, MusicBrainz, etc).',
      })
      .exactOptional(),
    Type: ExternalIdMediaTypeSchema.exactOptional(),
    UrlFormatString: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the URL format string.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the external id information for serialization to the client.' })

export type ExternalIdInfo = z.infer<typeof ExternalIdInfoSchema>

export const FFmpegLocationSchema = z
  .enum(['NotFound', 'SetByArgument', 'Custom', 'System'])
  .meta({ description: 'Enum describing the location of the FFmpeg tool.' })

export type FFmpegLocation = z.infer<typeof FFmpegLocationSchema>

export const FileSystemEntryTypeSchema = z
  .enum(['File', 'Directory', 'NetworkComputer', 'NetworkShare'])
  .meta({ description: 'Enum FileSystemEntryType.' })

export type FileSystemEntryType = z.infer<typeof FileSystemEntryTypeSchema>

export const FileSystemEntryInfoSchema = z
  .strictObject({
    Name: z
      .string()
      .nullable()
      .meta({ description: 'Gets the name.', readOnly: true })
      .exactOptional(),
    Path: z
      .string()
      .nullable()
      .meta({ description: 'Gets the path.', readOnly: true })
      .exactOptional(),
    Type: FileSystemEntryTypeSchema.exactOptional(),
  })
  .meta({ description: 'Class FileSystemEntryInfo.' })

export type FileSystemEntryInfo = z.infer<typeof FileSystemEntryInfoSchema>

export const FontFileSchema = z
  .strictObject({
    DateCreated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the date created.' })
      .exactOptional(),
    DateModified: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the date modified.' })
      .exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the size.' })
      .exactOptional(),
  })
  .meta({ description: 'Class FontFile.' })

export type FontFile = z.infer<typeof FontFileSchema>

export const ForgotPasswordActionSchema = z.enum(['ContactAdmin', 'PinCode', 'InNetworkRequired'])

export type ForgotPasswordAction = z.infer<typeof ForgotPasswordActionSchema>

export const ForgotPasswordDtoSchema = z
  .strictObject({
    EnteredUsername: z
      .string()
      .meta({ description: 'Gets or sets the entered username to have its password reset.' }),
  })
  .meta({ description: 'Forgot Password request body DTO.' })

export type ForgotPasswordDto = z.infer<typeof ForgotPasswordDtoSchema>

export const ForgotPasswordResultSchema = z.strictObject({
  Action: ForgotPasswordActionSchema.exactOptional(),
  PinExpirationDate: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Gets or sets the pin expiration date.' })
    .exactOptional(),
  PinFile: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the pin file.' })
    .exactOptional(),
})

export type ForgotPasswordResult = z.infer<typeof ForgotPasswordResultSchema>

export const GeneralCommandSchema = z.strictObject({
  Arguments: z.record(z.string(), z.string()).nullable().exactOptional(),
  ControllingUserId: z.uuid().exactOptional(),
  Name: GeneralCommandTypeSchema.exactOptional(),
})

export type GeneralCommand = z.infer<typeof GeneralCommandSchema>

export const ItemFieldsSchema = z
  .enum([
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
  .meta({ description: 'Used to control the data that gets attached to DtoBaseItems.' })

export type ItemFields = z.infer<typeof ItemFieldsSchema>

export const GetProgramsDtoSchema = z
  .strictObject({
    ChannelIds: z
      .array(z.uuid())
      .nullable()
      .meta({ description: 'Gets or sets the channels to return guide information for.' })
      .exactOptional(),
    EnableImageTypes: z
      .array(ImageTypeSchema)
      .nullable()
      .meta({ description: 'Gets or sets the image types to include in the output.\r\nOptional.' })
      .exactOptional(),
    EnableImages: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets include image information in output.\r\nOptional.' })
      .exactOptional(),
    EnableTotalRecordCount: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether retrieve total record count.' })
      .exactOptional(),
    EnableUserData: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets include user data.\r\nOptional.' })
      .exactOptional(),
    Fields: z
      .array(ItemFieldsSchema)
      .nullable()
      .meta({
        description:
          'Gets or sets specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.\r\nOptional.',
      })
      .exactOptional(),
    GenreIds: z
      .array(z.uuid())
      .nullable()
      .meta({ description: 'Gets or sets the genre ids to return guide information for.' })
      .exactOptional(),
    Genres: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the genres to return guide information for.' })
      .exactOptional(),
    HasAired: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Gets or sets filter by programs that have completed airing, or not.\r\nOptional.',
      })
      .exactOptional(),
    ImageTypeLimit: z
      .int32()
      .nullable()
      .meta({
        description:
          'Gets or sets the max number of images to return, per image type.\r\nOptional.',
      })
      .exactOptional(),
    IsAiring: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Gets or sets filter by programs that are currently airing, or not.\r\nOptional.',
      })
      .exactOptional(),
    IsKids: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets filter for kids.\r\nOptional.' })
      .exactOptional(),
    IsMovie: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets filter for movies.\r\nOptional.' })
      .exactOptional(),
    IsNews: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets filter for news.\r\nOptional.' })
      .exactOptional(),
    IsSeries: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets filter for series.\r\nOptional.' })
      .exactOptional(),
    IsSports: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets filter for sports.\r\nOptional.' })
      .exactOptional(),
    LibrarySeriesId: z
      .uuid()
      .meta({ description: 'Gets or sets filter by library series id.\r\nOptional.' })
      .exactOptional(),
    Limit: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the maximum number of records to return.\r\nOptional.' })
      .exactOptional(),
    MaxEndDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the maximum premiere end date.\r\nOptional.' })
      .exactOptional(),
    MaxStartDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the maximum premiere start date.\r\nOptional.' })
      .exactOptional(),
    MinEndDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the minimum premiere end date.\r\nOptional.' })
      .exactOptional(),
    MinStartDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the minimum premiere start date.\r\nOptional.' })
      .exactOptional(),
    SeriesTimerId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets filter by series timer id.\r\nOptional.' })
      .exactOptional(),
    SortBy: z
      .string()
      .nullable()
      .meta({
        description:
          'Gets or sets specify one or more sort orders, comma delimited. Options: Name, StartDate.\r\nOptional.',
      })
      .exactOptional(),
    SortOrder: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets sort Order - Ascending,Descending.' })
      .exactOptional(),
    StartIndex: z
      .int32()
      .nullable()
      .meta({
        description:
          'Gets or sets the record index to start at. All items with a lower index will be dropped from the results.\r\nOptional.',
      })
      .exactOptional(),
    UserId: z
      .uuid()
      .meta({ description: 'Gets or sets optional. Filter by user id.' })
      .exactOptional(),
  })
  .meta({ description: 'Get programs dto.' })

export type GetProgramsDto = z.infer<typeof GetProgramsDtoSchema>

export const GroupStateTypeSchema = z
  .enum(['Idle', 'Waiting', 'Paused', 'Playing'])
  .meta({ description: 'Enum GroupState.' })

export type GroupStateType = z.infer<typeof GroupStateTypeSchema>

export const GroupInfoDtoSchema = z
  .strictObject({
    GroupId: z
      .uuid()
      .meta({ description: 'Gets the group identifier.', readOnly: true })
      .exactOptional(),
    GroupName: z
      .string()
      .nullable()
      .meta({ description: 'Gets the group name.', readOnly: true })
      .exactOptional(),
    LastUpdatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets the date when this DTO has been created.', readOnly: true })
      .exactOptional(),
    Participants: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets the participants.', readOnly: true })
      .exactOptional(),
    State: GroupStateTypeSchema.exactOptional(),
  })
  .meta({ description: 'Class GroupInfoDto.' })

export type GroupInfoDto = z.infer<typeof GroupInfoDtoSchema>

export const GroupQueueModeSchema = z
  .enum(['Queue', 'QueueNext'])
  .meta({ description: 'Enum GroupQueueMode.' })

export type GroupQueueMode = z.infer<typeof GroupQueueModeSchema>

export const GroupRepeatModeSchema = z
  .enum(['RepeatOne', 'RepeatAll', 'RepeatNone'])
  .meta({ description: 'Enum GroupRepeatMode.' })

export type GroupRepeatMode = z.infer<typeof GroupRepeatModeSchema>

export const GroupShuffleModeSchema = z
  .enum(['Sorted', 'Shuffle'])
  .meta({ description: 'Enum GroupShuffleMode.' })

export type GroupShuffleMode = z.infer<typeof GroupShuffleModeSchema>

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
    'CreateGroupDenied',
    'JoinGroupDenied',
    'LibraryAccessDenied',
  ])
  .meta({ description: 'Enum GroupUpdateType.' })

export type GroupUpdateType = z.infer<typeof GroupUpdateTypeSchema>

export const GuideInfoSchema = z.strictObject({
  EndDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Gets or sets the end date.' })
    .exactOptional(),
  StartDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Gets or sets the start date.' })
    .exactOptional(),
})

export type GuideInfo = z.infer<typeof GuideInfoSchema>

export const VersionSchema = z.strictObject({
  Build: z.int32().meta({ readOnly: true }).exactOptional(),
  Major: z.int32().meta({ readOnly: true }).exactOptional(),
  MajorRevision: z.int32().meta({ readOnly: true }).exactOptional(),
  Minor: z.int32().meta({ readOnly: true }).exactOptional(),
  MinorRevision: z.int32().meta({ readOnly: true }).exactOptional(),
  Revision: z.int32().meta({ readOnly: true }).exactOptional(),
})

export type Version = z.infer<typeof VersionSchema>

export const IPluginSchema = z
  .strictObject({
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
    Description: z
      .string()
      .nullable()
      .meta({ description: 'Gets the Description.', readOnly: true })
      .exactOptional(),
    Id: z.uuid().meta({ description: 'Gets the unique id.', readOnly: true }).exactOptional(),
    Name: z
      .string()
      .nullable()
      .meta({ description: 'Gets the name of the plugin.', readOnly: true })
      .exactOptional(),
    Version: VersionSchema.exactOptional(),
  })
  .meta({ description: 'Defines the MediaBrowser.Common.Plugins.IPlugin.' })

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

export type IgnoreWaitRequestDto = z.infer<typeof IgnoreWaitRequestDtoSchema>

export const ImageByNameInfoSchema = z.strictObject({
  Context: z.string().nullable().meta({ description: 'Gets or sets the context.' }).exactOptional(),
  FileLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Gets or sets the length of the file.' })
    .exactOptional(),
  Format: z.string().nullable().meta({ description: 'Gets or sets the format.' }).exactOptional(),
  Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
  Theme: z.string().nullable().meta({ description: 'Gets or sets the theme.' }).exactOptional(),
})

export type ImageByNameInfo = z.infer<typeof ImageByNameInfoSchema>

export const ImageFormatSchema = z
  .enum(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp'])
  .meta({ description: 'Enum ImageOutputFormat.' })

export type ImageFormat = z.infer<typeof ImageFormatSchema>

export const ImageInfoSchema = z
  .strictObject({
    BlurHash: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the blurhash.' })
      .exactOptional(),
    Height: z.int32().nullable().meta({ description: 'Gets or sets the height.' }).exactOptional(),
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
    ImageType: ImageTypeSchema.exactOptional(),
    Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
    Size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the size.' })
      .exactOptional(),
    Width: z.int32().nullable().meta({ description: 'Gets or sets the width.' }).exactOptional(),
  })
  .meta({ description: 'Class ImageInfo.' })

export type ImageInfo = z.infer<typeof ImageInfoSchema>

export const ImageProviderInfoSchema = z
  .strictObject({
    Name: z
      .string()
      .nullable()
      .meta({ description: 'Gets the name.', readOnly: true })
      .exactOptional(),
    SupportedImages: z
      .array(ImageTypeSchema)
      .nullable()
      .meta({ description: 'Gets the supported image types.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Class ImageProviderInfo.' })

export type ImageProviderInfo = z.infer<typeof ImageProviderInfoSchema>

export const ImageSavingConventionSchema = z.enum(['Legacy', 'Compatible'])

export type ImageSavingConvention = z.infer<typeof ImageSavingConventionSchema>

export const InstallationInfoSchema = z
  .strictObject({
    Changelog: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the changelog for this version.' })
      .exactOptional(),
    Checksum: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets a checksum for the binary.' })
      .exactOptional(),
    Guid: z.uuid().meta({ description: 'Gets or sets the Id.' }).exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    SourceUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the source URL.' })
      .exactOptional(),
    Version: VersionSchema.exactOptional(),
  })
  .meta({ description: 'Class InstallationInfo.' })

export type InstallationInfo = z.infer<typeof InstallationInfoSchema>

export const ItemCountsSchema = z
  .strictObject({
    AlbumCount: z.int32().meta({ description: 'Gets or sets the album count.' }).exactOptional(),
    ArtistCount: z.int32().meta({ description: 'Gets or sets the artist count.' }).exactOptional(),
    BookCount: z.int32().meta({ description: 'Gets or sets the book count.' }).exactOptional(),
    BoxSetCount: z.int32().meta({ description: 'Gets or sets the box set count.' }).exactOptional(),
    EpisodeCount: z
      .int32()
      .meta({ description: 'Gets or sets the episode count.' })
      .exactOptional(),
    ItemCount: z.int32().meta({ description: 'Gets or sets the item count.' }).exactOptional(),
    MovieCount: z.int32().meta({ description: 'Gets or sets the movie count.' }).exactOptional(),
    MusicVideoCount: z
      .int32()
      .meta({ description: 'Gets or sets the music video count.' })
      .exactOptional(),
    ProgramCount: z
      .int32()
      .meta({ description: 'Gets or sets the program count.' })
      .exactOptional(),
    SeriesCount: z.int32().meta({ description: 'Gets or sets the series count.' }).exactOptional(),
    SongCount: z.int32().meta({ description: 'Gets or sets the song count.' }).exactOptional(),
    TrailerCount: z
      .int32()
      .meta({ description: 'Gets or sets the trailer count.' })
      .exactOptional(),
  })
  .meta({ description: 'Class LibrarySummary.' })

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

export type ItemFilter = z.infer<typeof ItemFilterSchema>

export const JoinGroupRequestDtoSchema = z
  .strictObject({
    GroupId: z.uuid().meta({ description: 'Gets or sets the group identifier.' }).exactOptional(),
  })
  .meta({ description: 'Class JoinGroupRequestDto.' })

export type JoinGroupRequestDto = z.infer<typeof JoinGroupRequestDtoSchema>

export const KeepUntilSchema = z.enum([
  'UntilDeleted',
  'UntilSpaceNeeded',
  'UntilWatched',
  'UntilDate',
])

export type KeepUntil = z.infer<typeof KeepUntilSchema>

export const LibraryOptionInfoDtoSchema = z
  .strictObject({
    DefaultEnabled: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether default enabled.' })
      .exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets name.' }).exactOptional(),
  })
  .meta({ description: 'Library option info dto.' })

export type LibraryOptionInfoDto = z.infer<typeof LibraryOptionInfoDtoSchema>

export const LibraryTypeOptionsDtoSchema = z
  .strictObject({
    DefaultImageOptions: z
      .array(ImageOptionSchema)
      .nullable()
      .meta({ description: 'Gets or sets the default image options.' })
      .exactOptional(),
    ImageFetchers: z
      .array(LibraryOptionInfoDtoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the image fetchers.' })
      .exactOptional(),
    MetadataFetchers: z
      .array(LibraryOptionInfoDtoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the metadata fetchers.' })
      .exactOptional(),
    SupportedImageTypes: z
      .array(ImageTypeSchema)
      .nullable()
      .meta({ description: 'Gets or sets the supported image types.' })
      .exactOptional(),
    Type: z.string().nullable().meta({ description: 'Gets or sets the type.' }).exactOptional(),
  })
  .meta({ description: 'Library type options dto.' })

export type LibraryTypeOptionsDto = z.infer<typeof LibraryTypeOptionsDtoSchema>

export const LibraryOptionsResultDtoSchema = z
  .strictObject({
    MetadataReaders: z
      .array(LibraryOptionInfoDtoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the metadata readers.' })
      .exactOptional(),
    MetadataSavers: z
      .array(LibraryOptionInfoDtoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the metadata savers.' })
      .exactOptional(),
    SubtitleFetchers: z
      .array(LibraryOptionInfoDtoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the subtitle fetchers.' })
      .exactOptional(),
    TypeOptions: z
      .array(LibraryTypeOptionsDtoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the type options.' })
      .exactOptional(),
  })
  .meta({ description: 'Library options result dto.' })

export type LibraryOptionsResultDto = z.infer<typeof LibraryOptionsResultDtoSchema>

export const LibraryUpdateInfoSchema = z
  .strictObject({
    CollectionFolders: z.array(z.string()).nullable().exactOptional(),
    FoldersAddedTo: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the folders added to.' })
      .exactOptional(),
    FoldersRemovedFrom: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the folders removed from.' })
      .exactOptional(),
    IsEmpty: z.boolean().meta({ readOnly: true }).exactOptional(),
    ItemsAdded: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the items added.' })
      .exactOptional(),
    ItemsRemoved: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the items removed.' })
      .exactOptional(),
    ItemsUpdated: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the items updated.' })
      .exactOptional(),
  })
  .meta({ description: 'Class LibraryUpdateInfo.' })

export type LibraryUpdateInfo = z.infer<typeof LibraryUpdateInfoSchema>

export const ListingsProviderInfoSchema = z.strictObject({
  ChannelMappings: z.array(NameValuePairSchema).nullable().exactOptional(),
  Country: z.string().nullable().exactOptional(),
  EnableAllTuners: z.boolean().exactOptional(),
  EnabledTuners: z.array(z.string()).nullable().exactOptional(),
  Id: z.string().nullable().exactOptional(),
  KidsCategories: z.array(z.string()).nullable().exactOptional(),
  ListingsId: z.string().nullable().exactOptional(),
  MovieCategories: z.array(z.string()).nullable().exactOptional(),
  MoviePrefix: z.string().nullable().exactOptional(),
  NewsCategories: z.array(z.string()).nullable().exactOptional(),
  Password: z.string().nullable().exactOptional(),
  Path: z.string().nullable().exactOptional(),
  PreferredLanguage: z.string().nullable().exactOptional(),
  SportsCategories: z.array(z.string()).nullable().exactOptional(),
  Type: z.string().nullable().exactOptional(),
  UserAgent: z.string().nullable().exactOptional(),
  Username: z.string().nullable().exactOptional(),
  ZipCode: z.string().nullable().exactOptional(),
})

export type ListingsProviderInfo = z.infer<typeof ListingsProviderInfoSchema>

export const LiveStreamResponseSchema = z.strictObject({
  MediaSource: MediaSourceInfoSchema.exactOptional(),
})

export type LiveStreamResponse = z.infer<typeof LiveStreamResponseSchema>

export const LiveTvServiceStatusSchema = z.enum(['Ok', 'Unavailable'])

export type LiveTvServiceStatus = z.infer<typeof LiveTvServiceStatusSchema>

export const LiveTvServiceInfoSchema = z
  .strictObject({
    HasUpdateAvailable: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether this instance has update available.',
      })
      .exactOptional(),
    HomePageUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the home page URL.' })
      .exactOptional(),
    IsVisible: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is visible.' })
      .exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Status: LiveTvServiceStatusSchema.exactOptional(),
    StatusMessage: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the status message.' })
      .exactOptional(),
    Tuners: z.array(z.string()).nullable().exactOptional(),
    Version: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the version.' })
      .exactOptional(),
  })
  .meta({ description: 'Class ServiceInfo.' })

export type LiveTvServiceInfo = z.infer<typeof LiveTvServiceInfoSchema>

export const LiveTvInfoSchema = z.strictObject({
  EnabledUsers: z
    .array(z.string())
    .nullable()
    .meta({ description: 'Gets or sets the enabled users.' })
    .exactOptional(),
  IsEnabled: z
    .boolean()
    .meta({ description: 'Gets or sets a value indicating whether this instance is enabled.' })
    .exactOptional(),
  Services: z
    .array(LiveTvServiceInfoSchema)
    .nullable()
    .meta({ description: 'Gets or sets the services.' })
    .exactOptional(),
})

export type LiveTvInfo = z.infer<typeof LiveTvInfoSchema>

export const LocalizationOptionSchema = z.strictObject({
  Name: z.string().nullable().exactOptional(),
  Value: z.string().nullable().exactOptional(),
})

export type LocalizationOption = z.infer<typeof LocalizationOptionSchema>

export const LogFileSchema = z.strictObject({
  DateCreated: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Gets or sets the date created.' })
    .exactOptional(),
  DateModified: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Gets or sets the date modified.' })
    .exactOptional(),
  Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
  Size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Gets or sets the size.' })
    .exactOptional(),
})

export type LogFile = z.infer<typeof LogFileSchema>

export const MediaEncoderPathDtoSchema = z
  .strictObject({
    Path: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets media encoder path.' })
      .exactOptional(),
    PathType: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets media encoder path type.' })
      .exactOptional(),
  })
  .meta({ description: 'Media Encoder Path Dto.' })

export type MediaEncoderPathDto = z.infer<typeof MediaEncoderPathDtoSchema>

export const MediaPathDtoSchema = z
  .strictObject({
    Name: z.string().meta({ description: 'Gets or sets the name of the library.' }),
    Path: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the path to add.' })
      .exactOptional(),
    PathInfo: MediaPathInfoSchema.exactOptional(),
  })
  .meta({ description: 'Media Path dto.' })

export type MediaPathDto = z.infer<typeof MediaPathDtoSchema>

export const MediaUpdateInfoDtoSchema = z
  .strictObject({
    Path: z.string().nullable().meta({ description: 'Gets or sets media path.' }).exactOptional(),
    UpdateType: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets media update type.\r\nCreated, Modified, Deleted.' })
      .exactOptional(),
  })
  .meta({ description: 'Media Update Info Dto.' })

export type MediaUpdateInfoDto = z.infer<typeof MediaUpdateInfoDtoSchema>

export const ParentalRatingSchema = z
  .strictObject({
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Value: z.int32().meta({ description: 'Gets or sets the value.' }).exactOptional(),
  })
  .meta({ description: 'Class ParentalRating.' })

export type ParentalRating = z.infer<typeof ParentalRatingSchema>

export const MetadataEditorInfoSchema = z.strictObject({
  ContentType: z.string().nullable().exactOptional(),
  ContentTypeOptions: z.array(NameValuePairSchema).nullable().exactOptional(),
  Countries: z.array(CountryInfoSchema).nullable().exactOptional(),
  Cultures: z.array(CultureDtoSchema).nullable().exactOptional(),
  ExternalIdInfos: z.array(ExternalIdInfoSchema).nullable().exactOptional(),
  ParentalRatingOptions: z.array(ParentalRatingSchema).nullable().exactOptional(),
})

export type MetadataEditorInfo = z.infer<typeof MetadataEditorInfoSchema>

export const MetadataOptionsSchema = z
  .strictObject({
    DisabledImageFetchers: z.array(z.string()).nullable().exactOptional(),
    DisabledMetadataFetchers: z.array(z.string()).nullable().exactOptional(),
    DisabledMetadataSavers: z.array(z.string()).nullable().exactOptional(),
    ImageFetcherOrder: z.array(z.string()).nullable().exactOptional(),
    ItemType: z.string().nullable().exactOptional(),
    LocalMetadataReaderOrder: z.array(z.string()).nullable().exactOptional(),
    MetadataFetcherOrder: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ description: 'Class MetadataOptions.' })

export type MetadataOptions = z.infer<typeof MetadataOptionsSchema>

export const MetadataRefreshModeSchema = z.enum([
  'None',
  'ValidationOnly',
  'Default',
  'FullRefresh',
])

export type MetadataRefreshMode = z.infer<typeof MetadataRefreshModeSchema>

export const MovePlaylistItemRequestDtoSchema = z
  .strictObject({
    NewIndex: z.int32().meta({ description: 'Gets or sets the new position.' }).exactOptional(),
    PlaylistItemId: z
      .uuid()
      .meta({ description: 'Gets or sets the playlist identifier of the item.' })
      .exactOptional(),
  })
  .meta({ description: 'Class MovePlaylistItemRequestDto.' })

export type MovePlaylistItemRequestDto = z.infer<typeof MovePlaylistItemRequestDtoSchema>

export const MovieInfoSchema = z.strictObject({
  IndexNumber: z.int32().nullable().exactOptional(),
  IsAutomated: z.boolean().exactOptional(),
  MetadataCountryCode: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata country code.' })
    .exactOptional(),
  MetadataLanguage: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata language.' })
    .exactOptional(),
  Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
  ParentIndexNumber: z.int32().nullable().exactOptional(),
  Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
  PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  ProviderIds: z
    .record(z.string(), z.string())
    .nullable()
    .meta({ description: 'Gets or sets the provider ids.' })
    .exactOptional(),
  Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
})

export type MovieInfo = z.infer<typeof MovieInfoSchema>

export const MovieInfoRemoteSearchQuerySchema = z.strictObject({
  IncludeDisabledProviders: z
    .boolean()
    .meta({
      description: 'Gets or sets a value indicating whether disabled providers should be included.',
    })
    .exactOptional(),
  ItemId: z.uuid().exactOptional(),
  SearchInfo: MovieInfoSchema.exactOptional(),
  SearchProviderName: z
    .string()
    .nullable()
    .meta({ description: 'Will only search within the given provider when set.' })
    .exactOptional(),
})

export type MovieInfoRemoteSearchQuery = z.infer<typeof MovieInfoRemoteSearchQuerySchema>

export const MusicVideoInfoSchema = z.strictObject({
  Artists: z.array(z.string()).nullable().exactOptional(),
  IndexNumber: z.int32().nullable().exactOptional(),
  IsAutomated: z.boolean().exactOptional(),
  MetadataCountryCode: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata country code.' })
    .exactOptional(),
  MetadataLanguage: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata language.' })
    .exactOptional(),
  Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
  ParentIndexNumber: z.int32().nullable().exactOptional(),
  Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
  PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  ProviderIds: z
    .record(z.string(), z.string())
    .nullable()
    .meta({ description: 'Gets or sets the provider ids.' })
    .exactOptional(),
  Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
})

export type MusicVideoInfo = z.infer<typeof MusicVideoInfoSchema>

export const MusicVideoInfoRemoteSearchQuerySchema = z.strictObject({
  IncludeDisabledProviders: z
    .boolean()
    .meta({
      description: 'Gets or sets a value indicating whether disabled providers should be included.',
    })
    .exactOptional(),
  ItemId: z.uuid().exactOptional(),
  SearchInfo: MusicVideoInfoSchema.exactOptional(),
  SearchProviderName: z
    .string()
    .nullable()
    .meta({ description: 'Will only search within the given provider when set.' })
    .exactOptional(),
})

export type MusicVideoInfoRemoteSearchQuery = z.infer<typeof MusicVideoInfoRemoteSearchQuerySchema>

export const NewGroupRequestDtoSchema = z
  .strictObject({
    GroupName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the group name.' })
      .exactOptional(),
  })
  .meta({ description: 'Class NewGroupRequestDto.' })

export type NewGroupRequestDto = z.infer<typeof NewGroupRequestDtoSchema>

export const NextItemRequestDtoSchema = z
  .strictObject({
    PlaylistItemId: z
      .uuid()
      .meta({ description: 'Gets or sets the playing item identifier.' })
      .exactOptional(),
  })
  .meta({ description: 'Class NextItemRequestDto.' })

export type NextItemRequestDto = z.infer<typeof NextItemRequestDtoSchema>

export const NotificationLevelSchema = z.enum(['Normal', 'Warning', 'Error'])

export type NotificationLevel = z.infer<typeof NotificationLevelSchema>

export const NotificationDtoSchema = z
  .strictObject({
    Date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the notification date.' })
      .exactOptional(),
    Description: z
      .string()
      .nullable()
      .meta({
        description: "Gets or sets the notification's description. Defaults to an empty string.",
      })
      .exactOptional(),
    Id: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the notification ID. Defaults to an empty string.' })
      .exactOptional(),
    IsRead: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the notification has been read. Defaults to false.',
      })
      .exactOptional(),
    Level: NotificationLevelSchema.exactOptional(),
    Name: z
      .string()
      .nullable()
      .meta({ description: "Gets or sets the notification's name. Defaults to an empty string." })
      .exactOptional(),
    Url: z
      .string()
      .nullable()
      .meta({ description: "Gets or sets the notification's URL. Defaults to an empty string." })
      .exactOptional(),
    UserId: z
      .string()
      .nullable()
      .meta({
        description: "Gets or sets the notification's user ID. Defaults to an empty string.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The notification DTO.' })

export type NotificationDto = z.infer<typeof NotificationDtoSchema>

export const NotificationResultDtoSchema = z
  .strictObject({
    Notifications: z
      .array(NotificationDtoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the current page of notifications.' })
      .exactOptional(),
    TotalRecordCount: z
      .int32()
      .meta({ description: 'Gets or sets the total number of notifications.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of notifications with the total record count for pagination.' })

export type NotificationResultDto = z.infer<typeof NotificationResultDtoSchema>

export const NotificationTypeInfoSchema = z.strictObject({
  Category: z.string().nullable().exactOptional(),
  Enabled: z.boolean().exactOptional(),
  IsBasedOnUserEvent: z.boolean().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Type: z.string().nullable().exactOptional(),
})

export type NotificationTypeInfo = z.infer<typeof NotificationTypeInfoSchema>

export const NotificationsSummaryDtoSchema = z
  .strictObject({
    MaxUnreadNotificationLevel: NotificationLevelSchema.exactOptional(),
    UnreadCount: z
      .int32()
      .meta({ description: 'Gets or sets the number of unread notifications.' })
      .exactOptional(),
  })
  .meta({ description: 'The notification summary DTO.' })

export type NotificationsSummaryDto = z.infer<typeof NotificationsSummaryDtoSchema>

export const ObjectGroupUpdateSchema = z
  .strictObject({
    Data: z
      .any()
      .nullable()
      .meta({ description: 'Gets the update data.', readOnly: true })
      .exactOptional(),
    GroupId: z
      .uuid()
      .meta({ description: 'Gets the group identifier.', readOnly: true })
      .exactOptional(),
    Type: GroupUpdateTypeSchema.exactOptional(),
  })
  .meta({ description: 'Class GroupUpdate.' })

export type ObjectGroupUpdate = z.infer<typeof ObjectGroupUpdateSchema>

export const OpenLiveStreamDtoSchema = z
  .strictObject({
    AudioStreamIndex: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the audio stream index.' })
      .exactOptional(),
    DeviceProfile: DeviceProfileSchema.exactOptional(),
    DirectPlayProtocols: z
      .array(MediaProtocolSchema)
      .nullable()
      .meta({ description: 'Gets or sets the device play protocols.' })
      .exactOptional(),
    EnableDirectPlay: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether to enable direct play.' })
      .exactOptional(),
    EnableDirectStream: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether to enale direct stream.' })
      .exactOptional(),
    ItemId: z.uuid().nullable().meta({ description: 'Gets or sets the item id.' }).exactOptional(),
    MaxAudioChannels: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the max audio channels.' })
      .exactOptional(),
    MaxStreamingBitrate: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the max streaming bitrate.' })
      .exactOptional(),
    OpenToken: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the open token.' })
      .exactOptional(),
    PlaySessionId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the play session id.' })
      .exactOptional(),
    StartTimeTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the start time in ticks.' })
      .exactOptional(),
    SubtitleStreamIndex: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the subtitle stream index.' })
      .exactOptional(),
    UserId: z.uuid().nullable().meta({ description: 'Gets or sets the user id.' }).exactOptional(),
  })
  .meta({ description: 'Open live stream dto.' })

export type OpenLiveStreamDto = z.infer<typeof OpenLiveStreamDtoSchema>

export const VersionInfoSchema = z
  .strictObject({
    VersionNumber: VersionSchema.exactOptional(),
    changelog: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the changelog for this version.' })
      .exactOptional(),
    checksum: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets a checksum for the binary.' })
      .exactOptional(),
    repositoryName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the repository name.' })
      .exactOptional(),
    repositoryUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the repository url.' })
      .exactOptional(),
    sourceUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the source URL.' })
      .exactOptional(),
    targetAbi: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the ABI that this version was built against.' })
      .exactOptional(),
    timestamp: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets a timestamp of when the binary was built.' })
      .exactOptional(),
    version: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the version.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines the MediaBrowser.Model.Updates.VersionInfo class.' })

export type VersionInfo = z.infer<typeof VersionInfoSchema>

export const PackageInfoSchema = z
  .strictObject({
    category: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the category.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'Gets or sets a long description of the plugin containing features or helpful explanations.',
      })
      .exactOptional(),
    guid: z
      .string()
      .nullable()
      .meta({
        description:
          'Gets or sets the guid of the assembly associated with this plugin.\r\nThis is used to identify the proper item for automatic updates.',
      })
      .exactOptional(),
    imageUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the image url for the package.' })
      .exactOptional(),
    name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    overview: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets a short overview of what the plugin does.' })
      .exactOptional(),
    owner: z.string().nullable().meta({ description: 'Gets or sets the owner.' }).exactOptional(),
    versions: z
      .array(VersionInfoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the versions.' })
      .exactOptional(),
  })
  .meta({ description: 'Class PackageInfo.' })

export type PackageInfo = z.infer<typeof PackageInfoSchema>

export const PathSubstitutionSchema = z
  .strictObject({
    From: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the value to substitute.' })
      .exactOptional(),
    To: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the value to substitution with.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines the MediaBrowser.Model.Configuration.PathSubstitution.' })

export type PathSubstitution = z.infer<typeof PathSubstitutionSchema>

export const PersonLookupInfoSchema = z.strictObject({
  IndexNumber: z.int32().nullable().exactOptional(),
  IsAutomated: z.boolean().exactOptional(),
  MetadataCountryCode: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata country code.' })
    .exactOptional(),
  MetadataLanguage: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata language.' })
    .exactOptional(),
  Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
  ParentIndexNumber: z.int32().nullable().exactOptional(),
  Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
  PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  ProviderIds: z
    .record(z.string(), z.string())
    .nullable()
    .meta({ description: 'Gets or sets the provider ids.' })
    .exactOptional(),
  Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
})

export type PersonLookupInfo = z.infer<typeof PersonLookupInfoSchema>

export const PersonLookupInfoRemoteSearchQuerySchema = z.strictObject({
  IncludeDisabledProviders: z
    .boolean()
    .meta({
      description: 'Gets or sets a value indicating whether disabled providers should be included.',
    })
    .exactOptional(),
  ItemId: z.uuid().exactOptional(),
  SearchInfo: PersonLookupInfoSchema.exactOptional(),
  SearchProviderName: z
    .string()
    .nullable()
    .meta({ description: 'Will only search within the given provider when set.' })
    .exactOptional(),
})

export type PersonLookupInfoRemoteSearchQuery = z.infer<
  typeof PersonLookupInfoRemoteSearchQuerySchema
>

export const PinRedeemResultSchema = z.strictObject({
  Success: z
    .boolean()
    .meta({
      description:
        'Gets or sets a value indicating whether this MediaBrowser.Model.Users.PinRedeemResult is success.',
    })
    .exactOptional(),
  UsersReset: z
    .array(z.string())
    .nullable()
    .meta({ description: 'Gets or sets the users reset.' })
    .exactOptional(),
})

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

export type PingRequestDto = z.infer<typeof PingRequestDtoSchema>

export const PlayCommandSchema = z
  .enum(['PlayNow', 'PlayNext', 'PlayLast', 'PlayInstantMix', 'PlayShuffle'])
  .meta({ description: 'Enum PlayCommand.' })

export type PlayCommand = z.infer<typeof PlayCommandSchema>

export const PlayRequestSchema = z
  .strictObject({
    AudioStreamIndex: z.int32().nullable().exactOptional(),
    ControllingUserId: z
      .uuid()
      .meta({ description: 'Gets or sets the controlling user identifier.' })
      .exactOptional(),
    ItemIds: z
      .array(z.uuid())
      .nullable()
      .meta({ description: 'Gets or sets the item ids.' })
      .exactOptional(),
    MediaSourceId: z.string().nullable().exactOptional(),
    PlayCommand: PlayCommandSchema.exactOptional(),
    StartIndex: z.int32().nullable().exactOptional(),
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
    SubtitleStreamIndex: z.int32().nullable().exactOptional(),
  })
  .meta({ description: 'Class PlayRequest.' })

export type PlayRequest = z.infer<typeof PlayRequestSchema>

export const PlayRequestDtoSchema = z
  .strictObject({
    PlayingItemPosition: z
      .int32()
      .meta({ description: 'Gets or sets the position of the playing item in the queue.' })
      .exactOptional(),
    PlayingQueue: z
      .array(z.uuid())
      .nullable()
      .meta({ description: 'Gets or sets the playing queue.' })
      .exactOptional(),
    StartPositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the start position ticks.' })
      .exactOptional(),
  })
  .meta({ description: 'Class PlayRequestDto.' })

export type PlayRequestDto = z.infer<typeof PlayRequestDtoSchema>

export const PlaybackErrorCodeSchema = z.enum([
  'NotAllowed',
  'NoCompatibleStream',
  'RateLimitExceeded',
])

export type PlaybackErrorCode = z.infer<typeof PlaybackErrorCodeSchema>

export const PlaybackInfoDtoSchema = z
  .strictObject({
    AllowAudioStreamCopy: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether to allow audio stream copy.' })
      .exactOptional(),
    AllowVideoStreamCopy: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets a value indicating whether to enable video stream copy.' })
      .exactOptional(),
    AudioStreamIndex: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the audio stream index.' })
      .exactOptional(),
    AutoOpenLiveStream: z
      .boolean()
      .nullable()
      .meta({
        description: 'Gets or sets a value indicating whether to auto open the live stream.',
      })
      .exactOptional(),
    DeviceProfile: DeviceProfileSchema.exactOptional(),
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
    LiveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the live stream id.' })
      .exactOptional(),
    MaxAudioChannels: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the max audio channels.' })
      .exactOptional(),
    MaxStreamingBitrate: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the max streaming bitrate.' })
      .exactOptional(),
    MediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the media source id.' })
      .exactOptional(),
    StartTimeTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the start time in ticks.' })
      .exactOptional(),
    SubtitleStreamIndex: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the subtitle stream index.' })
      .exactOptional(),
    UserId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the playback userId.' })
      .exactOptional(),
  })
  .meta({ description: 'Plabyback info dto.' })

export type PlaybackInfoDto = z.infer<typeof PlaybackInfoDtoSchema>

export const PlaybackInfoResponseSchema = z
  .strictObject({
    ErrorCode: PlaybackErrorCodeSchema.exactOptional(),
    MediaSources: z
      .array(MediaSourceInfoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the media sources.' })
      .exactOptional(),
    PlaySessionId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the play session identifier.' })
      .exactOptional(),
  })
  .meta({ description: 'Class PlaybackInfoResponse.' })

export type PlaybackInfoResponse = z.infer<typeof PlaybackInfoResponseSchema>

export const PlaybackProgressInfoSchema = z
  .strictObject({
    AspectRatio: z.string().nullable().exactOptional(),
    AudioStreamIndex: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the index of the audio stream.' })
      .exactOptional(),
    Brightness: z.int32().nullable().exactOptional(),
    CanSeek: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance can seek.' })
      .exactOptional(),
    IsMuted: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is muted.' })
      .exactOptional(),
    IsPaused: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is paused.' })
      .exactOptional(),
    Item: BaseItemDtoSchema.exactOptional(),
    ItemId: z.uuid().meta({ description: 'Gets or sets the item identifier.' }).exactOptional(),
    LiveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the live stream identifier.' })
      .exactOptional(),
    MediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the media version identifier.' })
      .exactOptional(),
    NowPlayingQueue: z.array(QueueItemSchema).nullable().exactOptional(),
    PlayMethod: PlayMethodSchema.exactOptional(),
    PlaySessionId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the play session identifier.' })
      .exactOptional(),
    PlaybackStartTimeTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    PlaylistItemId: z.string().nullable().exactOptional(),
    PositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the position ticks.' })
      .exactOptional(),
    RepeatMode: RepeatModeSchema.exactOptional(),
    SessionId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the session id.' })
      .exactOptional(),
    SubtitleStreamIndex: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the index of the subtitle stream.' })
      .exactOptional(),
    VolumeLevel: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the volume level.' })
      .exactOptional(),
  })
  .meta({ description: 'Class PlaybackProgressInfo.' })

export type PlaybackProgressInfo = z.infer<typeof PlaybackProgressInfoSchema>

export const PlaybackStartInfoSchema = z
  .strictObject({
    AspectRatio: z.string().nullable().exactOptional(),
    AudioStreamIndex: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the index of the audio stream.' })
      .exactOptional(),
    Brightness: z.int32().nullable().exactOptional(),
    CanSeek: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance can seek.' })
      .exactOptional(),
    IsMuted: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is muted.' })
      .exactOptional(),
    IsPaused: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is paused.' })
      .exactOptional(),
    Item: BaseItemDtoSchema.exactOptional(),
    ItemId: z.uuid().meta({ description: 'Gets or sets the item identifier.' }).exactOptional(),
    LiveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the live stream identifier.' })
      .exactOptional(),
    MediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the media version identifier.' })
      .exactOptional(),
    NowPlayingQueue: z.array(QueueItemSchema).nullable().exactOptional(),
    PlayMethod: PlayMethodSchema.exactOptional(),
    PlaySessionId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the play session identifier.' })
      .exactOptional(),
    PlaybackStartTimeTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    PlaylistItemId: z.string().nullable().exactOptional(),
    PositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the position ticks.' })
      .exactOptional(),
    RepeatMode: RepeatModeSchema.exactOptional(),
    SessionId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the session id.' })
      .exactOptional(),
    SubtitleStreamIndex: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the index of the subtitle stream.' })
      .exactOptional(),
    VolumeLevel: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the volume level.' })
      .exactOptional(),
  })
  .meta({ description: 'Class PlaybackStartInfo.' })

export type PlaybackStartInfo = z.infer<typeof PlaybackStartInfoSchema>

export const PlaybackStopInfoSchema = z
  .strictObject({
    Failed: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether this MediaBrowser.Model.Session.PlaybackStopInfo is failed.',
      })
      .exactOptional(),
    Item: BaseItemDtoSchema.exactOptional(),
    ItemId: z.uuid().meta({ description: 'Gets or sets the item identifier.' }).exactOptional(),
    LiveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the live stream identifier.' })
      .exactOptional(),
    MediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the media version identifier.' })
      .exactOptional(),
    NextMediaType: z.string().nullable().exactOptional(),
    NowPlayingQueue: z.array(QueueItemSchema).nullable().exactOptional(),
    PlaySessionId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the play session identifier.' })
      .exactOptional(),
    PlaylistItemId: z.string().nullable().exactOptional(),
    PositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the position ticks.' })
      .exactOptional(),
    SessionId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the session id.' })
      .exactOptional(),
  })
  .meta({ description: 'Class PlaybackStopInfo.' })

export type PlaybackStopInfo = z.infer<typeof PlaybackStopInfoSchema>

export const PlaylistCreationResultSchema = z.strictObject({
  Id: z.string().nullable().meta({ readOnly: true }).exactOptional(),
})

export type PlaylistCreationResult = z.infer<typeof PlaylistCreationResultSchema>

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

export type PlaystateCommand = z.infer<typeof PlaystateCommandSchema>

export const PlaystateRequestSchema = z.strictObject({
  Command: PlaystateCommandSchema.exactOptional(),
  ControllingUserId: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the controlling user identifier.' })
    .exactOptional(),
  SeekPositionTicks: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
})

export type PlaystateRequest = z.infer<typeof PlaystateRequestSchema>

export const PluginStatusSchema = z
  .enum(['Active', 'Restart', 'Deleted', 'Superceded', 'Malfunctioned', 'NotSupported', 'Disabled'])
  .meta({ description: 'Plugin load status.' })

export type PluginStatus = z.infer<typeof PluginStatusSchema>

export const PluginInfoSchema = z
  .strictObject({
    CanUninstall: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether the plugin can be uninstalled.',
      })
      .exactOptional(),
    ConfigurationFileName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the configuration file.' })
      .exactOptional(),
    Description: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the description.' })
      .exactOptional(),
    HasImage: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether this plugin has a valid image.',
      })
      .exactOptional(),
    Id: z.uuid().meta({ description: 'Gets or sets the unique id.' }).exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Status: PluginStatusSchema.exactOptional(),
    Version: VersionSchema.exactOptional(),
  })
  .meta({
    description:
      'This is a serializable stub class that is used by the api to provide information about installed plugins.',
  })

export type PluginInfo = z.infer<typeof PluginInfoSchema>

export const PluginSecurityInfoSchema = z
  .strictObject({
    IsMbSupporter: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether is mb supporter.' })
      .exactOptional(),
    SupporterKey: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the supporter key.' })
      .exactOptional(),
  })
  .meta({ description: 'Plugin security info.' })

export type PluginSecurityInfo = z.infer<typeof PluginSecurityInfoSchema>

export const PreviousItemRequestDtoSchema = z
  .strictObject({
    PlaylistItemId: z
      .uuid()
      .meta({ description: 'Gets or sets the playing item identifier.' })
      .exactOptional(),
  })
  .meta({ description: 'Class PreviousItemRequestDto.' })

export type PreviousItemRequestDto = z.infer<typeof PreviousItemRequestDtoSchema>

export const ProblemDetailsSchema = z
  .looseObject({
    detail: z.string().nullable().exactOptional(),
    instance: z.string().nullable().exactOptional(),
    status: z.int32().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    type: z.string().nullable().exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
        z.any().safeParse(value).success,
    ),
  )

export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>

export const PublicSystemInfoSchema = z.strictObject({
  Id: z.string().nullable().meta({ description: 'Gets or sets the id.' }).exactOptional(),
  LocalAddress: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the local address.' })
    .exactOptional(),
  OperatingSystem: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the operating system.' })
    .exactOptional(),
  ProductName: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the product name. This is the AssemblyProduct name.' })
    .exactOptional(),
  ServerName: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the name of the server.' })
    .exactOptional(),
  StartupWizardCompleted: z
    .boolean()
    .nullable()
    .meta({
      description: 'Gets or sets a value indicating whether the startup wizard is completed.',
    })
    .exactOptional(),
  Version: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the server version.' })
    .exactOptional(),
})

export type PublicSystemInfo = z.infer<typeof PublicSystemInfoSchema>

export const QueryFiltersSchema = z.strictObject({
  Genres: z.array(NameGuidPairSchema).nullable().exactOptional(),
  Tags: z.array(z.string()).nullable().exactOptional(),
})

export type QueryFilters = z.infer<typeof QueryFiltersSchema>

export const QueryFiltersLegacySchema = z.strictObject({
  Genres: z.array(z.string()).nullable().exactOptional(),
  OfficialRatings: z.array(z.string()).nullable().exactOptional(),
  Tags: z.array(z.string()).nullable().exactOptional(),
  Years: z.array(z.int32()).nullable().exactOptional(),
})

export type QueryFiltersLegacy = z.infer<typeof QueryFiltersLegacySchema>

export const QueueRequestDtoSchema = z
  .strictObject({
    ItemIds: z
      .array(z.uuid())
      .nullable()
      .meta({ description: 'Gets or sets the items to enqueue.' })
      .exactOptional(),
    Mode: GroupQueueModeSchema.exactOptional(),
  })
  .meta({ description: 'Class QueueRequestDto.' })

export type QueueRequestDto = z.infer<typeof QueueRequestDtoSchema>

export const QuickConnectDtoSchema = z
  .strictObject({
    Token: z.string().meta({ description: 'Gets or sets the quick connect token.' }),
  })
  .meta({ description: 'The quick connect request body.' })

export type QuickConnectDto = z.infer<typeof QuickConnectDtoSchema>

export const QuickConnectResultSchema = z
  .strictObject({
    Authenticated: z
      .boolean()
      .meta({
        description: 'Gets a value indicating whether this request is authorized.',
        readOnly: true,
      })
      .exactOptional(),
    Authentication: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the private access token.' })
      .exactOptional(),
    Code: z
      .string()
      .nullable()
      .meta({
        description:
          'Gets or sets the user facing code used so the user can quickly differentiate this request from others.',
      })
      .exactOptional(),
    DateAdded: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Gets or sets the DateTime that this request was created.' })
      .exactOptional(),
    Error: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets an error message.' })
      .exactOptional(),
    Secret: z
      .string()
      .nullable()
      .meta({
        description:
          'Gets or sets the secret value used to uniquely identify this request. Can be used to retrieve authentication information.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Stores the result of an incoming quick connect request.' })

export type QuickConnectResult = z.infer<typeof QuickConnectResultSchema>

export const QuickConnectStateSchema = z
  .enum(['Unavailable', 'Available', 'Active'])
  .meta({ description: 'Quick connect state.' })

export type QuickConnectState = z.infer<typeof QuickConnectStateSchema>

export const RatingTypeSchema = z.enum(['Score', 'Likes'])

export type RatingType = z.infer<typeof RatingTypeSchema>

export const ReadyRequestDtoSchema = z
  .strictObject({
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
    PositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the position ticks.' })
      .exactOptional(),
    When: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets when the request has been made by the client.' })
      .exactOptional(),
  })
  .meta({ description: 'Class ReadyRequest.' })

export type ReadyRequestDto = z.infer<typeof ReadyRequestDtoSchema>

export const RecommendationTypeSchema = z.enum([
  'SimilarToRecentlyPlayed',
  'SimilarToLikedItem',
  'HasDirectorFromRecentlyPlayed',
  'HasActorFromRecentlyPlayed',
  'HasLikedDirector',
  'HasLikedActor',
])

export type RecommendationType = z.infer<typeof RecommendationTypeSchema>

export const RecommendationDtoSchema = z.strictObject({
  BaselineItemName: z.string().nullable().exactOptional(),
  CategoryId: z.uuid().exactOptional(),
  Items: z.array(BaseItemDtoSchema).nullable().exactOptional(),
  RecommendationType: RecommendationTypeSchema.exactOptional(),
})

export type RecommendationDto = z.infer<typeof RecommendationDtoSchema>

export const RecordingStatusSchema = z.enum([
  'New',
  'InProgress',
  'Completed',
  'Cancelled',
  'ConflictedOk',
  'ConflictedNotOk',
  'Error',
])

export type RecordingStatus = z.infer<typeof RecordingStatusSchema>

export const RemoteImageInfoSchema = z
  .strictObject({
    CommunityRating: z
      .number()
      .nullable()
      .meta({ description: 'Gets or sets the community rating.' })
      .exactOptional(),
    Height: z.int32().nullable().meta({ description: 'Gets or sets the height.' }).exactOptional(),
    Language: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the language.' })
      .exactOptional(),
    ProviderName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the provider.' })
      .exactOptional(),
    RatingType: RatingTypeSchema.exactOptional(),
    ThumbnailUrl: z
      .string()
      .nullable()
      .meta({ description: 'Gets a url used for previewing a smaller version.' })
      .exactOptional(),
    Type: ImageTypeSchema.exactOptional(),
    Url: z.string().nullable().meta({ description: 'Gets or sets the URL.' }).exactOptional(),
    VoteCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the vote count.' })
      .exactOptional(),
    Width: z.int32().nullable().meta({ description: 'Gets or sets the width.' }).exactOptional(),
  })
  .meta({ description: 'Class RemoteImageInfo.' })

export type RemoteImageInfo = z.infer<typeof RemoteImageInfoSchema>

export const RemoteImageResultSchema = z
  .strictObject({
    Images: z
      .array(RemoteImageInfoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the images.' })
      .exactOptional(),
    Providers: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the providers.' })
      .exactOptional(),
    TotalRecordCount: z
      .int32()
      .meta({ description: 'Gets or sets the total record count.' })
      .exactOptional(),
  })
  .meta({ description: 'Class RemoteImageResult.' })

export type RemoteImageResult = z.infer<typeof RemoteImageResultSchema>

type RemoteSearchResultType = {
  AlbumArtist?: RemoteSearchResultType
  Artists?: RemoteSearchResultType[] | null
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

export const RemoteSearchResultSchema: z.ZodType<RemoteSearchResultType> = z.strictObject({
  AlbumArtist: z.lazy(() => RemoteSearchResultSchema).exactOptional(),
  Artists: z
    .array(z.lazy(() => RemoteSearchResultSchema))
    .nullable()
    .exactOptional(),
  ImageUrl: z.string().nullable().exactOptional(),
  IndexNumber: z.int32().nullable().exactOptional(),
  IndexNumberEnd: z.int32().nullable().exactOptional(),
  Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
  Overview: z.string().nullable().exactOptional(),
  ParentIndexNumber: z.int32().nullable().exactOptional(),
  PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  ProductionYear: z
    .int32()
    .nullable()
    .meta({ description: 'Gets or sets the year.' })
    .exactOptional(),
  ProviderIds: z
    .record(z.string(), z.string())
    .nullable()
    .meta({ description: 'Gets or sets the provider ids.' })
    .exactOptional(),
  SearchProviderName: z.string().nullable().exactOptional(),
})

export type RemoteSearchResult = z.infer<typeof RemoteSearchResultSchema>

export const RemoteSubtitleInfoSchema = z.strictObject({
  Author: z.string().nullable().exactOptional(),
  Comment: z.string().nullable().exactOptional(),
  CommunityRating: z.float32().nullable().exactOptional(),
  DateCreated: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  DownloadCount: z.int32().nullable().exactOptional(),
  Format: z.string().nullable().exactOptional(),
  Id: z.string().nullable().exactOptional(),
  IsHashMatch: z.boolean().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  ProviderName: z.string().nullable().exactOptional(),
  ThreeLetterISOLanguageName: z.string().nullable().exactOptional(),
})

export type RemoteSubtitleInfo = z.infer<typeof RemoteSubtitleInfoSchema>

export const RemoveFromPlaylistRequestDtoSchema = z
  .strictObject({
    PlaylistItemIds: z
      .array(z.uuid())
      .nullable()
      .meta({ description: 'Gets or sets the playlist identifiers ot the items.' })
      .exactOptional(),
  })
  .meta({ description: 'Class RemoveFromPlaylistRequestDto.' })

export type RemoveFromPlaylistRequestDto = z.infer<typeof RemoveFromPlaylistRequestDtoSchema>

export const RepositoryInfoSchema = z
  .strictObject({
    Enabled: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether the repository is enabled.' })
      .exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    Url: z.string().nullable().meta({ description: 'Gets or sets the URL.' }).exactOptional(),
  })
  .meta({ description: 'Class RepositoryInfo.' })

export type RepositoryInfo = z.infer<typeof RepositoryInfoSchema>

export const SearchHintSchema = z
  .strictObject({
    Album: z.string().nullable().meta({ description: 'Gets or sets the album.' }).exactOptional(),
    AlbumArtist: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the album artist.' })
      .exactOptional(),
    AlbumId: z.uuid().exactOptional(),
    Artists: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the artists.' })
      .exactOptional(),
    BackdropImageItemId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the backdrop image item identifier.' })
      .exactOptional(),
    BackdropImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the backdrop image tag.' })
      .exactOptional(),
    ChannelId: z
      .uuid()
      .meta({ description: 'Gets or sets the channel identifier.' })
      .exactOptional(),
    ChannelName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the channel.' })
      .exactOptional(),
    EndDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    EpisodeCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the episode count.' })
      .exactOptional(),
    Id: z.uuid().exactOptional(),
    IndexNumber: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the index number.' })
      .exactOptional(),
    IsFolder: z.boolean().nullable().exactOptional(),
    ItemId: z.uuid().meta({ description: 'Gets or sets the item id.' }).exactOptional(),
    MatchedTerm: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the matched term.' })
      .exactOptional(),
    MediaType: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the type of the media.' })
      .exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    ParentIndexNumber: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the parent index number.' })
      .exactOptional(),
    PrimaryImageAspectRatio: z
      .number()
      .nullable()
      .meta({ description: 'Gets or sets the primary image aspect ratio.' })
      .exactOptional(),
    PrimaryImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the image tag.' })
      .exactOptional(),
    ProductionYear: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the production year.' })
      .exactOptional(),
    RunTimeTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the run time ticks.' })
      .exactOptional(),
    Series: z.string().nullable().meta({ description: 'Gets or sets the series.' }).exactOptional(),
    SongCount: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the song count.' })
      .exactOptional(),
    StartDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    Status: z.string().nullable().exactOptional(),
    ThumbImageItemId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the thumb image item identifier.' })
      .exactOptional(),
    ThumbImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the thumb image tag.' })
      .exactOptional(),
    Type: z.string().nullable().meta({ description: 'Gets or sets the type.' }).exactOptional(),
  })
  .meta({ description: 'Class SearchHintResult.' })

export type SearchHint = z.infer<typeof SearchHintSchema>

export const SearchHintResultSchema = z
  .strictObject({
    SearchHints: z
      .array(SearchHintSchema)
      .nullable()
      .meta({ description: 'Gets or sets the search hints.' })
      .exactOptional(),
    TotalRecordCount: z
      .int32()
      .meta({ description: 'Gets or sets the total record count.' })
      .exactOptional(),
  })
  .meta({ description: 'Class SearchHintResult.' })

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

export type SeekRequestDto = z.infer<typeof SeekRequestDtoSchema>

export const SendCommandTypeSchema = z
  .enum(['Unpause', 'Pause', 'Stop', 'Seek'])
  .meta({ description: 'Enum SendCommandType.' })

export type SendCommandType = z.infer<typeof SendCommandTypeSchema>

export const SendCommandSchema = z
  .strictObject({
    Command: SendCommandTypeSchema.exactOptional(),
    EmittedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Gets the UTC time when this command has been emitted.',
        readOnly: true,
      })
      .exactOptional(),
    GroupId: z
      .uuid()
      .meta({ description: 'Gets the group identifier.', readOnly: true })
      .exactOptional(),
    PlaylistItemId: z
      .uuid()
      .meta({ description: 'Gets the playlist identifier of the playing item.', readOnly: true })
      .exactOptional(),
    PositionTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets the position ticks.', readOnly: true })
      .exactOptional(),
    When: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the UTC time when to execute the command.' })
      .exactOptional(),
  })
  .meta({ description: 'Class SendCommand.' })

export type SendCommand = z.infer<typeof SendCommandSchema>

export const SeriesInfoSchema = z.strictObject({
  IndexNumber: z.int32().nullable().exactOptional(),
  IsAutomated: z.boolean().exactOptional(),
  MetadataCountryCode: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata country code.' })
    .exactOptional(),
  MetadataLanguage: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata language.' })
    .exactOptional(),
  Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
  ParentIndexNumber: z.int32().nullable().exactOptional(),
  Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
  PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  ProviderIds: z
    .record(z.string(), z.string())
    .nullable()
    .meta({ description: 'Gets or sets the provider ids.' })
    .exactOptional(),
  Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
})

export type SeriesInfo = z.infer<typeof SeriesInfoSchema>

export const SeriesInfoRemoteSearchQuerySchema = z.strictObject({
  IncludeDisabledProviders: z
    .boolean()
    .meta({
      description: 'Gets or sets a value indicating whether disabled providers should be included.',
    })
    .exactOptional(),
  ItemId: z.uuid().exactOptional(),
  SearchInfo: SeriesInfoSchema.exactOptional(),
  SearchProviderName: z
    .string()
    .nullable()
    .meta({ description: 'Will only search within the given provider when set.' })
    .exactOptional(),
})

export type SeriesInfoRemoteSearchQuery = z.infer<typeof SeriesInfoRemoteSearchQuerySchema>

export const SeriesStatusSchema = z
  .enum(['Continuing', 'Ended'])
  .meta({ description: 'Enum SeriesStatus.' })

export type SeriesStatus = z.infer<typeof SeriesStatusSchema>

export const SeriesTimerInfoDtoSchema = z
  .strictObject({
    ChannelId: z.uuid().meta({ description: 'ChannelId of the recording.' }).exactOptional(),
    ChannelName: z
      .string()
      .nullable()
      .meta({ description: 'ChannelName of the recording.' })
      .exactOptional(),
    ChannelPrimaryImageTag: z.string().nullable().exactOptional(),
    DayPattern: DayPatternSchema.exactOptional(),
    Days: z
      .array(DayOfWeekSchema)
      .nullable()
      .meta({ description: 'Gets or sets the days.' })
      .exactOptional(),
    EndDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end date of the recording, in UTC.' })
      .exactOptional(),
    ExternalChannelId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the external channel identifier.' })
      .exactOptional(),
    ExternalId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the external identifier.' })
      .exactOptional(),
    ExternalProgramId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the external program identifier.' })
      .exactOptional(),
    Id: z.string().nullable().meta({ description: 'Id of the recording.' }).exactOptional(),
    ImageTags: z
      .record(z.string(), z.string())
      .nullable()
      .meta({ description: 'Gets or sets the image tags.' })
      .exactOptional(),
    IsPostPaddingRequired: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether this instance is post padding required.',
      })
      .exactOptional(),
    IsPrePaddingRequired: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether this instance is pre padding required.',
      })
      .exactOptional(),
    KeepUntil: KeepUntilSchema.exactOptional(),
    KeepUpTo: z.int32().exactOptional(),
    Name: z.string().nullable().meta({ description: 'Name of the recording.' }).exactOptional(),
    Overview: z
      .string()
      .nullable()
      .meta({ description: 'Description of the recording.' })
      .exactOptional(),
    ParentBackdropImageTags: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the parent backdrop image tags.' })
      .exactOptional(),
    ParentBackdropItemId: z
      .string()
      .nullable()
      .meta({
        description:
          'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
      })
      .exactOptional(),
    ParentPrimaryImageItemId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the parent primary image item identifier.' })
      .exactOptional(),
    ParentPrimaryImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the parent primary image tag.' })
      .exactOptional(),
    ParentThumbImageTag: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the parent thumb image tag.' })
      .exactOptional(),
    ParentThumbItemId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the parent thumb item id.' })
      .exactOptional(),
    PostPaddingSeconds: z
      .int32()
      .meta({ description: 'Gets or sets the post padding seconds.' })
      .exactOptional(),
    PrePaddingSeconds: z
      .int32()
      .meta({ description: 'Gets or sets the pre padding seconds.' })
      .exactOptional(),
    Priority: z.int32().meta({ description: 'Gets or sets the priority.' }).exactOptional(),
    ProgramId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the program identifier.' })
      .exactOptional(),
    RecordAnyChannel: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [record any channel].' })
      .exactOptional(),
    RecordAnyTime: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [record any time].' })
      .exactOptional(),
    RecordNewOnly: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [record new only].' })
      .exactOptional(),
    ServerId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the server identifier.' })
      .exactOptional(),
    ServiceName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the service.' })
      .exactOptional(),
    SkipEpisodesInLibrary: z.boolean().exactOptional(),
    StartDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start date of the recording, in UTC.' })
      .exactOptional(),
    Type: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'Class SeriesTimerInfoDto.' })

export type SeriesTimerInfoDto = z.infer<typeof SeriesTimerInfoDtoSchema>

export const SeriesTimerInfoDtoQueryResultSchema = z.strictObject({
  Items: z
    .array(SeriesTimerInfoDtoSchema)
    .nullable()
    .meta({ description: 'Gets or sets the items.' })
    .exactOptional(),
  StartIndex: z
    .int32()
    .meta({ description: 'The index of the first record in Items.' })
    .exactOptional(),
  TotalRecordCount: z
    .int32()
    .meta({ description: 'The total number of records available.' })
    .exactOptional(),
})

export type SeriesTimerInfoDtoQueryResult = z.infer<typeof SeriesTimerInfoDtoQueryResultSchema>

export const ServerConfigurationSchema = z
  .strictObject({
    ActivityLogRetentionDays: z
      .int32()
      .nullable()
      .meta({ description: 'Gets or sets the number of days we should retain activity logs.' })
      .exactOptional(),
    AutoDiscovery: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether Autodiscovery is enabled.' })
      .exactOptional(),
    AutoDiscoveryTracing: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether Autodiscovery tracing is enabled.',
      })
      .exactOptional(),
    BaseUrl: z.string().nullable().exactOptional(),
    CachePath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the cache path.' })
      .exactOptional(),
    CertificatePassword: z
      .string()
      .nullable()
      .meta({
        description:
          'Gets or sets the password required to access the X.509 certificate data in the file specified by MediaBrowser.Model.Configuration.ServerConfiguration.CertificatePath.',
      })
      .exactOptional(),
    CertificatePath: z
      .string()
      .nullable()
      .meta({
        description: 'Gets or sets the filesystem path of an X.509 certificate to use for SSL.',
      })
      .exactOptional(),
    CodecsUsed: z.array(z.string()).nullable().exactOptional(),
    ContentTypes: z.array(NameValuePairSchema).nullable().exactOptional(),
    CorsHosts: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the cors hosts.' })
      .exactOptional(),
    DisableLiveTvChannelUserDataName: z.boolean().exactOptional(),
    DisablePluginImages: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether plugin image should be disabled.',
      })
      .exactOptional(),
    DisplaySpecialsWithinSeasons: z.boolean().exactOptional(),
    EnableCaseSensitiveItemIds: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether [enable case sensitive item ids].',
      })
      .exactOptional(),
    EnableDashboardResponseCaching: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether [enable dashboard response caching].\r\nAllows potential contributors without visual studio to modify production dashboard code and test changes.',
      })
      .exactOptional(),
    EnableExternalContentInSuggestions: z.boolean().exactOptional(),
    EnableFolderView: z.boolean().exactOptional(),
    EnableGroupingIntoCollections: z.boolean().exactOptional(),
    EnableHttps: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether to use HTTPS.' })
      .exactOptional(),
    EnableIPV4: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether IPV4 capability is enabled.' })
      .exactOptional(),
    EnableIPV6: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether IPV6 capability is enabled.' })
      .exactOptional(),
    EnableMetrics: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether to enable prometheus metrics exporting.',
      })
      .exactOptional(),
    EnableMultiSocketBinding: z
      .boolean()
      .meta({
        description: 'Gets a value indicating whether multi-socket binding is available.',
        readOnly: true,
      })
      .exactOptional(),
    EnableNewOmdbSupport: z.boolean().exactOptional(),
    EnableNormalizedItemByNameIds: z.boolean().exactOptional(),
    EnableRemoteAccess: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether access outside of the LAN is permitted.',
      })
      .exactOptional(),
    EnableSSDPTracing: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether detailed ssdp logs are sent to the console/log.\r\n"Emby.Dlna": "Debug" must be set in logging.default.json for this property to work.',
      })
      .exactOptional(),
    EnableSimpleArtistDetection: z.boolean().exactOptional(),
    EnableSlowResponseWarning: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether slow server responses should be logged as a warning.',
      })
      .exactOptional(),
    EnableUPnP: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether to enable automatic port forwarding.',
      })
      .exactOptional(),
    GatewayMonitorPeriod: z
      .int32()
      .meta({
        description:
          'Gets or sets the time (in seconds) between the pings of SSDP gateway monitor.',
      })
      .exactOptional(),
    HDHomerunPortRange: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the ports that HDHomerun uses.' })
      .exactOptional(),
    HttpServerPortNumber: z
      .int32()
      .meta({ description: 'Gets or sets the HTTP server port number.' })
      .exactOptional(),
    HttpsPortNumber: z
      .int32()
      .meta({ description: 'Gets or sets the HTTPS server port number.' })
      .exactOptional(),
    IgnoreVirtualInterfaces: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether address names that match MediaBrowser.Model.Configuration.ServerConfiguration.VirtualInterfaceNames should be Ignore for the purposes of binding.',
      })
      .exactOptional(),
    ImageExtractionTimeoutMs: z.int32().exactOptional(),
    ImageSavingConvention: ImageSavingConventionSchema.exactOptional(),
    IsPortAuthorized: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether this instance is port authorized.',
      })
      .exactOptional(),
    IsRemoteIPFilterBlacklist: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether <seealso cref="P:MediaBrowser.Model.Configuration.ServerConfiguration.RemoteIPFilter" /> contains a blacklist or a whitelist. Default is a whitelist.',
      })
      .exactOptional(),
    IsStartupWizardCompleted: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is first run.' })
      .exactOptional(),
    KnownProxies: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the known proxies.' })
      .exactOptional(),
    LibraryMetadataRefreshConcurrency: z
      .int32()
      .meta({ description: 'Gets or sets the how many metadata refreshes can run concurrently.' })
      .exactOptional(),
    LibraryMonitorDelay: z
      .int32()
      .meta({
        description:
          'Gets or sets the delay in seconds that we will wait after a file system change to try and discover what has been added/removed\r\nSome delay is necessary with some items because their creation is not atomic.  It involves the creation of several\r\ndifferent directories and files.',
      })
      .exactOptional(),
    LibraryScanFanoutConcurrency: z
      .int32()
      .meta({ description: 'Gets or sets the how the library scan fans out.' })
      .exactOptional(),
    LocalNetworkAddresses: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'Gets or sets the interface addresses which Jellyfin will bind to. If empty, all interfaces will be used.',
      })
      .exactOptional(),
    LocalNetworkSubnets: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the subnets that are deemed to make up the LAN.' })
      .exactOptional(),
    LogFileRetentionDays: z
      .int32()
      .meta({ description: 'Gets or sets the number of days we should retain log files.' })
      .exactOptional(),
    MaxAudiobookResume: z
      .int32()
      .meta({
        description:
          'Gets or sets the remaining minutes of a book that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
      })
      .exactOptional(),
    MaxResumePct: z
      .int32()
      .meta({
        description:
          'Gets or sets the maximum percentage of an item that can be played while still saving playstate. If this percentage is crossed playstate will be reset to the beginning and the item will be marked watched.',
      })
      .exactOptional(),
    MetadataCountryCode: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata country code.' })
      .exactOptional(),
    MetadataNetworkPath: z.string().nullable().exactOptional(),
    MetadataOptions: z.array(MetadataOptionsSchema).nullable().exactOptional(),
    MetadataPath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the metadata path.' })
      .exactOptional(),
    MinAudiobookResume: z
      .int32()
      .meta({
        description:
          'Gets or sets the minimum minutes of a book that must be played in order for playstate to be updated.',
      })
      .exactOptional(),
    MinResumeDurationSeconds: z
      .int32()
      .meta({
        description:
          'Gets or sets the minimum duration that an item must have in order to be eligible for playstate updates..',
      })
      .exactOptional(),
    MinResumePct: z
      .int32()
      .meta({
        description:
          'Gets or sets the minimum percentage of an item that must be played in order for playstate to be updated.',
      })
      .exactOptional(),
    PathSubstitutions: z.array(PathSubstitutionSchema).nullable().exactOptional(),
    PluginRepositories: z.array(RepositoryInfoSchema).nullable().exactOptional(),
    PreferredMetadataLanguage: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the preferred metadata language.' })
      .exactOptional(),
    PreviousVersion: VersionSchema.exactOptional(),
    PreviousVersionStr: z
      .string()
      .nullable()
      .meta({
        description:
          "Gets or sets the stringified PreviousVersion to be stored/loaded,\r\nbecause System.Version itself isn't xml-serializable.",
      })
      .exactOptional(),
    PublicHttpsPort: z
      .int32()
      .meta({ description: 'Gets or sets the public HTTPS port.' })
      .exactOptional(),
    PublicPort: z
      .int32()
      .meta({ description: 'Gets or sets the public mapped port.' })
      .exactOptional(),
    PublishedServerUriBySubnet: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets PublishedServerUri to advertise for specific subnets.' })
      .exactOptional(),
    QuickConnectAvailable: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether quick connect is available for use on this server.',
      })
      .exactOptional(),
    RemoteClientBitrateLimit: z.int32().exactOptional(),
    RemoteIPFilter: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'Gets or sets the filter for remote IP connectivity. Used in conjuntion with <seealso cref="P:MediaBrowser.Model.Configuration.ServerConfiguration.IsRemoteIPFilterBlacklist" />.',
      })
      .exactOptional(),
    RemoveOldPlugins: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether older plugins should automatically be deleted from the plugin folder.',
      })
      .exactOptional(),
    RequireHttps: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the server should force connections over HTTPS.',
      })
      .exactOptional(),
    SSDPTracingFilter: z
      .string()
      .nullable()
      .meta({
        description:
          'Gets or sets a value indicating whether an IP address is to be used to filter the detailed ssdp logs that are being sent to the console/log.\r\nIf the setting "Emby.Dlna": "Debug" msut be set in logging.default.json for this property to work.',
      })
      .exactOptional(),
    SaveMetadataHidden: z.boolean().exactOptional(),
    ServerName: z.string().nullable().exactOptional(),
    SkipDeserializationForBasicTypes: z.boolean().exactOptional(),
    SlowResponseThresholdMs: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Gets or sets the threshold for the slow response time warning in ms.' })
      .exactOptional(),
    SortRemoveCharacters: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'Gets or sets characters to be removed from strings to create a sort name.',
      })
      .exactOptional(),
    SortRemoveWords: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets words to be removed from strings to create a sort name.' })
      .exactOptional(),
    SortReplaceCharacters: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          "Gets or sets characters to be replaced with a ' ' in strings to create a sort name.",
      })
      .exactOptional(),
    TrustAllIP6Interfaces: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether all IPv6 interfaces should be treated as on the internal network.\r\nDepending on the address range implemented ULA ranges might not be used.',
      })
      .exactOptional(),
    UDPPortRange: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets client udp port range.' })
      .exactOptional(),
    UDPSendCount: z
      .int32()
      .meta({ description: 'Gets or sets the number of times SSDP UDP messages are sent.' })
      .exactOptional(),
    UDPSendDelay: z
      .int32()
      .meta({ description: 'Gets or sets the delay between each groups of SSDP messages (in ms).' })
      .exactOptional(),
    UICulture: z.string().nullable().exactOptional(),
    UPnPCreateHttpPortMap: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the http port should be mapped as part of UPnP automatic port forwarding.',
      })
      .exactOptional(),
    UninstalledPlugins: z.array(z.string()).nullable().exactOptional(),
    VirtualInterfaceNames: z
      .string()
      .nullable()
      .meta({
        description:
          'Gets or sets a value indicating the interfaces that should be ignored. The list can be comma separated. <seealso cref="P:MediaBrowser.Model.Configuration.ServerConfiguration.IgnoreVirtualInterfaces" />.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the server configuration.' })

export type ServerConfiguration = z.infer<typeof ServerConfigurationSchema>

export const SetChannelMappingDtoSchema = z
  .strictObject({
    ProviderChannelId: z.string().meta({ description: 'Gets or sets the provider channel id.' }),
    ProviderId: z.string().meta({ description: 'Gets or sets the provider id.' }),
    TunerChannelId: z.string().meta({ description: 'Gets or sets the tuner channel id.' }),
  })
  .meta({ description: 'Set channel mapping dto.' })

export type SetChannelMappingDto = z.infer<typeof SetChannelMappingDtoSchema>

export const SetPlaylistItemRequestDtoSchema = z
  .strictObject({
    PlaylistItemId: z
      .uuid()
      .meta({ description: 'Gets or sets the playlist identifier of the playing item.' })
      .exactOptional(),
  })
  .meta({ description: 'Class SetPlaylistItemRequestDto.' })

export type SetPlaylistItemRequestDto = z.infer<typeof SetPlaylistItemRequestDtoSchema>

export const SetRepeatModeRequestDtoSchema = z
  .strictObject({ Mode: GroupRepeatModeSchema.exactOptional() })
  .meta({ description: 'Class SetRepeatModeRequestDto.' })

export type SetRepeatModeRequestDto = z.infer<typeof SetRepeatModeRequestDtoSchema>

export const SetShuffleModeRequestDtoSchema = z
  .strictObject({ Mode: GroupShuffleModeSchema.exactOptional() })
  .meta({ description: 'Class SetShuffleModeRequestDto.' })

export type SetShuffleModeRequestDto = z.infer<typeof SetShuffleModeRequestDtoSchema>

export const SpecialViewOptionDtoSchema = z
  .strictObject({
    Id: z.string().nullable().meta({ description: 'Gets or sets view option id.' }).exactOptional(),
    Name: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets view option name.' })
      .exactOptional(),
  })
  .meta({ description: 'Special view option dto.' })

export type SpecialViewOptionDto = z.infer<typeof SpecialViewOptionDtoSchema>

export const StartupConfigurationDtoSchema = z
  .strictObject({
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
    UICulture: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets UI language culture.' })
      .exactOptional(),
  })
  .meta({ description: 'The startup configuration DTO.' })

export type StartupConfigurationDto = z.infer<typeof StartupConfigurationDtoSchema>

export const StartupRemoteAccessDtoSchema = z
  .strictObject({
    EnableAutomaticPortMapping: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether enable automatic port mapping.',
      }),
    EnableRemoteAccess: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether enable remote access.' }),
  })
  .meta({ description: 'Startup remote access dto.' })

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

export type StartupUserDto = z.infer<typeof StartupUserDtoSchema>

export const SystemInfoSchema = z
  .strictObject({
    CachePath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the cache path.' })
      .exactOptional(),
    CanLaunchWebBrowser: z.boolean().exactOptional(),
    CanSelfRestart: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether this instance can self restart.',
      })
      .exactOptional(),
    CompletedInstallations: z
      .array(InstallationInfoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the completed installations.' })
      .exactOptional(),
    EncoderLocation: FFmpegLocationSchema.exactOptional(),
    HasPendingRestart: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether this instance has pending restart.',
      })
      .exactOptional(),
    HasUpdateAvailable: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether this instance has update available.',
      })
      .exactOptional(),
    Id: z.string().nullable().meta({ description: 'Gets or sets the id.' }).exactOptional(),
    InternalMetadataPath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the internal metadata path.' })
      .exactOptional(),
    IsShuttingDown: z.boolean().exactOptional(),
    ItemsByNamePath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the items by name path.' })
      .exactOptional(),
    LocalAddress: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the local address.' })
      .exactOptional(),
    LogPath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the log path.' })
      .exactOptional(),
    OperatingSystem: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the operating system.' })
      .exactOptional(),
    OperatingSystemDisplayName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the display name of the operating system.' })
      .exactOptional(),
    PackageName: z
      .string()
      .nullable()
      .meta({ description: 'Get or sets the package name.' })
      .exactOptional(),
    ProductName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the product name. This is the AssemblyProduct name.' })
      .exactOptional(),
    ProgramDataPath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the program data path.' })
      .exactOptional(),
    ServerName: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the name of the server.' })
      .exactOptional(),
    StartupWizardCompleted: z
      .boolean()
      .nullable()
      .meta({
        description: 'Gets or sets a value indicating whether the startup wizard is completed.',
      })
      .exactOptional(),
    SupportsLibraryMonitor: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether [supports library monitor].' })
      .exactOptional(),
    SystemArchitecture: ArchitectureSchema.exactOptional(),
    TranscodingTempPath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the transcode path.' })
      .exactOptional(),
    Version: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the server version.' })
      .exactOptional(),
    WebPath: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the web UI resources path.' })
      .exactOptional(),
    WebSocketPortNumber: z
      .int32()
      .meta({ description: 'Gets or sets the web socket port number.' })
      .exactOptional(),
  })
  .meta({ description: 'Class SystemInfo.' })

export type SystemInfo = z.infer<typeof SystemInfoSchema>

export const TaskCompletionStatusSchema = z
  .enum(['Completed', 'Failed', 'Cancelled', 'Aborted'])
  .meta({ description: 'Enum TaskCompletionStatus.' })

export type TaskCompletionStatus = z.infer<typeof TaskCompletionStatusSchema>

export const TaskResultSchema = z
  .strictObject({
    EndTimeUtc: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the end time UTC.' })
      .exactOptional(),
    ErrorMessage: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the error message.' })
      .exactOptional(),
    Id: z.string().nullable().meta({ description: 'Gets or sets the id.' }).exactOptional(),
    Key: z.string().nullable().meta({ description: 'Gets or sets the key.' }).exactOptional(),
    LongErrorMessage: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the long error message.' })
      .exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    StartTimeUtc: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the start time UTC.' })
      .exactOptional(),
    Status: TaskCompletionStatusSchema.exactOptional(),
  })
  .meta({ description: 'Class TaskExecutionInfo.' })

export type TaskResult = z.infer<typeof TaskResultSchema>

export const TaskStateSchema = z
  .enum(['Idle', 'Cancelling', 'Running'])
  .meta({ description: 'Enum TaskState.' })

export type TaskState = z.infer<typeof TaskStateSchema>

export const TaskTriggerInfoSchema = z
  .strictObject({
    DayOfWeek: DayOfWeekSchema.exactOptional(),
    IntervalTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the interval.' })
      .exactOptional(),
    MaxRuntimeTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the maximum runtime ticks.' })
      .exactOptional(),
    TimeOfDayTicks: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Gets or sets the time of day.' })
      .exactOptional(),
    Type: z.string().nullable().meta({ description: 'Gets or sets the type.' }).exactOptional(),
  })
  .meta({ description: 'Class TaskTriggerInfo.' })

export type TaskTriggerInfo = z.infer<typeof TaskTriggerInfoSchema>

export const TaskInfoSchema = z
  .strictObject({
    Category: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the category.' })
      .exactOptional(),
    CurrentProgressPercentage: z
      .number()
      .nullable()
      .meta({ description: 'Gets or sets the progress.' })
      .exactOptional(),
    Description: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the description.' })
      .exactOptional(),
    Id: z.string().nullable().meta({ description: 'Gets or sets the id.' }).exactOptional(),
    IsHidden: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether this instance is hidden.' })
      .exactOptional(),
    Key: z.string().nullable().meta({ description: 'Gets or sets the key.' }).exactOptional(),
    LastExecutionResult: TaskResultSchema.exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    State: TaskStateSchema.exactOptional(),
    Triggers: z
      .array(TaskTriggerInfoSchema)
      .nullable()
      .meta({ description: 'Gets or sets the triggers.' })
      .exactOptional(),
  })
  .meta({ description: 'Class TaskInfo.' })

export type TaskInfo = z.infer<typeof TaskInfoSchema>

export const TimerEventInfoSchema = z.strictObject({
  Id: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  ProgramId: z.uuid().nullable().exactOptional(),
})

export type TimerEventInfo = z.infer<typeof TimerEventInfoSchema>

export const TimerInfoDtoSchema = z.strictObject({
  ChannelId: z.uuid().meta({ description: 'ChannelId of the recording.' }).exactOptional(),
  ChannelName: z
    .string()
    .nullable()
    .meta({ description: 'ChannelName of the recording.' })
    .exactOptional(),
  ChannelPrimaryImageTag: z.string().nullable().exactOptional(),
  EndDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The end date of the recording, in UTC.' })
    .exactOptional(),
  ExternalChannelId: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the external channel identifier.' })
    .exactOptional(),
  ExternalId: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the external identifier.' })
    .exactOptional(),
  ExternalProgramId: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the external program identifier.' })
    .exactOptional(),
  ExternalSeriesTimerId: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the external series timer identifier.' })
    .exactOptional(),
  Id: z.string().nullable().meta({ description: 'Id of the recording.' }).exactOptional(),
  IsPostPaddingRequired: z
    .boolean()
    .meta({
      description:
        'Gets or sets a value indicating whether this instance is post padding required.',
    })
    .exactOptional(),
  IsPrePaddingRequired: z
    .boolean()
    .meta({
      description: 'Gets or sets a value indicating whether this instance is pre padding required.',
    })
    .exactOptional(),
  KeepUntil: KeepUntilSchema.exactOptional(),
  Name: z.string().nullable().meta({ description: 'Name of the recording.' }).exactOptional(),
  Overview: z
    .string()
    .nullable()
    .meta({ description: 'Description of the recording.' })
    .exactOptional(),
  ParentBackdropImageTags: z
    .array(z.string())
    .nullable()
    .meta({ description: 'Gets or sets the parent backdrop image tags.' })
    .exactOptional(),
  ParentBackdropItemId: z
    .string()
    .nullable()
    .meta({
      description:
        'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
    })
    .exactOptional(),
  PostPaddingSeconds: z
    .int32()
    .meta({ description: 'Gets or sets the post padding seconds.' })
    .exactOptional(),
  PrePaddingSeconds: z
    .int32()
    .meta({ description: 'Gets or sets the pre padding seconds.' })
    .exactOptional(),
  Priority: z.int32().meta({ description: 'Gets or sets the priority.' }).exactOptional(),
  ProgramId: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the program identifier.' })
    .exactOptional(),
  ProgramInfo: BaseItemDtoSchema.exactOptional(),
  RunTimeTicks: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Gets or sets the run time ticks.' })
    .exactOptional(),
  SeriesTimerId: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the series timer identifier.' })
    .exactOptional(),
  ServerId: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the server identifier.' })
    .exactOptional(),
  ServiceName: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the name of the service.' })
    .exactOptional(),
  StartDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start date of the recording, in UTC.' })
    .exactOptional(),
  Status: RecordingStatusSchema.exactOptional(),
  Type: z.string().nullable().exactOptional(),
})

export type TimerInfoDto = z.infer<typeof TimerInfoDtoSchema>

export const TimerInfoDtoQueryResultSchema = z.strictObject({
  Items: z
    .array(TimerInfoDtoSchema)
    .nullable()
    .meta({ description: 'Gets or sets the items.' })
    .exactOptional(),
  StartIndex: z
    .int32()
    .meta({ description: 'The index of the first record in Items.' })
    .exactOptional(),
  TotalRecordCount: z
    .int32()
    .meta({ description: 'The total number of records available.' })
    .exactOptional(),
})

export type TimerInfoDtoQueryResult = z.infer<typeof TimerInfoDtoQueryResultSchema>

export const TrailerInfoSchema = z.strictObject({
  IndexNumber: z.int32().nullable().exactOptional(),
  IsAutomated: z.boolean().exactOptional(),
  MetadataCountryCode: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata country code.' })
    .exactOptional(),
  MetadataLanguage: z
    .string()
    .nullable()
    .meta({ description: 'Gets or sets the metadata language.' })
    .exactOptional(),
  Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
  ParentIndexNumber: z.int32().nullable().exactOptional(),
  Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
  PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  ProviderIds: z
    .record(z.string(), z.string())
    .nullable()
    .meta({ description: 'Gets or sets the provider ids.' })
    .exactOptional(),
  Year: z.int32().nullable().meta({ description: 'Gets or sets the year.' }).exactOptional(),
})

export type TrailerInfo = z.infer<typeof TrailerInfoSchema>

export const TrailerInfoRemoteSearchQuerySchema = z.strictObject({
  IncludeDisabledProviders: z
    .boolean()
    .meta({
      description: 'Gets or sets a value indicating whether disabled providers should be included.',
    })
    .exactOptional(),
  ItemId: z.uuid().exactOptional(),
  SearchInfo: TrailerInfoSchema.exactOptional(),
  SearchProviderName: z
    .string()
    .nullable()
    .meta({ description: 'Will only search within the given provider when set.' })
    .exactOptional(),
})

export type TrailerInfoRemoteSearchQuery = z.infer<typeof TrailerInfoRemoteSearchQuerySchema>

export const TunerHostInfoSchema = z.strictObject({
  AllowHWTranscoding: z.boolean().exactOptional(),
  DeviceId: z.string().nullable().exactOptional(),
  EnableStreamLooping: z.boolean().exactOptional(),
  FriendlyName: z.string().nullable().exactOptional(),
  Id: z.string().nullable().exactOptional(),
  ImportFavoritesOnly: z.boolean().exactOptional(),
  Source: z.string().nullable().exactOptional(),
  TunerCount: z.int32().exactOptional(),
  Type: z.string().nullable().exactOptional(),
  Url: z.string().nullable().exactOptional(),
  UserAgent: z.string().nullable().exactOptional(),
})

export type TunerHostInfo = z.infer<typeof TunerHostInfoSchema>

export const UpdateLibraryOptionsDtoSchema = z
  .strictObject({
    Id: z.uuid().meta({ description: 'Gets or sets the library item id.' }).exactOptional(),
    LibraryOptions: LibraryOptionsSchema.exactOptional(),
  })
  .meta({ description: 'Update library options dto.' })

export type UpdateLibraryOptionsDto = z.infer<typeof UpdateLibraryOptionsDtoSchema>

export const UpdateUserEasyPasswordSchema = z
  .strictObject({
    NewPassword: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the new sha1-hashed password.' })
      .exactOptional(),
    NewPw: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the new password.' })
      .exactOptional(),
    ResetPassword: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether to reset the password.' })
      .exactOptional(),
  })
  .meta({ description: 'The update user easy password request body.' })

export type UpdateUserEasyPassword = z.infer<typeof UpdateUserEasyPasswordSchema>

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

export type UpdateUserPassword = z.infer<typeof UpdateUserPasswordSchema>

export const UploadSubtitleDtoSchema = z
  .strictObject({
    Data: z.string().meta({ description: 'Gets or sets the subtitle data.' }),
    Format: z.string().meta({ description: 'Gets or sets the subtitle format.' }),
    IsForced: z
      .boolean()
      .meta({ description: 'Gets or sets a value indicating whether the subtitle is forced.' }),
    Language: z.string().meta({ description: 'Gets or sets the subtitle language.' }),
  })
  .meta({ description: 'Upload subtitles dto.' })

export type UploadSubtitleDto = z.infer<typeof UploadSubtitleDtoSchema>

export const UtcTimeResponseSchema = z
  .strictObject({
    RequestReceptionTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets the UTC time when request has been received.', readOnly: true })
      .exactOptional(),
    ResponseTransmissionTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets the UTC time when response has been sent.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Class UtcTimeResponse.' })

export type UtcTimeResponse = z.infer<typeof UtcTimeResponseSchema>

export const ValidatePathDtoSchema = z
  .strictObject({
    IsFile: z
      .boolean()
      .nullable()
      .meta({ description: 'Gets or sets is path file.' })
      .exactOptional(),
    Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
    ValidateWritable: z
      .boolean()
      .meta({
        description: 'Gets or sets a value indicating whether validate if path is writable.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Validate path object.' })

export type ValidatePathDto = z.infer<typeof ValidatePathDtoSchema>

export const VirtualFolderInfoSchema = z
  .strictObject({
    CollectionType: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the type of the collection.' })
      .exactOptional(),
    ItemId: z
      .string()
      .nullable()
      .meta({ description: 'Gets or sets the item identifier.' })
      .exactOptional(),
    LibraryOptions: LibraryOptionsSchema.exactOptional(),
    Locations: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Gets or sets the locations.' })
      .exactOptional(),
    Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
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

export type VirtualFolderInfo = z.infer<typeof VirtualFolderInfoSchema>

export const WakeOnLanInfoSchema = z
  .strictObject({
    MacAddress: z
      .string()
      .nullable()
      .meta({ description: 'Gets the MAC address of the device.' })
      .exactOptional(),
    Port: z.int32().meta({ description: 'Gets or sets the wake-on-LAN port.' }).exactOptional(),
  })
  .meta({ description: 'Provides the MAC address and port for wake-on-LAN functionality.' })

export type WakeOnLanInfo = z.infer<typeof WakeOnLanInfoSchema>

export const CustomAuthenticationSecurityScheme = {
  description: 'API key header parameter',
  in: 'header',
  name: 'X-Emby-Authorization',
  type: 'apiKey',
}

export const getAlbumsIdInstantMixHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getAlbumsItemIdSimilarHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    excludeArtistIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({ description: 'Exclude artist ids.' }),
      )
      .exactOptional(),
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
          }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getArtistsHandler = defineHandler({
  query: z.object({
    minCommunityRating: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional filter by minimum community rating.' }),
      )
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    searchTerm: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Search term.' })
      .exactOptional(),
    parentId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
      })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    excludeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    includeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    filters: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFilterSchema),
          )
          .nullable()
          .meta({ description: 'Optional. Specify additional filters to apply.' }),
      )
      .exactOptional(),
    isFavorite: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are marked as favorite, or not.' }),
      )
      .exactOptional(),
    mediaTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: 'Optional filter by MediaType. Allows multiple, comma delimited.' }),
      )
      .exactOptional(),
    genres: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    genreIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    officialRatings: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    years: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional, include user data.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional, the max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    person: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. If specified, results will be filtered to include only those containing the specified person.',
      })
      .exactOptional(),
    personIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified person ids.',
          }),
      )
      .exactOptional(),
    personTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
          }),
      )
      .exactOptional(),
    studios: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    studioIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    userId: z.uuid().nullable().meta({ description: 'User id.' }).exactOptional(),
    nameStartsWithOrGreater: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
      })
      .exactOptional(),
    nameStartsWith: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is sorted equally than a given input string.',
      })
      .exactOptional(),
    nameLessThan: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is equally or lesser than a given input string.',
      })
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .default(true)
          .meta({ description: 'Optional, include image information in output.' }),
      )
      .exactOptional(),
    enableTotalRecordCount: z
      .stringbool()
      .default(true)
      .meta({ description: 'Total record count.' })
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getArtistsAlbumArtistsHandler = defineHandler({
  query: z.object({
    minCommunityRating: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional filter by minimum community rating.' }),
      )
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    searchTerm: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Search term.' })
      .exactOptional(),
    parentId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
      })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    excludeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    includeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    filters: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFilterSchema),
          )
          .nullable()
          .meta({ description: 'Optional. Specify additional filters to apply.' }),
      )
      .exactOptional(),
    isFavorite: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are marked as favorite, or not.' }),
      )
      .exactOptional(),
    mediaTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: 'Optional filter by MediaType. Allows multiple, comma delimited.' }),
      )
      .exactOptional(),
    genres: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    genreIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    officialRatings: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    years: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional, include user data.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional, the max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    person: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. If specified, results will be filtered to include only those containing the specified person.',
      })
      .exactOptional(),
    personIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified person ids.',
          }),
      )
      .exactOptional(),
    personTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
          }),
      )
      .exactOptional(),
    studios: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    studioIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    userId: z.uuid().nullable().meta({ description: 'User id.' }).exactOptional(),
    nameStartsWithOrGreater: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
      })
      .exactOptional(),
    nameStartsWith: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is sorted equally than a given input string.',
      })
      .exactOptional(),
    nameLessThan: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is equally or lesser than a given input string.',
      })
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .default(true)
          .meta({ description: 'Optional, include image information in output.' }),
      )
      .exactOptional(),
    enableTotalRecordCount: z
      .stringbool()
      .default(true)
      .meta({ description: 'Total record count.' })
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getArtistsIdInstantMixHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getArtistsItemIdSimilarHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    excludeArtistIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({ description: 'Exclude artist ids.' }),
      )
      .exactOptional(),
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
          }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getArtistsNameHandler = defineHandler({
  param: z.object({ name: z.string().meta({ description: 'Studio name.' }) }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
  }),
  response: BaseItemDtoSchema,
})

export const getArtistsNameImagesImageTypeImageIndexHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'Artist name.' }),
    imageType: ImageTypeSchema,
    imageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Image index.' }),
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
  }),
})

export const headArtistsNameImagesImageTypeImageIndexHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'Artist name.' }),
    imageType: ImageTypeSchema,
    imageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Image index.' }),
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
  }),
})

export const getAudioItemIdHlsSegmentIdStreamAacHandler = defineHandler({
  param: z.object({
    itemId: z.string().meta({ description: 'The item id.' }),
    segmentId: z.string().meta({ description: 'The segment id.' }),
  }),
})

export const getAudioItemIdHlsSegmentIdStreamMp3Handler = defineHandler({
  param: z.object({
    itemId: z.string().meta({ description: 'The item id.' }),
    segmentId: z.string().meta({ description: 'The segment id.' }),
  }),
})

export const getAudioItemIdHls1PlaylistIdSegmentIdContainerHandler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'The item id.' }),
    playlistId: z.string().meta({ description: 'The playlist id.' }),
    segmentId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The segment id.' }),
    container: z
      .string()
      .meta({
        description:
          'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
      }),
  }),
  query: z.object({
    static: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          }),
      )
      .exactOptional(),
    params: z
      .string()
      .nullable()
      .meta({ description: 'The streaming parameters.' })
      .exactOptional(),
    tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
    deviceProfileId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The dlna device profile id to utilize.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    segmentContainer: z
      .string()
      .nullable()
      .meta({ description: 'The segment container.' })
      .exactOptional(),
    segmentLength: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The segment length.' }),
      )
      .exactOptional(),
    minSegments: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The minimum number of segments.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'The media version id, if playing an alternate version.' })
      .exactOptional(),
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    audioCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
      })
      .exactOptional(),
    enableAutoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          }),
      )
      .exactOptional(),
    allowVideoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
      )
      .exactOptional(),
    allowAudioStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
      )
      .exactOptional(),
    breakOnNonKeyFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' }),
      )
      .exactOptional(),
    audioSampleRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
      )
      .exactOptional(),
    maxAudioBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' }),
      )
      .exactOptional(),
    maxStreamingBitrate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum streaming bitrate.' }),
      )
      .exactOptional(),
    audioBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    audioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    profile: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
      })
      .exactOptional(),
    level: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
      })
      .exactOptional(),
    framerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    maxFramerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    copyTimestamps: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' }),
      )
      .exactOptional(),
    videoBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          }),
      )
      .exactOptional(),
    subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
    maxRefFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional.' }),
      )
      .exactOptional(),
    maxVideoBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' }),
      )
      .exactOptional(),
    requireAvc: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
      )
      .exactOptional(),
    deInterlace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' }),
      )
      .exactOptional(),
    requireNonAnamorphic: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
      )
      .exactOptional(),
    transcodingMaxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' }),
      )
      .exactOptional(),
    cpuCoreLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
      )
      .exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    enableMpegtsM2TsMode: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
      )
      .exactOptional(),
    videoCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
      })
      .exactOptional(),
    subtitleCodec: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
      .exactOptional(),
    transcodeReasons: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The transcoding reason.' })
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          }),
      )
      .exactOptional(),
    videoStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          }),
      )
      .exactOptional(),
    context: EncodingContextSchema.exactOptional(),
    streamOptions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' }),
      )
      .exactOptional(),
  }),
})

export const getAudioItemIdMainM3u8Handler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    static: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          }),
      )
      .exactOptional(),
    params: z
      .string()
      .nullable()
      .meta({ description: 'The streaming parameters.' })
      .exactOptional(),
    tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
    deviceProfileId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The dlna device profile id to utilize.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    segmentContainer: z
      .string()
      .nullable()
      .meta({ description: 'The segment container.' })
      .exactOptional(),
    segmentLength: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The segment length.' }),
      )
      .exactOptional(),
    minSegments: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The minimum number of segments.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'The media version id, if playing an alternate version.' })
      .exactOptional(),
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    audioCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
      })
      .exactOptional(),
    enableAutoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          }),
      )
      .exactOptional(),
    allowVideoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
      )
      .exactOptional(),
    allowAudioStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
      )
      .exactOptional(),
    breakOnNonKeyFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' }),
      )
      .exactOptional(),
    audioSampleRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
      )
      .exactOptional(),
    maxAudioBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' }),
      )
      .exactOptional(),
    maxStreamingBitrate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum streaming bitrate.' }),
      )
      .exactOptional(),
    audioBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    audioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    profile: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
      })
      .exactOptional(),
    level: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
      })
      .exactOptional(),
    framerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    maxFramerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    copyTimestamps: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' }),
      )
      .exactOptional(),
    videoBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          }),
      )
      .exactOptional(),
    subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
    maxRefFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional.' }),
      )
      .exactOptional(),
    maxVideoBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' }),
      )
      .exactOptional(),
    requireAvc: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
      )
      .exactOptional(),
    deInterlace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' }),
      )
      .exactOptional(),
    requireNonAnamorphic: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
      )
      .exactOptional(),
    transcodingMaxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' }),
      )
      .exactOptional(),
    cpuCoreLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
      )
      .exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    enableMpegtsM2TsMode: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
      )
      .exactOptional(),
    videoCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
      })
      .exactOptional(),
    subtitleCodec: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
      .exactOptional(),
    transcodeReasons: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The transcoding reason.' })
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          }),
      )
      .exactOptional(),
    videoStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          }),
      )
      .exactOptional(),
    context: EncodingContextSchema.exactOptional(),
    streamOptions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' }),
      )
      .exactOptional(),
  }),
})

export const getAudioItemIdMasterM3u8Handler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    static: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          }),
      )
      .exactOptional(),
    params: z
      .string()
      .nullable()
      .meta({ description: 'The streaming parameters.' })
      .exactOptional(),
    tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
    deviceProfileId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The dlna device profile id to utilize.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    segmentContainer: z
      .string()
      .nullable()
      .meta({ description: 'The segment container.' })
      .exactOptional(),
    segmentLength: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The segment length.' }),
      )
      .exactOptional(),
    minSegments: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The minimum number of segments.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .meta({ description: 'The media version id, if playing an alternate version.' }),
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    audioCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
      })
      .exactOptional(),
    enableAutoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          }),
      )
      .exactOptional(),
    allowVideoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
      )
      .exactOptional(),
    allowAudioStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
      )
      .exactOptional(),
    breakOnNonKeyFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' }),
      )
      .exactOptional(),
    audioSampleRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
      )
      .exactOptional(),
    maxAudioBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' }),
      )
      .exactOptional(),
    maxStreamingBitrate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum streaming bitrate.' }),
      )
      .exactOptional(),
    audioBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    audioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    profile: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
      })
      .exactOptional(),
    level: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
      })
      .exactOptional(),
    framerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    maxFramerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    copyTimestamps: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' }),
      )
      .exactOptional(),
    videoBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          }),
      )
      .exactOptional(),
    subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
    maxRefFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional.' }),
      )
      .exactOptional(),
    maxVideoBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' }),
      )
      .exactOptional(),
    requireAvc: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
      )
      .exactOptional(),
    deInterlace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' }),
      )
      .exactOptional(),
    requireNonAnamorphic: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
      )
      .exactOptional(),
    transcodingMaxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' }),
      )
      .exactOptional(),
    cpuCoreLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
      )
      .exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    enableMpegtsM2TsMode: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
      )
      .exactOptional(),
    videoCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
      })
      .exactOptional(),
    subtitleCodec: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
      .exactOptional(),
    transcodeReasons: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The transcoding reason.' })
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          }),
      )
      .exactOptional(),
    videoStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          }),
      )
      .exactOptional(),
    context: EncodingContextSchema.exactOptional(),
    streamOptions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' }),
      )
      .exactOptional(),
    enableAdaptiveBitrateStreaming: z
      .stringbool()
      .default(true)
      .meta({ description: 'Enable adaptive bitrate streaming.' })
      .exactOptional(),
  }),
})

export const headAudioItemIdMasterM3u8Handler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    static: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          }),
      )
      .exactOptional(),
    params: z
      .string()
      .nullable()
      .meta({ description: 'The streaming parameters.' })
      .exactOptional(),
    tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
    deviceProfileId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The dlna device profile id to utilize.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    segmentContainer: z
      .string()
      .nullable()
      .meta({ description: 'The segment container.' })
      .exactOptional(),
    segmentLength: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The segment length.' }),
      )
      .exactOptional(),
    minSegments: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The minimum number of segments.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .meta({ description: 'The media version id, if playing an alternate version.' }),
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    audioCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
      })
      .exactOptional(),
    enableAutoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          }),
      )
      .exactOptional(),
    allowVideoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
      )
      .exactOptional(),
    allowAudioStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
      )
      .exactOptional(),
    breakOnNonKeyFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' }),
      )
      .exactOptional(),
    audioSampleRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
      )
      .exactOptional(),
    maxAudioBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' }),
      )
      .exactOptional(),
    maxStreamingBitrate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum streaming bitrate.' }),
      )
      .exactOptional(),
    audioBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    audioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    profile: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
      })
      .exactOptional(),
    level: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
      })
      .exactOptional(),
    framerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    maxFramerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    copyTimestamps: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' }),
      )
      .exactOptional(),
    videoBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          }),
      )
      .exactOptional(),
    subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
    maxRefFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional.' }),
      )
      .exactOptional(),
    maxVideoBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' }),
      )
      .exactOptional(),
    requireAvc: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
      )
      .exactOptional(),
    deInterlace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' }),
      )
      .exactOptional(),
    requireNonAnamorphic: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
      )
      .exactOptional(),
    transcodingMaxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' }),
      )
      .exactOptional(),
    cpuCoreLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
      )
      .exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    enableMpegtsM2TsMode: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
      )
      .exactOptional(),
    videoCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
      })
      .exactOptional(),
    subtitleCodec: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
      .exactOptional(),
    transcodeReasons: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The transcoding reason.' })
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          }),
      )
      .exactOptional(),
    videoStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          }),
      )
      .exactOptional(),
    context: EncodingContextSchema.exactOptional(),
    streamOptions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' }),
      )
      .exactOptional(),
    enableAdaptiveBitrateStreaming: z
      .stringbool()
      .default(true)
      .meta({ description: 'Enable adaptive bitrate streaming.' })
      .exactOptional(),
  }),
})

export const getAudioItemIdStreamHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    container: z.string().nullable().meta({ description: 'The audio container.' }).exactOptional(),
    static: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          }),
      )
      .exactOptional(),
    params: z
      .string()
      .nullable()
      .meta({ description: 'The streaming parameters.' })
      .exactOptional(),
    tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
    deviceProfileId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The dlna device profile id to utilize.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    segmentContainer: z
      .string()
      .nullable()
      .meta({ description: 'The segment container.' })
      .exactOptional(),
    segmentLength: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The segment length.' }),
      )
      .exactOptional(),
    minSegments: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The minimum number of segments.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'The media version id, if playing an alternate version.' })
      .exactOptional(),
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    audioCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
      })
      .exactOptional(),
    enableAutoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          }),
      )
      .exactOptional(),
    allowVideoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
      )
      .exactOptional(),
    allowAudioStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
      )
      .exactOptional(),
    breakOnNonKeyFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' }),
      )
      .exactOptional(),
    audioSampleRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
      )
      .exactOptional(),
    maxAudioBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' }),
      )
      .exactOptional(),
    audioBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    audioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    profile: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
      })
      .exactOptional(),
    level: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
      })
      .exactOptional(),
    framerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    maxFramerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    copyTimestamps: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' }),
      )
      .exactOptional(),
    videoBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          }),
      )
      .exactOptional(),
    subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
    maxRefFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional.' }),
      )
      .exactOptional(),
    maxVideoBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' }),
      )
      .exactOptional(),
    requireAvc: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
      )
      .exactOptional(),
    deInterlace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' }),
      )
      .exactOptional(),
    requireNonAnamorphic: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
      )
      .exactOptional(),
    transcodingMaxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' }),
      )
      .exactOptional(),
    cpuCoreLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
      )
      .exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    enableMpegtsM2TsMode: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
      )
      .exactOptional(),
    videoCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
      })
      .exactOptional(),
    subtitleCodec: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
      .exactOptional(),
    transcodeReasons: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The transcoding reason.' })
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          }),
      )
      .exactOptional(),
    videoStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          }),
      )
      .exactOptional(),
    context: EncodingContextSchema.exactOptional(),
    streamOptions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' }),
      )
      .exactOptional(),
  }),
})

export const headAudioItemIdStreamHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    container: z.string().nullable().meta({ description: 'The audio container.' }).exactOptional(),
    static: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          }),
      )
      .exactOptional(),
    params: z
      .string()
      .nullable()
      .meta({ description: 'The streaming parameters.' })
      .exactOptional(),
    tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
    deviceProfileId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The dlna device profile id to utilize.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    segmentContainer: z
      .string()
      .nullable()
      .meta({ description: 'The segment container.' })
      .exactOptional(),
    segmentLength: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The segment length.' }),
      )
      .exactOptional(),
    minSegments: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The minimum number of segments.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'The media version id, if playing an alternate version.' })
      .exactOptional(),
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    audioCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
      })
      .exactOptional(),
    enableAutoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          }),
      )
      .exactOptional(),
    allowVideoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
      )
      .exactOptional(),
    allowAudioStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
      )
      .exactOptional(),
    breakOnNonKeyFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' }),
      )
      .exactOptional(),
    audioSampleRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
      )
      .exactOptional(),
    maxAudioBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' }),
      )
      .exactOptional(),
    audioBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    audioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    profile: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
      })
      .exactOptional(),
    level: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
      })
      .exactOptional(),
    framerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    maxFramerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    copyTimestamps: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' }),
      )
      .exactOptional(),
    videoBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          }),
      )
      .exactOptional(),
    subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
    maxRefFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional.' }),
      )
      .exactOptional(),
    maxVideoBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' }),
      )
      .exactOptional(),
    requireAvc: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
      )
      .exactOptional(),
    deInterlace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' }),
      )
      .exactOptional(),
    requireNonAnamorphic: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
      )
      .exactOptional(),
    transcodingMaxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' }),
      )
      .exactOptional(),
    cpuCoreLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
      )
      .exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    enableMpegtsM2TsMode: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
      )
      .exactOptional(),
    videoCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
      })
      .exactOptional(),
    subtitleCodec: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
      .exactOptional(),
    transcodeReasons: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The transcoding reason.' })
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          }),
      )
      .exactOptional(),
    videoStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          }),
      )
      .exactOptional(),
    context: EncodingContextSchema.exactOptional(),
    streamOptions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' }),
      )
      .exactOptional(),
  }),
})

export const getAudioItemIdStreamContainerHandler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'The item id.' }),
    container: z.string().meta({ description: 'The audio container.' }),
  }),
  query: z.object({
    static: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          }),
      )
      .exactOptional(),
    params: z
      .string()
      .nullable()
      .meta({ description: 'The streaming parameters.' })
      .exactOptional(),
    tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
    deviceProfileId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The dlna device profile id to utilize.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    segmentContainer: z
      .string()
      .nullable()
      .meta({ description: 'The segment container.' })
      .exactOptional(),
    segmentLength: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The segment lenght.' }),
      )
      .exactOptional(),
    minSegments: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The minimum number of segments.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'The media version id, if playing an alternate version.' })
      .exactOptional(),
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    audioCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
      })
      .exactOptional(),
    enableAutoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          }),
      )
      .exactOptional(),
    allowVideoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
      )
      .exactOptional(),
    allowAudioStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
      )
      .exactOptional(),
    breakOnNonKeyFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' }),
      )
      .exactOptional(),
    audioSampleRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
      )
      .exactOptional(),
    maxAudioBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' }),
      )
      .exactOptional(),
    audioBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    audioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    profile: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
      })
      .exactOptional(),
    level: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
      })
      .exactOptional(),
    framerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    maxFramerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    copyTimestamps: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' }),
      )
      .exactOptional(),
    videoBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          }),
      )
      .exactOptional(),
    subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
    maxRefFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional.' }),
      )
      .exactOptional(),
    maxVideoBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' }),
      )
      .exactOptional(),
    requireAvc: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
      )
      .exactOptional(),
    deInterlace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' }),
      )
      .exactOptional(),
    requireNonAnamorphic: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamporphic stream.' }),
      )
      .exactOptional(),
    transcodingMaxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' }),
      )
      .exactOptional(),
    cpuCoreLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
      )
      .exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    enableMpegtsM2TsMode: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
      )
      .exactOptional(),
    videoCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
      })
      .exactOptional(),
    subtitleCodec: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
      .exactOptional(),
    transcodeReasons: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The transcoding reason.' })
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          }),
      )
      .exactOptional(),
    videoStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          }),
      )
      .exactOptional(),
    context: EncodingContextSchema.exactOptional(),
    streamOptions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' }),
      )
      .exactOptional(),
  }),
})

export const headAudioItemIdStreamContainerHandler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'The item id.' }),
    container: z.string().meta({ description: 'The audio container.' }),
  }),
  query: z.object({
    static: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          }),
      )
      .exactOptional(),
    params: z
      .string()
      .nullable()
      .meta({ description: 'The streaming parameters.' })
      .exactOptional(),
    tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
    deviceProfileId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The dlna device profile id to utilize.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    segmentContainer: z
      .string()
      .nullable()
      .meta({ description: 'The segment container.' })
      .exactOptional(),
    segmentLength: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The segment lenght.' }),
      )
      .exactOptional(),
    minSegments: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The minimum number of segments.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'The media version id, if playing an alternate version.' })
      .exactOptional(),
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    audioCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
      })
      .exactOptional(),
    enableAutoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          }),
      )
      .exactOptional(),
    allowVideoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
      )
      .exactOptional(),
    allowAudioStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
      )
      .exactOptional(),
    breakOnNonKeyFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' }),
      )
      .exactOptional(),
    audioSampleRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
      )
      .exactOptional(),
    maxAudioBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' }),
      )
      .exactOptional(),
    audioBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    audioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    profile: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
      })
      .exactOptional(),
    level: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
      })
      .exactOptional(),
    framerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    maxFramerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    copyTimestamps: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' }),
      )
      .exactOptional(),
    videoBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          }),
      )
      .exactOptional(),
    subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
    maxRefFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional.' }),
      )
      .exactOptional(),
    maxVideoBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' }),
      )
      .exactOptional(),
    requireAvc: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
      )
      .exactOptional(),
    deInterlace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' }),
      )
      .exactOptional(),
    requireNonAnamorphic: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamporphic stream.' }),
      )
      .exactOptional(),
    transcodingMaxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' }),
      )
      .exactOptional(),
    cpuCoreLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
      )
      .exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    enableMpegtsM2TsMode: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
      )
      .exactOptional(),
    videoCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
      })
      .exactOptional(),
    subtitleCodec: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
      .exactOptional(),
    transcodeReasons: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The transcoding reason.' })
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          }),
      )
      .exactOptional(),
    videoStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          }),
      )
      .exactOptional(),
    context: EncodingContextSchema.exactOptional(),
    streamOptions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' }),
      )
      .exactOptional(),
  }),
})

export const getAudioItemIdUniversalHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    container: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: 'Optional. The audio container.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'The media version id, if playing an alternate version.' })
      .exactOptional(),
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    userId: z.uuid().nullable().meta({ description: 'Optional. The user id.' }).exactOptional(),
    audioCodec: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The audio codec to transcode to.' })
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels.' }),
      )
      .exactOptional(),
    transcodingAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description: 'Optional. The number of how many audio channels to transcode to.',
          }),
      )
      .exactOptional(),
    maxStreamingBitrate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum streaming bitrate.' }),
      )
      .exactOptional(),
    audioBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    transcodingContainer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The container to transcode to.' })
      .exactOptional(),
    transcodingProtocol: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The transcoding protocol.' })
      .exactOptional(),
    maxAudioSampleRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio sample rate.' }),
      )
      .exactOptional(),
    maxAudioBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' }),
      )
      .exactOptional(),
    enableRemoteMedia: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable remote media.' }),
      )
      .exactOptional(),
    breakOnNonKeyFrames: z
      .stringbool()
      .meta({ description: 'Optional. Whether to break on non key frames.' })
      .exactOptional(),
    enableRedirection: z
      .stringbool()
      .default(true)
      .meta({ description: 'Whether to enable redirection. Defaults to true.' })
      .exactOptional(),
  }),
})

export const headAudioItemIdUniversalHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    container: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: 'Optional. The audio container.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'The media version id, if playing an alternate version.' })
      .exactOptional(),
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    userId: z.uuid().nullable().meta({ description: 'Optional. The user id.' }).exactOptional(),
    audioCodec: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The audio codec to transcode to.' })
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels.' }),
      )
      .exactOptional(),
    transcodingAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description: 'Optional. The number of how many audio channels to transcode to.',
          }),
      )
      .exactOptional(),
    maxStreamingBitrate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum streaming bitrate.' }),
      )
      .exactOptional(),
    audioBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    transcodingContainer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The container to transcode to.' })
      .exactOptional(),
    transcodingProtocol: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The transcoding protocol.' })
      .exactOptional(),
    maxAudioSampleRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio sample rate.' }),
      )
      .exactOptional(),
    maxAudioBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' }),
      )
      .exactOptional(),
    enableRemoteMedia: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable remote media.' }),
      )
      .exactOptional(),
    breakOnNonKeyFrames: z
      .stringbool()
      .meta({ description: 'Optional. Whether to break on non key frames.' })
      .exactOptional(),
    enableRedirection: z
      .stringbool()
      .default(true)
      .meta({ description: 'Whether to enable redirection. Defaults to true.' })
      .exactOptional(),
  }),
})

export const getAuthKeysHandler = defineHandler({ response: AuthenticationInfoQueryResultSchema })

export const postAuthKeysHandler = defineHandler({
  query: z.object({
    app: z.string().meta({ description: 'Name of the app using the authentication key.' }),
  }),
})

export const deleteAuthKeysKeyHandler = defineHandler({
  param: z.object({ key: z.string().meta({ description: 'The access token to delete.' }) }),
})

export const getAuthPasswordResetProvidersHandler = defineHandler({
  response: z.array(NameIdPairSchema),
})

export const getAuthProvidersHandler = defineHandler({ response: z.array(NameIdPairSchema) })

export const getBrandingConfigurationHandler = defineHandler({ response: BrandingOptionsSchema })

export const getBrandingCssHandler = defineHandler({ response: z.string() })

export const getBrandingCssCssHandler = defineHandler({ response: z.string() })

export const getChannelsHandler = defineHandler({
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'User Id to filter by. Use System.Guid.Empty to not filter by user.' })
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    supportsLatestItems: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Filter by channels that support getting latest items.' }),
      )
      .exactOptional(),
    supportsMediaDeletion: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Filter by channels that support media deletion.' }),
      )
      .exactOptional(),
    isFavorite: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Filter by channels that are favorite.' }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getChannelsFeaturesHandler = defineHandler({
  response: z.array(ChannelFeaturesSchema),
})

export const getChannelsItemsLatestHandler = defineHandler({
  query: z.object({
    userId: z.uuid().nullable().meta({ description: 'Optional. User Id.' }).exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    filters: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFilterSchema),
          )
          .nullable()
          .meta({ description: 'Optional. Specify additional filters to apply.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    channelIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({ description: "Optional. Specify one or more channel id's, comma delimited." }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getChannelsChannelIdFeaturesHandler = defineHandler({
  param: z.object({ channelId: z.uuid().meta({ description: 'Channel id.' }) }),
  response: ChannelFeaturesSchema,
})

export const getChannelsChannelIdItemsHandler = defineHandler({
  param: z.object({ channelId: z.uuid().meta({ description: 'Channel Id.' }) }),
  query: z.object({
    folderId: z.uuid().nullable().meta({ description: 'Optional. Folder Id.' }).exactOptional(),
    userId: z.uuid().nullable().meta({ description: 'Optional. User Id.' }).exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    sortOrder: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Sort Order - Ascending,Descending.' })
      .exactOptional(),
    filters: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFilterSchema),
          )
          .nullable()
          .meta({ description: 'Optional. Specify additional filters to apply.' }),
      )
      .exactOptional(),
    sortBy: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
      })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const postCollectionsHandler = defineHandler({
  query: z.object({
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the collection.' })
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: 'Item Ids to add to the collection.' }),
      )
      .exactOptional(),
    parentId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Create the collection within a specific folder.' })
      .exactOptional(),
    isLocked: z
      .stringbool()
      .default(false)
      .meta({ description: 'Whether or not to lock the new collection.' })
      .exactOptional(),
  }),
  response: CollectionCreationResultSchema,
})

export const postCollectionsCollectionIdItemsHandler = defineHandler({
  param: z.object({ collectionId: z.uuid().meta({ description: 'The collection id.' }) }),
  query: z.object({
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .meta({ description: 'Item ids, comma delimited.' }),
  }),
})

export const deleteCollectionsCollectionIdItemsHandler = defineHandler({
  param: z.object({ collectionId: z.uuid().meta({ description: 'The collection id.' }) }),
  query: z.object({
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .meta({ description: 'Item ids, comma delimited.' }),
  }),
})

export const getDevicesHandler = defineHandler({
  query: z.object({
    supportsSync: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Gets or sets a value indicating whether [supports synchronize].' }),
      )
      .exactOptional(),
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Gets or sets the user identifier.' })
      .exactOptional(),
  }),
  response: DeviceInfoQueryResultSchema,
})

export const deleteDevicesHandler = defineHandler({
  query: z.object({ id: z.string().meta({ description: 'Device Id.' }) }),
})

export const getDevicesInfoHandler = defineHandler({
  query: z.object({ id: z.string().meta({ description: 'Device Id.' }) }),
  response: DeviceInfoSchema,
})

export const getDevicesOptionsHandler = defineHandler({
  query: z.object({ id: z.string().meta({ description: 'Device Id.' }) }),
  response: DeviceOptionsSchema,
})

export const postDevicesOptionsHandler = defineHandler({
  query: z.object({ id: z.string().meta({ description: 'Device Id.' }) }),
  json: DeviceOptionsSchema,
})

export const getDisplayPreferencesDisplayPreferencesIdHandler = defineHandler({
  param: z.object({
    displayPreferencesId: z.string().meta({ description: 'Display preferences id.' }),
  }),
  query: z.object({
    userId: z.uuid().meta({ description: 'User id.' }),
    client: z.string().meta({ description: 'Client.' }),
  }),
  response: DisplayPreferencesDtoSchema,
})

export const postDisplayPreferencesDisplayPreferencesIdHandler = defineHandler({
  param: z.object({
    displayPreferencesId: z.string().meta({ description: 'Display preferences id.' }),
  }),
  query: z.object({
    userId: z.uuid().meta({ description: 'User Id.' }),
    client: z.string().meta({ description: 'Client.' }),
  }),
  json: DisplayPreferencesDtoSchema,
})

export const getDlnaProfileInfosHandler = defineHandler({
  response: z.array(DeviceProfileInfoSchema),
})

export const postDlnaProfilesHandler = defineHandler({ json: DeviceProfileSchema })

export const getDlnaProfilesDefaultHandler = defineHandler({ response: DeviceProfileSchema })

export const getDlnaProfilesProfileIdHandler = defineHandler({
  param: z.object({ profileId: z.string().meta({ description: 'Profile Id.' }) }),
  response: DeviceProfileSchema,
})

export const postDlnaProfilesProfileIdHandler = defineHandler({
  param: z.object({ profileId: z.string().meta({ description: 'Profile id.' }) }),
  json: DeviceProfileSchema,
})

export const deleteDlnaProfilesProfileIdHandler = defineHandler({
  param: z.object({ profileId: z.string().meta({ description: 'Profile id.' }) }),
})

export const getDlnaIconsFileNameHandler = defineHandler({
  param: z.object({ fileName: z.string().meta({ description: 'The icon filename.' }) }),
})

export const getDlnaServerIdConnectionManagerHandler = defineHandler({
  param: z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }),
})

export const getDlnaServerIdConnectionManagerConnectionManagerHandler = defineHandler({
  param: z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }),
})

export const getDlnaServerIdConnectionManagerConnectionManagerXmlHandler = defineHandler({
  param: z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }),
})

export const postDlnaServerIdConnectionManagerControlHandler = defineHandler({
  param: z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }),
})

export const getDlnaServerIdContentDirectoryHandler = defineHandler({
  param: z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }),
})

export const getDlnaServerIdContentDirectoryContentDirectoryHandler = defineHandler({
  param: z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }),
})

export const getDlnaServerIdContentDirectoryContentDirectoryXmlHandler = defineHandler({
  param: z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }),
})

export const postDlnaServerIdContentDirectoryControlHandler = defineHandler({
  param: z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }),
})

export const getDlnaServerIdMediaReceiverRegistrarHandler = defineHandler({
  param: z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }),
})

export const postDlnaServerIdMediaReceiverRegistrarControlHandler = defineHandler({
  param: z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }),
})

export const getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarHandler = defineHandler({
  param: z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }),
})

export const getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXmlHandler = defineHandler({
  param: z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }),
})

export const getDlnaServerIdDescriptionHandler = defineHandler({
  param: z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }),
})

export const getDlnaServerIdDescriptionXmlHandler = defineHandler({
  param: z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) }),
})

export const getDlnaServerIdIconsFileNameHandler = defineHandler({
  param: z.object({
    serverId: z.string().meta({ description: 'Server UUID.' }),
    fileName: z.string().meta({ description: 'The icon filename.' }),
  }),
})

export const getEnvironmentDefaultDirectoryBrowserHandler = defineHandler({
  response: DefaultDirectoryBrowserInfoDtoSchema,
})

export const getEnvironmentDirectoryContentsHandler = defineHandler({
  query: z.object({
    path: z.string().meta({ description: 'The path.' }),
    includeFiles: z
      .stringbool()
      .default(false)
      .meta({
        description: 'An optional filter to include or exclude files from the results. true/false.',
      })
      .exactOptional(),
    includeDirectories: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'An optional filter to include or exclude folders from the results. true/false.',
      })
      .exactOptional(),
  }),
  response: z.array(FileSystemEntryInfoSchema),
})

export const getEnvironmentDrivesHandler = defineHandler({
  response: z.array(FileSystemEntryInfoSchema),
})

export const getEnvironmentNetworkSharesHandler = defineHandler({
  response: z.array(FileSystemEntryInfoSchema),
})

export const getEnvironmentParentPathHandler = defineHandler({
  query: z.object({ path: z.string().meta({ description: 'The path.' }) }),
  response: z.string(),
})

export const postEnvironmentValidatePathHandler = defineHandler({ json: ValidatePathDtoSchema })

export const getFallbackFontFontsHandler = defineHandler({ response: z.array(FontFileSchema) })

export const getFallbackFontFontsNameHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'The name of the fallback font file to get.' }),
  }),
})

export const getGenresHandler = defineHandler({
  query: z.object({
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    searchTerm: z.string().nullable().meta({ description: 'The search term.' }).exactOptional(),
    parentId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
      })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    excludeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    includeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered in based on item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    isFavorite: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are marked as favorite, or not.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional, the max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    userId: z.uuid().nullable().meta({ description: 'User id.' }).exactOptional(),
    nameStartsWithOrGreater: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
      })
      .exactOptional(),
    nameStartsWith: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is sorted equally than a given input string.',
      })
      .exactOptional(),
    nameLessThan: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is equally or lesser than a given input string.',
      })
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .default(true)
          .meta({ description: 'Optional, include image information in output.' }),
      )
      .exactOptional(),
    enableTotalRecordCount: z
      .stringbool()
      .default(true)
      .meta({ description: 'Optional. Include total record count.' })
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getGenresGenreNameHandler = defineHandler({
  param: z.object({ genreName: z.string().meta({ description: 'The genre name.' }) }),
  query: z.object({
    userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
  }),
  response: BaseItemDtoSchema,
})

export const getGenresNameImagesImageTypeHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'Genre name.' }),
    imageType: ImageTypeSchema,
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
    imageIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Image index.' }),
      )
      .exactOptional(),
  }),
})

export const headGenresNameImagesImageTypeHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'Genre name.' }),
    imageType: ImageTypeSchema,
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
    imageIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Image index.' }),
      )
      .exactOptional(),
  }),
})

export const getGenresNameImagesImageTypeImageIndexHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'Genre name.' }),
    imageType: ImageTypeSchema,
    imageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Image index.' }),
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
  }),
})

export const headGenresNameImagesImageTypeImageIndexHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'Genre name.' }),
    imageType: ImageTypeSchema,
    imageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Image index.' }),
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
  }),
})

export const getGetUtcTimeHandler = defineHandler({ response: UtcTimeResponseSchema })

export const getImagesGeneralHandler = defineHandler({ response: z.array(ImageByNameInfoSchema) })

export const getImagesGeneralNameTypeHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'The name of the image.' }),
    type: z.string().meta({ description: 'Image Type (primary, backdrop, logo, etc).' }),
  }),
})

export const getImagesMediaInfoHandler = defineHandler({ response: z.array(ImageByNameInfoSchema) })

export const getImagesMediaInfoThemeNameHandler = defineHandler({
  param: z.object({
    theme: z.string().meta({ description: 'The theme to get the image from.' }),
    name: z.string().meta({ description: 'The name of the image.' }),
  }),
})

export const getImagesRatingsHandler = defineHandler({ response: z.array(ImageByNameInfoSchema) })

export const getImagesRatingsThemeNameHandler = defineHandler({
  param: z.object({
    theme: z.string().meta({ description: 'The theme to get the image from.' }),
    name: z.string().meta({ description: 'The name of the image.' }),
  }),
})

export const getImagesRemoteHandler = defineHandler({
  query: z.object({ imageUrl: z.url().meta({ description: 'The image url.' }) }),
})

export const getItemsHandler = defineHandler({
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'The user id supplied as query parameter.' })
      .exactOptional(),
    maxOfficialRating: z
      .string()
      .nullable()
      .meta({ description: 'Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).' })
      .exactOptional(),
    hasThemeSong: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items with theme songs.' }),
      )
      .exactOptional(),
    hasThemeVideo: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items with theme videos.' }),
      )
      .exactOptional(),
    hasSubtitles: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional filter by items with subtitles.' }),
      )
      .exactOptional(),
    hasSpecialFeature: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items with special features.' }),
      )
      .exactOptional(),
    hasTrailer: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional filter by items with trailers.' }),
      )
      .exactOptional(),
    adjacentTo: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Return items that are siblings of a supplied item.' })
      .exactOptional(),
    parentIndexNumber: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional filter by parent index number.' }),
      )
      .exactOptional(),
    hasParentalRating: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description: 'Optional filter by items that have or do not have a parental rating.',
          }),
      )
      .exactOptional(),
    isHd: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are HD or not.' }),
      )
      .exactOptional(),
    is4K: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are 4K or not.' }),
      )
      .exactOptional(),
    locationTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LocationTypeSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    excludeLocationTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LocationTypeSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    isMissing: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are missing episodes or not.' }),
      )
      .exactOptional(),
    isUnaired: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are unaired episodes or not.' }),
      )
      .exactOptional(),
    minCommunityRating: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional filter by minimum community rating.' }),
      )
      .exactOptional(),
    minCriticRating: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional filter by minimum critic rating.' }),
      )
      .exactOptional(),
    minPremiereDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Optional. The minimum premiere date. Format = ISO.' })
      .exactOptional(),
    minDateLastSaved: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Optional. The minimum last saved date. Format = ISO.' })
      .exactOptional(),
    minDateLastSavedForUser: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'Optional. The minimum last saved date for the current user. Format = ISO.',
      })
      .exactOptional(),
    maxPremiereDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Optional. The maximum premiere date. Format = ISO.' })
      .exactOptional(),
    hasOverview: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that have an overview or not.' }),
      )
      .exactOptional(),
    hasImdbId: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that have an imdb id or not.' }),
      )
      .exactOptional(),
    hasTmdbId: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that have a tmdb id or not.' }),
      )
      .exactOptional(),
    hasTvdbId: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that have a tvdb id or not.' }),
      )
      .exactOptional(),
    excludeItemIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered by excluding item ids. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    recursive: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'When searching within folders, this determines whether or not the search will be recursive. true/false.',
          }),
      )
      .exactOptional(),
    searchTerm: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Filter based on a search term.' })
      .exactOptional(),
    sortOrder: z
      .string()
      .nullable()
      .meta({ description: 'Sort Order - Ascending,Descending.' })
      .exactOptional(),
    parentId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
      })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
          }),
      )
      .exactOptional(),
    excludeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    includeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    filters: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFilterSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional filters to apply. This allows multiple, comma delimited. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
          }),
      )
      .exactOptional(),
    isFavorite: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are marked as favorite, or not.' }),
      )
      .exactOptional(),
    mediaTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: 'Optional filter by MediaType. Allows multiple, comma delimited.' }),
      )
      .exactOptional(),
    imageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    sortBy: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
      })
      .exactOptional(),
    isPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are played, or not.' }),
      )
      .exactOptional(),
    genres: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    officialRatings: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    years: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional, include user data.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional, the max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    person: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. If specified, results will be filtered to include only those containing the specified person.',
      })
      .exactOptional(),
    personIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified person id.',
          }),
      )
      .exactOptional(),
    personTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
          }),
      )
      .exactOptional(),
    studios: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    artists: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    excludeArtistIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    artistIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
          }),
      )
      .exactOptional(),
    albumArtistIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
          }),
      )
      .exactOptional(),
    contributingArtistIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
          }),
      )
      .exactOptional(),
    albums: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    albumIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
          }),
      )
      .exactOptional(),
    videoTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoTypeSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    minOfficialRating: z
      .string()
      .nullable()
      .meta({ description: 'Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).' })
      .exactOptional(),
    isLocked: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are locked.' }),
      )
      .exactOptional(),
    isPlaceHolder: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are placeholders.' }),
      )
      .exactOptional(),
    hasOfficialRating: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that have official ratings.' }),
      )
      .exactOptional(),
    collapseBoxSetItems: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to hide items behind their boxsets.' }),
      )
      .exactOptional(),
    minWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Filter by the minimum width of the item.' }),
      )
      .exactOptional(),
    minHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Filter by the minimum height of the item.' }),
      )
      .exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Filter by the maximum width of the item.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Filter by the maximum height of the item.' }),
      )
      .exactOptional(),
    is3D: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are 3D, or not.' }),
      )
      .exactOptional(),
    seriesStatus: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SeriesStatusSchema),
          )
          .nullable()
          .meta({
            description: 'Optional filter by Series Status. Allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    nameStartsWithOrGreater: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
      })
      .exactOptional(),
    nameStartsWith: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is sorted equally than a given input string.',
      })
      .exactOptional(),
    nameLessThan: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is equally or lesser than a given input string.',
      })
      .exactOptional(),
    studioIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    genreIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    enableTotalRecordCount: z
      .stringbool()
      .default(true)
      .meta({ description: 'Optional. Enable the total record count.' })
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .default(true)
          .meta({ description: 'Optional, include image information in output.' }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const deleteItemsHandler = defineHandler({
  query: z.object({
    ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({ description: 'The item ids.' }),
      )
      .exactOptional(),
  }),
})

export const getItemsCountsHandler = defineHandler({
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: "Optional. Get counts from a specific user's library." })
      .exactOptional(),
    isFavorite: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Get counts of favorite items.' }),
      )
      .exactOptional(),
  }),
  response: ItemCountsSchema,
})

export const getItemsFiltersHandler = defineHandler({
  query: z.object({
    userId: z.uuid().nullable().meta({ description: 'Optional. User id.' }).exactOptional(),
    parentId: z.uuid().nullable().meta({ description: 'Optional. Parent id.' }).exactOptional(),
    includeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    mediaTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description: 'Optional. Filter by MediaType. Allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
  }),
  response: QueryFiltersLegacySchema,
})

export const getItemsFilters2Handler = defineHandler({
  query: z.object({
    userId: z.uuid().nullable().meta({ description: 'Optional. User id.' }).exactOptional(),
    parentId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
      })
      .exactOptional(),
    includeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    isAiring: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Is item airing.' }),
      )
      .exactOptional(),
    isMovie: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Is item movie.' }),
      )
      .exactOptional(),
    isSports: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Is item sports.' }),
      )
      .exactOptional(),
    isKids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Is item kids.' }),
      )
      .exactOptional(),
    isNews: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Is item news.' }),
      )
      .exactOptional(),
    isSeries: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Is item series.' }),
      )
      .exactOptional(),
    recursive: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Search recursive.' }),
      )
      .exactOptional(),
  }),
  response: QueryFiltersSchema,
})

export const postItemsRemoteSearchApplyItemIdHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'Item id.' }) }),
  query: z.object({
    replaceAllImages: z
      .stringbool()
      .default(true)
      .meta({ description: 'Optional. Whether or not to replace all images. Default: True.' })
      .exactOptional(),
  }),
  json: RemoteSearchResultSchema,
})

export const postItemsRemoteSearchBookHandler = defineHandler({
  json: BookInfoRemoteSearchQuerySchema,
  response: z.array(RemoteSearchResultSchema),
})

export const postItemsRemoteSearchBoxSetHandler = defineHandler({
  json: BoxSetInfoRemoteSearchQuerySchema,
  response: z.array(RemoteSearchResultSchema),
})

export const getItemsRemoteSearchImageHandler = defineHandler({
  query: z.object({
    imageUrl: z.string().meta({ description: 'The image url.' }),
    providerName: z.string().meta({ description: 'The provider name.' }),
  }),
})

export const postItemsRemoteSearchMovieHandler = defineHandler({
  json: MovieInfoRemoteSearchQuerySchema,
  response: z.array(RemoteSearchResultSchema),
})

export const postItemsRemoteSearchMusicAlbumHandler = defineHandler({
  json: AlbumInfoRemoteSearchQuerySchema,
  response: z.array(RemoteSearchResultSchema),
})

export const postItemsRemoteSearchMusicArtistHandler = defineHandler({
  json: ArtistInfoRemoteSearchQuerySchema,
  response: z.array(RemoteSearchResultSchema),
})

export const postItemsRemoteSearchMusicVideoHandler = defineHandler({
  json: MusicVideoInfoRemoteSearchQuerySchema,
  response: z.array(RemoteSearchResultSchema),
})

export const postItemsRemoteSearchPersonHandler = defineHandler({
  json: PersonLookupInfoRemoteSearchQuerySchema,
  response: z.array(RemoteSearchResultSchema),
})

export const postItemsRemoteSearchSeriesHandler = defineHandler({
  json: SeriesInfoRemoteSearchQuerySchema,
  response: z.array(RemoteSearchResultSchema),
})

export const postItemsRemoteSearchTrailerHandler = defineHandler({
  json: TrailerInfoRemoteSearchQuerySchema,
  response: z.array(RemoteSearchResultSchema),
})

export const getItemsIdInstantMixHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const postItemsItemIdHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  json: BaseItemDtoSchema,
})

export const deleteItemsItemIdHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
})

export const getItemsItemIdAncestorsHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
  }),
  response: z.array(BaseItemDtoSchema),
})

export const postItemsItemIdContentTypeHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    contentType: z
      .string()
      .nullable()
      .meta({ description: 'The content type of the item.' })
      .exactOptional(),
  }),
})

export const getItemsItemIdCriticReviewsHandler = defineHandler({
  param: z.object({ itemId: z.string() }),
  response: BaseItemDtoQueryResultSchema,
})

export const getItemsItemIdDownloadHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
})

export const getItemsItemIdExternalIdInfosHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'Item id.' }) }),
  response: z.array(ExternalIdInfoSchema),
})

export const getItemsItemIdFileHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
})

export const getItemsItemIdImagesHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'Item id.' }) }),
  response: z.array(ImageInfoSchema),
})

export const getItemsItemIdImagesImageTypeHandler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'Item id.' }),
    imageType: ImageTypeSchema,
  }),
  query: z.object({
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
    imageIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Image index.' }),
      )
      .exactOptional(),
  }),
})

export const postItemsItemIdImagesImageTypeHandler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'Item id.' }),
    imageType: ImageTypeSchema,
  }),
})

export const deleteItemsItemIdImagesImageTypeHandler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'Item id.' }),
    imageType: ImageTypeSchema,
  }),
  query: z.object({
    imageIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The image index.' }),
      )
      .exactOptional(),
  }),
})

export const headItemsItemIdImagesImageTypeHandler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'Item id.' }),
    imageType: ImageTypeSchema,
  }),
  query: z.object({
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
    imageIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Image index.' }),
      )
      .exactOptional(),
  }),
})

export const getItemsItemIdImagesImageTypeImageIndexHandler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'Item id.' }),
    imageType: ImageTypeSchema,
    imageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Image index.' }),
  }),
  query: z.object({
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
  }),
})

export const postItemsItemIdImagesImageTypeImageIndexHandler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'Item id.' }),
    imageType: ImageTypeSchema,
    imageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: '(Unused) Image index.' }),
  }),
})

export const deleteItemsItemIdImagesImageTypeImageIndexHandler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'Item id.' }),
    imageType: ImageTypeSchema,
    imageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The image index.' }),
  }),
})

export const headItemsItemIdImagesImageTypeImageIndexHandler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'Item id.' }),
    imageType: ImageTypeSchema,
    imageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Image index.' }),
  }),
  query: z.object({
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
  }),
})

export const postItemsItemIdImagesImageTypeImageIndexIndexHandler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'Item id.' }),
    imageType: ImageTypeSchema,
    imageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Old image index.' }),
  }),
  query: z.object({
    newIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'New image index.' })
      .exactOptional(),
  }),
})

export const getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountHandler =
  defineHandler({
    param: z.object({
      itemId: z.uuid().meta({ description: 'Item id.' }),
      imageType: ImageTypeSchema,
      maxWidth: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'The maximum image width to return.' }),
      maxHeight: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'The maximum image height to return.' }),
      tag: z
        .string()
        .meta({
          description:
            'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        }),
      format: ImageFormatSchema,
      percentPlayed: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      unplayedCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      imageIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'Image index.' }),
    }),
    query: z.object({
      width: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'The fixed image width to return.' }),
        )
        .exactOptional(),
      height: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'The fixed image height to return.' }),
        )
        .exactOptional(),
      quality: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({
              description:
                'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            }),
        )
        .exactOptional(),
      cropWhitespace: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({
              description:
                'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            }),
        )
        .exactOptional(),
      addPlayedIndicator: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
        )
        .exactOptional(),
      blur: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. Blur image.' }),
        )
        .exactOptional(),
      backgroundColor: z
        .string()
        .nullable()
        .meta({ description: 'Optional. Apply a background color for transparent images.' })
        .exactOptional(),
      foregroundLayer: z
        .string()
        .nullable()
        .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
        .exactOptional(),
    }),
  })

export const headItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountHandler =
  defineHandler({
    param: z.object({
      itemId: z.uuid().meta({ description: 'Item id.' }),
      imageType: ImageTypeSchema,
      maxWidth: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'The maximum image width to return.' }),
      maxHeight: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'The maximum image height to return.' }),
      tag: z
        .string()
        .meta({
          description:
            'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        }),
      format: ImageFormatSchema,
      percentPlayed: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      unplayedCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      imageIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'Image index.' }),
    }),
    query: z.object({
      width: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'The fixed image width to return.' }),
        )
        .exactOptional(),
      height: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'The fixed image height to return.' }),
        )
        .exactOptional(),
      quality: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({
              description:
                'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            }),
        )
        .exactOptional(),
      cropWhitespace: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({
              description:
                'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            }),
        )
        .exactOptional(),
      addPlayedIndicator: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
        )
        .exactOptional(),
      blur: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. Blur image.' }),
        )
        .exactOptional(),
      backgroundColor: z
        .string()
        .nullable()
        .meta({ description: 'Optional. Apply a background color for transparent images.' })
        .exactOptional(),
      foregroundLayer: z
        .string()
        .nullable()
        .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
        .exactOptional(),
    }),
  })

export const getItemsItemIdMetadataEditorHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  response: MetadataEditorInfoSchema,
})

export const getItemsItemIdPlaybackInfoHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({ userId: z.uuid().meta({ description: 'The user id.' }) }),
  response: PlaybackInfoResponseSchema,
})

export const postItemsItemIdPlaybackInfoHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
    maxStreamingBitrate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum streaming bitrate.' }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'The start time in ticks.' }),
      )
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The audio stream index.' }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The subtitle stream index.' }),
      )
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum number of audio channels.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'The media source id.' })
      .exactOptional(),
    liveStreamId: z.string().nullable().meta({ description: 'The livestream id.' }).exactOptional(),
    autoOpenLiveStream: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Whether to auto open the livestream.' }),
      )
      .exactOptional(),
    enableDirectPlay: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether to enable direct play. Default: true.' }),
      )
      .exactOptional(),
    enableDirectStream: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether to enable direct stream. Default: true.' }),
      )
      .exactOptional(),
    enableTranscoding: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether to enable transcoding. Default: true.' }),
      )
      .exactOptional(),
    allowVideoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether to allow to copy the video stream. Default: true.' }),
      )
      .exactOptional(),
    allowAudioStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether to allow to copy the audio stream. Default: true.' }),
      )
      .exactOptional(),
  }),
  json: PlaybackInfoDtoSchema,
  response: PlaybackInfoResponseSchema,
})

export const postItemsItemIdRefreshHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'Item id.' }) }),
  query: z.object({
    metadataRefreshMode: MetadataRefreshModeSchema.exactOptional(),
    imageRefreshMode: MetadataRefreshModeSchema.exactOptional(),
    replaceAllMetadata: z
      .stringbool()
      .default(false)
      .meta({
        description:
          '(Optional) Determines if metadata should be replaced. Only applicable if mode is FullRefresh.',
      })
      .exactOptional(),
    replaceAllImages: z
      .stringbool()
      .default(false)
      .meta({
        description:
          '(Optional) Determines if images should be replaced. Only applicable if mode is FullRefresh.',
      })
      .exactOptional(),
  }),
})

export const getItemsItemIdRemoteImagesHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'Item Id.' }) }),
  query: z.object({
    type: ImageTypeSchema.exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    providerName: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The image provider to use.' })
      .exactOptional(),
    includeAllLanguages: z
      .stringbool()
      .default(false)
      .meta({ description: 'Optional. Include all languages.' })
      .exactOptional(),
  }),
  response: RemoteImageResultSchema,
})

export const postItemsItemIdRemoteImagesDownloadHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'Item Id.' }) }),
  query: z.object({
    type: ImageTypeSchema,
    imageUrl: z.string().nullable().meta({ description: 'The image url.' }).exactOptional(),
  }),
})

export const getItemsItemIdRemoteImagesProvidersHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'Item Id.' }) }),
  response: z.array(ImageProviderInfoSchema),
})

export const getItemsItemIdRemoteSearchSubtitlesLanguageHandler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'The item id.' }),
    language: z.string().meta({ description: 'The language of the subtitles.' }),
  }),
  query: z.object({
    isPerfectMatch: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Only show subtitles which are a perfect match.' }),
      )
      .exactOptional(),
  }),
  response: z.array(RemoteSubtitleInfoSchema),
})

export const postItemsItemIdRemoteSearchSubtitlesSubtitleIdHandler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'The item id.' }),
    subtitleId: z.string().meta({ description: 'The subtitle id.' }),
  }),
})

export const getItemsItemIdSimilarHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    excludeArtistIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({ description: 'Exclude artist ids.' }),
      )
      .exactOptional(),
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
          }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getItemsItemIdThemeMediaHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
    inheritFromParent: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Optional. Determines whether or not parent items should be searched for theme media.',
      })
      .exactOptional(),
  }),
  response: AllThemeMediaResultSchema,
})

export const getItemsItemIdThemeSongsHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
    inheritFromParent: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Optional. Determines whether or not parent items should be searched for theme media.',
      })
      .exactOptional(),
  }),
  response: ThemeMediaResultSchema,
})

export const getItemsItemIdThemeVideosHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
    inheritFromParent: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Optional. Determines whether or not parent items should be searched for theme media.',
      })
      .exactOptional(),
  }),
  response: ThemeMediaResultSchema,
})

export const getLibrariesAvailableOptionsHandler = defineHandler({
  query: z.object({
    libraryContentType: z
      .string()
      .nullable()
      .meta({ description: 'Library content type.' })
      .exactOptional(),
    isNewLibrary: z
      .stringbool()
      .meta({ description: 'Whether this is a new library.' })
      .exactOptional(),
  }),
  response: LibraryOptionsResultDtoSchema,
})

export const postLibraryMediaUpdatedHandler = defineHandler({
  json: z.array(MediaUpdateInfoDtoSchema).meta({ description: 'A list of updated media paths.' }),
})

export const getLibraryMediaFoldersHandler = defineHandler({
  query: z.object({
    isHidden: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Filter by folders that are marked hidden, or not.' }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const postLibraryMoviesAddedHandler = defineHandler({
  query: z.object({
    tmdbId: z.string().nullable().meta({ description: 'The tmdbId.' }).exactOptional(),
    imdbId: z.string().nullable().meta({ description: 'The imdbId.' }).exactOptional(),
  }),
})

export const postLibraryMoviesUpdatedHandler = defineHandler({
  query: z.object({
    tmdbId: z.string().nullable().meta({ description: 'The tmdbId.' }).exactOptional(),
    imdbId: z.string().nullable().meta({ description: 'The imdbId.' }).exactOptional(),
  }),
})

export const getLibraryPhysicalPathsHandler = defineHandler({ response: z.array(z.string()) })

export const getLibraryRefreshHandler = defineHandler({})

export const postLibrarySeriesAddedHandler = defineHandler({
  query: z.object({
    tvdbId: z.string().nullable().meta({ description: 'The tvdbId.' }).exactOptional(),
  }),
})

export const postLibrarySeriesUpdatedHandler = defineHandler({
  query: z.object({
    tvdbId: z.string().nullable().meta({ description: 'The tvdbId.' }).exactOptional(),
  }),
})

export const getLibraryVirtualFoldersHandler = defineHandler({
  response: z.array(VirtualFolderInfoSchema),
})

export const postLibraryVirtualFoldersHandler = defineHandler({
  query: z.object({
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the virtual folder.' })
      .exactOptional(),
    collectionType: z
      .string()
      .nullable()
      .meta({ description: 'The type of the collection.' })
      .exactOptional(),
    paths: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: 'The paths of the virtual folder.' }),
      )
      .exactOptional(),
    refreshLibrary: z
      .stringbool()
      .default(false)
      .meta({ description: 'Whether to refresh the library.' })
      .exactOptional(),
  }),
  json: AddVirtualFolderDtoSchema,
})

export const deleteLibraryVirtualFoldersHandler = defineHandler({
  query: z.object({
    name: z.string().nullable().meta({ description: 'The name of the folder.' }).exactOptional(),
    refreshLibrary: z
      .stringbool()
      .default(false)
      .meta({ description: 'Whether to refresh the library.' })
      .exactOptional(),
  }),
})

export const postLibraryVirtualFoldersLibraryOptionsHandler = defineHandler({
  json: UpdateLibraryOptionsDtoSchema,
})

export const postLibraryVirtualFoldersNameHandler = defineHandler({
  query: z.object({
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the virtual folder.' })
      .exactOptional(),
    newName: z.string().nullable().meta({ description: 'The new name.' }).exactOptional(),
    refreshLibrary: z
      .stringbool()
      .default(false)
      .meta({ description: 'Whether to refresh the library.' })
      .exactOptional(),
  }),
})

export const postLibraryVirtualFoldersPathsHandler = defineHandler({
  query: z.object({
    refreshLibrary: z
      .stringbool()
      .default(false)
      .meta({ description: 'Whether to refresh the library.' })
      .exactOptional(),
  }),
  json: MediaPathDtoSchema,
})

export const deleteLibraryVirtualFoldersPathsHandler = defineHandler({
  query: z.object({
    name: z.string().nullable().meta({ description: 'The name of the library.' }).exactOptional(),
    path: z.string().nullable().meta({ description: 'The path to remove.' }).exactOptional(),
    refreshLibrary: z
      .stringbool()
      .default(false)
      .meta({ description: 'Whether to refresh the library.' })
      .exactOptional(),
  }),
})

export const postLibraryVirtualFoldersPathsUpdateHandler = defineHandler({
  query: z.object({
    name: z.string().nullable().meta({ description: 'The name of the library.' }).exactOptional(),
  }),
  json: MediaPathInfoSchema,
})

export const postLiveStreamsCloseHandler = defineHandler({
  query: z.object({ liveStreamId: z.string().meta({ description: 'The livestream id.' }) }),
})

export const postLiveStreamsOpenHandler = defineHandler({
  query: z.object({
    openToken: z.string().nullable().meta({ description: 'The open token.' }).exactOptional(),
    userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    maxStreamingBitrate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum streaming bitrate.' }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'The start time in ticks.' }),
      )
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The audio stream index.' }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The subtitle stream index.' }),
      )
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum number of audio channels.' }),
      )
      .exactOptional(),
    itemId: z.uuid().nullable().meta({ description: 'The item id.' }).exactOptional(),
    enableDirectPlay: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether to enable direct play. Default: true.' }),
      )
      .exactOptional(),
    enableDirectStream: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether to enable direct stream. Default: true.' }),
      )
      .exactOptional(),
  }),
  json: OpenLiveStreamDtoSchema,
  response: LiveStreamResponseSchema,
})

export const getLiveTvChannelMappingOptionsHandler = defineHandler({
  query: z.object({
    providerId: z.string().nullable().meta({ description: 'Provider id.' }).exactOptional(),
  }),
  response: ChannelMappingOptionsDtoSchema,
})

export const postLiveTvChannelMappingsHandler = defineHandler({
  json: SetChannelMappingDtoSchema,
  response: TunerChannelMappingSchema,
})

export const getLiveTvChannelsHandler = defineHandler({
  query: z.object({
    type: ChannelTypeSchema.exactOptional(),
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user and attach user data.' })
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    isMovie: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
      )
      .exactOptional(),
    isSeries: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
      )
      .exactOptional(),
    isNews: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
      )
      .exactOptional(),
    isKids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
      )
      .exactOptional(),
    isSports: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    isFavorite: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Filter by channels that are favorites, or not.' }),
      )
      .exactOptional(),
    isLiked: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Filter by channels that are liked, or not.' }),
      )
      .exactOptional(),
    isDisliked: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Filter by channels that are disliked, or not.' }),
      )
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: '"Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
      )
      .exactOptional(),
    sortBy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: 'Optional. Key to sort by.' }),
      )
      .exactOptional(),
    sortOrder: SortOrderSchema.exactOptional(),
    enableFavoriteSorting: z
      .stringbool()
      .default(false)
      .meta({ description: 'Optional. Incorporate favorite and like status into channel sorting.' })
      .exactOptional(),
    addCurrentProgram: z
      .stringbool()
      .default(true)
      .meta({ description: 'Optional. Adds current program info to each channel.' })
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getLiveTvChannelsChannelIdHandler = defineHandler({
  param: z.object({ channelId: z.uuid().meta({ description: 'Channel id.' }) }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Attach user data.' })
      .exactOptional(),
  }),
  response: BaseItemDtoSchema,
})

export const getLiveTvGuideInfoHandler = defineHandler({ response: GuideInfoSchema })

export const getLiveTvInfoHandler = defineHandler({ response: LiveTvInfoSchema })

export const postLiveTvListingProvidersHandler = defineHandler({
  query: z.object({
    pw: z.string().nullable().meta({ description: 'Password.' }).exactOptional(),
    validateListings: z
      .stringbool()
      .default(false)
      .meta({ description: 'Validate listings.' })
      .exactOptional(),
    validateLogin: z
      .stringbool()
      .default(false)
      .meta({ description: 'Validate login.' })
      .exactOptional(),
  }),
  json: ListingsProviderInfoSchema,
  response: ListingsProviderInfoSchema,
})

export const deleteLiveTvListingProvidersHandler = defineHandler({
  query: z.object({
    id: z.string().nullable().meta({ description: 'Listing provider id.' }).exactOptional(),
  }),
})

export const getLiveTvListingProvidersDefaultHandler = defineHandler({
  response: ListingsProviderInfoSchema,
})

export const getLiveTvListingProvidersLineupsHandler = defineHandler({
  query: z.object({
    id: z.string().nullable().meta({ description: 'Provider id.' }).exactOptional(),
    type: z.string().nullable().meta({ description: 'Provider type.' }).exactOptional(),
    location: z.string().nullable().meta({ description: 'Location.' }).exactOptional(),
    country: z.string().nullable().meta({ description: 'Country.' }).exactOptional(),
  }),
  response: z.array(NameIdPairSchema),
})

export const getLiveTvListingProvidersSchedulesDirectCountriesHandler = defineHandler({
  response: z.file(),
})

export const getLiveTvLiveRecordingsRecordingIdStreamHandler = defineHandler({
  param: z.object({ recordingId: z.string().meta({ description: 'Recording id.' }) }),
})

export const getLiveTvLiveStreamFilesStreamIdStreamContainerHandler = defineHandler({
  param: z.object({
    streamId: z.string().meta({ description: 'Stream id.' }),
    container: z.string().meta({ description: 'Container type.' }),
  }),
})

export const getLiveTvProgramsHandler = defineHandler({
  query: z.object({
    channelIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({ description: 'The channels to return guide information for.' }),
      )
      .exactOptional(),
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id.' })
      .exactOptional(),
    minStartDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Optional. The minimum premiere start date.' })
      .exactOptional(),
    hasAired: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description: 'Optional. Filter by programs that have completed airing, or not.',
          }),
      )
      .exactOptional(),
    isAiring: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Filter by programs that are currently airing, or not.' }),
      )
      .exactOptional(),
    maxStartDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Optional. The maximum premiere start date.' })
      .exactOptional(),
    minEndDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Optional. The minimum premiere end date.' })
      .exactOptional(),
    maxEndDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Optional. The maximum premiere end date.' })
      .exactOptional(),
    isMovie: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
      )
      .exactOptional(),
    isSeries: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
      )
      .exactOptional(),
    isNews: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
      )
      .exactOptional(),
    isKids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
      )
      .exactOptional(),
    isSports: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
      )
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    sortBy: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify one or more sort orders, comma delimited. Options: Name, StartDate.',
      })
      .exactOptional(),
    sortOrder: z
      .string()
      .nullable()
      .meta({ description: 'Sort Order - Ascending,Descending.' })
      .exactOptional(),
    genres: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: 'The genres to return guide information for.' }),
      )
      .exactOptional(),
    genreIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({ description: 'The genre ids to return guide information for.' }),
      )
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
      )
      .exactOptional(),
    seriesTimerId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Filter by series timer id.' })
      .exactOptional(),
    librarySeriesId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by library series id.' })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    enableTotalRecordCount: z
      .stringbool()
      .default(true)
      .meta({ description: 'Retrieve total record count.' })
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const postLiveTvProgramsHandler = defineHandler({
  json: GetProgramsDtoSchema,
  response: BaseItemDtoQueryResultSchema,
})

export const getLiveTvProgramsRecommendedHandler = defineHandler({
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. filter by user id.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    isAiring: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Filter by programs that are currently airing, or not.' }),
      )
      .exactOptional(),
    hasAired: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description: 'Optional. Filter by programs that have completed airing, or not.',
          }),
      )
      .exactOptional(),
    isSeries: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
      )
      .exactOptional(),
    isMovie: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
      )
      .exactOptional(),
    isNews: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
      )
      .exactOptional(),
    isKids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
      )
      .exactOptional(),
    isSports: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
      )
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    genreIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({ description: 'The genres to return guide information for.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. include user data.' }),
      )
      .exactOptional(),
    enableTotalRecordCount: z
      .stringbool()
      .default(true)
      .meta({ description: 'Retrieve total record count.' })
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getLiveTvProgramsProgramIdHandler = defineHandler({
  param: z.object({ programId: z.string().meta({ description: 'Program id.' }) }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Attach user data.' })
      .exactOptional(),
  }),
  response: BaseItemDtoSchema,
})

export const getLiveTvRecordingsHandler = defineHandler({
  query: z.object({
    channelId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Filter by channel id.' })
      .exactOptional(),
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user and attach user data.' })
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    status: RecordingStatusSchema.exactOptional(),
    isInProgress: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Filter by recordings that are in progress, or not.' }),
      )
      .exactOptional(),
    seriesTimerId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Filter by recordings belonging to a series timer.' })
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
      )
      .exactOptional(),
    isMovie: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
      )
      .exactOptional(),
    isSeries: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
      )
      .exactOptional(),
    isKids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
      )
      .exactOptional(),
    isSports: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
      )
      .exactOptional(),
    isNews: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
      )
      .exactOptional(),
    isLibraryItem: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter for is library item.' }),
      )
      .exactOptional(),
    enableTotalRecordCount: z
      .stringbool()
      .default(true)
      .meta({ description: 'Optional. Return total record count.' })
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getLiveTvRecordingsFoldersHandler = defineHandler({
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user and attach user data.' })
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getLiveTvRecordingsGroupsHandler = defineHandler({
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user and attach user data.' })
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getLiveTvRecordingsGroupsGroupIdHandler = defineHandler({
  param: z.object({ groupId: z.uuid().meta({ description: 'Group id.' }) }),
})

export const getLiveTvRecordingsSeriesHandler = defineHandler({
  query: z.object({
    channelId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Filter by channel id.' })
      .exactOptional(),
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user and attach user data.' })
      .exactOptional(),
    groupId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Filter by recording group.' })
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    status: RecordingStatusSchema.exactOptional(),
    isInProgress: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Filter by recordings that are in progress, or not.' }),
      )
      .exactOptional(),
    seriesTimerId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Filter by recordings belonging to a series timer.' })
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
      )
      .exactOptional(),
    enableTotalRecordCount: z
      .stringbool()
      .default(true)
      .meta({ description: 'Optional. Return total record count.' })
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getLiveTvRecordingsRecordingIdHandler = defineHandler({
  param: z.object({ recordingId: z.uuid().meta({ description: 'Recording id.' }) }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Attach user data.' })
      .exactOptional(),
  }),
  response: BaseItemDtoSchema,
})

export const deleteLiveTvRecordingsRecordingIdHandler = defineHandler({
  param: z.object({ recordingId: z.uuid().meta({ description: 'Recording id.' }) }),
})

export const getLiveTvSeriesTimersHandler = defineHandler({
  query: z.object({
    sortBy: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Sort by SortName or Priority.' })
      .exactOptional(),
    sortOrder: SortOrderSchema.exactOptional(),
  }),
  response: SeriesTimerInfoDtoQueryResultSchema,
})

export const postLiveTvSeriesTimersHandler = defineHandler({ json: SeriesTimerInfoDtoSchema })

export const getLiveTvSeriesTimersTimerIdHandler = defineHandler({
  param: z.object({ timerId: z.string().meta({ description: 'Timer id.' }) }),
  response: SeriesTimerInfoDtoSchema,
})

export const postLiveTvSeriesTimersTimerIdHandler = defineHandler({
  param: z.object({ timerId: z.string().meta({ description: 'Timer id.' }) }),
  json: SeriesTimerInfoDtoSchema,
})

export const deleteLiveTvSeriesTimersTimerIdHandler = defineHandler({
  param: z.object({ timerId: z.string().meta({ description: 'Timer id.' }) }),
})

export const getLiveTvTimersHandler = defineHandler({
  query: z.object({
    channelId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Filter by channel id.' })
      .exactOptional(),
    seriesTimerId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Filter by timers belonging to a series timer.' })
      .exactOptional(),
    isActive: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Filter by timers that are active.' }),
      )
      .exactOptional(),
    isScheduled: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Filter by timers that are scheduled.' }),
      )
      .exactOptional(),
  }),
  response: TimerInfoDtoQueryResultSchema,
})

export const postLiveTvTimersHandler = defineHandler({ json: TimerInfoDtoSchema })

export const getLiveTvTimersDefaultsHandler = defineHandler({
  query: z.object({
    programId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. To attach default values based on a program.' })
      .exactOptional(),
  }),
  response: SeriesTimerInfoDtoSchema,
})

export const getLiveTvTimersTimerIdHandler = defineHandler({
  param: z.object({ timerId: z.string().meta({ description: 'Timer id.' }) }),
  response: TimerInfoDtoSchema,
})

export const postLiveTvTimersTimerIdHandler = defineHandler({
  param: z.object({ timerId: z.string().meta({ description: 'Timer id.' }) }),
  json: TimerInfoDtoSchema,
})

export const deleteLiveTvTimersTimerIdHandler = defineHandler({
  param: z.object({ timerId: z.string().meta({ description: 'Timer id.' }) }),
})

export const postLiveTvTunerHostsHandler = defineHandler({
  json: TunerHostInfoSchema,
  response: TunerHostInfoSchema,
})

export const deleteLiveTvTunerHostsHandler = defineHandler({
  query: z.object({
    id: z.string().nullable().meta({ description: 'Tuner host id.' }).exactOptional(),
  }),
})

export const getLiveTvTunerHostsTypesHandler = defineHandler({
  response: z.array(NameIdPairSchema),
})

export const getLiveTvTunersDiscoverHandler = defineHandler({
  query: z.object({
    newDevicesOnly: z
      .stringbool()
      .default(false)
      .meta({ description: 'Only discover new tuners.' })
      .exactOptional(),
  }),
  response: z.array(TunerHostInfoSchema),
})

export const getLiveTvTunersDiscvoverHandler = defineHandler({
  query: z.object({
    newDevicesOnly: z
      .stringbool()
      .default(false)
      .meta({ description: 'Only discover new tuners.' })
      .exactOptional(),
  }),
  response: z.array(TunerHostInfoSchema),
})

export const postLiveTvTunersTunerIdResetHandler = defineHandler({
  param: z.object({ tunerId: z.string().meta({ description: 'Tuner id.' }) }),
})

export const getLocalizationCountriesHandler = defineHandler({
  response: z.array(CountryInfoSchema),
})

export const getLocalizationCulturesHandler = defineHandler({ response: z.array(CultureDtoSchema) })

export const getLocalizationOptionsHandler = defineHandler({
  response: z.array(LocalizationOptionSchema),
})

export const getLocalizationParentalRatingsHandler = defineHandler({
  response: z.array(ParentalRatingSchema),
})

export const getMoviesRecommendationsHandler = defineHandler({
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
    parentId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
      })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The fields to return.' }),
      )
      .exactOptional(),
    categoryLimit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(5)
      .meta({ description: 'The max number of categories to return.' })
      .exactOptional(),
    itemLimit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(8)
      .meta({ description: 'The max number of items to return per category.' })
      .exactOptional(),
  }),
  response: z.array(RecommendationDtoSchema),
})

export const getMoviesItemIdSimilarHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    excludeArtistIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({ description: 'Exclude artist ids.' }),
      )
      .exactOptional(),
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
          }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getMusicGenresHandler = defineHandler({
  query: z.object({
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    searchTerm: z.string().nullable().meta({ description: 'The search term.' }).exactOptional(),
    parentId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
      })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    excludeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    includeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered in based on item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    isFavorite: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are marked as favorite, or not.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional, the max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    userId: z.uuid().nullable().meta({ description: 'User id.' }).exactOptional(),
    nameStartsWithOrGreater: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
      })
      .exactOptional(),
    nameStartsWith: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is sorted equally than a given input string.',
      })
      .exactOptional(),
    nameLessThan: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is equally or lesser than a given input string.',
      })
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .default(true)
          .meta({ description: 'Optional, include image information in output.' }),
      )
      .exactOptional(),
    enableTotalRecordCount: z
      .stringbool()
      .default(true)
      .meta({ description: 'Optional. Include total record count.' })
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getMusicGenresGenreNameHandler = defineHandler({
  param: z.object({ genreName: z.string().meta({ description: 'The genre name.' }) }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
  }),
  response: BaseItemDtoSchema,
})

export const getMusicGenresIdInstantMixHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getMusicGenresNameImagesImageTypeHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'Music genre name.' }),
    imageType: ImageTypeSchema,
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
    imageIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Image index.' }),
      )
      .exactOptional(),
  }),
})

export const headMusicGenresNameImagesImageTypeHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'Music genre name.' }),
    imageType: ImageTypeSchema,
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
    imageIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Image index.' }),
      )
      .exactOptional(),
  }),
})

export const getMusicGenresNameImagesImageTypeImageIndexHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'Music genre name.' }),
    imageType: ImageTypeSchema,
    imageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Image index.' }),
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
  }),
})

export const headMusicGenresNameImagesImageTypeImageIndexHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'Music genre name.' }),
    imageType: ImageTypeSchema,
    imageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Image index.' }),
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
  }),
})

export const getMusicGenresNameInstantMixHandler = defineHandler({
  param: z.object({ name: z.string().meta({ description: 'The genre name.' }) }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const postNotificationsAdminHandler = defineHandler({
  query: z.object({
    url: z
      .string()
      .nullable()
      .meta({ description: 'The URL of the notification.' })
      .exactOptional(),
    level: NotificationLevelSchema.exactOptional(),
    name: z
      .string()
      .nullable()
      .default('')
      .meta({ description: 'The name of the notification.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .default('')
      .meta({ description: 'The description of the notification.' })
      .exactOptional(),
  }),
})

export const getNotificationsServicesHandler = defineHandler({
  response: z.array(NameIdPairSchema),
})

export const getNotificationsTypesHandler = defineHandler({
  response: z.array(NotificationTypeInfoSchema),
})

export const getNotificationsUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: NotificationResultDtoSchema,
})

export const postNotificationsUserIdReadHandler = defineHandler({
  param: z.object({ userId: z.string() }),
})

export const getNotificationsUserIdSummaryHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: NotificationsSummaryDtoSchema,
})

export const postNotificationsUserIdUnreadHandler = defineHandler({
  param: z.object({ userId: z.string() }),
})

export const getPackagesHandler = defineHandler({ response: z.array(PackageInfoSchema) })

export const postPackagesInstalledNameHandler = defineHandler({
  param: z.object({ name: z.string().meta({ description: 'Package name.' }) }),
  query: z.object({
    assemblyGuid: z
      .uuid()
      .nullable()
      .meta({ description: 'GUID of the associated assembly.' })
      .exactOptional(),
    version: z
      .string()
      .nullable()
      .meta({ description: 'Optional version. Defaults to latest version.' })
      .exactOptional(),
    repositoryUrl: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Specify the repository to install from.' })
      .exactOptional(),
  }),
})

export const deletePackagesInstallingPackageIdHandler = defineHandler({
  param: z.object({ packageId: z.uuid().meta({ description: 'Installation Id.' }) }),
})

export const getPackagesNameHandler = defineHandler({
  param: z.object({ name: z.string().meta({ description: 'The name of the package.' }) }),
  query: z.object({
    assemblyGuid: z
      .uuid()
      .nullable()
      .meta({ description: 'The GUID of the associated assembly.' })
      .exactOptional(),
  }),
  response: PackageInfoSchema,
})

export const getPersonsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    searchTerm: z.string().nullable().meta({ description: 'The search term.' }).exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    filters: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFilterSchema),
          )
          .nullable()
          .meta({ description: 'Optional. Specify additional filters to apply.' }),
      )
      .exactOptional(),
    isFavorite: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional filter by items that are marked as favorite, or not. userId is required.',
          }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional, include user data.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional, the max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    excludePersonTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified results will be filtered to exclude those containing the specified PersonType. Allows multiple, comma-delimited.',
          }),
      )
      .exactOptional(),
    personTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified results will be filtered to include only those containing the specified PersonType. Allows multiple, comma-delimited.',
          }),
      )
      .exactOptional(),
    appearsInItemId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Optional. If specified, person results will be filtered on items related to said persons.',
      })
      .exactOptional(),
    userId: z.uuid().nullable().meta({ description: 'User id.' }).exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .default(true)
          .meta({ description: 'Optional, include image information in output.' }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getPersonsNameHandler = defineHandler({
  param: z.object({ name: z.string().meta({ description: 'Person name.' }) }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
  }),
  response: BaseItemDtoSchema,
})

export const getPersonsNameImagesImageTypeHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'Person name.' }),
    imageType: ImageTypeSchema,
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
    imageIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Image index.' }),
      )
      .exactOptional(),
  }),
})

export const headPersonsNameImagesImageTypeHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'Person name.' }),
    imageType: ImageTypeSchema,
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
    imageIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Image index.' }),
      )
      .exactOptional(),
  }),
})

export const getPersonsNameImagesImageTypeImageIndexHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'Person name.' }),
    imageType: ImageTypeSchema,
    imageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Image index.' }),
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
  }),
})

export const headPersonsNameImagesImageTypeImageIndexHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'Person name.' }),
    imageType: ImageTypeSchema,
    imageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Image index.' }),
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
  }),
})

export const getPlaybackBitrateTestHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(102400)
      .meta({ description: 'The bitrate. Defaults to 102400.' })
      .exactOptional(),
  }),
})

export const postPlaylistsHandler = defineHandler({
  query: z.object({
    name: z.string().nullable().meta({ description: 'The playlist name.' }).exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({ description: 'The item ids.' }),
      )
      .exactOptional(),
    userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
    mediaType: z.string().nullable().meta({ description: 'The media type.' }).exactOptional(),
  }),
  json: CreatePlaylistDtoSchema,
  response: PlaylistCreationResultSchema,
})

export const getPlaylistsIdInstantMixHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getPlaylistsPlaylistIdItemsHandler = defineHandler({
  param: z.object({ playlistId: z.uuid().meta({ description: 'The playlist id.' }) }),
  query: z.object({
    userId: z.uuid().meta({ description: 'User id.' }),
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const postPlaylistsPlaylistIdItemsHandler = defineHandler({
  param: z.object({ playlistId: z.uuid().meta({ description: 'The playlist id.' }) }),
  query: z.object({
    ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({ description: 'Item id, comma delimited.' }),
      )
      .exactOptional(),
    userId: z.uuid().nullable().meta({ description: 'The userId.' }).exactOptional(),
  }),
})

export const deletePlaylistsPlaylistIdItemsHandler = defineHandler({
  param: z.object({ playlistId: z.string().meta({ description: 'The playlist id.' }) }),
  query: z.object({
    entryIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: 'The item ids, comma delimited.' }),
      )
      .exactOptional(),
  }),
})

export const postPlaylistsPlaylistIdItemsItemIdMoveNewIndexHandler = defineHandler({
  param: z.object({
    playlistId: z.string().meta({ description: 'The playlist id.' }),
    itemId: z.string().meta({ description: 'The item id.' }),
    newIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The new index.' }),
  }),
})

export const getPluginsHandler = defineHandler({ response: z.array(PluginInfoSchema) })

export const postPluginsSecurityInfoHandler = defineHandler({ json: PluginSecurityInfoSchema })

export const deletePluginsPluginIdHandler = defineHandler({
  param: z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }) }),
})

export const getPluginsPluginIdConfigurationHandler = defineHandler({
  param: z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }) }),
  response: BasePluginConfigurationSchema,
})

export const postPluginsPluginIdConfigurationHandler = defineHandler({
  param: z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }) }),
})

export const postPluginsPluginIdManifestHandler = defineHandler({
  param: z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }) }),
})

export const deletePluginsPluginIdVersionHandler = defineHandler({
  param: z.object({
    pluginId: z.uuid().meta({ description: 'Plugin id.' }),
    version: z.strictObject({
      Build: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      Major: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      MajorRevision: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      Minor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      MinorRevision: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      Revision: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
    }),
  }),
})

export const postPluginsPluginIdVersionDisableHandler = defineHandler({
  param: z.object({
    pluginId: z.uuid().meta({ description: 'Plugin id.' }),
    version: z.strictObject({
      Build: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      Major: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      MajorRevision: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      Minor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      MinorRevision: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      Revision: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
    }),
  }),
})

export const postPluginsPluginIdVersionEnableHandler = defineHandler({
  param: z.object({
    pluginId: z.uuid().meta({ description: 'Plugin id.' }),
    version: z.strictObject({
      Build: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      Major: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      MajorRevision: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      Minor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      MinorRevision: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      Revision: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
    }),
  }),
})

export const getPluginsPluginIdVersionImageHandler = defineHandler({
  param: z.object({
    pluginId: z.uuid().meta({ description: 'Plugin id.' }),
    version: z.strictObject({
      Build: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      Major: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      MajorRevision: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      Minor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      MinorRevision: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
      Revision: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ readOnly: true })
        .exactOptional(),
    }),
  }),
})

export const getProvidersSubtitlesSubtitlesIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: 'The item id.' }) }),
})

export const postQuickConnectActivateHandler = defineHandler({})

export const postQuickConnectAuthorizeHandler = defineHandler({
  query: z.object({ code: z.string().meta({ description: 'Quick connect code to authorize.' }) }),
  response: z.boolean(),
})

export const postQuickConnectAvailableHandler = defineHandler({
  query: z.object({ status: QuickConnectStateSchema.exactOptional() }),
})

export const getQuickConnectConnectHandler = defineHandler({
  query: z.object({
    secret: z
      .string()
      .meta({ description: 'Secret previously returned from the Initiate endpoint.' }),
  }),
  response: QuickConnectResultSchema,
})

export const postQuickConnectDeauthorizeHandler = defineHandler({ response: z.int32() })

export const getQuickConnectInitiateHandler = defineHandler({ response: QuickConnectResultSchema })

export const getQuickConnectStatusHandler = defineHandler({ response: QuickConnectStateSchema })

export const getRepositoriesHandler = defineHandler({ response: z.array(RepositoryInfoSchema) })

export const postRepositoriesHandler = defineHandler({
  json: z
    .array(RepositoryInfoSchema)
    .nullable()
    .meta({ description: 'The list of package repositories.' }),
})

export const getScheduledTasksHandler = defineHandler({
  query: z.object({
    isHidden: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter tasks that are hidden, or not.' }),
      )
      .exactOptional(),
    isEnabled: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter tasks that are enabled, or not.' }),
      )
      .exactOptional(),
  }),
  response: z.array(TaskInfoSchema),
})

export const postScheduledTasksRunningTaskIdHandler = defineHandler({
  param: z.object({ taskId: z.string().meta({ description: 'Task Id.' }) }),
})

export const deleteScheduledTasksRunningTaskIdHandler = defineHandler({
  param: z.object({ taskId: z.string().meta({ description: 'Task Id.' }) }),
})

export const getScheduledTasksTaskIdHandler = defineHandler({
  param: z.object({ taskId: z.string().meta({ description: 'Task Id.' }) }),
  response: TaskInfoSchema,
})

export const postScheduledTasksTaskIdTriggersHandler = defineHandler({
  param: z.object({ taskId: z.string().meta({ description: 'Task Id.' }) }),
  json: z.array(TaskTriggerInfoSchema).meta({ description: 'Triggers.' }),
})

export const getSearchHintsHandler = defineHandler({
  query: z.object({
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    userId: z
      .uuid()
      .nullable()
      .meta({
        description:
          "Optional. Supply a user id to search within a user's library or omit to search all.",
      })
      .exactOptional(),
    searchTerm: z.string().meta({ description: 'The search term to filter on.' }),
    includeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'If specified, only results with the specified item types are returned. This allows multiple, comma delimeted.',
          }),
      )
      .exactOptional(),
    excludeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'If specified, results with these item types are filtered out. This allows multiple, comma delimeted.',
          }),
      )
      .exactOptional(),
    mediaTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'If specified, only results with the specified media types are returned. This allows multiple, comma delimeted.',
          }),
      )
      .exactOptional(),
    parentId: z
      .uuid()
      .nullable()
      .meta({ description: 'If specified, only children of the parent are returned.' })
      .exactOptional(),
    isMovie: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional filter for movies.' }),
      )
      .exactOptional(),
    isSeries: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional filter for series.' }),
      )
      .exactOptional(),
    isNews: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional filter for news.' }),
      )
      .exactOptional(),
    isKids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional filter for kids.' }),
      )
      .exactOptional(),
    isSports: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional filter for sports.' }),
      )
      .exactOptional(),
    includePeople: z
      .stringbool()
      .default(true)
      .meta({ description: 'Optional filter whether to include people.' })
      .exactOptional(),
    includeMedia: z
      .stringbool()
      .default(true)
      .meta({ description: 'Optional filter whether to include media.' })
      .exactOptional(),
    includeGenres: z
      .stringbool()
      .default(true)
      .meta({ description: 'Optional filter whether to include genres.' })
      .exactOptional(),
    includeStudios: z
      .stringbool()
      .default(true)
      .meta({ description: 'Optional filter whether to include studios.' })
      .exactOptional(),
    includeArtists: z
      .stringbool()
      .default(true)
      .meta({ description: 'Optional filter whether to include artists.' })
      .exactOptional(),
  }),
  response: SearchHintResultSchema,
})

export const getSessionsHandler = defineHandler({
  query: z.object({
    controllableByUserId: z
      .uuid()
      .nullable()
      .meta({ description: 'Filter by sessions that a given user is allowed to remote control.' })
      .exactOptional(),
    deviceId: z.string().nullable().meta({ description: 'Filter by device Id.' }).exactOptional(),
    activeWithinSeconds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description: 'Optional. Filter by sessions that were active in the last n seconds.',
          }),
      )
      .exactOptional(),
  }),
  response: z.array(SessionInfoSchema),
})

export const postSessionsCapabilitiesHandler = defineHandler({
  query: z.object({
    id: z.string().nullable().meta({ description: 'The session id.' }).exactOptional(),
    playableMediaTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'A list of playable media types, comma delimited. Audio, Video, Book, Photo.',
          }),
      )
      .exactOptional(),
    supportedCommands: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(GeneralCommandTypeSchema),
          )
          .nullable()
          .meta({ description: 'A list of supported remote control commands, comma delimited.' }),
      )
      .exactOptional(),
    supportsMediaControl: z
      .stringbool()
      .default(false)
      .meta({ description: 'Determines whether media can be played remotely..' })
      .exactOptional(),
    supportsSync: z
      .stringbool()
      .default(false)
      .meta({ description: 'Determines whether sync is supported.' })
      .exactOptional(),
    supportsPersistentIdentifier: z
      .stringbool()
      .default(true)
      .meta({ description: 'Determines whether the device supports a unique identifier.' })
      .exactOptional(),
  }),
})

export const postSessionsCapabilitiesFullHandler = defineHandler({
  query: z.object({
    id: z.string().nullable().meta({ description: 'The session id.' }).exactOptional(),
  }),
  json: ClientCapabilitiesDtoSchema,
})

export const postSessionsLogoutHandler = defineHandler({})

export const postSessionsPlayingHandler = defineHandler({ json: PlaybackStartInfoSchema })

export const postSessionsPlayingPingHandler = defineHandler({
  query: z.object({
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'Playback session id.' })
      .exactOptional(),
  }),
})

export const postSessionsPlayingProgressHandler = defineHandler({
  json: PlaybackProgressInfoSchema,
})

export const postSessionsPlayingStoppedHandler = defineHandler({ json: PlaybackStopInfoSchema })

export const postSessionsViewingHandler = defineHandler({
  query: z.object({
    sessionId: z.string().nullable().meta({ description: 'The session id.' }).exactOptional(),
    itemId: z.string().meta({ description: 'The item id.' }),
  }),
})

export const postSessionsSessionIdCommandHandler = defineHandler({
  param: z.object({ sessionId: z.string().meta({ description: 'The session id.' }) }),
  json: GeneralCommandSchema,
})

export const postSessionsSessionIdCommandCommandHandler = defineHandler({
  param: z.object({
    sessionId: z.string().meta({ description: 'The session id.' }),
    command: GeneralCommandTypeSchema,
  }),
})

export const postSessionsSessionIdMessageHandler = defineHandler({
  param: z.object({ sessionId: z.string().meta({ description: 'The session id.' }) }),
  query: z.object({
    text: z.string().meta({ description: 'The message test.' }),
    header: z.string().nullable().meta({ description: 'The message header.' }).exactOptional(),
    timeoutMs: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description:
              'The message timeout. If omitted the user will have to confirm viewing the message.',
          }),
      )
      .exactOptional(),
  }),
})

export const postSessionsSessionIdPlayingHandler = defineHandler({
  param: z.object({ sessionId: z.string().meta({ description: 'The session id.' }) }),
  query: z.object({
    playCommand: PlayCommandSchema,
    itemIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .meta({ description: 'The ids of the items to play, comma delimited.' }),
    startPositionTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'The starting position of the first item.' }),
      )
      .exactOptional(),
  }),
})

export const postSessionsSessionIdPlayingCommandHandler = defineHandler({
  param: z.object({
    sessionId: z.string().meta({ description: 'The session id.' }),
    command: PlaystateCommandSchema,
  }),
  query: z.object({
    seekPositionTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'The optional position ticks.' }),
      )
      .exactOptional(),
    controllingUserId: z
      .string()
      .nullable()
      .meta({ description: 'The optional controlling user id.' })
      .exactOptional(),
  }),
})

export const postSessionsSessionIdSystemCommandHandler = defineHandler({
  param: z.object({
    sessionId: z.string().meta({ description: 'The session id.' }),
    command: GeneralCommandTypeSchema,
  }),
})

export const postSessionsSessionIdUserUserIdHandler = defineHandler({
  param: z.object({
    sessionId: z.string().meta({ description: 'The session id.' }),
    userId: z.uuid().meta({ description: 'The user id.' }),
  }),
})

export const deleteSessionsSessionIdUserUserIdHandler = defineHandler({
  param: z.object({
    sessionId: z.string().meta({ description: 'The session id.' }),
    userId: z.uuid().meta({ description: 'The user id.' }),
  }),
})

export const postSessionsSessionIdViewingHandler = defineHandler({
  param: z.object({ sessionId: z.string().meta({ description: 'The session Id.' }) }),
  query: z.object({
    itemType: z.string().meta({ description: 'The type of item to browse to.' }),
    itemId: z.string().meta({ description: 'The Id of the item.' }),
    itemName: z.string().meta({ description: 'The name of the item.' }),
  }),
})

export const getShowsNextUpHandler = defineHandler({
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'The user id of the user to get the next up episodes for.' })
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    seriesId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Filter by series id.' })
      .exactOptional(),
    parentId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
      })
      .exactOptional(),
    enableImges: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
      )
      .exactOptional(),
    enableTotalRecordCount: z
      .stringbool()
      .default(true)
      .meta({ description: 'Whether to enable the total records count. Defaults to true.' })
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getShowsUpcomingHandler = defineHandler({
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'The user id of the user to get the upcoming episodes for.' })
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    parentId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
      })
      .exactOptional(),
    enableImges: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getShowsItemIdSimilarHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    excludeArtistIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({ description: 'Exclude artist ids.' }),
      )
      .exactOptional(),
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
          }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getShowsSeriesIdEpisodesHandler = defineHandler({
  param: z.object({ seriesId: z.uuid().meta({ description: 'The series id.' }) }),
  query: z.object({
    userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
          }),
      )
      .exactOptional(),
    season: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional filter by season number.' }),
      )
      .exactOptional(),
    seasonId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by season id.' })
      .exactOptional(),
    isMissing: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Filter by items that are missing episodes or not.' }),
      )
      .exactOptional(),
    adjacentTo: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Return items that are siblings of a supplied item.' })
      .exactOptional(),
    startItemId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Skip through the list until a given item is found.' })
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional, include image information in output.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional, the max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
      )
      .exactOptional(),
    sortBy: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
      })
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getShowsSeriesIdSeasonsHandler = defineHandler({
  param: z.object({ seriesId: z.uuid().meta({ description: 'The series id.' }) }),
  query: z.object({
    userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
          }),
      )
      .exactOptional(),
    isSpecialSeason: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Filter by special season.' }),
      )
      .exactOptional(),
    isMissing: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Filter by items that are missing episodes or not.' }),
      )
      .exactOptional(),
    adjacentTo: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Return items that are siblings of a supplied item.' })
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getSongsIdInstantMixHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const postStartupCompleteHandler = defineHandler({})

export const getStartupConfigurationHandler = defineHandler({
  response: StartupConfigurationDtoSchema,
})

export const postStartupConfigurationHandler = defineHandler({
  json: StartupConfigurationDtoSchema,
})

export const getStartupFirstUserHandler = defineHandler({ response: StartupUserDtoSchema })

export const postStartupRemoteAccessHandler = defineHandler({ json: StartupRemoteAccessDtoSchema })

export const getStartupUserHandler = defineHandler({ response: StartupUserDtoSchema })

export const postStartupUserHandler = defineHandler({ json: StartupUserDtoSchema })

export const getStudiosHandler = defineHandler({
  query: z.object({
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    searchTerm: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Search term.' })
      .exactOptional(),
    parentId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
      })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    excludeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    includeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    isFavorite: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are marked as favorite, or not.' }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional, include user data.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional, the max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    userId: z.uuid().nullable().meta({ description: 'User id.' }).exactOptional(),
    nameStartsWithOrGreater: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
      })
      .exactOptional(),
    nameStartsWith: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is sorted equally than a given input string.',
      })
      .exactOptional(),
    nameLessThan: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is equally or lesser than a given input string.',
      })
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .default(true)
          .meta({ description: 'Optional, include image information in output.' }),
      )
      .exactOptional(),
    enableTotalRecordCount: z
      .stringbool()
      .default(true)
      .meta({ description: 'Total record count.' })
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getStudiosNameHandler = defineHandler({
  param: z.object({ name: z.string().meta({ description: 'Studio name.' }) }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
  }),
  response: BaseItemDtoSchema,
})

export const getStudiosNameImagesImageTypeHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'Studio name.' }),
    imageType: ImageTypeSchema,
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
    imageIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Image index.' }),
      )
      .exactOptional(),
  }),
})

export const headStudiosNameImagesImageTypeHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'Studio name.' }),
    imageType: ImageTypeSchema,
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
    imageIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Image index.' }),
      )
      .exactOptional(),
  }),
})

export const getStudiosNameImagesImageTypeImageIndexHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'Studio name.' }),
    imageType: ImageTypeSchema,
    imageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Image index.' }),
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
  }),
})

export const headStudiosNameImagesImageTypeImageIndexHandler = defineHandler({
  param: z.object({
    name: z.string().meta({ description: 'Studio name.' }),
    imageType: ImageTypeSchema,
    imageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Image index.' }),
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
  }),
})

export const postSyncPlayBufferingHandler = defineHandler({ json: BufferRequestDtoSchema })

export const postSyncPlayJoinHandler = defineHandler({ json: JoinGroupRequestDtoSchema })

export const postSyncPlayLeaveHandler = defineHandler({})

export const getSyncPlayListHandler = defineHandler({ response: z.array(GroupInfoDtoSchema) })

export const postSyncPlayMovePlaylistItemHandler = defineHandler({
  json: MovePlaylistItemRequestDtoSchema,
})

export const postSyncPlayNewHandler = defineHandler({ json: NewGroupRequestDtoSchema })

export const postSyncPlayNextItemHandler = defineHandler({ json: NextItemRequestDtoSchema })

export const postSyncPlayPauseHandler = defineHandler({})

export const postSyncPlayPingHandler = defineHandler({ json: PingRequestDtoSchema })

export const postSyncPlayPreviousItemHandler = defineHandler({ json: PreviousItemRequestDtoSchema })

export const postSyncPlayQueueHandler = defineHandler({ json: QueueRequestDtoSchema })

export const postSyncPlayReadyHandler = defineHandler({ json: ReadyRequestDtoSchema })

export const postSyncPlayRemoveFromPlaylistHandler = defineHandler({
  json: RemoveFromPlaylistRequestDtoSchema,
})

export const postSyncPlaySeekHandler = defineHandler({ json: SeekRequestDtoSchema })

export const postSyncPlaySetIgnoreWaitHandler = defineHandler({ json: IgnoreWaitRequestDtoSchema })

export const postSyncPlaySetNewQueueHandler = defineHandler({ json: PlayRequestDtoSchema })

export const postSyncPlaySetPlaylistItemHandler = defineHandler({
  json: SetPlaylistItemRequestDtoSchema,
})

export const postSyncPlaySetRepeatModeHandler = defineHandler({
  json: SetRepeatModeRequestDtoSchema,
})

export const postSyncPlaySetShuffleModeHandler = defineHandler({
  json: SetShuffleModeRequestDtoSchema,
})

export const postSyncPlayStopHandler = defineHandler({})

export const postSyncPlayUnpauseHandler = defineHandler({})

export const getSystemActivityLogEntriesHandler = defineHandler({
  query: z.object({
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    minDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Optional. The minimum date. Format = ISO.' })
      .exactOptional(),
    hasUserId: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Filter log entries if it has user id, or not.' }),
      )
      .exactOptional(),
  }),
  response: ActivityLogEntryQueryResultSchema,
})

export const getSystemConfigurationHandler = defineHandler({ response: ServerConfigurationSchema })

export const postSystemConfigurationHandler = defineHandler({ json: ServerConfigurationSchema })

export const getSystemConfigurationMetadataOptionsDefaultHandler = defineHandler({
  response: MetadataOptionsSchema,
})

export const getSystemConfigurationKeyHandler = defineHandler({
  param: z.object({ key: z.string().meta({ description: 'Configuration key.' }) }),
  response: z.file(),
})

export const postSystemConfigurationKeyHandler = defineHandler({
  param: z.object({ key: z.string().meta({ description: 'Configuration key.' }) }),
})

export const getSystemEndpointHandler = defineHandler({ response: EndPointInfoSchema })

export const getSystemInfoHandler = defineHandler({ response: SystemInfoSchema })

export const getSystemInfoPublicHandler = defineHandler({ response: PublicSystemInfoSchema })

export const getSystemLogsHandler = defineHandler({ response: z.array(LogFileSchema) })

export const getSystemLogsLogHandler = defineHandler({
  query: z.object({ name: z.string().meta({ description: 'The name of the log file to get.' }) }),
})

export const postSystemMediaEncoderPathHandler = defineHandler({ json: MediaEncoderPathDtoSchema })

export const getSystemPingHandler = defineHandler({ response: z.string() })

export const postSystemPingHandler = defineHandler({ response: z.string() })

export const postSystemRestartHandler = defineHandler({})

export const postSystemShutdownHandler = defineHandler({})

export const getSystemWakeOnLanInfoHandler = defineHandler({
  response: z.array(WakeOnLanInfoSchema),
})

export const getTrailersHandler = defineHandler({
  query: z.object({
    userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
    maxOfficialRating: z
      .string()
      .nullable()
      .meta({ description: 'Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).' })
      .exactOptional(),
    hasThemeSong: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items with theme songs.' }),
      )
      .exactOptional(),
    hasThemeVideo: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items with theme videos.' }),
      )
      .exactOptional(),
    hasSubtitles: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional filter by items with subtitles.' }),
      )
      .exactOptional(),
    hasSpecialFeature: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items with special features.' }),
      )
      .exactOptional(),
    hasTrailer: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional filter by items with trailers.' }),
      )
      .exactOptional(),
    adjacentTo: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Return items that are siblings of a supplied item.' })
      .exactOptional(),
    parentIndexNumber: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional filter by parent index number.' }),
      )
      .exactOptional(),
    hasParentalRating: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description: 'Optional filter by items that have or do not have a parental rating.',
          }),
      )
      .exactOptional(),
    isHd: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are HD or not.' }),
      )
      .exactOptional(),
    is4K: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are 4K or not.' }),
      )
      .exactOptional(),
    locationTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LocationTypeSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    excludeLocationTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LocationTypeSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    isMissing: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are missing episodes or not.' }),
      )
      .exactOptional(),
    isUnaired: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are unaired episodes or not.' }),
      )
      .exactOptional(),
    minCommunityRating: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional filter by minimum community rating.' }),
      )
      .exactOptional(),
    minCriticRating: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional filter by minimum critic rating.' }),
      )
      .exactOptional(),
    minPremiereDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Optional. The minimum premiere date. Format = ISO.' })
      .exactOptional(),
    minDateLastSaved: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Optional. The minimum last saved date. Format = ISO.' })
      .exactOptional(),
    minDateLastSavedForUser: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'Optional. The minimum last saved date for the current user. Format = ISO.',
      })
      .exactOptional(),
    maxPremiereDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Optional. The maximum premiere date. Format = ISO.' })
      .exactOptional(),
    hasOverview: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that have an overview or not.' }),
      )
      .exactOptional(),
    hasImdbId: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that have an imdb id or not.' }),
      )
      .exactOptional(),
    hasTmdbId: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that have a tmdb id or not.' }),
      )
      .exactOptional(),
    hasTvdbId: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that have a tvdb id or not.' }),
      )
      .exactOptional(),
    excludeItemIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered by excluding item ids. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    recursive: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'When searching within folders, this determines whether or not the search will be recursive. true/false.',
          }),
      )
      .exactOptional(),
    searchTerm: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Filter based on a search term.' })
      .exactOptional(),
    sortOrder: z
      .string()
      .nullable()
      .meta({ description: 'Sort Order - Ascending,Descending.' })
      .exactOptional(),
    parentId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
      })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
          }),
      )
      .exactOptional(),
    excludeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    filters: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFilterSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional filters to apply. This allows multiple, comma delimited. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
          }),
      )
      .exactOptional(),
    isFavorite: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are marked as favorite, or not.' }),
      )
      .exactOptional(),
    mediaTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: 'Optional filter by MediaType. Allows multiple, comma delimited.' }),
      )
      .exactOptional(),
    imageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    sortBy: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
      })
      .exactOptional(),
    isPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are played, or not.' }),
      )
      .exactOptional(),
    genres: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    officialRatings: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    years: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional, include user data.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional, the max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    person: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. If specified, results will be filtered to include only those containing the specified person.',
      })
      .exactOptional(),
    personIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified person id.',
          }),
      )
      .exactOptional(),
    personTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
          }),
      )
      .exactOptional(),
    studios: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    artists: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    excludeArtistIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    artistIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
          }),
      )
      .exactOptional(),
    albumArtistIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
          }),
      )
      .exactOptional(),
    contributingArtistIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
          }),
      )
      .exactOptional(),
    albums: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    albumIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
          }),
      )
      .exactOptional(),
    videoTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoTypeSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    minOfficialRating: z
      .string()
      .nullable()
      .meta({ description: 'Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).' })
      .exactOptional(),
    isLocked: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are locked.' }),
      )
      .exactOptional(),
    isPlaceHolder: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are placeholders.' }),
      )
      .exactOptional(),
    hasOfficialRating: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that have official ratings.' }),
      )
      .exactOptional(),
    collapseBoxSetItems: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to hide items behind their boxsets.' }),
      )
      .exactOptional(),
    minWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Filter by the minimum width of the item.' }),
      )
      .exactOptional(),
    minHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Filter by the minimum height of the item.' }),
      )
      .exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Filter by the maximum width of the item.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Filter by the maximum height of the item.' }),
      )
      .exactOptional(),
    is3D: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are 3D, or not.' }),
      )
      .exactOptional(),
    seriesStatus: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SeriesStatusSchema),
          )
          .nullable()
          .meta({
            description: 'Optional filter by Series Status. Allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    nameStartsWithOrGreater: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
      })
      .exactOptional(),
    nameStartsWith: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is sorted equally than a given input string.',
      })
      .exactOptional(),
    nameLessThan: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is equally or lesser than a given input string.',
      })
      .exactOptional(),
    studioIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    genreIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
          }),
      )
      .exactOptional(),
    enableTotalRecordCount: z
      .stringbool()
      .default(true)
      .meta({ description: 'Optional. Enable the total record count.' })
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .default(true)
          .meta({ description: 'Optional, include image information in output.' }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getTrailersItemIdSimilarHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    excludeArtistIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({ description: 'Exclude artist ids.' }),
      )
      .exactOptional(),
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
          }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getUsersHandler = defineHandler({
  query: z.object({
    isHidden: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by IsHidden=true or false.' }),
      )
      .exactOptional(),
    isDisabled: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by IsDisabled=true or false.' }),
      )
      .exactOptional(),
  }),
  response: z.array(UserDtoSchema),
})

export const postUsersAuthenticateByNameHandler = defineHandler({
  json: AuthenticateUserByNameSchema,
  response: AuthenticationResultSchema,
})

export const postUsersAuthenticateWithQuickConnectHandler = defineHandler({
  json: QuickConnectDtoSchema,
  response: AuthenticationResultSchema,
})

export const postUsersForgotPasswordHandler = defineHandler({
  json: ForgotPasswordDtoSchema,
  response: ForgotPasswordResultSchema,
})

export const postUsersForgotPasswordPinHandler = defineHandler({
  json: z.string().nullable().meta({ description: 'The pin.' }),
  response: PinRedeemResultSchema,
})

export const getUsersMeHandler = defineHandler({ response: UserDtoSchema })

export const postUsersNewHandler = defineHandler({
  json: CreateUserByNameSchema,
  response: UserDtoSchema,
})

export const getUsersPublicHandler = defineHandler({ response: z.array(UserDtoSchema) })

export const getUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.uuid().meta({ description: 'The user id.' }) }),
  response: UserDtoSchema,
})

export const postUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.uuid().meta({ description: 'The user id.' }) }),
  json: UserDtoSchema,
})

export const deleteUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.uuid().meta({ description: 'The user id.' }) }),
})

export const postUsersUserIdAuthenticateHandler = defineHandler({
  param: z.object({ userId: z.uuid().meta({ description: 'The user id.' }) }),
  query: z.object({
    pw: z.string().meta({ description: 'The password as plain text.' }),
    password: z
      .string()
      .nullable()
      .meta({ description: 'The password sha1-hash.' })
      .exactOptional(),
  }),
  response: AuthenticationResultSchema,
})

export const postUsersUserIdConfigurationHandler = defineHandler({
  param: z.object({ userId: z.uuid().meta({ description: 'The user id.' }) }),
  json: UserConfigurationSchema,
})

export const postUsersUserIdEasyPasswordHandler = defineHandler({
  param: z.object({ userId: z.uuid().meta({ description: 'The user id.' }) }),
  json: UpdateUserEasyPasswordSchema,
})

export const postUsersUserIdFavoriteItemsItemIdHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User id.' }),
    itemId: z.uuid().meta({ description: 'Item id.' }),
  }),
  response: UserItemDataDtoSchema,
})

export const deleteUsersUserIdFavoriteItemsItemIdHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User id.' }),
    itemId: z.uuid().meta({ description: 'Item id.' }),
  }),
  response: UserItemDataDtoSchema,
})

export const getUsersUserIdGroupingOptionsHandler = defineHandler({
  param: z.object({ userId: z.uuid().meta({ description: 'User id.' }) }),
  response: z.array(SpecialViewOptionDtoSchema),
})

export const getUsersUserIdImagesImageTypeHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User id.' }),
    imageType: ImageTypeSchema,
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
    imageIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Image index.' }),
      )
      .exactOptional(),
  }),
})

export const postUsersUserIdImagesImageTypeHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User Id.' }),
    imageType: ImageTypeSchema,
  }),
  query: z.object({
    index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: '(Unused) Image index.' }),
      )
      .exactOptional(),
  }),
})

export const deleteUsersUserIdImagesImageTypeHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User Id.' }),
    imageType: ImageTypeSchema,
  }),
  query: z.object({
    index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: '(Unused) Image index.' }),
      )
      .exactOptional(),
  }),
})

export const headUsersUserIdImagesImageTypeHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User id.' }),
    imageType: ImageTypeSchema,
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
    imageIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Image index.' }),
      )
      .exactOptional(),
  }),
})

export const getUsersUserIdImagesImageTypeImageIndexHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User id.' }),
    imageType: ImageTypeSchema,
    imageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Image index.' }),
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
  }),
})

export const headUsersUserIdImagesImageTypeImageIndexHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User id.' }),
    imageType: ImageTypeSchema,
    imageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Image index.' }),
  }),
  query: z.object({
    tag: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      })
      .exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image width to return.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The maximum image height to return.' }),
      )
      .exactOptional(),
    percentPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
      )
      .exactOptional(),
    unplayedCount: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image width to return.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The fixed image height to return.' }),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          }),
      )
      .exactOptional(),
    cropWhitespace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          }),
      )
      .exactOptional(),
    addPlayedIndicator: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
      )
      .exactOptional(),
    blur: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Blur image.' }),
      )
      .exactOptional(),
    backgroundColor: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a background color for transparent images.' })
      .exactOptional(),
    foregroundLayer: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
      .exactOptional(),
  }),
})

export const postUsersUserIdImagesImageTypeIndexHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User Id.' }),
    imageType: ImageTypeSchema,
    index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: '(Unused) Image index.' }),
  }),
})

export const deleteUsersUserIdImagesImageTypeIndexHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User Id.' }),
    imageType: ImageTypeSchema,
    index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: '(Unused) Image index.' }),
  }),
})

export const getUsersUserIdItemsHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'The user id supplied as query parameter.' }),
  }),
  query: z.object({
    maxOfficialRating: z
      .string()
      .nullable()
      .meta({ description: 'Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).' })
      .exactOptional(),
    hasThemeSong: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items with theme songs.' }),
      )
      .exactOptional(),
    hasThemeVideo: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items with theme videos.' }),
      )
      .exactOptional(),
    hasSubtitles: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional filter by items with subtitles.' }),
      )
      .exactOptional(),
    hasSpecialFeature: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items with special features.' }),
      )
      .exactOptional(),
    hasTrailer: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional filter by items with trailers.' }),
      )
      .exactOptional(),
    adjacentTo: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Return items that are siblings of a supplied item.' })
      .exactOptional(),
    parentIndexNumber: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional filter by parent index number.' }),
      )
      .exactOptional(),
    hasParentalRating: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description: 'Optional filter by items that have or do not have a parental rating.',
          }),
      )
      .exactOptional(),
    isHd: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are HD or not.' }),
      )
      .exactOptional(),
    is4K: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are 4K or not.' }),
      )
      .exactOptional(),
    locationTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LocationTypeSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimeted.',
          }),
      )
      .exactOptional(),
    excludeLocationTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LocationTypeSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimeted.',
          }),
      )
      .exactOptional(),
    isMissing: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are missing episodes or not.' }),
      )
      .exactOptional(),
    isUnaired: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are unaired episodes or not.' }),
      )
      .exactOptional(),
    minCommunityRating: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional filter by minimum community rating.' }),
      )
      .exactOptional(),
    minCriticRating: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable()
          .meta({ description: 'Optional filter by minimum critic rating.' }),
      )
      .exactOptional(),
    minPremiereDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Optional. The minimum premiere date. Format = ISO.' })
      .exactOptional(),
    minDateLastSaved: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Optional. The minimum last saved date. Format = ISO.' })
      .exactOptional(),
    minDateLastSavedForUser: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'Optional. The minimum last saved date for the current user. Format = ISO.',
      })
      .exactOptional(),
    maxPremiereDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Optional. The maximum premiere date. Format = ISO.' })
      .exactOptional(),
    hasOverview: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that have an overview or not.' }),
      )
      .exactOptional(),
    hasImdbId: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that have an imdb id or not.' }),
      )
      .exactOptional(),
    hasTmdbId: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that have a tmdb id or not.' }),
      )
      .exactOptional(),
    hasTvdbId: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that have a tvdb id or not.' }),
      )
      .exactOptional(),
    excludeItemIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered by exxcluding item ids. This allows multiple, comma delimeted.',
          }),
      )
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    recursive: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'When searching within folders, this determines whether or not the search will be recursive. true/false.',
          }),
      )
      .exactOptional(),
    searchTerm: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Filter based on a search term.' })
      .exactOptional(),
    sortOrder: z
      .string()
      .nullable()
      .meta({ description: 'Sort Order - Ascending,Descending.' })
      .exactOptional(),
    parentId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
      })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimeted. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
          }),
      )
      .exactOptional(),
    excludeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimeted.',
          }),
      )
      .exactOptional(),
    includeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimeted.',
          }),
      )
      .exactOptional(),
    filters: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFilterSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional filters to apply. This allows multiple, comma delimeted. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
          }),
      )
      .exactOptional(),
    isFavorite: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are marked as favorite, or not.' }),
      )
      .exactOptional(),
    mediaTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: 'Optional filter by MediaType. Allows multiple, comma delimited.' }),
      )
      .exactOptional(),
    imageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    sortBy: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify one or more sort orders, comma delimeted. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
      })
      .exactOptional(),
    isPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are played, or not.' }),
      )
      .exactOptional(),
    genres: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimeted.',
          }),
      )
      .exactOptional(),
    officialRatings: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimeted.',
          }),
      )
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimeted.',
          }),
      )
      .exactOptional(),
    years: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimeted.',
          }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional, include user data.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional, the max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    person: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. If specified, results will be filtered to include only those containing the specified person.',
      })
      .exactOptional(),
    personIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified person id.',
          }),
      )
      .exactOptional(),
    personTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
          }),
      )
      .exactOptional(),
    studios: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimeted.',
          }),
      )
      .exactOptional(),
    artists: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimeted.',
          }),
      )
      .exactOptional(),
    excludeArtistIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimeted.',
          }),
      )
      .exactOptional(),
    artistIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
          }),
      )
      .exactOptional(),
    albumArtistIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
          }),
      )
      .exactOptional(),
    contributingArtistIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
          }),
      )
      .exactOptional(),
    albums: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimeted.',
          }),
      )
      .exactOptional(),
    albumIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimeted.',
          }),
      )
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
          }),
      )
      .exactOptional(),
    videoTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoTypeSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimeted.',
          }),
      )
      .exactOptional(),
    minOfficialRating: z
      .string()
      .nullable()
      .meta({ description: 'Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).' })
      .exactOptional(),
    isLocked: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are locked.' }),
      )
      .exactOptional(),
    isPlaceHolder: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are placeholders.' }),
      )
      .exactOptional(),
    hasOfficialRating: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that have official ratings.' }),
      )
      .exactOptional(),
    collapseBoxSetItems: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to hide items behind their boxsets.' }),
      )
      .exactOptional(),
    minWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Filter by the minimum width of the item.' }),
      )
      .exactOptional(),
    minHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Filter by the minimum height of the item.' }),
      )
      .exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Filter by the maximum width of the item.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Filter by the maximum height of the item.' }),
      )
      .exactOptional(),
    is3D: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional filter by items that are 3D, or not.' }),
      )
      .exactOptional(),
    seriesStatus: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SeriesStatusSchema),
          )
          .nullable()
          .meta({
            description: 'Optional filter by Series Status. Allows multiple, comma delimeted.',
          }),
      )
      .exactOptional(),
    nameStartsWithOrGreater: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
      })
      .exactOptional(),
    nameStartsWith: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is sorted equally than a given input string.',
      })
      .exactOptional(),
    nameLessThan: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional filter by items whose name is equally or lesser than a given input string.',
      })
      .exactOptional(),
    studioIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimeted.',
          }),
      )
      .exactOptional(),
    genreIds: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimeted.',
          }),
      )
      .exactOptional(),
    enableTotalRecordCount: z
      .stringbool()
      .default(true)
      .meta({ description: 'Optional. Enable the total record count.' })
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .default(true)
          .meta({ description: 'Optional, include image information in output.' }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getUsersUserIdItemsLatestHandler = defineHandler({
  param: z.object({ userId: z.uuid().meta({ description: 'User id.' }) }),
  query: z.object({
    parentId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
      })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    includeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    isPlayed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Filter by items that are played, or not.' }),
      )
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. include image information in output.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. the max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. include user data.' }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .meta({ description: 'Return item limit.' })
      .exactOptional(),
    groupItems: z
      .stringbool()
      .default(true)
      .meta({ description: 'Whether or not to group items into a parent container.' })
      .exactOptional(),
  }),
  response: z.array(BaseItemDtoSchema),
})

export const getUsersUserIdItemsResumeHandler = defineHandler({
  param: z.object({ userId: z.uuid().meta({ description: 'The user id.' }) }),
  query: z.object({
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The start index.' }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The item limit.' }),
      )
      .exactOptional(),
    searchTerm: z.string().nullable().meta({ description: 'The search term.' }).exactOptional(),
    parentId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
      })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
          }),
      )
      .exactOptional(),
    mediaTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description: 'Optional. Filter by MediaType. Allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    excludeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    includeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    enableTotalRecordCount: z
      .stringbool()
      .default(true)
      .meta({ description: 'Optional. Enable the total record count.' })
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .default(true)
          .meta({ description: 'Optional. Include image information in output.' }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getUsersUserIdItemsRootHandler = defineHandler({
  param: z.object({ userId: z.uuid().meta({ description: 'User id.' }) }),
  response: BaseItemDtoSchema,
})

export const getUsersUserIdItemsItemIdHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User id.' }),
    itemId: z.uuid().meta({ description: 'Item id.' }),
  }),
  response: BaseItemDtoSchema,
})

export const getUsersUserIdItemsItemIdIntrosHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User id.' }),
    itemId: z.uuid().meta({ description: 'Item id.' }),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getUsersUserIdItemsItemIdLocalTrailersHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User id.' }),
    itemId: z.uuid().meta({ description: 'Item id.' }),
  }),
  response: z.array(BaseItemDtoSchema),
})

export const postUsersUserIdItemsItemIdRatingHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User id.' }),
    itemId: z.uuid().meta({ description: 'Item id.' }),
  }),
  query: z.object({
    likes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether this M:Jellyfin.Api.Controllers.UserLibraryController.UpdateUserItemRating(System.Guid,System.Guid,System.Nullable{System.Boolean}) is likes.',
          }),
      )
      .exactOptional(),
  }),
  response: UserItemDataDtoSchema,
})

export const deleteUsersUserIdItemsItemIdRatingHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User id.' }),
    itemId: z.uuid().meta({ description: 'Item id.' }),
  }),
  response: UserItemDataDtoSchema,
})

export const getUsersUserIdItemsItemIdSpecialFeaturesHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User id.' }),
    itemId: z.uuid().meta({ description: 'Item id.' }),
  }),
  response: z.array(BaseItemDtoSchema),
})

export const postUsersUserIdPasswordHandler = defineHandler({
  param: z.object({ userId: z.uuid().meta({ description: 'The user id.' }) }),
  json: UpdateUserPasswordSchema,
})

export const postUsersUserIdPlayedItemsItemIdHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User id.' }),
    itemId: z.uuid().meta({ description: 'Item id.' }),
  }),
  query: z.object({
    datePlayed: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Optional. The date the item was played.' })
      .exactOptional(),
  }),
  response: UserItemDataDtoSchema,
})

export const deleteUsersUserIdPlayedItemsItemIdHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User id.' }),
    itemId: z.uuid().meta({ description: 'Item id.' }),
  }),
  response: UserItemDataDtoSchema,
})

export const postUsersUserIdPlayingItemsItemIdHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User id.' }),
    itemId: z.uuid().meta({ description: 'Item id.' }),
  }),
  query: z.object({
    mediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'The id of the MediaSource.' })
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The audio stream index.' }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The subtitle stream index.' }),
      )
      .exactOptional(),
    playMethod: PlayMethodSchema.exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    canSeek: z
      .stringbool()
      .default(false)
      .meta({ description: 'Indicates if the client can seek.' })
      .exactOptional(),
  }),
})

export const deleteUsersUserIdPlayingItemsItemIdHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User id.' }),
    itemId: z.uuid().meta({ description: 'Item id.' }),
  }),
  query: z.object({
    mediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'The id of the MediaSource.' })
      .exactOptional(),
    nextMediaType: z
      .string()
      .nullable()
      .meta({ description: 'The next media type that will play.' })
      .exactOptional(),
    positionTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description:
              'Optional. The position, in ticks, where playback stopped. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
  }),
})

export const postUsersUserIdPlayingItemsItemIdProgressHandler = defineHandler({
  param: z.object({
    userId: z.uuid().meta({ description: 'User id.' }),
    itemId: z.uuid().meta({ description: 'Item id.' }),
  }),
  query: z.object({
    mediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'The id of the MediaSource.' })
      .exactOptional(),
    positionTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'Optional. The current position, in ticks. 1 tick = 10000 ms.' }),
      )
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The audio stream index.' }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The subtitle stream index.' }),
      )
      .exactOptional(),
    volumeLevel: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Scale of 0-100.' }),
      )
      .exactOptional(),
    playMethod: PlayMethodSchema.exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    repeatMode: RepeatModeSchema.exactOptional(),
    isPaused: z
      .stringbool()
      .default(false)
      .meta({ description: 'Indicates if the player is paused.' })
      .exactOptional(),
    isMuted: z
      .stringbool()
      .default(false)
      .meta({ description: 'Indicates if the player is muted.' })
      .exactOptional(),
  }),
})

export const postUsersUserIdPolicyHandler = defineHandler({
  param: z.object({ userId: z.uuid().meta({ description: 'The user id.' }) }),
  json: UserPolicySchema,
})

export const getUsersUserIdSuggestionsHandler = defineHandler({
  param: z.object({ userId: z.uuid().meta({ description: 'The user id.' }) }),
  query: z.object({
    mediaType: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: 'The media types.' }),
      )
      .exactOptional(),
    type: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: 'The type.' }),
      )
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The start index.' }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The limit.' }),
      )
      .exactOptional(),
    enableTotalRecordCount: z
      .stringbool()
      .default(false)
      .meta({ description: 'Whether to enable the total record count.' })
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getUsersUserIdViewsHandler = defineHandler({
  param: z.object({ userId: z.uuid().meta({ description: 'User id.' }) }),
  query: z.object({
    includeExternalContent: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description: 'Whether or not to include external views such as channels or live tv.',
          }),
      )
      .exactOptional(),
    presetViews: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: 'Preset views.' }),
      )
      .exactOptional(),
    includeHidden: z
      .stringbool()
      .default(false)
      .meta({ description: 'Whether or not to include hidden content.' })
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const deleteVideosActiveEncodingsHandler = defineHandler({
  query: z.object({
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
  }),
})

export const postVideosMergeVersionsHandler = defineHandler({
  query: z.object({
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .meta({ description: 'Item id list. This allows multiple, comma delimited.' }),
  }),
})

export const getVideosItemIdAdditionalPartsHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const deleteVideosItemIdAlternateSourcesHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
})

export const postVideosItemIdSubtitlesHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item the subtitle belongs to.' }) }),
  json: UploadSubtitleDtoSchema,
})

export const deleteVideosItemIdSubtitlesIndexHandler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'The item id.' }),
    index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The index of the subtitle file.' }),
  }),
})

export const getVideosItemIdHlsPlaylistIdStreamM3u8Handler = defineHandler({
  param: z.object({
    itemId: z.string().meta({ description: 'The video id.' }),
    playlistId: z.string().meta({ description: 'The playlist id.' }),
  }),
})

export const getVideosItemIdHlsPlaylistIdSegmentIdSegmentContainerHandler = defineHandler({
  param: z.object({
    itemId: z.string().meta({ description: 'The item id.' }),
    playlistId: z.string().meta({ description: 'The playlist id.' }),
    segmentId: z.string().meta({ description: 'The segment id.' }),
    segmentContainer: z.string().meta({ description: 'The segment container.' }),
  }),
})

export const getVideosItemIdHls1PlaylistIdSegmentIdContainerHandler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'The item id.' }),
    playlistId: z.string().meta({ description: 'The playlist id.' }),
    segmentId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The segment id.' }),
    container: z
      .string()
      .meta({
        description:
          'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
      }),
  }),
  query: z.object({
    static: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          }),
      )
      .exactOptional(),
    params: z
      .string()
      .nullable()
      .meta({ description: 'The streaming parameters.' })
      .exactOptional(),
    tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
    deviceProfileId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The dlna device profile id to utilize.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    segmentContainer: z
      .string()
      .nullable()
      .meta({ description: 'The segment container.' })
      .exactOptional(),
    segmentLength: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The segment lenght.' }),
      )
      .exactOptional(),
    minSegments: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The minimum number of segments.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'The media version id, if playing an alternate version.' })
      .exactOptional(),
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    audioCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
      })
      .exactOptional(),
    enableAutoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          }),
      )
      .exactOptional(),
    allowVideoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
      )
      .exactOptional(),
    allowAudioStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
      )
      .exactOptional(),
    breakOnNonKeyFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' }),
      )
      .exactOptional(),
    audioSampleRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
      )
      .exactOptional(),
    maxAudioBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' }),
      )
      .exactOptional(),
    audioBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    audioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    profile: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
      })
      .exactOptional(),
    level: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
      })
      .exactOptional(),
    framerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    maxFramerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    copyTimestamps: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' }),
      )
      .exactOptional(),
    videoBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          }),
      )
      .exactOptional(),
    subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
    maxRefFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional.' }),
      )
      .exactOptional(),
    maxVideoBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' }),
      )
      .exactOptional(),
    requireAvc: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
      )
      .exactOptional(),
    deInterlace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' }),
      )
      .exactOptional(),
    requireNonAnamorphic: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
      )
      .exactOptional(),
    transcodingMaxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' }),
      )
      .exactOptional(),
    cpuCoreLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
      )
      .exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    enableMpegtsM2TsMode: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
      )
      .exactOptional(),
    videoCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
      })
      .exactOptional(),
    subtitleCodec: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
      .exactOptional(),
    transcodeReasons: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The transcoding reason.' })
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          }),
      )
      .exactOptional(),
    videoStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          }),
      )
      .exactOptional(),
    context: EncodingContextSchema.exactOptional(),
    streamOptions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' }),
      )
      .exactOptional(),
  }),
})

export const getVideosItemIdLiveM3u8Handler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    container: z.string().nullable().meta({ description: 'The audio container.' }).exactOptional(),
    static: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          }),
      )
      .exactOptional(),
    params: z
      .string()
      .nullable()
      .meta({ description: 'The streaming parameters.' })
      .exactOptional(),
    tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
    deviceProfileId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The dlna device profile id to utilize.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    segmentContainer: z
      .string()
      .nullable()
      .meta({ description: 'The segment container.' })
      .exactOptional(),
    segmentLength: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The segment lenght.' }),
      )
      .exactOptional(),
    minSegments: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The minimum number of segments.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'The media version id, if playing an alternate version.' })
      .exactOptional(),
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    audioCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
      })
      .exactOptional(),
    enableAutoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          }),
      )
      .exactOptional(),
    allowVideoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
      )
      .exactOptional(),
    allowAudioStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
      )
      .exactOptional(),
    breakOnNonKeyFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' }),
      )
      .exactOptional(),
    audioSampleRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
      )
      .exactOptional(),
    maxAudioBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' }),
      )
      .exactOptional(),
    audioBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    audioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    profile: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
      })
      .exactOptional(),
    level: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
      })
      .exactOptional(),
    framerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    maxFramerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    copyTimestamps: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' }),
      )
      .exactOptional(),
    videoBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          }),
      )
      .exactOptional(),
    subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
    maxRefFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional.' }),
      )
      .exactOptional(),
    maxVideoBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' }),
      )
      .exactOptional(),
    requireAvc: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
      )
      .exactOptional(),
    deInterlace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' }),
      )
      .exactOptional(),
    requireNonAnamorphic: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
      )
      .exactOptional(),
    transcodingMaxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' }),
      )
      .exactOptional(),
    cpuCoreLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
      )
      .exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    enableMpegtsM2TsMode: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
      )
      .exactOptional(),
    videoCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
      })
      .exactOptional(),
    subtitleCodec: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
      .exactOptional(),
    transcodeReasons: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The transcoding reason.' })
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          }),
      )
      .exactOptional(),
    videoStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          }),
      )
      .exactOptional(),
    context: EncodingContextSchema.exactOptional(),
    streamOptions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' }),
      )
      .exactOptional(),
    maxWidth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max width.' }),
      )
      .exactOptional(),
    maxHeight: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max height.' }),
      )
      .exactOptional(),
    enableSubtitlesInManifest: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable subtitles in the manifest.' }),
      )
      .exactOptional(),
  }),
})

export const getVideosItemIdMainM3u8Handler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    static: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          }),
      )
      .exactOptional(),
    params: z
      .string()
      .nullable()
      .meta({ description: 'The streaming parameters.' })
      .exactOptional(),
    tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
    deviceProfileId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The dlna device profile id to utilize.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    segmentContainer: z
      .string()
      .nullable()
      .meta({ description: 'The segment container.' })
      .exactOptional(),
    segmentLength: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The segment length.' }),
      )
      .exactOptional(),
    minSegments: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The minimum number of segments.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'The media version id, if playing an alternate version.' })
      .exactOptional(),
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    audioCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
      })
      .exactOptional(),
    enableAutoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          }),
      )
      .exactOptional(),
    allowVideoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
      )
      .exactOptional(),
    allowAudioStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
      )
      .exactOptional(),
    breakOnNonKeyFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' }),
      )
      .exactOptional(),
    audioSampleRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
      )
      .exactOptional(),
    maxAudioBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' }),
      )
      .exactOptional(),
    audioBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    audioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    profile: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
      })
      .exactOptional(),
    level: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
      })
      .exactOptional(),
    framerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    maxFramerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    copyTimestamps: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' }),
      )
      .exactOptional(),
    videoBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          }),
      )
      .exactOptional(),
    subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
    maxRefFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional.' }),
      )
      .exactOptional(),
    maxVideoBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' }),
      )
      .exactOptional(),
    requireAvc: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
      )
      .exactOptional(),
    deInterlace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' }),
      )
      .exactOptional(),
    requireNonAnamorphic: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
      )
      .exactOptional(),
    transcodingMaxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' }),
      )
      .exactOptional(),
    cpuCoreLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
      )
      .exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    enableMpegtsM2TsMode: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
      )
      .exactOptional(),
    videoCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
      })
      .exactOptional(),
    subtitleCodec: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
      .exactOptional(),
    transcodeReasons: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The transcoding reason.' })
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          }),
      )
      .exactOptional(),
    videoStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          }),
      )
      .exactOptional(),
    context: EncodingContextSchema.exactOptional(),
    streamOptions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' }),
      )
      .exactOptional(),
  }),
})

export const getVideosItemIdMasterM3u8Handler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    static: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          }),
      )
      .exactOptional(),
    params: z
      .string()
      .nullable()
      .meta({ description: 'The streaming parameters.' })
      .exactOptional(),
    tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
    deviceProfileId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The dlna device profile id to utilize.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    segmentContainer: z
      .string()
      .nullable()
      .meta({ description: 'The segment container.' })
      .exactOptional(),
    segmentLength: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The segment length.' }),
      )
      .exactOptional(),
    minSegments: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The minimum number of segments.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .meta({ description: 'The media version id, if playing an alternate version.' }),
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    audioCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
      })
      .exactOptional(),
    enableAutoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          }),
      )
      .exactOptional(),
    allowVideoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
      )
      .exactOptional(),
    allowAudioStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
      )
      .exactOptional(),
    breakOnNonKeyFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' }),
      )
      .exactOptional(),
    audioSampleRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
      )
      .exactOptional(),
    maxAudioBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' }),
      )
      .exactOptional(),
    audioBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    audioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    profile: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
      })
      .exactOptional(),
    level: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
      })
      .exactOptional(),
    framerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    maxFramerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    copyTimestamps: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' }),
      )
      .exactOptional(),
    videoBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          }),
      )
      .exactOptional(),
    subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
    maxRefFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional.' }),
      )
      .exactOptional(),
    maxVideoBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' }),
      )
      .exactOptional(),
    requireAvc: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
      )
      .exactOptional(),
    deInterlace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' }),
      )
      .exactOptional(),
    requireNonAnamorphic: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
      )
      .exactOptional(),
    transcodingMaxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' }),
      )
      .exactOptional(),
    cpuCoreLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
      )
      .exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    enableMpegtsM2TsMode: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
      )
      .exactOptional(),
    videoCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
      })
      .exactOptional(),
    subtitleCodec: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
      .exactOptional(),
    transcodeReasons: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The transcoding reason.' })
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          }),
      )
      .exactOptional(),
    videoStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          }),
      )
      .exactOptional(),
    context: EncodingContextSchema.exactOptional(),
    streamOptions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' }),
      )
      .exactOptional(),
    enableAdaptiveBitrateStreaming: z
      .stringbool()
      .default(true)
      .meta({ description: 'Enable adaptive bitrate streaming.' })
      .exactOptional(),
  }),
})

export const headVideosItemIdMasterM3u8Handler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    static: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          }),
      )
      .exactOptional(),
    params: z
      .string()
      .nullable()
      .meta({ description: 'The streaming parameters.' })
      .exactOptional(),
    tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
    deviceProfileId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The dlna device profile id to utilize.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    segmentContainer: z
      .string()
      .nullable()
      .meta({ description: 'The segment container.' })
      .exactOptional(),
    segmentLength: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The segment length.' }),
      )
      .exactOptional(),
    minSegments: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The minimum number of segments.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .meta({ description: 'The media version id, if playing an alternate version.' }),
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    audioCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
      })
      .exactOptional(),
    enableAutoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          }),
      )
      .exactOptional(),
    allowVideoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
      )
      .exactOptional(),
    allowAudioStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
      )
      .exactOptional(),
    breakOnNonKeyFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' }),
      )
      .exactOptional(),
    audioSampleRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
      )
      .exactOptional(),
    maxAudioBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' }),
      )
      .exactOptional(),
    audioBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    audioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    profile: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
      })
      .exactOptional(),
    level: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
      })
      .exactOptional(),
    framerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    maxFramerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    copyTimestamps: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' }),
      )
      .exactOptional(),
    videoBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          }),
      )
      .exactOptional(),
    subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
    maxRefFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional.' }),
      )
      .exactOptional(),
    maxVideoBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' }),
      )
      .exactOptional(),
    requireAvc: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
      )
      .exactOptional(),
    deInterlace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' }),
      )
      .exactOptional(),
    requireNonAnamorphic: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
      )
      .exactOptional(),
    transcodingMaxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' }),
      )
      .exactOptional(),
    cpuCoreLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
      )
      .exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    enableMpegtsM2TsMode: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
      )
      .exactOptional(),
    videoCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
      })
      .exactOptional(),
    subtitleCodec: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
      .exactOptional(),
    transcodeReasons: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The transcoding reason.' })
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          }),
      )
      .exactOptional(),
    videoStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          }),
      )
      .exactOptional(),
    context: EncodingContextSchema.exactOptional(),
    streamOptions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' }),
      )
      .exactOptional(),
    enableAdaptiveBitrateStreaming: z
      .stringbool()
      .default(true)
      .meta({ description: 'Enable adaptive bitrate streaming.' })
      .exactOptional(),
  }),
})

export const getVideosItemIdStreamHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    container: z
      .string()
      .nullable()
      .meta({
        description:
          'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
      })
      .exactOptional(),
    static: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          }),
      )
      .exactOptional(),
    params: z
      .string()
      .nullable()
      .meta({ description: 'The streaming parameters.' })
      .exactOptional(),
    tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
    deviceProfileId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The dlna device profile id to utilize.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    segmentContainer: z
      .string()
      .nullable()
      .meta({ description: 'The segment container.' })
      .exactOptional(),
    segmentLength: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The segment length.' }),
      )
      .exactOptional(),
    minSegments: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The minimum number of segments.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'The media version id, if playing an alternate version.' })
      .exactOptional(),
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    audioCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
      })
      .exactOptional(),
    enableAutoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          }),
      )
      .exactOptional(),
    allowVideoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
      )
      .exactOptional(),
    allowAudioStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
      )
      .exactOptional(),
    breakOnNonKeyFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' }),
      )
      .exactOptional(),
    audioSampleRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
      )
      .exactOptional(),
    maxAudioBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' }),
      )
      .exactOptional(),
    audioBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    audioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    profile: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
      })
      .exactOptional(),
    level: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
      })
      .exactOptional(),
    framerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    maxFramerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    copyTimestamps: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' }),
      )
      .exactOptional(),
    videoBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          }),
      )
      .exactOptional(),
    subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
    maxRefFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional.' }),
      )
      .exactOptional(),
    maxVideoBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' }),
      )
      .exactOptional(),
    requireAvc: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
      )
      .exactOptional(),
    deInterlace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' }),
      )
      .exactOptional(),
    requireNonAnamorphic: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
      )
      .exactOptional(),
    transcodingMaxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' }),
      )
      .exactOptional(),
    cpuCoreLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
      )
      .exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    enableMpegtsM2TsMode: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
      )
      .exactOptional(),
    videoCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
      })
      .exactOptional(),
    subtitleCodec: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
      .exactOptional(),
    transcodeReasons: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The transcoding reason.' })
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          }),
      )
      .exactOptional(),
    videoStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          }),
      )
      .exactOptional(),
    context: EncodingContextSchema.exactOptional(),
    streamOptions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' }),
      )
      .exactOptional(),
  }),
})

export const headVideosItemIdStreamHandler = defineHandler({
  param: z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }),
  query: z.object({
    container: z
      .string()
      .nullable()
      .meta({
        description:
          'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
      })
      .exactOptional(),
    static: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          }),
      )
      .exactOptional(),
    params: z
      .string()
      .nullable()
      .meta({ description: 'The streaming parameters.' })
      .exactOptional(),
    tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
    deviceProfileId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The dlna device profile id to utilize.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    segmentContainer: z
      .string()
      .nullable()
      .meta({ description: 'The segment container.' })
      .exactOptional(),
    segmentLength: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The segment length.' }),
      )
      .exactOptional(),
    minSegments: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The minimum number of segments.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'The media version id, if playing an alternate version.' })
      .exactOptional(),
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    audioCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
      })
      .exactOptional(),
    enableAutoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          }),
      )
      .exactOptional(),
    allowVideoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
      )
      .exactOptional(),
    allowAudioStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
      )
      .exactOptional(),
    breakOnNonKeyFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' }),
      )
      .exactOptional(),
    audioSampleRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
      )
      .exactOptional(),
    maxAudioBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' }),
      )
      .exactOptional(),
    audioBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    audioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    profile: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
      })
      .exactOptional(),
    level: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
      })
      .exactOptional(),
    framerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    maxFramerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    copyTimestamps: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' }),
      )
      .exactOptional(),
    videoBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          }),
      )
      .exactOptional(),
    subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
    maxRefFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional.' }),
      )
      .exactOptional(),
    maxVideoBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' }),
      )
      .exactOptional(),
    requireAvc: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
      )
      .exactOptional(),
    deInterlace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' }),
      )
      .exactOptional(),
    requireNonAnamorphic: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
      )
      .exactOptional(),
    transcodingMaxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' }),
      )
      .exactOptional(),
    cpuCoreLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
      )
      .exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    enableMpegtsM2TsMode: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
      )
      .exactOptional(),
    videoCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
      })
      .exactOptional(),
    subtitleCodec: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
      .exactOptional(),
    transcodeReasons: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The transcoding reason.' })
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          }),
      )
      .exactOptional(),
    videoStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          }),
      )
      .exactOptional(),
    context: EncodingContextSchema.exactOptional(),
    streamOptions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' }),
      )
      .exactOptional(),
  }),
})

export const getVideosItemIdMediaSourceIdSubtitlesIndexStreamFormatHandler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'The item id.' }),
    mediaSourceId: z.string().meta({ description: 'The media source id.' }),
    index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The subtitle stream index.' }),
    format: z.string().meta({ description: 'The format of the returned subtitle.' }),
  }),
  query: z.object({
    endPositionTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'Optional. The end position of the subtitle in ticks.' }),
      )
      .exactOptional(),
    copyTimestamps: z
      .stringbool()
      .default(false)
      .meta({ description: 'Optional. Whether to copy the timestamps.' })
      .exactOptional(),
    addVttTimeMap: z
      .stringbool()
      .default(false)
      .meta({ description: 'Optional. Whether to add a VTT time map.' })
      .exactOptional(),
    startPositionTicks: z.coerce
      .bigint()
      .pipe(z.int64())
      .default(0n)
      .meta({ description: 'Optional. The start position of the subtitle in ticks.' })
      .exactOptional(),
  }),
})

export const getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8Handler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'The item id.' }),
    index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The subtitle stream index.' }),
    mediaSourceId: z.string().meta({ description: 'The media source id.' }),
  }),
  query: z.object({
    segmentLength: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The subtitle segment length.' }),
  }),
})

export const getVideosItemIdMediaSourceIdSubtitlesIndexStartPositionTicksStreamFormatHandler =
  defineHandler({
    param: z.object({
      itemId: z.uuid().meta({ description: 'The item id.' }),
      mediaSourceId: z.string().meta({ description: 'The media source id.' }),
      index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'The subtitle stream index.' }),
      startPositionTicks: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'Optional. The start position of the subtitle in ticks.' }),
      format: z.string().meta({ description: 'The format of the returned subtitle.' }),
    }),
    query: z.object({
      endPositionTicks: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce
            .bigint()
            .pipe(z.int64())
            .nullable()
            .meta({ description: 'Optional. The end position of the subtitle in ticks.' }),
        )
        .exactOptional(),
      copyTimestamps: z
        .stringbool()
        .default(false)
        .meta({ description: 'Optional. Whether to copy the timestamps.' })
        .exactOptional(),
      addVttTimeMap: z
        .stringbool()
        .default(false)
        .meta({ description: 'Optional. Whether to add a VTT time map.' })
        .exactOptional(),
    }),
  })

export const getVideosItemIdStreamContainerHandler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'The item id.' }),
    container: z
      .string()
      .meta({
        description:
          'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
      }),
    stream: z.string(),
  }),
  query: z.object({
    static: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          }),
      )
      .exactOptional(),
    params: z
      .string()
      .nullable()
      .meta({ description: 'The streaming parameters.' })
      .exactOptional(),
    tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
    deviceProfileId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The dlna device profile id to utilize.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    segmentContainer: z
      .string()
      .nullable()
      .meta({ description: 'The segment container.' })
      .exactOptional(),
    segmentLength: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The segment lenght.' }),
      )
      .exactOptional(),
    minSegments: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The minimum number of segments.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'The media version id, if playing an alternate version.' })
      .exactOptional(),
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    audioCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
      })
      .exactOptional(),
    enableAutoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          }),
      )
      .exactOptional(),
    allowVideoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
      )
      .exactOptional(),
    allowAudioStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
      )
      .exactOptional(),
    breakOnNonKeyFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' }),
      )
      .exactOptional(),
    audioSampleRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
      )
      .exactOptional(),
    maxAudioBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' }),
      )
      .exactOptional(),
    audioBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    audioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    profile: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
      })
      .exactOptional(),
    level: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
      })
      .exactOptional(),
    framerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    maxFramerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    copyTimestamps: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' }),
      )
      .exactOptional(),
    videoBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          }),
      )
      .exactOptional(),
    subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
    maxRefFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional.' }),
      )
      .exactOptional(),
    maxVideoBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' }),
      )
      .exactOptional(),
    requireAvc: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
      )
      .exactOptional(),
    deInterlace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' }),
      )
      .exactOptional(),
    requireNonAnamorphic: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamporphic stream.' }),
      )
      .exactOptional(),
    transcodingMaxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' }),
      )
      .exactOptional(),
    cpuCoreLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
      )
      .exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    enableMpegtsM2TsMode: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
      )
      .exactOptional(),
    videoCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
      })
      .exactOptional(),
    subtitleCodec: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
      .exactOptional(),
    transcodeReasons: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The transcoding reason.' })
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          }),
      )
      .exactOptional(),
    videoStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          }),
      )
      .exactOptional(),
    context: EncodingContextSchema.exactOptional(),
    streamOptions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' }),
      )
      .exactOptional(),
  }),
})

export const headVideosItemIdStreamContainerHandler = defineHandler({
  param: z.object({
    itemId: z.uuid().meta({ description: 'The item id.' }),
    container: z
      .string()
      .meta({
        description:
          'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
      }),
    stream: z.string(),
  }),
  query: z.object({
    static: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          }),
      )
      .exactOptional(),
    params: z
      .string()
      .nullable()
      .meta({ description: 'The streaming parameters.' })
      .exactOptional(),
    tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
    deviceProfileId: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The dlna device profile id to utilize.' })
      .exactOptional(),
    playSessionId: z
      .string()
      .nullable()
      .meta({ description: 'The play session id.' })
      .exactOptional(),
    segmentContainer: z
      .string()
      .nullable()
      .meta({ description: 'The segment container.' })
      .exactOptional(),
    segmentLength: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The segment lenght.' }),
      )
      .exactOptional(),
    minSegments: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'The minimum number of segments.' }),
      )
      .exactOptional(),
    mediaSourceId: z
      .string()
      .nullable()
      .meta({ description: 'The media version id, if playing an alternate version.' })
      .exactOptional(),
    deviceId: z
      .string()
      .nullable()
      .meta({
        description:
          'The device id of the client requesting. Used to stop encoding processes when needed.',
      })
      .exactOptional(),
    audioCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
      })
      .exactOptional(),
    enableAutoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          }),
      )
      .exactOptional(),
    allowVideoStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
      )
      .exactOptional(),
    allowAudioStreamCopy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
      )
      .exactOptional(),
    breakOnNonKeyFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' }),
      )
      .exactOptional(),
    audioSampleRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
      )
      .exactOptional(),
    maxAudioBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' }),
      )
      .exactOptional(),
    audioBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    audioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    maxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          }),
      )
      .exactOptional(),
    profile: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
      })
      .exactOptional(),
    level: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
      })
      .exactOptional(),
    framerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    maxFramerate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          }),
      )
      .exactOptional(),
    copyTimestamps: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          }),
      )
      .exactOptional(),
    startTimeTicks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          }),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' }),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' }),
      )
      .exactOptional(),
    videoBitRate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          }),
      )
      .exactOptional(),
    subtitleStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          }),
      )
      .exactOptional(),
    subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
    maxRefFrames: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional.' }),
      )
      .exactOptional(),
    maxVideoBitDepth: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' }),
      )
      .exactOptional(),
    requireAvc: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
      )
      .exactOptional(),
    deInterlace: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' }),
      )
      .exactOptional(),
    requireNonAnamorphic: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamporphic stream.' }),
      )
      .exactOptional(),
    transcodingMaxAudioChannels: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' }),
      )
      .exactOptional(),
    cpuCoreLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
      )
      .exactOptional(),
    liveStreamId: z
      .string()
      .nullable()
      .meta({ description: 'The live stream id.' })
      .exactOptional(),
    enableMpegtsM2TsMode: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
      )
      .exactOptional(),
    videoCodec: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
      })
      .exactOptional(),
    subtitleCodec: z
      .string()
      .nullable()
      .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
      .exactOptional(),
    transcodeReasons: z
      .string()
      .nullable()
      .meta({ description: 'Optional. The transcoding reason.' })
      .exactOptional(),
    audioStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          }),
      )
      .exactOptional(),
    videoStreamIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          }),
      )
      .exactOptional(),
    context: EncodingContextSchema.exactOptional(),
    streamOptions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' }),
      )
      .exactOptional(),
  }),
})

export const getVideosVideoIdMediaSourceIdAttachmentsIndexHandler = defineHandler({
  param: z.object({
    videoId: z.uuid().meta({ description: 'Video ID.' }),
    mediaSourceId: z.string().meta({ description: 'Media Source ID.' }),
    index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Attachment Index.' }),
  }),
})

export const getYearsHandler = defineHandler({
  query: z.object({
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description: 'Skips over a given number of items within the results. Use for paging.',
          }),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' }),
      )
      .exactOptional(),
    sortOrder: z
      .string()
      .nullable()
      .meta({ description: 'Sort Order - Ascending,Descending.' })
      .exactOptional(),
    parentId: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
      })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
      )
      .exactOptional(),
    excludeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be excluded based on item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    includeItemTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be included based on item type. This allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    mediaTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description: 'Optional. Filter by MediaType. Allows multiple, comma delimited.',
          }),
      )
      .exactOptional(),
    sortBy: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
      })
      .exactOptional(),
    enableUserData: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
      )
      .exactOptional(),
    imageTypeLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' }),
      )
      .exactOptional(),
    enableImageTypes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' }),
      )
      .exactOptional(),
    userId: z.uuid().nullable().meta({ description: 'User Id.' }).exactOptional(),
    recursive: z
      .stringbool()
      .default(true)
      .meta({ description: 'Search recursively.' })
      .exactOptional(),
    enableImages: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .default(true)
          .meta({ description: 'Optional. Include image information in output.' }),
      )
      .exactOptional(),
  }),
  response: BaseItemDtoQueryResultSchema,
})

export const getYearsYearHandler = defineHandler({
  param: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The year.' }),
  }),
  query: z.object({
    userId: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional. Filter by user id, and attach user data.' })
      .exactOptional(),
  }),
  response: BaseItemDtoSchema,
})

export const getWebConfigurationPageHandler = defineHandler({
  query: z.object({
    name: z.string().nullable().meta({ description: 'The name of the page.' }).exactOptional(),
  }),
})

export const getWebConfigurationPagesHandler = defineHandler({
  query: z.object({
    enableInMainMenu: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.stringbool().nullable().meta({ description: 'Whether to enable in the main menu.' }),
      )
      .exactOptional(),
    pageType: ConfigurationPageTypeSchema.exactOptional(),
  }),
  response: z.array(ConfigurationPageInfoSchema),
})
